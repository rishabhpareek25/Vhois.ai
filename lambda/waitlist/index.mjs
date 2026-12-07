import crypto from "crypto";
import nodemailer from "nodemailer";
import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import {
  DeleteCommand,
  DynamoDBDocumentClient,
  GetCommand,
  PutCommand,
  ScanCommand,
  UpdateCommand,
} from "@aws-sdk/lib-dynamodb";

const TABLE = process.env.TABLE_NAME;
const CC_TABLE = process.env.CC_VALIDATION_TABLE_NAME;
const ADMIN_SECRET = process.env.ADMIN_SECRET || "vhois-admin-dev";
const ENC_SECRET = process.env.DATA_ENCRYPTION_KEY || ADMIN_SECRET;
const COUNTER_KEY = "__counter__";
const ENC_PREFIX = "enc:v1:";

const ddb = DynamoDBDocumentClient.from(new DynamoDBClient({}));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type, x-admin-key",
  "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  "Content-Type": "application/json",
  "X-Content-Type-Options": "nosniff",
};

function json(statusCode, body, extraHeaders = {}) {
  return {
    statusCode,
    headers: { ...corsHeaders, ...extraHeaders },
    body: JSON.stringify(body),
  };
}

function deriveKey(secret) {
  return crypto.createHash("sha256").update(String(secret || "vhois-admin-dev")).digest();
}

function verifyAdminKey(provided) {
  if (!provided || !ADMIN_SECRET) return false;
  const a = crypto.createHash("sha256").update(String(provided)).digest();
  const b = crypto.createHash("sha256").update(String(ADMIN_SECRET)).digest();
  return crypto.timingSafeEqual(a, b);
}

