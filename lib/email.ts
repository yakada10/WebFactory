import { ServerClient } from "postmark";

type LeadEmailPayload = {
  to: string;
  from: string;
  subject: string;
  textBody: string;
};

function hasPostmarkConfigured() {
  return Boolean(process.env.POSTMARK_SERVER_TOKEN);
}

export async function sendLeadNotificationEmail(payload: LeadEmailPayload) {
  // Dev-safe: if not configured, just log
  if (!hasPostmarkConfigured()) {
    console.log("📧 (DEV) Email not sent - POSTMARK_SERVER_TOKEN missing", payload);
    return;
  }

  const client = new ServerClient(process.env.POSTMARK_SERVER_TOKEN!);
  await client.sendEmail({
    To: payload.to,
    From: payload.from,
    Subject: payload.subject,
    TextBody: payload.textBody,
  });
}