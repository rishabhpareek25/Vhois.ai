import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { dirname, join } from "path";
import { fileURLToPath } from "url";
import {
  insertEntry,
  getAllEntries,
  getStats,
  getEntryByEmail,
  insertCCValidation,
  getAllCCValidations,
  insertContactInquiry,
  getAllContactInquiries,
  deleteContactInquiry,
} from "./db.js";
import {
  decryptField,
  encryptField,
  isSmtpConfigured,
  sendContactEmails,
  verifyAdminKey,
} from "./cryptoAndMail.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
// Load root .env first, then optional server/.env
dotenv.config({ path: join(__dirname, "..", ".env") });
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;
const ADMIN_SECRET = process.env.ADMIN_SECRET || "vhois-admin-dev";
const ENC_SECRET = process.env.DATA_ENCRYPTION_KEY || ADMIN_SECRET;

const corsOptions = {
  origin(origin, callback) {
    if (!origin) return callback(null, true);
    const allowed =
      /^https?:\/\/localhost(:\d+)?$/.test(origin) ||
      /^https:\/\/[\w-]+\.ngrok-free\.dev$/.test(origin) ||
      /^https:\/\/[\w.-]+\.amplifyapp\.com$/.test(origin) ||
      origin === "https://vhoisai.in" ||
      origin === "https://www.vhoisai.in" ||
      origin === "https://plunging-backing-margarita.ngrok-free.dev";
    callback(null, allowed);
  },
  credentials: true,
};
app.use(cors(corsOptions));
app.use(express.json({ limit: "2mb" }));

app.use((_req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});

function requireAdmin(req, res, next) {
  const key = req.headers["x-admin-key"];
  if (!verifyAdminKey(key, ADMIN_SECRET)) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  res.setHeader("Cache-Control", "no-store, private");
  next();
}

app.get("/api/health", (_req, res) => {
  res.json({
    ok: true,
    service: "vhois-waitlist",
    smtpConfigured: isSmtpConfigured(),
    encryption: "AES-256-GCM",
  });
});

app.post("/api/waitlist", (req, res) => {
  try {
    const { name, email, role, capabilities, company, useCase, signalStrength, frequencyHz } =
      req.body;

    if (!name?.trim() || !email?.includes("@") || !role || !useCase?.trim()) {
      return res.status(400).json({ error: "Missing required fields" });
    }
    if (!Array.isArray(capabilities) || capabilities.length === 0) {
      return res.status(400).json({ error: "Select at least one capability" });
    }

    const existing = getEntryByEmail(email.toLowerCase().trim());
    if (existing) {
      return res.json({
        id: existing.id,
        queuePosition: existing.queue_position,
        alreadyRegistered: true,
        message: "Already on the waitlist",
      });
    }

    const total = getStats().total;
    const queuePosition = 2400 + total + Math.floor(Math.random() * 120);

    const result = insertEntry({
      name: name.trim(),
      email: email.toLowerCase().trim(),
      role,
      capabilities: JSON.stringify(capabilities),
      company: company?.trim() || null,
      use_case: useCase.trim(),
      signal_strength: signalStrength ?? 100,
      frequency_hz: frequencyHz ?? 440,
      queue_position: queuePosition,
    });

    res.status(201).json({
      id: result.lastInsertRowid,
      queuePosition,
      message: "Transmission received",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/api/waitlist", requireAdmin, (_req, res) => {
  res.json({ entries: getAllEntries() });
});

app.get("/api/waitlist/stats", requireAdmin, (_req, res) => {
  res.json(getStats());
});

app.post("/api/cc-validation", (req, res) => {
  try {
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
    } = req.body;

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
      return res.status(400).json({ error: "Missing required fields" });
    }

    const result = insertCCValidation({
      name: name.trim(),
      company: company.trim(),
      role: role.trim(),
      phone: phone.trim(),
      email: email.toLowerCase().trim(),
      city: city.trim(),
      answers: JSON.stringify(answers),
      pilot_readiness_score: pilotReadinessScore ?? 0,
      audit_coverage_pct: auditCoveragePct ?? 0,
    });

    res.status(201).json({
      id: String(result.lastInsertRowid),
      message: "Validation packet sealed",
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/api/cc-validation", requireAdmin, (_req, res) => {
  res.json({ entries: getAllCCValidations() });
});

app.post("/api/contact", async (req, res) => {
  try {
    const { name, company, email, phone, role, useCase, message } = req.body;

    if (!name?.trim() || !email?.includes("@") || !useCase?.trim() || !message?.trim()) {
      return res.status(400).json({ error: "Missing required fields" });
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

    const result = insertContactInquiry({
      name: clean.name,
      company: clean.company,
      email: encryptField(clean.email, ENC_SECRET),
      phone: clean.phone ? encryptField(clean.phone, ENC_SECRET) : null,
      role: clean.role,
      use_case: clean.useCase,
      message: encryptField(clean.message, ENC_SECRET),
    });

    const mailResult = await sendContactEmails(clean);

    res.status(201).json({
      id: String(result.lastInsertRowid),
      message: "Message received",
      emailSent: mailResult.sent,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/api/contact", requireAdmin, (_req, res) => {
  const rows = getAllContactInquiries().map((row) => ({
    id: String(row.id),
    name: row.name,
    company: row.company || null,
    email: decryptField(row.email, ENC_SECRET),
    phone: row.phone ? decryptField(row.phone, ENC_SECRET) : null,
    role: row.role || null,
    use_case: row.use_case,
    message: decryptField(row.message, ENC_SECRET),
    created_at: row.created_at,
    encrypted: typeof row.email === "string" && row.email.startsWith("enc:v1:"),
  }));
  res.json({
    entries: rows,
    smtpConfigured: isSmtpConfigured(),
    encryption: "AES-256-GCM",
  });
});

app.post("/api/contact/import", requireAdmin, (req, res) => {
  try {
    const list = Array.isArray(req.body?.entries) ? req.body.entries : [];
    if (list.length === 0) {
      return res.status(400).json({ error: "No valid rows to import" });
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

      insertContactInquiry({
        name,
        company: item?.company ? String(item.company).trim() : null,
        email: encryptField(email, ENC_SECRET),
        phone: item?.phone ? encryptField(String(item.phone).trim(), ENC_SECRET) : null,
        role: item?.role ? String(item.role).trim() : null,
        use_case: useCase,
        message: encryptField(message, ENC_SECRET),
      });
      imported++;
    }

    res.status(201).json({
      imported,
      skipped,
      message: `Imported ${imported} enquiries`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "CSV import failed" });
  }
});

app.post("/api/contact/delete", requireAdmin, (req, res) => {
  try {
    const id = req.body?.id;
    if (!id) return res.status(400).json({ error: "Missing id" });
    deleteContactInquiry(id);
    res.json({ deleted: true, id: String(id) });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Delete failed" });
  }
});

app.listen(PORT, () => {
  console.log(
    `Waitlist & Contact API running → http://localhost:${PORT} (SMTP: ${
      isSmtpConfigured() ? "configured" : "off"
    }, Encryption: AES-256-GCM)`
  );
});
