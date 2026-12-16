import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const schema = new Schema(
  {
    slug: { type: String, required: true, unique: true, maxlength: 80 },
    title: { type: String, required: true, maxlength: 120 },
    summary: { type: String, required: true, maxlength: 240 },
    description: { type: String, required: true, maxlength: 2000 },
    benefitsHeading: { type: String, default: "Included", maxlength: 60 },
    benefits: { type: [String], default: [] },
    image: { type: String, required: true, maxlength: 300 },
    imageAlt: { type: String, required: true, maxlength: 200 },
    cardTitle: { type: String, default: "", maxlength: 60 },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
);
schema.index({ published: 1, order: 1 });

export type ServiceDoc = InferSchemaType<typeof schema>;
export const Service = (models.Service as Model<ServiceDoc>) || model<ServiceDoc>("Service", schema);
