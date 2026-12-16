import "server-only";
import nodemailer, { type Transporter } from "nodemailer";
import { SITE_URL } from "@/lib/config";
import { settingsDefaults } from "@/lib/content/defaults";
import { Inquiry, type InquiryDoc } from "@/models/Inquiry";
import { SiteSettings } from "@/models/SiteSettings";
import { emailLayout } from "./templates";

export type SendResult = "sent" | "failed" | "not_configured";

export const isEmailConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASSWORD && process.env.SMTP_FROM);

let transporter: Transporter | undefined;

const oneLine = (v: string) => v.replace(/[\r\n]+/g, " ").slice(0, 180);

async function send(mail: { to: string; subject: string; html: string; text: string; replyTo?: string }): Promise<SendResult> {
  if (!isEmailConfigured()) return "not_configured";
  try {
    const port = Number(process.env.SMTP_PORT || 587);
    transporter ??= nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASSWORD },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    const info = await transporter.sendMail({ ...mail, subject: oneLine(mail.subject), from: process.env.SMTP_FROM });
    return info.rejected?.length ? "failed" : "sent";
  } catch (error) {
    console.error("[email] Delivery failed:", (error as Error).message);
    return "failed";
  }
}

async function emailSettings() {
  const doc = await SiteSettings.findOne({ key: "site" }).select("values").lean();
  const values = { ...settingsDefaults, ...(doc?.values as Partial<typeof settingsDefaults> | undefined) };
  return { ...values, to: values.notificationEmail || process.env.CONTACT_EMAIL || values.email };
}

/** Sends the business notification and records what really happened on the inquiry. */
export async function notifyInquiry(id: string, inquiry: InquiryDoc) {
  const settings = await emailSettings();
  const result = await send({
    to: settings.to,
    replyTo: inquiry.email,
    subject: `New quote request: ${inquiry.serviceTitle} (${inquiry.reference})`,
    ...emailLayout({
      heading: "New quote request",
      intro: `${inquiry.name} sent a request through the website.`,
      rows: [
        ["Reference", inquiry.reference],
        ["Name", inquiry.name],
        ["Company", inquiry.company ?? ""],
        ["Customer type", inquiry.customerType],
        ["Email", inquiry.email],
        ["Phone", inquiry.phone],
        ["Preferred contact", inquiry.contactMethod],
        ["Service", inquiry.serviceTitle],
        ["Location", inquiry.location],
        ["Reference image", inquiry.attachment ? "Attached. View it in the dashboard." : ""],
      ],
      body: inquiry.message,
      action: { label: "Open in dashboard", url: `${SITE_URL}/admin/inquiries/${id}` },
    }),
  });
  await Inquiry.updateOne({ _id: id }, { notification: result });

  if (settings.sendAcknowledgement && result === "sent") {
    // Contains no visitor-written text, so the form cannot be used to send spam.
    await send({
      to: inquiry.email,
      replyTo: settings.email,
      subject: `We received your request (${inquiry.reference})`,
      ...emailLayout({
        heading: "Thank you for contacting us",
        intro: "We have received your quote request and will review the details. We will contact you using your preferred method.",
        rows: [["Reference", inquiry.reference], ["Phone", settings.phone], ["Email", settings.email]],
      }),
    });
  }
}

export async function notifyReview(review: { name: string; company: string; content: string; rating: number | null }) {
  const settings = await emailSettings();
  await send({
    to: settings.to,
    subject: "New review waiting for approval",
    ...emailLayout({
      heading: "New review submitted",
      intro: "A review was submitted on the website. It will not appear publicly until you approve it.",
      rows: [["Name", review.name], ["Company", review.company], ["Rating", review.rating ? `${review.rating} out of 5` : "Not given"]],
      body: review.content,
      action: { label: "Review and approve", url: `${SITE_URL}/admin/testimonials?status=pending` },
    }),
  });
}
