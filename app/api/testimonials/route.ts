import { after, NextResponse } from "next/server";
import { issuesToErrors } from "@/lib/content/fields";
import { getServices } from "@/lib/data/public";
import { notifyReview } from "@/lib/email/send";
import { clientIp, isSameOrigin, jsonError } from "@/lib/http";
import { allowRequest } from "@/lib/rate-limit";
import { HONEYPOT, reviewSchema } from "@/lib/validation/forms";
import { Testimonial } from "@/models/Testimonial";

export async function POST(request: Request) {
  if (!isSameOrigin(request)) return jsonError("This request was blocked.", 403);
  if (Number(request.headers.get("content-length") ?? 0) > 20_000) return jsonError("This review is too long.", 413);

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return jsonError("The form could not be read. Please try again.", 400);
  }
  if (body?.[HONEYPOT]) return NextResponse.json({ success: true });
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) return jsonError("Please check the highlighted fields.", 422, issuesToErrors(parsed.error));

  const { name, company, email, content, rating, service } = parsed.data;
  try {
    if (!(await allowRequest("review", clientIp(request.headers), 3, 60))) {
      return jsonError("You have submitted several reviews recently. Please try again later.", 429);
    }
    const review = {
      name, company, email, content,
      rating: rating ? Number(rating) : null,
      serviceTitle: (await getServices()).find((s) => s.slug === service)?.title ?? "",
    };
    await Testimonial.create({ ...review, status: "pending", source: "website" });
    after(() => notifyReview(review).catch((e) => console.error("[email]", e.message)));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[testimonials] Save failed:", (error as Error).message);
    return jsonError("We could not save your review right now. Please try again later.", 503);
  }
}
