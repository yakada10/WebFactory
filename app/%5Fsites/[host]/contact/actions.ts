"use server";

import { prisma } from "@/lib/db";
import {
  getHostKeyFromRequest,
  getTenantIdFromRequestHost,
} from "@/lib/tenant-context";
import { headers } from "next/headers";
import { sendLeadNotificationEmail } from "@/lib/email";

export type ContactActionState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: {
    name?: string;
    email?: string;
  };
};

export async function submitTenantLead(
  _prevState: ContactActionState,
  formData: FormData
): Promise<ContactActionState> {
  // Honeypot: bots fill hidden fields
  const botField = String(formData.get("company") ?? "").trim();
  if (botField) {
    return { status: "success", message: "Thanks! Your message was sent." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  const fieldErrors: ContactActionState["fieldErrors"] = {};
  if (!name) fieldErrors.name = "Name is required.";
  if (!email || !email.includes("@"))
    fieldErrors.email = "Valid email is required.";

  if (fieldErrors.name || fieldErrors.email) {
    return {
      status: "error",
      message: "Please fix the fields below.",
      fieldErrors,
    };
  }

  const tenantId = await getTenantIdFromRequestHost();
  if (!tenantId) {
    return { status: "error", message: "Unknown tenant host. Please try again." };
  }

  const hostKey = await getHostKeyFromRequest();
  const h = await headers();

  const userAgent = h.get("user-agent") ?? undefined;
  const ip =
    h.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    h.get("x-real-ip") ??
    undefined;

  // Save lead
  const lead = await prisma.tenantLead.create({
    data: {
      tenantId,
      name,
      email,
      phone: phone || null,
      message: message || null,
      sourcePath: "/contact",
      userAgent,
      ip: ip || null,
    },
    include: {
      tenant: {
        select: { name: true, slug: true },
      },
    },
  });

  // Email notify (dev-safe)
  const to = process.env.LEADS_NOTIFY_EMAIL;
  const from = process.env.LEADS_FROM_EMAIL;

  // Build nicer URLs for the email
  const forwardedHost = h.get("x-forwarded-host") ?? h.get("host") ?? "";
  const forwardedProto = h.get("x-forwarded-proto") ?? "http";

  // forwardedHost usually includes :3000 in dev, which is what we want
  const publicContactUrl = `${forwardedProto}://${forwardedHost}/contact`;
  const directTenantContactUrl = `${forwardedProto}://${forwardedHost}/_sites/${hostKey}/contact`;

  if (to && from) {
    const subject = `New Siteovo lead: ${lead.tenant.name} (${hostKey})`;

    const textBody =
      `New lead received\n\n` +
      `Tenant: ${lead.tenant.name} (${lead.tenant.slug})\n` +
      `Host: ${hostKey}\n\n` +
      `Contact page (pretty): ${publicContactUrl}\n` +
      `Contact page (fallback): ${directTenantContactUrl}\n\n` +
      `Name: ${lead.name}\n` +
      `Email: ${lead.email}\n` +
      (lead.phone ? `Phone: ${lead.phone}\n` : "") +
      (lead.message ? `\nMessage:\n${lead.message}\n` : "") +
      `\nLead ID: ${lead.id}\n`;

    await sendLeadNotificationEmail({ to, from, subject, textBody });
  } else {
    console.log("📧 (DEV) LEADS_NOTIFY_EMAIL or LEADS_FROM_EMAIL missing");
  }

  return {
    status: "success",
    message: "✅ Message sent! We’ll get back to you shortly.",
  };
}