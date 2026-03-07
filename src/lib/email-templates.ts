// Branded email templates for Lunevara

const BRAND = {
  name: "Lunevara",
  color: "#8b5cf6",
  colorDark: "#6d28d9",
  colorLight: "#ede9fe",
  bg: "#050507",
  supportEmail: "support@lunevara.com",
  infoEmail: "info@lunevara.com",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://lunevara.com",
};

function baseLayout(content: string, preheader?: string) {
  return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Lunevara</title>
</head>
<body style="margin:0;padding:0;background-color:#f4f4f7;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
  ${preheader ? `<div style="display:none;max-height:0;overflow:hidden;">${preheader}</div>` : ""}
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f7;">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.06);">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,${BRAND.bg} 0%,#1a1025 100%);padding:32px 40px;text-align:center;">
              <span style="font-size:28px;font-weight:200;color:${BRAND.color};letter-spacing:-0.02em;">L</span>
              <span style="font-size:15px;font-weight:300;color:#a1a1aa;margin-left:8px;letter-spacing:-0.01em;">${BRAND.name}</span>
            </td>
          </tr>
          <!-- Content -->
          <tr>
            <td style="padding:40px;">
              ${content}
            </td>
          </tr>
          <!-- Footer -->
          <tr>
            <td style="background-color:#fafafa;padding:24px 40px;border-top:1px solid #f0f0f0;">
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="font-size:12px;color:#999;line-height:1.6;">
                    <p style="margin:0 0 8px;">Need help? Reply to this email or reach us at <a href="mailto:${BRAND.supportEmail}" style="color:${BRAND.color};text-decoration:none;">${BRAND.supportEmail}</a></p>
                    <p style="margin:0;color:#ccc;">&copy; ${new Date().getFullYear()} ${BRAND.name}. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

function button(text: string, url: string) {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0" style="margin:28px 0;">
      <tr>
        <td style="border-radius:8px;background:linear-gradient(135deg,${BRAND.color},${BRAND.colorDark});">
          <a href="${url}" style="display:inline-block;padding:14px 32px;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:8px;">
            ${text}
          </a>
        </td>
      </tr>
    </table>`;
}

// ========== ORDER CONFIRMATION ==========
export function orderConfirmationEmail(data: {
  customerName?: string;
  productTitle: string;
  amount: number;
  downloadUrl: string;
}) {
  const greeting = data.customerName ? `Hi ${data.customerName},` : "Hi there,";
  const content = `
    <h1 style="font-size:22px;font-weight:600;color:#1a1a2e;margin:0 0 8px;">Your order is confirmed!</h1>
    <p style="font-size:14px;color:#71717a;margin:0 0 24px;">Thank you for choosing ${BRAND.name}.</p>

    <p style="font-size:15px;color:#3f3f46;line-height:1.7;">${greeting}</p>
    <p style="font-size:15px;color:#3f3f46;line-height:1.7;">
      Great news — your purchase of <strong style="color:#1a1a2e;">${data.productTitle}</strong> is complete.
      Your product is ready to download right now.
    </p>

    <!-- Order Summary Box -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.colorLight};border-radius:12px;margin:24px 0;">
      <tr>
        <td style="padding:20px 24px;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr>
              <td style="font-size:13px;color:#71717a;padding-bottom:8px;">Product</td>
              <td align="right" style="font-size:13px;color:#71717a;padding-bottom:8px;">Amount</td>
            </tr>
            <tr>
              <td style="font-size:15px;font-weight:600;color:#1a1a2e;">${data.productTitle}</td>
              <td align="right" style="font-size:15px;font-weight:600;color:${BRAND.color};">$${data.amount.toFixed(2)}</td>
            </tr>
          </table>
        </td>
      </tr>
    </table>

    ${button("Download Your Product", data.downloadUrl)}

    <p style="font-size:13px;color:#a1a1aa;line-height:1.6;">
      This download link is valid for 30 days and allows up to 5 downloads.
      Save your file somewhere safe once downloaded.
    </p>

    <hr style="border:none;border-top:1px solid #f0f0f0;margin:28px 0;" />

    <p style="font-size:14px;color:#71717a;line-height:1.7;">
      We hope you love it. If you have any questions or need assistance,
      just reply to this email or contact us at
      <a href="mailto:${BRAND.supportEmail}" style="color:${BRAND.color};text-decoration:none;">${BRAND.supportEmail}</a>.
    </p>

    <p style="font-size:14px;color:#3f3f46;margin-top:20px;">
      Cheers,<br />
      <strong>The ${BRAND.name} Team</strong>
    </p>
  `;

  return {
    subject: `Order confirmed — ${data.productTitle}`,
    html: baseLayout(content, `Your order for ${data.productTitle} is confirmed. Download your product now.`),
  };
}

// ========== FEEDBACK THANK YOU ==========
export function feedbackThankYouEmail(data: {
  name: string;
  feedbackType: string;
  ticketId: string;
}) {
  const content = `
    <h1 style="font-size:22px;font-weight:600;color:#1a1a2e;margin:0 0 8px;">We got your feedback!</h1>
    <p style="font-size:14px;color:#71717a;margin:0 0 24px;">Your voice matters to us more than you know.</p>

    <p style="font-size:15px;color:#3f3f46;line-height:1.7;">Hey ${data.name},</p>
    <p style="font-size:15px;color:#3f3f46;line-height:1.7;">
      Thank you so much for taking the time to share your thoughts with us.
      Every piece of feedback helps us build a better experience for you and everyone in the ${BRAND.name} community.
    </p>

    <!-- Ticket Info Box -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${BRAND.colorLight};border-radius:12px;margin:24px 0;">
      <tr>
        <td style="padding:20px 24px;">
          <p style="font-size:12px;color:#71717a;margin:0 0 4px;text-transform:uppercase;letter-spacing:0.05em;">Ticket Reference</p>
          <p style="font-size:16px;font-weight:600;color:${BRAND.color};margin:0 0 12px;font-family:monospace;">#${data.ticketId.slice(-8).toUpperCase()}</p>
          <p style="font-size:12px;color:#71717a;margin:0 0 4px;text-transform:uppercase;letter-spacing:0.05em;">Category</p>
          <p style="font-size:14px;font-weight:500;color:#1a1a2e;margin:0;text-transform:capitalize;">${data.feedbackType.replace(/_/g, " ")}</p>
        </td>
      </tr>
    </table>

    <p style="font-size:15px;color:#3f3f46;line-height:1.7;">
      We review every submission personally. If your feedback needs a response,
      we'll get back to you as quickly as we can — usually within 24 hours.
    </p>

    <hr style="border:none;border-top:1px solid #f0f0f0;margin:28px 0;" />

    <p style="font-size:14px;color:#71717a;line-height:1.7;">
      In the meantime, feel free to explore our latest products or read our journal
      for tips on AI, business, and marketing.
    </p>

    ${button("Visit Lunevara", BRAND.url)}

    <p style="font-size:14px;color:#3f3f46;margin-top:20px;">
      With gratitude,<br />
      <strong>The ${BRAND.name} Team</strong>
    </p>
  `;

  return {
    subject: `We received your feedback — thank you, ${data.name}!`,
    html: baseLayout(content, `Thank you for your feedback! We've created ticket #${data.ticketId.slice(-8).toUpperCase()} for tracking.`),
  };
}

