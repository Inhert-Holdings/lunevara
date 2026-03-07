import nodemailer from "nodemailer";

// Two SMTP transporter configs for different email addresses
function createTransporter(user: string, pass: string) {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.livemail.co.uk",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: { user, pass },
  });
}

export function getSupportTransporter() {
  return createTransporter(
    process.env.SMTP_SUPPORT_USER || "support@lunevara.com",
    process.env.SMTP_SUPPORT_PASS || process.env.SMTP_PASS || ""
  );
}

export function getInfoTransporter() {
  return createTransporter(
    process.env.SMTP_INFO_USER || "info@lunevara.com",
    process.env.SMTP_INFO_PASS || process.env.SMTP_PASS || ""
  );
}

// Legacy default transporter (backwards compat)
export function getTransporter() {
  return createTransporter(
    process.env.SMTP_USER || "info@lunevara.com",
    process.env.SMTP_PASS || ""
  );
}

type SendEmailOptions = {
  to: string;
  subject: string;
  html: string;
  from?: "support" | "info";
  replyTo?: string;
};

export async function sendEmail({ to, subject, html, from = "info", replyTo }: SendEmailOptions) {
  const isSupport = from === "support";
  const transporter = isSupport ? getSupportTransporter() : getInfoTransporter();
  const fromAddress = isSupport
    ? `"Lunevara Support" <${process.env.SMTP_SUPPORT_USER || "support@lunevara.com"}>`
    : `"Lunevara" <${process.env.SMTP_INFO_USER || "info@lunevara.com"}>`;

  return transporter.sendMail({
    from: fromAddress,
    to,
    subject,
    html,
    replyTo: replyTo || (isSupport ? "support@lunevara.com" : "support@lunevara.com"),
  });
}
