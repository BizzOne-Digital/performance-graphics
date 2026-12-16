import "server-only";
import { NextResponse } from "next/server";

/** Blocks cross-site form posts to route handlers (server actions have this built in). */
export function isSameOrigin(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/** On Vercel, x-real-ip is set by the platform and cannot be spoofed by the client. */
export function clientIp(headers: Headers) {
  return headers.get("x-real-ip") ?? headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
}

export const jsonError = (message: string, status: number, errors?: Record<string, string>) =>
  NextResponse.json({ success: false, message, errors }, { status, headers: { "Cache-Control": "no-store" } });
