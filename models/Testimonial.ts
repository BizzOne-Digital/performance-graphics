import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { REVIEW_STATUSES } from "@/lib/config";

const schema = new Schema(
  {
    name: { type: String, required: true, maxlength: 80 },
    company: { type: String, default: "", maxlength: 120 },
    email: { type: String, default: "", maxlength: 160 },
    content: { type: String, required: true, maxlength: 1500 },
    rating: { type: Number, min: 1, max: 5, default: null },
    serviceTitle: { type: String, default: "", maxlength: 120 },
    image: { type: String, default: "", maxlength: 300 },
    status: { type: String, enum: REVIEW_STATUSES, default: "pending" },
    featured: { type: Boolean, default: false },
    source: { type: String, enum: ["website", "admin"], default: "website" },
  },
  { timestamps: true },
);
schema.index({ status: 1, featured: -1, createdAt: -1 });

export type TestimonialDoc = InferSchemaType<typeof schema>;
export const Testimonial =
  (models.Testimonial as Model<TestimonialDoc>) || model<TestimonialDoc>("Testimonial", schema);
