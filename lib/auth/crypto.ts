import { createHmac, randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";

const BCRYPT_ROUNDS = 12;

function secret() {
  const value = process.env.AUTH_SECRET;
  if (!value || value.length < 32) throw new Error("AUTH_SECRET must be set to at least 32 characters");
  return value;
}

/** Keyed hash, so a leaked database never reveals usable tokens or IP addresses. */
export const keyedHash = (value: string) => createHmac("sha256", secret()).update(value).digest("hex");
export const randomToken = () => randomBytes(32).toString("base64url");
export const hashPassword = (password: string) => bcrypt.hash(password, BCRYPT_ROUNDS);
export const verifyPassword = (password: string, hash: string) => bcrypt.compare(password, hash);
