"use server";
import { isValidObjectId, type Model } from "mongoose";
import { updateTag } from "next/cache";
import { requireAdmin } from "@/lib/auth/session";
import { TAGS } from "@/lib/config";
import { fieldsSchema, issuesToErrors, type FieldDef, type Values } from "@/lib/content/fields";
import { galleryFields, getPageDef, pageSchema, serviceFields, settingsFields, testimonialFields } from "@/lib/content/page-defs";
import { cleanOrphanedUploads, releaseUploads } from "@/lib/uploads";
import { GalleryItem } from "@/models/GalleryItem";
import { Page } from "@/models/Page";
import { Service } from "@/models/Service";
import { SiteSettings } from "@/models/SiteSettings";
import { Testimonial } from "@/models/Testimonial";
import type { ActionResult } from "./result";

const invalid = (errors: Record<string, string>): ActionResult => ({ ok: false, message: "Please check the highlighted fields.", errors });

type Entry = { model: Model<Record<string, unknown>>; fields: FieldDef[]; tag: string; label: string };
const entry = (model: unknown, fields: FieldDef[], tag: string, label: string): Entry => ({
  model: model as Entry["model"], fields, tag, label,
});
const collections = {
  service: entry(Service, serviceFields, TAGS.services, "Service"),
  gallery: entry(GalleryItem, galleryFields, TAGS.gallery, "Gallery item"),
  testimonial: entry(Testimonial, testimonialFields, TAGS.testimonials, "Testimonial"),
};
type Collection = keyof typeof collections;

function lookup(name: Collection) {
  if (!Object.hasOwn(collections, name)) throw new Error("Unknown collection");
  return collections[name];
}

/** Creates or updates one document, then refreshes the public site. */
export async function saveDocument(name: Collection, id: string | null, input: Values): Promise<ActionResult> {
  await requireAdmin();
  const { model, fields, tag, label } = lookup(name);
  const parsed = fieldsSchema(fields).safeParse(input);
  if (!parsed.success) return invalid(issuesToErrors(parsed.error));
  const values = parsed.data as Values;
  try {
    if (id) {
      if (!isValidObjectId(id)) return { ok: false, message: `${label} not found.` };
      const before = await model.findByIdAndUpdate(id, { $set: values }, { runValidators: true }).lean();
      if (!before) return { ok: false, message: `${label} not found. It may have been deleted.` };
      await releaseUploads(before, values);
    } else {
      const created = await model.create(name === "testimonial" ? { ...values, source: "admin" } : values);
      id = String(created._id);
    }
  } catch (error) {
    if ((error as { code?: number }).code === 11000) return invalid({ slug: "Another service already uses this page anchor" });
    console.error("[content] Save failed:", (error as Error).message);
    return { ok: false, message: "Your changes could not be saved. Please try again." };
  }
  updateTag(tag);
  return { ok: true, message: `${label} saved.`, id };
}

export async function deleteDocument(name: Collection, id: string): Promise<ActionResult> {
  await requireAdmin();
  const { model, tag, label } = lookup(name);
  if (!isValidObjectId(id)) return { ok: false, message: `${label} not found.` };
  const doc = await model.findByIdAndDelete(id).lean();
  if (doc) await releaseUploads(doc, null);
  updateTag(tag);
  return { ok: true, message: `${label} deleted.` };
}

/** Quick switches on list screens. Only these fields can be changed this way. */
export async function quickUpdate(name: Collection, id: string, change: Values): Promise<ActionResult> {
  await requireAdmin();
  const { model, fields, tag, label } = lookup(name);
  const allowed = ["published", "featured", "status", "order"];
  const keys = Object.keys(change);
  const picked = fields.filter((f) => keys.includes(f.key) && allowed.includes(f.key));
  if (!isValidObjectId(id) || !keys.length || picked.length !== keys.length) return { ok: false, message: "That change is not allowed." };
  const parsed = fieldsSchema(picked).safeParse(change);
  if (!parsed.success) return { ok: false, message: "That value is not valid." };
  const doc = await model.findByIdAndUpdate(id, { $set: parsed.data }).select("_id").lean();
  updateTag(tag);
  return doc ? { ok: true, message: `${label} updated.` } : { ok: false, message: `${label} not found.` };
}

export async function savePage(slug: string, input: unknown): Promise<ActionResult> {
  await requireAdmin();
  const def = getPageDef(slug);
  if (!def) return { ok: false, message: "Page not found." };
  const parsed = pageSchema(def).safeParse(input);
  if (!parsed.success) return invalid(issuesToErrors(parsed.error));
  const before = await Page.findOneAndUpdate({ slug }, { $set: parsed.data }, { upsert: true, returnDocument: "before" }).lean();
  await releaseUploads(before?.content, parsed.data.content);
  updateTag(TAGS.pages);
  return { ok: true, message: `${def.label} page saved.` };
}

export async function saveSettings(input: Values): Promise<ActionResult> {
  await requireAdmin();
  const parsed = fieldsSchema(settingsFields).safeParse(input);
  if (!parsed.success) return invalid(issuesToErrors(parsed.error));
  const before = await SiteSettings.findOneAndUpdate({ key: "site" }, { $set: { values: parsed.data } }, { upsert: true, returnDocument: "before" }).lean();
  await releaseUploads(before?.values, parsed.data);
  updateTag(TAGS.settings);
  return { ok: true, message: "Settings saved." };
}

export async function cleanUploads(): Promise<ActionResult> {
  await requireAdmin();
  const count = await cleanOrphanedUploads();
  return { ok: true, message: count ? `Removed ${count} unused image${count === 1 ? "" : "s"}.` : "No unused images found." };
}