function encryptField(plaintext) {
  if (plaintext === null || plaintext === undefined || plaintext === "") return plaintext ?? null;
  const str = String(plaintext);
  if (str.startsWith(ENC_PREFIX)) return str;
  const key = deriveKey(ENC_SECRET);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(str, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${ENC_PREFIX}${iv.toString("base64")}:${tag.toString("base64")}:${encrypted.toString("base64")}`;
}

function decryptField(value) {
  if (value === null || value === undefined || typeof value !== "string") return value ?? null;
  if (!value.startsWith(ENC_PREFIX)) return value;
  try {
    const rest = value.slice(ENC_PREFIX.length);
    const [ivB64, tagB64, dataB64] = rest.split(":");
    if (!ivB64 || !tagB64 || !dataB64) return value;
    const key = deriveKey(ENC_SECRET);
    const decipher = crypto.createDecipheriv("aes-256-gcm", key, Buffer.from(ivB64, "base64"));
    decipher.setAuthTag(Buffer.from(tagB64, "base64"));
    const decrypted = Buffer.concat([
      decipher.update(Buffer.from(dataB64, "base64")),
      decipher.final(),
    ]);
    return decrypted.toString("utf8");
  } catch {
    return "[Encrypted with different key]";
  }
}

function isSmtpConfigured() {
  return Boolean(process.env.SMTP_USERNAME && process.env.SMTP_PASSWORD);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function sendContactEmails(inquiry) {
  if (!isSmtpConfigured()) {
    return { sent: false, reason: "SMTP not configured" };
  }

  const host = process.env.SMTP_HOST || "smtp.titan.email";
  const enableStarttls =
    String(process.env.SMTP_ENABLE_STARTTLS_AUTO || "false").toLowerCase() === "true";
  const port = Number(process.env.SMTP_PORT || (enableStarttls ? 587 : 465));
  const secure = !enableStarttls && port === 465;

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: enableStarttls,
    name: process.env.SMTP_DOMAIN || "vhoisai.in",
    auth: {
      user: process.env.SMTP_USERNAME,
      pass: process.env.SMTP_PASSWORD,
    },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });

  const fromEmail = process.env.SMTP_USERNAME;
  const notifyTo = process.env.SMTP_NOTIFY_TO || fromEmail;

  const adminHtml = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:600px;margin:0 auto;color:#111827;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden;">
      <div style="background:#4f46e5;color:#ffffff;padding:20px 24px;">
        <p style="margin:0;font-size:11px;letter-spacing:0.12em;text-transform:uppercase;opacity:0.85;">New Website Enquiry</p>
        <h2 style="margin:6px 0 0;font-size:20px;">${escapeHtml(inquiry.name)} · ${escapeHtml(inquiry.useCase)}</h2>
      </div>
      <div style="padding:24px;background:#ffffff;">
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          <tr><td style="padding:6px 0;color:#6b7280;width:120px;"><strong>Name</strong></td><td style="padding:6px 0;">${escapeHtml(inquiry.name)}</td></tr>
          <tr><td style="padding:6px 0;color:#6b7280;"><strong>Email</strong></td><td style="padding:6px 0;"><a href="mailto:${escapeHtml(inquiry.email)}" style="color:#4f46e5;">${escapeHtml(inquiry.email)}</a></td></tr>
          ${inquiry.phone ? `<tr><td style="padding:6px 0;color:#6b7280;"><strong>Phone</strong></td><td style="padding:6px 0;">${escapeHtml(inquiry.phone)}</td></tr>` : ""}
          ${inquiry.company ? `<tr><td style="padding:6px 0;color:#6b7280;"><strong>Company</strong></td><td style="padding:6px 0;">${escapeHtml(inquiry.company)}</td></tr>` : ""}
          ${inquiry.role ? `<tr><td style="padding:6px 0;color:#6b7280;"><strong>Role</strong></td><td style="padding:6px 0;">${escapeHtml(inquiry.role)}</td></tr>` : ""}
          <tr><td style="padding:6px 0;color:#6b7280;"><strong>Use Case</strong></td><td style="padding:6px 0;">${escapeHtml(inquiry.useCase)}</td></tr>
        </table>
        <div style="margin-top:16px;padding:14px 16px;background:#f8fafc;border-left:3px solid #4f46e5;border-radius:8px;white-space:pre-wrap;font-size:14px;line-height:1.6;">
          ${escapeHtml(inquiry.message)}
        </div>
        <p style="margin-top:20px;font-size:12px;color:#6b7280;">
          View &amp; manage enquiries: <a href="https://vhoisai.in/admin/contact" style="color:#4f46e5;">https://vhoisai.in/admin/contact</a>
        </p>
      </div>
    </div>
  `;

  const visitorHtml = `
    <div style="font-family:Inter,Arial,sans-serif;max-width:560px;margin:0 auto;color:#111827;border:1px solid #e5e7eb;border-radius:16px;overflow:hidden;">
      <div style="background:#4f46e5;color:#ffffff;padding:20px 24px;">
        <h2 style="margin:0;font-size:19px;">Thanks for reaching out to Vhois AI</h2>
      </div>
      <div style="padding:24px;background:#ffffff;font-size:14px;line-height:1.65;">
        <p style="margin-top:0;">Hi ${escapeHtml(inquiry.name)},</p>
        <p>We received your enquiry regarding <strong>${escapeHtml(inquiry.useCase)}</strong>. Our team is reviewing your message and will respond within 24 hours.</p>
        <p style="color:#6b7280;font-size:13px;margin-top:20px;">Best regards,<br/><strong style="color:#111827;">Vhois AI Team</strong><br/><a href="https://vhoisai.in" style="color:#4f46e5;">vhoisai.in</a> · info@vhoisai.in</p>
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Vhois AI Website" <${fromEmail}>`,
      to: notifyTo,
      replyTo: inquiry.email,
      subject: `[Vhois AI Enquiry] ${inquiry.name}${inquiry.company ? ` (${inquiry.company})` : ""} - ${inquiry.useCase}`,
      text: `New Vhois AI Enquiry\n\nName: ${inquiry.name}\nEmail: ${inquiry.email}\nPhone: ${inquiry.phone || "-"}\nCompany: ${inquiry.company || "-"}\nRole: ${inquiry.role || "-"}\nUse Case: ${inquiry.useCase}\n\nMessage:\n${inquiry.message}\n\nAdmin: https://vhoisai.in/admin/contact`,
      html: adminHtml,
    });

    await transporter
      .sendMail({
        from: `"Vhois AI" <${fromEmail}>`,
        to: inquiry.email,
        replyTo: notifyTo,
        subject: "We received your enquiry | Vhois AI",
        text: `Hi ${inquiry.name},\n\nThanks for reaching out to Vhois AI regarding ${inquiry.useCase}. Our team will get back to you within 24 hours.\n\nBest,\nVhois AI Team\nhttps://vhoisai.in`,
        html: visitorHtml,
      })
      .catch((err) => console.warn("Visitor receipt email failed:", err.message));

    return { sent: true };
  } catch (err) {
    console.error("SMTP send error:", err);
    return { sent: false, reason: err.message };
  }
}

