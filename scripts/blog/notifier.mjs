import nodemailer from "nodemailer";

/**
 * Sends daily batch completion or failure/review notifications via SMTP or webhook.
 * Never throws unhandled errors so notification outages do not corrupt published state.
 */
export async function sendBatchNotification(report) {
  const subjectPrefix =
    report.status === "completed"
      ? `[Blog Published ${report.batchDateLA}]`
      : `[Blog Alert: ${report.status.toUpperCase()} ${report.batchDateLA}]`;

  const subject = `${subjectPrefix} ${report.publishedCount}/${report.targetCount} articles (${report.mode})`;

  const lines = [
    `Ultra Pro One Automated Medical Insurance Blog — Daily Batch Report`,
    `Date (America/Los_Angeles): ${report.batchDateLA} (${report.dayOfWeekLA})`,
    `Mode: ${report.mode}`,
    `Status: ${report.status}`,
    `Published: ${report.publishedCount} / ${report.targetCount}`,
    `Held for Human Review: ${report.heldForReviewCount}`,
    `Failed Validation: ${report.failedCount}`,
    `Sitemap Updated: ${report.sitemapUpdated ? "Yes" : "No"}`,
    ``,
    `Articles:`,
    ...(report.articles || []).map(
      (a, idx) =>
        `  ${idx + 1}. [${a.status}] (${a.qualityScore}/100, ${a.wordCount} words) ${a.title}${
          a.url ? ` — ${a.url}` : ""
        }${a.reasons?.length ? ` | Notes: ${a.reasons.join("; ")}` : ""}`
    ),
    ...(report.notes?.length ? ["", "Run Notes:", ...report.notes.map((n) => `  - ${n}`)] : []),
  ];

  const textBody = lines.join("\n");
  const results = { emailSent: false, webhookSent: false };

  // 1. Optional Webhook (Slack / Discord / Teams / Zapier)
  if (process.env.NOTIFICATION_WEBHOOK_URL) {
    try {
      const res = await fetch(process.env.NOTIFICATION_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `${subject}\n\n${textBody}`,
          report,
        }),
      });
      results.webhookSent = res.ok;
    } catch (err) {
      console.warn("[notifier] Webhook delivery failed:", err.message);
    }
  }

  // 2. Optional SMTP Email (reuses existing site SMTP env vars)
  if (
    process.env.SMTP_HOST &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS &&
    process.env.OWNER_EMAIL
  ) {
    try {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      await transporter.sendMail({
        from: `"Ultra Pro One Blog Automation" <${process.env.SMTP_USER}>`,
        to: process.env.OWNER_EMAIL,
        subject,
        text: textBody,
      });
      results.emailSent = true;
    } catch (err) {
      console.warn("[notifier] SMTP email delivery failed:", err.message);
    }
  }

  return results;
}
