import "server-only";
import { connectDB } from "@/lib/db/connect";
import { RateLimit } from "@/models/RateLimit";
import { keyedHash } from "@/lib/auth/crypto";

/**
 * Fixed-window limiter stored in MongoDB so it works across serverless
 * instances. Returns false once the limit is exceeded.
 */
export async function allowRequest(scope: string, identifier: string, limit: number, windowMinutes: number) {
  await connectDB();
  const windowMs = windowMinutes * 60_000;
  const bucket = Math.floor(Date.now() / windowMs);
  const _id = `${scope}:${bucket}:${keyedHash(identifier).slice(0, 32)}`;
  const update = { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((bucket + 1) * windowMs) } };
  const run = () => RateLimit.findOneAndUpdate({ _id }, update, { upsert: true, returnDocument: "after" }).lean();
  // Two simultaneous first requests can race on insert; one retry resolves it.
  const doc = await run().catch(run);
  return (doc?.count ?? 1) <= limit;
}
