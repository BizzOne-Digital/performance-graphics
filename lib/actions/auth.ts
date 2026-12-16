"use server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { hashPassword, verifyPassword } from "@/lib/auth/crypto";
import { createSession, destroySession, requireAdmin } from "@/lib/auth/session";
import { issuesToErrors } from "@/lib/content/fields";
import { clientIp } from "@/lib/http";
import { allowRequest } from "@/lib/rate-limit";
import { passwordSchema } from "@/lib/validation/forms";
import { Admin } from "@/models/Admin";
import { Session } from "@/models/Session";
import type { ActionResult } from "./result";

const loginSchema = z.object({ email: z.email().max(160), password: z.string().min(1).max(200) });
// Compared when the account does not exist, so response time reveals nothing.
const DUMMY_HASH = "$2b$12$C6UzMDM.H6dfI/f/IKcEeO7Z0y3tZ2cQz8m1mZ5xv5p9b2bQ1kq7W";

export async function login(_prev: ActionResult | null, form: FormData): Promise<ActionResult> {
  const parsed = loginSchema.safeParse({ email: form.get("email"), password: form.get("password") });
  if (!parsed.success) return { ok: false, message: "Enter your email address and password." };
  const email = parsed.data.email.toLowerCase();
  try {
    const ip = clientIp(await headers());
    const [byIp, byEmail] = await Promise.all([
      allowRequest("login-ip", ip, 10, 15),
      allowRequest("login-email", email, 50, 15),
    ]);
    if (!byIp || !byEmail) return { ok: false, message: "Too many attempts. Wait 15 minutes and try again." };
    const admin = await Admin.findOne({ email }).select("+passwordHash");
    const valid = await verifyPassword(parsed.data.password, admin?.passwordHash ?? DUMMY_HASH);
    if (!admin || !valid) return { ok: false, message: "That email and password do not match." };
    await createSession(String(admin._id));
    await Admin.updateOne({ _id: admin._id }, { lastLoginAt: new Date() });
  } catch (error) {
    console.error("[login]", (error as Error).message);
    return { ok: false, message: "Sign in is unavailable right now. Please try again shortly." };
  }
  redirect("/admin/dashboard");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

export async function updateProfile(_prev: ActionResult | null, form: FormData): Promise<ActionResult> {
  const me = await requireAdmin();
  const parsed = z
    .object({ name: z.string().trim().min(1, "Enter your name").max(80), email: z.email("Enter a valid email address").max(160), currentPassword: z.string().min(1, "Enter your current password").max(200) })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, message: "Please check the highlighted fields.", errors: issuesToErrors(parsed.error) };
  const admin = await Admin.findById(me.id).select("+passwordHash");
  if (!admin || !(await verifyPassword(parsed.data.currentPassword, admin.passwordHash))) {
    return { ok: false, message: "Your current password is incorrect.", errors: { currentPassword: "Incorrect password" } };
  }
  const email = parsed.data.email.toLowerCase();
  if (await Admin.exists({ email, _id: { $ne: admin._id } })) {
    return { ok: false, message: "That email address is already in use.", errors: { email: "Already in use" } };
  }
  admin.name = parsed.data.name;
  admin.email = email;
  await admin.save();
  return { ok: true, message: "Profile saved." };
}

export async function changePassword(_prev: ActionResult | null, form: FormData): Promise<ActionResult> {
  const me = await requireAdmin();
  const parsed = z
    .object({ currentPassword: z.string().min(1, "Enter your current password").max(200), newPassword: passwordSchema, confirmPassword: z.string() })
    .refine((v) => v.newPassword === v.confirmPassword, { path: ["confirmPassword"], message: "The passwords do not match" })
    .safeParse(Object.fromEntries(form));
  if (!parsed.success) return { ok: false, message: "Please check the highlighted fields.", errors: issuesToErrors(parsed.error) };
  if (!(await allowRequest("password", me.id, 10, 15))) return { ok: false, message: "Too many attempts. Wait 15 minutes and try again." };
  const admin = await Admin.findById(me.id).select("+passwordHash");
  if (!admin || !(await verifyPassword(parsed.data.currentPassword, admin.passwordHash))) {
    return { ok: false, message: "Your current password is incorrect.", errors: { currentPassword: "Incorrect password" } };
  }
  admin.passwordHash = await hashPassword(parsed.data.newPassword);
  await admin.save();
  // Sign out everywhere else in case the old password was known to someone.
  await Session.deleteMany({ adminId: admin._id, _id: { $ne: me.sessionId } });
  return { ok: true, message: "Password changed. Other devices have been signed out." };
}
