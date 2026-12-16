import { isValidObjectId } from "mongoose";
import { getAdmin } from "@/lib/auth/session";
import { PRIVATE_FOLDER } from "@/lib/config";
import { jsonError } from "@/lib/http";
import { Inquiry } from "@/models/Inquiry";
import { StoredUpload } from "@/models/StoredUpload";

export async function GET(_request: Request, ctx: RouteContext<"/api/admin/inquiries/[id]/attachment">) {
  if (!(await getAdmin())) return jsonError("Sign in to view this file.", 401);
  const { id } = await ctx.params;
  if (!isValidObjectId(id)) return jsonError("File not found.", 404);
  const inquiry = await Inquiry.findById(id).select("attachment").lean();
  const upload =
    inquiry?.attachment && (await StoredUpload.findOne({ folder: PRIVATE_FOLDER, filename: inquiry.attachment }).select("data mimeType"));
  if (!upload) return jsonError("File not found.", 404);
  return new Response(new Uint8Array(upload.data), {
    headers: { "Content-Type": upload.mimeType, "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" },
  });
}
