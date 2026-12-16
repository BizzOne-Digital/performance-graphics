import "server-only";
import { cache } from "react";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { connectDB } from "@/lib/db/connect";
import { Admin } from "@/models/Admin";
import { Session } from "@/models/Session";
import { keyedHash, randomToken } from "./crypto";
import { SESSION_COOKIE } from "./constants";

const SESSION_HOURS = 12;

export type CurrentAdmin = { id: string; name: string; email: string; sessionId: string };

export async function createSession(adminId: string) {
  const token = randomToken();
  const expiresAt = new Date(Date.now() + SESSION_HOURS * 3_600_000);
  const userAgent = (await headers()).get("user-agent")?.slice(0, 300) ?? "";
  await Session.create({ tokenHash: keyedHash(token), adminId, expiresAt, userAgent });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

/** Verifies the session against the database. Deduplicated within one request. */
export const getAdmin = cache(async (): Promise<CurrentAdmin | null> => {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token || token.length > 100) return null;
  await connection(); // Session checks always happen at request time, never while prefetching.
  await connectDB();
  const session = await Session.findOne({ tokenHash: keyedHash(token), expiresAt: { $gt: new Date() } })
    .select("adminId")
    .lean();
  if (!session) return null;
  const admin = await Admin.findById(session.adminId).select("name email").lean();
  if (!admin) return null;
  return { id: String(admin._id), name: admin.name, email: admin.email, sessionId: String(session._id) };
});

/** Use in every admin page, query and server action. */
export async function requireAdmin(): Promise<CurrentAdmin> {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}

export async function destroySession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  jar.delete(SESSION_COOKIE);
  if (token) {
    await connectDB();
    await Session.deleteOne({ tokenHash: keyedHash(token) });
  }
}
