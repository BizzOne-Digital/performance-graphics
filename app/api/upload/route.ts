import { NextResponse } from "next/server";
import { MAX_TRANSFER_BYTES, PUBLIC_FOLDERS, type PublicFolder } from "@/lib/config";
import { getAdmin } from "@/lib/auth/session";
import { isSameOrigin, jsonError } from "@/lib/http";
import { storeImage, UploadError } from "@/lib/uploads";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError("This request was blocked.", 403);
  try {
    if (!(await getAdmin())) return jsonError("Your session has ended. Sign in again.", 401);
    if (Number(request.headers.get("content-length") ?? 0) > MAX_TRANSFER_BYTES + 100_000) {
      return jsonError("This image is too large to send. Choose a smaller version, under 4 MB.", 413);
    }
    const form = await request.formData();
    const file = form.get("file");
    const folder = form.get("folder");
    if (!(file instanceof File)) return jsonError("Choose an image to upload.", 400);
    if (!PUBLIC_FOLDERS.includes(folder as PublicFolder)) return jsonError("That upload folder is not allowed.", 400);
    return NextResponse.json({ success: true, ...(await storeImage(file, folder as PublicFolder)) });
  } catch (error) {
    if (error instanceof UploadError) return jsonError(error.message, 422);
    console.error("[upload] Failed:", (error as Error).message);
    return jsonError("The image could not be saved. Please try again.", 500);
  }
}