function isContactRow(row) {
  return row.record_type === "contact_inquiry" || String(row.email || "").startsWith("contact-");
}

function routeKey(event) {
  const method = event.requestContext?.http?.method || event.httpMethod || "GET";
  const path = event.rawPath || event.path || "";
  return `${method} ${path.replace(/\/$/, "")}`;
}

async function getCounterTotal() {
  const res = await ddb.send(new GetCommand({ TableName: TABLE, Key: { email: COUNTER_KEY } }));
  return res.Item?.total ?? 0;
}

async function incrementCounter() {
  const res = await ddb.send(
    new UpdateCommand({
      TableName: TABLE,
      Key: { email: COUNTER_KEY },
      UpdateExpression: "SET #t = if_not_exists(#t, :zero) + :one",
      ExpressionAttributeNames: { "#t": "total" },
      ExpressionAttributeValues: { ":zero": 0, ":one": 1 },
      ReturnValues: "UPDATED_NEW",
    })
  );
  return res.Attributes?.total ?? 1;
}

async function getEntryByEmail(email) {
  const res = await ddb.send(new GetCommand({ TableName: TABLE, Key: { email } }));
  const item = res.Item;
  if (!item || item.email === COUNTER_KEY || isContactRow(item)) return null;
  return {
    ...item,
    capabilities:
      typeof item.capabilities === "string"
        ? JSON.parse(item.capabilities)
        : Array.isArray(item.capabilities)
        ? item.capabilities
        : [],
  };
}

async function handlePost(body) {
  const { name, email, role, capabilities, company, useCase, signalStrength, frequencyHz } =
    body || {};

  if (!name?.trim() || !email?.includes("@") || !role || !useCase?.trim()) {
    return json(400, { error: "Missing required fields" });
  }
  if (!Array.isArray(capabilities) || capabilities.length === 0) {
    return json(400, { error: "Select at least one capability" });
  }

  const normalizedEmail = email.toLowerCase().trim();
  const existing = await getEntryByEmail(normalizedEmail);
  if (existing) {
    return json(200, {
      id: existing.id,
      queuePosition: existing.queue_position,
      alreadyRegistered: true,
      message: "Already on the waitlist",
    });
  }

  const total = await getCounterTotal();
  const queuePosition = 2400 + total + Math.floor(Math.random() * 120);
  const id = Date.now();

  await ddb.send(
    new PutCommand({
      TableName: TABLE,
      Item: {
        email: normalizedEmail,
        id,
        name: name.trim(),
        role,
        capabilities: JSON.stringify(capabilities),
        company: company?.trim() || null,
        use_case: useCase.trim(),
        signal_strength: signalStrength ?? 100,
        frequency_hz: frequencyHz ?? 440,
        queue_position: queuePosition,
        created_at: new Date().toISOString(),
      },
      ConditionExpression: "attribute_not_exists(email)",
    })
  );

  await incrementCounter();

  return json(201, {
    id,
    queuePosition,
    message: "Transmission received",
  });
}

async function handleGetEntries(adminKey) {
  if (!verifyAdminKey(adminKey)) {
    return json(401, { error: "Unauthorized" });
  }

  const res = await ddb.send(new ScanCommand({ TableName: TABLE }));
  const entries = (res.Items || [])
    .filter((row) => row.email !== COUNTER_KEY && !isContactRow(row))
    .map((row) => ({
      ...row,
      capabilities:
        typeof row.capabilities === "string"
          ? JSON.parse(row.capabilities)
          : Array.isArray(row.capabilities)
          ? row.capabilities
          : [],
    }))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  return json(200, { entries }, { "Cache-Control": "no-store, private" });
}