// ========== ADMIN FEEDBACK NOTIFICATION ==========
export function feedbackAdminNotificationEmail(data: {
  name: string;
  email: string;
  type: string;
  message: string;
  page?: string;
  ticketId: string;
}) {
  const content = `
    <h1 style="font-size:22px;font-weight:600;color:#1a1a2e;margin:0 0 8px;">New Feedback Received</h1>
    <p style="font-size:14px;color:#71717a;margin:0 0 24px;">A visitor just submitted feedback on ${BRAND.name}.</p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f9fafb;border:1px solid #e5e7eb;border-radius:12px;margin:16px 0;">
      <tr>
        <td style="padding:20px 24px;">
          <table width="100%" cellpadding="0" cellspacing="0">
            <tr><td style="font-size:12px;color:#71717a;padding-bottom:2px;">Ticket ID</td></tr>
            <tr><td style="font-size:14px;font-weight:600;color:${BRAND.color};padding-bottom:12px;font-family:monospace;">#${data.ticketId.slice(-8).toUpperCase()}</td></tr>
            <tr><td style="font-size:12px;color:#71717a;padding-bottom:2px;">From</td></tr>
            <tr><td style="font-size:14px;color:#1a1a2e;padding-bottom:12px;">${data.name} (${data.email})</td></tr>
            <tr><td style="font-size:12px;color:#71717a;padding-bottom:2px;">Category</td></tr>
            <tr><td style="font-size:14px;color:#1a1a2e;padding-bottom:12px;text-transform:capitalize;">${data.type.replace(/_/g, " ")}</td></tr>
            ${data.page ? `<tr><td style="font-size:12px;color:#71717a;padding-bottom:2px;">Page</td></tr><tr><td style="font-size:14px;color:#1a1a2e;padding-bottom:12px;">${data.page}</td></tr>` : ""}
            <tr><td style="font-size:12px;color:#71717a;padding-bottom:2px;">Message</td></tr>
            <tr><td style="font-size:14px;color:#1a1a2e;line-height:1.6;background:#fff;padding:12px;border-radius:8px;border:1px solid #e5e7eb;">${data.message.replace(/\n/g, "<br/>")}</td></tr>
          </table>
        </td>
      </tr>
    </table>

    ${button("View in Admin Panel", `${BRAND.url}/admin/feedback`)}
  `;

  return {
    subject: `[Feedback] ${data.type.replace(/_/g, " ")} from ${data.name}`,
    html: baseLayout(content),
  };
}

