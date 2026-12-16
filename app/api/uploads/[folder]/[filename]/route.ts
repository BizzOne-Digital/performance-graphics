import { PUBLIC_FOLDERS, type PublicFolder } from "@/lib/config";
import { connectDB } from "@/lib/db/connect";
import { StoredUpload } from "@/models/StoredUpload";

const notFound = () => new Response("Image not found", { status: 404, headers: { "Cache-Control": "no-store" } });

/** Serves public website images. Customer attachments are never in an allowed folder. */
export async function GET(request: Request, ctx: RouteContext<"/api/uploads/[folder]/[filename]">) {
  const { filename, ...params } = await ctx.params;
  const folder = params.folder as PublicFolder;
  if (!PUBLIC_FOLDERS.includes(folder) || !/^[\w-]{1,100}\.(webp|png)$/.test(filename)) return notFound();

  // Filenames are unique and never reused, so the name itself identifies the version.
  const etag = `"${filename}"`;
  const headers = {
    ETag: etag,
    "Cache-Control": "public, max-age=31536000, immutable",
    "X-Content-Type-Options": "nosniff",
  };
  try {
    await connectDB();
    if (request.headers.get("if-none-match") === etag) {
      return (await StoredUpload.exists({ folder, filename })) ? new Response(null, { status: 304, headers }) : notFound();
    }
    const upload = await StoredUpload.findOne({ folder, filename }).select("data mimeType size");
    if (!upload) return notFound();
    return new Response(new Uint8Array(upload.data), {
      headers: { ...headers, "Content-Type": upload.mimeType, "Content-Length": String(upload.size) },
    });
  } catch {
    return new Response("Image temporarily unavailable", { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}