async function handleCCValidationPost(body) {
  const {
    name,
    company,
    role,
    phone,
    email,
    city,
    answers,
    pilotReadinessScore,
    auditCoveragePct,
  } = body || {};

  if (
    !name?.trim() ||
    !company?.trim() ||
    !role?.trim() ||
    !phone?.trim() ||
    !email?.includes("@") ||
    !city?.trim() ||
    !answers ||
    typeof answers !== "object"
  ) {
    return json(400, { error: "Missing required fields" });
  }

  const id = `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  await ddb.send(
    new PutCommand({
      TableName: CC_TABLE,
      Item: {
        submission_id: id,
        name: name.trim(),
        company: company.trim(),
        role: role.trim(),
        phone: phone.trim(),
        email: email.toLowerCase().trim(),
        city: city.trim(),
        answers: JSON.stringify(answers),
        pilot_readiness_score: pilotReadinessScore ?? 0,
        audit_coverage_pct: auditCoveragePct ?? 0,
        created_at: new Date().toISOString(),
      },
    })
  );

  return json(201, { id, message: "Validation packet sealed" });
}

async function handleGetCCValidations(adminKey) {
  if (!verifyAdminKey(adminKey)) {
    return json(401, { error: "Unauthorized" });
  }

  const res = await ddb.send(new ScanCommand({ TableName: CC_TABLE }));
  const entries = (res.Items || [])
    .map((row) => ({
      ...row,
      answers: typeof row.answers === "string" ? JSON.parse(row.answers) : row.answers,
    }))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  return json(200, { entries }, { "Cache-Control": "no-store, private" });
}

async function handleGetStats(adminKey) {
  if (!verifyAdminKey(adminKey)) {
    return json(401, { error: "Unauthorized" });
  }

  const res = await ddb.send(new ScanCommand({ TableName: TABLE }));
  const rows = (res.Items || []).filter((row) => row.email !== COUNTER_KEY && !isContactRow(row));
  const today = new Date().toISOString().slice(0, 10);
  const byRoleMap = {};

  for (const row of rows) {
    byRoleMap[row.role] = (byRoleMap[row.role] || 0) + 1;
  }

  return json(
    200,
    {
      total: rows.length,
      today: rows.filter((r) => r.created_at?.startsWith(today)).length,
      byRole: Object.entries(byRoleMap).map(([role, count]) => ({ role, count })),
    },
    { "Cache-Control": "no-store, private" }
  );
}

async function handleContactPost(body) {
  const { name, company, email, phone, role, useCase, message } = body || {};

  if (!name?.trim() || !email?.includes("@") || !useCase?.trim() || !message?.trim()) {
    return json(400, { error: "Missing required fields" });
  }

  const clean = {
    name: name.trim(),
    company: company?.trim() || null,
    email: email.toLowerCase().trim(),
    phone: phone?.trim() || null,
    role: role?.trim() || null,
    useCase: useCase.trim(),
    message: message.trim(),
  };

  const id = `contact-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

  await ddb.send(
    new PutCommand({
      TableName: TABLE,
      Item: {
        email: id,
        id,
        record_type: "contact_inquiry",
        name: clean.name,
        company: clean.company,
        contact_email: encryptField(clean.email),
        phone: clean.phone ? encryptField(clean.phone) : null,
        role: clean.role,
        use_case: clean.useCase,
        message: encryptField(clean.message),
        created_at: new Date().toISOString(),
      },
    })
  );

  const mailResult = await sendContactEmails(clean);

  return json(201, {
    id,
    message: "Message received",
    emailSent: mailResult.sent,
  });
}

async function handleGetContacts(adminKey) {
  if (!verifyAdminKey(adminKey)) {
    return json(401, { error: "Unauthorized" });
  }

  const res = await ddb.send(new ScanCommand({ TableName: TABLE }));
  const entries = (res.Items || [])
    .filter((row) => isContactRow(row))
    .map((row) => ({
      id: String(row.id || row.email),
      name: row.name || "",
      company: row.company || null,
      email: decryptField(row.contact_email || row.email),
      phone: row.phone ? decryptField(row.phone) : null,
      role: row.role || null,
      use_case: row.use_case || "Other",
      message: decryptField(row.message || ""),
      created_at: row.created_at || new Date().toISOString(),
      encrypted: typeof row.contact_email === "string" && row.contact_email.startsWith(ENC_PREFIX),
    }))
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at));

  return json(
    200,
    {
      entries,
      smtpConfigured: isSmtpConfigured(),
      encryption: "AES-256-GCM",
    },
    { "Cache-Control": "no-store, private" }
  );
}