// ========== FEEDBACK REPLY ==========
export function feedbackReplyEmail(data: {
  name: string;
  originalMessage: string;
  reply: string;
  ticketId: string;
}) {
  const content = `
    <h1 style="font-size:22px;font-weight:600;color:#1a1a2e;margin:0 0 8px;">We've responded to your feedback</h1>
    <p style="font-size:14px;color:#71717a;margin:0 0 24px;">Ticket #${data.ticketId.slice(-8).toUpperCase()}</p>

    <p style="font-size:15px;color:#3f3f46;line-height:1.7;">Hi ${data.name},</p>
    <p style="font-size:15px;color:#3f3f46;line-height:1.7;">
      Thank you for reaching out. Here's our response to your feedback:
    </p>

    <!-- Reply Box -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-left:3px solid ${BRAND.color};margin:24px 0;">
      <tr>
        <td style="padding:16px 20px;background:${BRAND.colorLight};border-radius:0 12px 12px 0;">
          <p style="font-size:14px;color:#3f3f46;line-height:1.7;margin:0;">${data.reply.replace(/\n/g, "<br/>")}</p>
        </td>
      </tr>
    </table>

    <!-- Original Message -->
    <p style="font-size:12px;color:#a1a1aa;margin-top:24px;text-transform:uppercase;letter-spacing:0.05em;">Your original message</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:8px 0;">
      <tr>
        <td style="padding:12px 16px;background:#f9fafb;border-radius:8px;border:1px solid #e5e7eb;">
          <p style="font-size:13px;color:#71717a;line-height:1.6;margin:0;">${data.originalMessage.replace(/\n/g, "<br/>")}</p>
        </td>
      </tr>
    </table>

    <hr style="border:none;border-top:1px solid #f0f0f0;margin:28px 0;" />

    <p style="font-size:14px;color:#71717a;line-height:1.7;">
      If you need further assistance, simply reply to this email and we'll be happy to help.
    </p>

    <p style="font-size:14px;color:#3f3f46;margin-top:20px;">
      Warmly,<br />
      <strong>The ${BRAND.name} Team</strong>
    </p>
  `;

  return {
    subject: `Re: Your feedback — Ticket #${data.ticketId.slice(-8).toUpperCase()}`,
    html: baseLayout(content, `We've responded to your feedback. Check our reply inside.`),
  };
}
