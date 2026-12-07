import { apiFetch, parseApiResponse } from "./apiClient";

export type ContactPayload = {
  name: string;
  company?: string;
  email: string;
  phone?: string;
  role?: string;
  useCase: string;
  message: string;
};

export type ContactEntry = {
  id: string;
  name: string;
  company: string | null;
  email: string;
  phone: string | null;
  role: string | null;
  use_case: string;
  message: string;
  created_at: string;
  encrypted?: boolean;
};

export type ContactListResponse = {
  entries: ContactEntry[];
  smtpConfigured: boolean;
  encryption: string;
};

export async function submitContact(payload: ContactPayload) {
  const res = await apiFetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await parseApiResponse(res);
  if (!res.ok) {
    throw new Error((data.error as string) || "Failed to send message");
  }
  return data;
}

export async function fetchContactEntries(adminKey: string): Promise<ContactListResponse> {
  const res = await apiFetch("/api/contact", {
    headers: { "x-admin-key": adminKey },
  });
  const data = await parseApiResponse(res);
  if (!res.ok) {
    throw new Error((data.error as string) || "Failed to fetch contact enquiries");
  }
  return {
    entries: (data.entries as ContactEntry[]) ?? [],
    smtpConfigured: Boolean(data.smtpConfigured),
    encryption: (data.encryption as string) || "AES-256-GCM",
  };
}

export async function importContactEntries(adminKey: string, entries: ContactPayload[]) {
  const res = await apiFetch("/api/contact/import", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-admin-key": adminKey,
    },
    body: JSON.stringify({ entries }),
  });
  const data = await parseApiResponse(res);
  if (!res.ok) {
    throw new Error((data.error as string) || "CSV import failed");
  }
  return data as { imported: number; skipped: number; message: string };
}

export async function deleteContactEntry(adminKey: string, id: string) {
  const res = await apiFetch("/api/contact/delete", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-admin-key": adminKey,
    },
    body: JSON.stringify({ id }),
  });
  const data = await parseApiResponse(res);
  if (!res.ok) {
    throw new Error((data.error as string) || "Failed to delete enquiry");
  }
  return data;
}

/** RFC-4180 CSV parser supporting quoted commas, newlines, and escaped double quotes */
export function parseCsvRows(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  const clean = text.replace(/^\uFEFF/, "");
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i];
    if (inQuotes) {
      if (ch === '"') {
        if (clean[i + 1] === '"') {
          field += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        field += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\n") {
      row.push(field.trim());
      if (row.some((cell) => cell !== "")) rows.push(row);
      row = [];
      field = "";
    } else if (ch !== "\r") {
      field += ch;
    }
  }
  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell !== "")) rows.push(row);
  }
  return rows;
}

export function parseContactsCsv(csvText: string): ContactPayload[] {
  const rows = parseCsvRows(csvText);
  if (rows.length < 2) return [];

  const headers = rows[0].map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ""));
  const idx = (...aliases: string[]) =>
    headers.findIndex((h) => aliases.some((a) => h === a || h.includes(a)));

  const nameIdx = idx("name", "fullname", "contactname");
  const emailIdx = idx("email", "workemail", "mail");
  const phoneIdx = idx("phone", "mobile", "tel");
  const companyIdx = idx("company", "organization", "org");
  const roleIdx = idx("role", "title", "designation");
  const useCaseIdx = idx("usecase", "topic", "category", "interest");
  const msgIdx = idx("message", "notes", "enquiry", "inquiry", "comment");

  const parsed: ContactPayload[] = [];
  for (let r = 1; r < rows.length; r++) {
    const cols = rows[r];
    const name = nameIdx >= 0 ? cols[nameIdx] || "" : "";
    const email = emailIdx >= 0 ? cols[emailIdx] || "" : "";
    if (!name.trim() || !email.includes("@")) continue;

    parsed.push({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phoneIdx >= 0 ? cols[phoneIdx] || undefined : undefined,
      company: companyIdx >= 0 ? cols[companyIdx] || undefined : undefined,
      role: roleIdx >= 0 ? cols[roleIdx] || undefined : undefined,
      useCase: (useCaseIdx >= 0 && cols[useCaseIdx]) || "Other",
      message: (msgIdx >= 0 && cols[msgIdx]) || "Imported via CSV",
    });
  }
  return parsed;
}

function escapeCsvCell(val: string | null | undefined): string {
  let str = String(val ?? "");
  // Prevent CSV formula injection in Excel/Sheets
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  if (/[",\n\r]/.test(str)) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function buildContactsCsv(entries: ContactEntry[]): string {
  const headers = ["Name", "Email", "Phone", "Company", "Role", "Use Case", "Message", "Submitted At"];
  const lines = [headers.join(",")];
  for (const e of entries) {
    lines.push(
      [
        escapeCsvCell(e.name),
        escapeCsvCell(e.email),
        escapeCsvCell(e.phone),
        escapeCsvCell(e.company),
        escapeCsvCell(e.role),
        escapeCsvCell(e.use_case),
        escapeCsvCell(e.message),
        escapeCsvCell(e.created_at),
      ].join(",")
    );
  }
  return lines.join("\n");
}

export const SAMPLE_CONTACTS_CSV = `Name,Email,Phone,Company,Role,Use Case,Message
Aarav Sharma,aarav@acme.in,+91 98200 11223,Acme FinServ,Head of Operations,Call Center / Agent Audit,Looking for 100% QA automation for 80 Hindi and English agents.
Priya Nair,priya@verve.co,+91 98111 44556,Verve Tech,VP Sales,Enterprise Meetings,Interested in recording and analyzing B2B sales calls and boardroom meetings.`;
