import { INQUIRY_STATUSES, type InquiryStatus } from "@/lib/config";

type Params = { q?: string | string[]; service?: string | string[]; status?: string | string[] };
const str = (v?: string | string[]) => (typeof v === "string" ? v.trim().slice(0, 100) : "");

/** One filter for the list and the CSV export, so both always match. */
export function inquiryFilter(params: Params) {
  const filter: Record<string, unknown> = {};
  const q = str(params.q);
  if (q) {
    const rx = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
    filter.$or = ["name", "email", "company", "phone", "location", "reference"].map((field) => ({ [field]: rx }));
  }
  const status = str(params.status);
  if (INQUIRY_STATUSES.includes(status as InquiryStatus)) filter.status = status;
  const service = str(params.service);
  if (/^[a-z0-9-]+$/.test(service)) filter.serviceSlug = service;
  return filter;
}
