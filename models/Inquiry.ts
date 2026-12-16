import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { CONTACT_METHODS, CUSTOMER_TYPES, INQUIRY_STATUSES } from "@/lib/config";

const schema = new Schema(
  {
    reference: { type: String, required: true, unique: true },
    name: { type: String, required: true, maxlength: 80 },
    company: { type: String, default: "", maxlength: 120 },
    email: { type: String, required: true, maxlength: 160 },
    phone: { type: String, required: true, maxlength: 40 },
    customerType: { type: String, enum: CUSTOMER_TYPES, required: true },
    serviceSlug: { type: String, required: true, maxlength: 80 },
    serviceTitle: { type: String, required: true, maxlength: 120 },
    location: { type: String, required: true, maxlength: 160 },
    contactMethod: { type: String, enum: CONTACT_METHODS, required: true },
    message: { type: String, required: true, maxlength: 4000 },
    consentAt: { type: Date, required: true },
    attachment: { type: String, default: "" },
    status: { type: String, enum: INQUIRY_STATUSES, default: "New" },
    notification: {
      type: String,
      enum: ["pending", "sent", "failed", "not_configured"],
      default: "pending",
    },
    notes: [
      {
        body: { type: String, required: true, maxlength: 2000 },
        author: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);
schema.index({ createdAt: -1 });
schema.index({ status: 1, createdAt: -1 });
schema.index({ serviceSlug: 1, createdAt: -1 });

export type InquiryDoc = InferSchemaType<typeof schema>;
export const Inquiry = (models.Inquiry as Model<InquiryDoc>) || model<InquiryDoc>("Inquiry", schema);
