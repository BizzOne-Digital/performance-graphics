/**
 * First-time setup. Safe to run more than once:
 *  - creates the admin account from ADMIN_EMAIL and ADMIN_PASSWORD if it does not exist
 *  - adds starter services and gallery items once, and never overwrites edits
 * Run with --reset-password to replace the password of an existing admin.
 */
import { loadEnvConfig } from "@next/env";
import mongoose from "mongoose";
import { hashPassword } from "@/lib/auth/crypto";
import { galleryDefaults, serviceDefaults } from "@/lib/content/defaults";
import { connectDB } from "@/lib/db/connect";
import { passwordSchema } from "@/lib/validation/forms";
import { Admin } from "@/models/Admin";
import { GalleryItem } from "@/models/GalleryItem";
import { Inquiry } from "@/models/Inquiry";
import { Page } from "@/models/Page";
import { RateLimit } from "@/models/RateLimit";
import { Service } from "@/models/Service";
import { Session } from "@/models/Session";
import { SiteSettings } from "@/models/SiteSettings";
import { StoredUpload } from "@/models/StoredUpload";
import { Testimonial } from "@/models/Testimonial";

async function main() {
  loadEnvConfig(process.cwd());
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD ?? "";
  if (!process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32) throw new Error("Set AUTH_SECRET to at least 32 characters.");
  if (!email) throw new Error("Set ADMIN_EMAIL.");
  const check = passwordSchema.safeParse(password);
  if (!check.success) throw new Error(`ADMIN_PASSWORD: ${check.error.issues[0].message}.`);

  await connectDB();
  for (const model of [Admin, GalleryItem, Inquiry, Page, RateLimit, Service, Session, SiteSettings, StoredUpload, Testimonial]) {
    await (model as typeof Admin).createIndexes();
  }

  const existing = await Admin.findOne({ email });
  if (!existing) {
    await Admin.create({ name: "Administrator", email, passwordHash: await hashPassword(password) });
    console.log("Admin account created.");
  } else if (process.argv.includes("--reset-password")) {
    await Admin.updateOne({ _id: existing._id }, { passwordHash: await hashPassword(password) });
    await Session.deleteMany({ adminId: existing._id });
    console.log("Admin password reset. All devices have been signed out.");
  } else {
    console.log("Admin account already exists. No change made.");
  }

  if (await SiteSettings.exists({ key: "site", seededAt: { $ne: null } })) {
    console.log("Starter content was already added. No change made.");
  } else {
    if (!(await Service.exists({}))) await Service.insertMany(serviceDefaults);
    if (!(await GalleryItem.exists({}))) await GalleryItem.insertMany(galleryDefaults);
    await SiteSettings.updateOne({ key: "site" }, { $set: { seededAt: new Date() } }, { upsert: true });
    console.log("Starter services and gallery items added.");
  }
}

main()
  .catch((error) => {
    console.error("Setup failed:", error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
