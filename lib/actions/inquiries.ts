"use server";
import { isValidObjectId } from "mongoose";
import { refresh } from "next/cache";
import { requireAdmin } from "@/lib/auth/session";
import { INQUIRY_STATUSES, PRIVATE_FOLDER, type InquiryStatus } from "@/lib/config";
import { Inquiry } from "@/models/Inquiry";
import { StoredUpload } from "@/models/StoredUpload";
import type { ActionResult } from "./result";

const missing: ActionResult = { ok: false, message: "Inquiry not found. It may have been deleted." };

export async function setInquiryStatus(id: string, status: InquiryStatus): Promise<ActionResult> {
  await requireAdmin();
  if (!isValidObjectId(id) || !INQUIRY_STATUSES.includes(status)) return missing;
  const doc = await Inquiry.findByIdAndUpdate(id, { status }).select("_id").lean();
  refresh();
  return doc ? { ok: true, message: `Status changed to ${status}.` } : missing;
}

export async function addInquiryNote(id: string, body: string): Promise<ActionResult> {
  const admin = await requireAdmin();
  const text = typeof body === "string" ? body.trim() : "";
  if (!isValidObjectId(id)) return missing;
  if (!text || text.length > 2000) return { ok: false, message: "Write a note of up to 2,000 characters." };
  const doc = await Inquiry.findByIdAndUpdate(id, { $push: { notes: { body: text, author: admin.name } } }, { runValidators: true }).select("_id").lean();
  refresh();
  return doc ? { ok: true, message: "Note added." } : missing;
}

export async function deleteInquiry(id: string): Promise<ActionResult> {
  await requireAdmin();
  if (!isValidObjectId(id)) return missing;
  const doc = await Inquiry.findByIdAndDelete(id).select("attachment").lean();
  if (doc?.attachment) await StoredUpload.deleteOne({ folder: PRIVATE_FOLDER, filename: doc.attachment });
  refresh();
  return doc ? { ok: true, message: "Inquiry deleted." } : missing;
}
