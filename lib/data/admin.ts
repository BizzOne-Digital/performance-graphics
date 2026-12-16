import "server-only";
import { isValidObjectId } from "mongoose";
import { requireAdmin } from "@/lib/auth/session";
import { REVIEW_STATUSES, type InquiryStatus, type ReviewStatus } from "@/lib/config";
import { pageDefaults, seoDefaults, settingsDefaults, type PageSlug } from "@/lib/content/defaults";
import type { Values } from "@/lib/content/fields";
import { GalleryItem } from "@/models/GalleryItem";
import { Inquiry } from "@/models/Inquiry";
import { Page } from "@/models/Page";
import { Service } from "@/models/Service";
import { SiteSettings } from "@/models/SiteSettings";
import { Testimonial } from "@/models/Testimonial";
import { inquiryFilter } from "./inquiry-filter";
import { mergeContent } from "./public";

/** Uncached admin reads. Each one checks authorization itself. */
export const PER_PAGE = 20;

/** Turns Mongo documents into plain data that can cross to client components. */
const plain = <T>(value: unknown): T => JSON.parse(JSON.stringify(value)) as T;

export async function getDashboard() {
  await requireAdmin();
  const [services, gallery, inquiries, newInquiries, published, pending, recent] = await Promise.all([
    Service.estimatedDocumentCount(),
    GalleryItem.estimatedDocumentCount(),
    Inquiry.estimatedDocumentCount(),
    Inquiry.countDocuments({ status: "New" }),
    Testimonial.countDocuments({ status: "approved" }),
    Testimonial.countDocuments({ status: "pending" }),
    Inquiry.find().sort({ createdAt: -1 }).limit(6).select("reference name serviceTitle status createdAt").lean(),
  ]);
  return { services, gallery, inquiries, newInquiries, published, pending, recent: plain<InquiryRow[]>(recent) };
}

export type InquiryRow = {
  _id: string; reference: string; name: string; company: string; email: string; phone: string;
  serviceTitle: string; location: string; status: InquiryStatus; createdAt: string;
};

export async function listInquiries(params: Record<string, string | string[] | undefined>) {
  await requireAdmin();
  const filter = inquiryFilter(params);
  const page = Math.max(1, Number(params.page) || 1);
  const [rows, total, services] = await Promise.all([
    Inquiry.find(filter).sort({ createdAt: -1 }).skip((page - 1) * PER_PAGE).limit(PER_PAGE)
      .select("reference name company email phone serviceTitle location status createdAt").lean(),
    Inquiry.countDocuments(filter),
    Service.find().sort({ order: 1 }).select("-_id slug title").lean(),
  ]);
  return { rows: plain<InquiryRow[]>(rows), total, page, pages: Math.ceil(total / PER_PAGE), services };
}

export type InquiryDetail = InquiryRow & {
  customerType: string; contactMethod: string; message: string; attachment: string;
  notification: "pending" | "sent" | "failed" | "not_configured";
  notes: { _id: string; body: string; author: string; createdAt: string }[];
};

export async function getInquiry(id: string) {
  await requireAdmin();
  if (!isValidObjectId(id)) return null;
  const doc = await Inquiry.findById(id).lean();
  return doc ? plain<InquiryDetail>(doc) : null;
}

export type ServiceRow = { _id: string; title: string; slug: string; image: string; order: number; published: boolean; featured: boolean };
export async function listServices() {
  await requireAdmin();
  return plain<ServiceRow[]>(await Service.find().sort({ order: 1, title: 1 }).select("title slug image order published featured").lean());
}

export type GalleryRow = { _id: string; title: string; category: string; image: string; order: number; published: boolean; illustrative: boolean };
export async function listGallery(page: number) {
  await requireAdmin();
  const [rows, total] = await Promise.all([
    GalleryItem.find().sort({ order: 1, createdAt: -1 }).skip((page - 1) * PER_PAGE).limit(PER_PAGE)
      .select("title category image order published illustrative").lean(),
    GalleryItem.estimatedDocumentCount(),
  ]);
  return { rows: plain<GalleryRow[]>(rows), pages: Math.ceil(total / PER_PAGE) };
}

export type TestimonialRow = {
  _id: string; name: string; company: string; email: string; content: string; rating: number | null;
  serviceTitle: string; status: ReviewStatus; featured: boolean; source: string; createdAt: string;
};
export async function listTestimonials(status: string | undefined, page: number) {
  await requireAdmin();
  const filter = REVIEW_STATUSES.includes(status as ReviewStatus) ? { status: status as ReviewStatus } : {};
  const [rows, total] = await Promise.all([
    Testimonial.find(filter).sort({ createdAt: -1 }).skip((page - 1) * PER_PAGE).limit(PER_PAGE).lean(),
    Testimonial.countDocuments(filter),
  ]);
  return { rows: plain<TestimonialRow[]>(rows), pages: Math.ceil(total / PER_PAGE) };
}

const collections = { service: Service, gallery: GalleryItem, testimonial: Testimonial } as const;
export type CollectionName = keyof typeof collections;

/** Loads one document for an edit form. */
export async function getDocument(name: CollectionName, id: string): Promise<(Values & { updatedAt: string }) | null> {
  await requireAdmin();
  if (!isValidObjectId(id)) return null;
  const model = collections[name] as typeof Service;
  const doc = await model.findById(id).lean();
  return doc ? plain(doc) : null;
}

export async function getPageForEdit(slug: PageSlug) {
  await requireAdmin();
  const doc = await Page.findOne({ slug }).lean();
  return plain<{ seo: Values; content: Record<string, Values>; version: string }>({
    seo: { title: doc?.seo?.title || seoDefaults[slug].title, description: doc?.seo?.description || seoDefaults[slug].description },
    content: mergeContent(pageDefaults[slug], doc?.content),
    version: doc?.updatedAt ?? "new",
  });
}

export async function getSettingsForEdit() {
  await requireAdmin();
  const doc = await SiteSettings.findOne({ key: "site" }).lean();
  return plain<{ values: Values; version: string }>({
    values: { ...settingsDefaults, ...(doc?.values as object) },
    version: doc?.updatedAt ?? "new",
  });
}
