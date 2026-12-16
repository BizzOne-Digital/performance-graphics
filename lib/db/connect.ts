import mongoose from "mongoose";

type Cache = { promise: Promise<typeof mongoose> | null; failedAt: number };
const globalCache = globalThis as unknown as { __pgMongo?: Cache };
const cache: Cache = (globalCache.__pgMongo ??= { promise: null, failedAt: 0 });

export class DatabaseUnavailableError extends Error {
  constructor(reason: string) {
    super(`Database unavailable: ${reason}`);
    this.name = "DatabaseUnavailableError";
  }
}

export const isDatabaseConfigured = () => Boolean(process.env.MONGODB_URI);

/** Reuses one connection per server instance, including across hot reloads. */
export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) throw new DatabaseUnavailableError("MONGODB_URI is not set");
  if (mongoose.connection.readyState === 1) return mongoose;
  // After a failed attempt, fail fast briefly instead of stacking timeouts.
  if (!cache.promise && performance.now() - cache.failedAt < 5000 && cache.failedAt > 0) {
    throw new DatabaseUnavailableError("recent connection attempt failed");
  }
  cache.promise ??= mongoose.connect(uri, {
    bufferCommands: false,
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 6000,
  });
  try {
    await cache.promise;
    cache.failedAt = 0;
    return mongoose;
  } catch (error) {
    cache.promise = null;
    cache.failedAt = performance.now();
    throw new DatabaseUnavailableError(error instanceof Error ? error.name : "connection failed");
  }
}
