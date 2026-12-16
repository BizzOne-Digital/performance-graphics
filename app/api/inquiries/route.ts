import { randomInt } from "node:crypto";
import { after, NextResponse } from "next/server";
import { MAX_TRANSFER_BYTES, PRIVATE_FOLDER } from "@/lib/config";
import { issuesToErrors } from "@/lib/content/fields";
import { getServices } from "@/lib/data/public";
import { notifyInquiry } from "@/lib/email/send";
import { clientIp, isSameOrigin, jsonError } from "@/lib/http";
import { allowRequest } from "@/lib/rate-limit";
import { storeImage, UploadError } from "@/lib/uploads";
import { HONEYPOT, inquirySchema } from "@/lib/validation/forms";
import { Inquiry } from "@/models/Inquiry";
import { StoredUpload } from "@/models/StoredUpload";

const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
const newReference = () => `PG-${Array.from({ length: 7 }, () => ALPHABET[randomInt(ALPHABET.length)]).join("")}`;

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError("This request was blocked.", 403);
  if (Number(request.headers.get("content-length") ?? 0) > MAX_TRANSFER_BYTES + 100_000) {
    return jsonError("The attached image is too large.", 413);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return jsonError("The form could not be read. Please try again.", 400);
  }
  if (form.get(HONEYPOT)) return NextResponse.json({ success: true, reference: newReference() });

  const file = form.get("image");
  const parsed = inquirySchema.safeParse(Object.fromEntries([...form.entries()].filter(([, v]) => typeof v === "string")));
  if (!parsed.success) return jsonError("Please check the highlighted fields.", 422, issuesToErrors(parsed.error));
  const { service, name, company, email, phone, customerType, location, contactMethod, message } = parsed.data;

  const match = (await getServices()).find((s) => s.slug === service);
  if (!match && service !== "other") return jsonError("Please check the highlighted fields.", 422, { service: "Choose a service from the list" });

  let attachment = "";
  try {
    if (!(await allowRequest("inquiry", clientIp(request.headers), 6, 60))) {
      return jsonError("You have sent several requests recently. Please wait a while, or call us.", 429);
    }
    if (file instanceof File && file.size > 0) attachment = (await storeImage(file, PRIVATE_FOLDER)).filename;

    const inquiry = await Inquiry.create({
      name, company, email, phone, customerType, location, contactMethod, message,
      reference: newReference(),
      serviceSlug: service,
      serviceTitle: match?.title ?? "Other or not sure",
      consentAt: new Date(),
      attachment,
    });
    after(() => notifyInquiry(String(inquiry._id), inquiry.toObject()).catch((e) => console.error("[email]", e.message)));
    return NextResponse.json({ success: true, reference: inquiry.reference });
  } catch (error) {
    if (error instanceof UploadError) return jsonError(error.message, 422, { image: error.message });
    if (attachment) await StoredUpload.deleteOne({ folder: PRIVATE_FOLDER, filename: attachment }).catch(() => {});
    console.error("[inquiries] Save failed:", (error as Error).message);
    return jsonError("We could not save your request right now. Please call or email us instead.", 503);
  }
}
