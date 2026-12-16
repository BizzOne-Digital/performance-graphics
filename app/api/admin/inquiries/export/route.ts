import { getAdmin } from "@/lib/auth/session";
import { inquiryFilter } from "@/lib/data/inquiry-filter";
import { jsonError } from "@/lib/http";
import { Inquiry } from "@/models/Inquiry";

/** Quotes every cell and neutralizes values a spreadsheet would run as a formula. */
const cell = (value: unknown) => {
  const text = String(value ?? "");
  return `"${(/^[=+\-@\t\r]/.test(text) ? `'${text}` : text).replace(/"/g, '""')}"`;
};

export async function GET(request: Request) {
  if (!(await getAdmin())) return jsonError("Sign in to export inquiries.", 401);
  const params = Object.fromEntries(new URL(request.url).searchParams);
  const rows = await Inquiry.find(inquiryFilter(params)).sort({ createdAt: -1 }).limit(10_000).select("-notes -attachment").lean();
  const header = ["Reference", "Received", "Status", "Name", "Company", "Customer type", "Email", "Phone", "Preferred contact", "Service", "Location", "Message"];
  const lines = rows.map((r) =>
    [r.reference, r.createdAt.toISOString(), r.status, r.name, r.company, r.customerType, r.email, r.phone, r.contactMethod, r.serviceTitle, r.location, r.message]
      .map(cell)
      .join(","),
  );
  return new Response(`﻿${[header.map(cell).join(","), ...lines].join("\r\n")}`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="pgink-inquiries-${new Date().toISOString().slice(0, 10)}.csv"`,
      "Cache-Control": "private, no-store",
    },
  });
}
