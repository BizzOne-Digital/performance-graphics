import "server-only";
import { randomBytes } from "node:crypto";
import sharp from "sharp";
import { MAX_TRANSFER_BYTES, PRIVATE_FOLDER, PUBLIC_FOLDERS, type PublicFolder } from "@/lib/config";
import { connectDB } from "@/lib/db/connect";
import { GalleryItem } from "@/models/GalleryItem";
import { Page } from "@/models/Page";
import { Service } from "@/models/Service";
import { SiteSettings } from "@/models/SiteSettings";
import { StoredUpload } from "@/models/StoredUpload";
import { Testimonial } from "@/models/Testimonial";

export class UploadError extends Error {}

const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const MAX_EDGE = 2600;
const MAX_PIXELS = 60_000_000;

/** Reads the real format from the file's leading bytes rather than trusting the browser. */
export function sniffImage(b: Buffer): string | null {
  if (b.length < 16) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return "image/jpeg";
  if (b.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "image/png";
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP") return "image/webp";
  if (b.toString("latin1", 4, 8) === "ftyp" && /avif|avis/.test(b.toString("latin1", 8, 32))) return "image/avif";
  return null;
}

/**
 * Validates, re-encodes and stores an image. Re-encoding strips location
 * metadata and anything hidden after the image data.
 */
export async function storeImage(file: File, folder: PublicFolder | typeof PRIVATE_FOLDER) {
  if (file.size === 0) throw new UploadError("The file is empty.");
  if (file.size > MAX_TRANSFER_BYTES) {
    throw new UploadError("This image is too large to send. Choose a smaller version, under 4 MB.");
  }
  if (!ALLOWED.includes(file.type)) throw new UploadError("Use a JPG, PNG, WebP or AVIF image.");
  const input = Buffer.from(await file.arrayBuffer());
  if (sniffImage(input) !== file.type) throw new UploadError("The file contents do not match an image type we accept.");

  let data: Buffer;
  let png = false;
  try {
    const pipeline = sharp(input, { limitInputPixels: MAX_PIXELS });
    const meta = await pipeline.metadata();
    // Small PNGs stay PNG so they also work as favicons.
    png = file.type === "image/png" && meta.width <= 512 && meta.height <= 512;
    const sized = pipeline.rotate().resize({ width: MAX_EDGE, height: MAX_EDGE, fit: "inside", withoutEnlargement: true });
    data = await (png ? sized.png() : sized.webp({ quality: 86 })).toBuffer();
  } catch {
    throw new UploadError("This image could not be read. It may be damaged.");
  }
  if (data.length > MAX_TRANSFER_BYTES) throw new UploadError("This image is too detailed to store. Choose a smaller version.");

  const filename = `${Date.now().toString(36)}-${randomBytes(9).toString("hex")}.${png ? "png" : "webp"}`;
  await connectDB();
  await StoredUpload.create({ folder, filename, mimeType: png ? "image/png" : "image/webp", size: data.length, data });
  return { url: `/api/uploads/${folder}/${filename}`, filename, size: data.length, folder };
}

const UPLOAD_URL = /^\/api\/uploads\/([a-z]+)\/([\w-]+\.\w+)$/;

/** Collects every uploaded-image URL found anywhere inside a content value. */
export function collectUploads(value: unknown, found = new Set<string>()): Set<string> {
  if (typeof value === "string") {
    if (UPLOAD_URL.test(value)) found.add(value);
  } else if (Array.isArray(value)) {
    value.forEach((v) => collectUploads(v, found));
  } else if (value && typeof value === "object" && !(value instanceof Date)) {
    Object.values(value).forEach((v) => collectUploads(v, found));
  }
  return found;
}

async function referencedUploads() {
  const [pages, settings, services, gallery, testimonials] = await Promise.all([
    Page.find().select("-_id content").lean(),
    SiteSettings.find().select("-_id values").lean(),
    Service.find().select("-_id image").lean(),
    GalleryItem.find().select("-_id image").lean(),
    Testimonial.find().select("-_id image").lean(),
  ]);
  return collectUploads([pages, settings, services, gallery, testimonials]);
}

/**
 * Call after content has been saved. Deletes images the old version used and
 * the new version does not, unless something else on the site still uses them.
 */
export async function releaseUploads(before: unknown, after: unknown) {
  const kept = collectUploads(after);
  const dropped = [...collectUploads(before)].filter((url) => !kept.has(url));
  if (!dropped.length) return;
  const used = await referencedUploads();
  for (const url of dropped) {
    const [, folder, filename] = UPLOAD_URL.exec(url)!;
    if (!used.has(url)) await StoredUpload.deleteOne({ folder: folder as PublicFolder, filename });
  }
}

/** Removes uploads older than 24 hours that no content refers to. */
export async function cleanOrphanedUploads() {
  await connectDB();
  const used = await referencedUploads();
  const old = await StoredUpload.find({
    folder: { $in: PUBLIC_FOLDERS },
    createdAt: { $lt: new Date(Date.now() - 86_400_000) },
  })
    .select("folder filename")
    .lean();
  const orphans = old.filter((u) => !used.has(`/api/uploads/${u.folder}/${u.filename}`)).map((u) => u._id);
  if (orphans.length) await StoredUpload.deleteMany({ _id: { $in: orphans } });
  return orphans.length;
}
