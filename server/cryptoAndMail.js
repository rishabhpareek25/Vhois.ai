import crypto from "crypto";
import nodemailer from "nodemailer";

const ENC_PREFIX = "enc:v1:";

function deriveKey(secret) {
  return crypto.createHash("sha256").update(String(secret || "vhois-admin-dev")).digest();
}

export function verifyAdminKey(provided, expected) {
  if (!provided || !expected) return false;
  const a = crypto.createHash("sha256").update(String(provided)).digest();
  const b = crypto.createHash("sha256").update(String(expected)).digest();
  return crypto.timingSafeEqual(a, b);
}

export function encryptField(plaintext, secret) {
  if (plaintext === null || plaintext === undefined || plaintext === "") return plaintext ?? null;
  const str = String(plaintext);
  if (str.startsWith(ENC_PREFIX)) return str;
  const key = deriveKey(secret);
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  const encrypted = Buffer.concat([cipher.update(str, "utf8"), cipher.final()]);
  const tag = cipher.getAuthTag();
  return `${ENC_PREFIX}${iv.toString("base64")}:${tag.toString("base64")}:${encrypted.toString("base64")}`;
}

export function decryptField(value, secret) {
  if (value === null || value === undefined || typeof value !== "string") return value ?? null;
  if (!value.startsWith(ENC_PREFIX)) return value;
  try {
    const rest = value.slice(ENC_PREFIX.length);
    const [ivB64, tagB64, dataB64] = rest.split(":");
    if (!ivB64 || !tagB64 || !dataB64) return value;
    const key = deriveKey(secret);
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

export function isSmtpConfigured(env = process.env) {
  return Boolean(env.SMTP_USERNAME && env.SMTP_PASSWORD);
}

function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function createTransporter(env = process.env) {
  const host = env.SMTP_HOST || "smtp.titan.email";
  const enableStarttls = String(env.SMTP_ENABLE_STARTTLS_AUTO || "false").toLowerCase() === "true";
  const port = Number(env.SMTP_PORT || (enableStarttls ? 587 : 465));
  const secure = !enableStarttls && port === 465;

  return nodemailer.createTransport({
    host,
    port,
    secure,
    requireTLS: enableStarttls,
    name: env.SMTP_DOMAIN || "vhoisai.in",
    auth: {
      user: env.SMTP_USERNAME,
      pass: env.SMTP_PASSWORD,
    },
    connectionTimeout: 8000,
    greetingTimeout: 8000,
    socketTimeout: 10000,
  });
}

export async function sendContactEmails(inquiry, env = process.env) {
  if (!isSmtpConfigured(env)) {
    return { sent: false, reason: "SMTP not configured" };
  }

  const transporter = createTransporter(env);
  const fromEmail = env.SMTP_USERNAME;
  const notifyTo = env.SMTP_NOTIFY_TO || fromEmail;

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
          View & manage all enquiries: <a href="https://vhoisai.in/admin/contact" style="color:#4f46e5;">https://vhoisai.in/admin/contact</a>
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

    // Send confirmation receipt to visitor (best-effort)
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
    console.error("SMTP notification error:", err);
    return { sent: false, reason: err.message };
  }
}