async function handleImportContacts(adminKey, body) {
  if (!verifyAdminKey(adminKey)) {
    return json(401, { error: "Unauthorized" });
  }

  const list = Array.isArray(body?.entries) ? body.entries : [];
  if (list.length === 0) {
    return json(400, { error: "No valid rows to import" });
  }

  let imported = 0;
  let skipped = 0;

  for (const item of list.slice(0, 500)) {
    const name = String(item?.name || "").trim();
    const email = String(item?.email || "").toLowerCase().trim();
    const useCase = String(item?.useCase || item?.use_case || "Other").trim() || "Other";
    const message = String(item?.message || "Imported via CSV").trim() || "Imported via CSV";

    if (!name || !email.includes("@")) {
      skipped++;
      continue;
    }

    const id = `contact-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
    await ddb.send(
      new PutCommand({
        TableName: TABLE,
        Item: {
          email: id,
          id,
          record_type: "contact_inquiry",
          name,
          company: item?.company ? String(item.company).trim() : null,
          contact_email: encryptField(email),
          phone: item?.phone ? encryptField(String(item.phone).trim()) : null,
          role: item?.role ? String(item.role).trim() : null,
          use_case: useCase,
          message: encryptField(message),
          created_at: item?.created_at || new Date().toISOString(),
        },
      })
    );
    imported++;
  }

  return json(
    201,
    { imported, skipped, message: `Imported ${imported} enquiries` },
    { "Cache-Control": "no-store, private" }
  );
}

async function handleDeleteContact(adminKey, body) {
  if (!verifyAdminKey(adminKey)) {
    return json(401, { error: "Unauthorized" });
  }
  const id = String(body?.id || "").trim();
  if (!id) return json(400, { error: "Missing id" });

  await ddb.send(new DeleteCommand({ TableName: TABLE, Key: { email: id } }));
  return json(200, { deleted: true, id }, { "Cache-Control": "no-store, private" });
}

export async function handler(event) {
  if (event.requestContext?.http?.method === "OPTIONS") {
    return { statusCode: 204, headers: corsHeaders, body: "" };
  }

  try {
    const key = routeKey(event);
    const adminKey = event.headers?.["x-admin-key"] || event.headers?.["X-Admin-Key"];
    const body = event.body ? JSON.parse(event.body) : {};

    switch (key) {
      case "GET /api/health":
        return json(200, {
          ok: true,
          service: "vhois-waitlist",
          smtpConfigured: isSmtpConfigured(),
          encryption: "AES-256-GCM",
        });
      case "POST /api/waitlist":
        return handlePost(body);
      case "GET /api/waitlist":
        return handleGetEntries(adminKey);
      case "GET /api/waitlist/stats":
        return handleGetStats(adminKey);
      case "POST /api/cc-validation":
        return handleCCValidationPost(body);
      case "GET /api/cc-validation":
        return handleGetCCValidations(adminKey);
      case "POST /api/contact":
        return handleContactPost(body);
      case "GET /api/contact":
        return handleGetContacts(adminKey);
      case "POST /api/contact/import":
        return handleImportContacts(adminKey, body);
      case "POST /api/contact/delete":
        return handleDeleteContact(adminKey, body);
      default:
        return json(404, { error: "Not found" });
    }
  } catch (err) {
    console.error(err);
    if (err.name === "ConditionalCheckFailedException") {
      const existing = await getEntryByEmail(
        JSON.parse(event.body || "{}").email?.toLowerCase?.()?.trim()
      );
      if (existing) {
        return json(200, {
          id: existing.id,
          queuePosition: existing.queue_position,
          alreadyRegistered: true,
          message: "Already on the waitlist",
        });
      }
    }
    return json(500, { error: "Server error" });
  }
}
