import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { GALLERY_CATEGORIES } from "@/lib/config";

const schema = new Schema(
  {
    title: { type: String, required: true, maxlength: 120 },
    description: { type: String, default: "", maxlength: 400 },
    category: { type: String, required: true, enum: GALLERY_CATEGORIES },
    image: { type: String, required: true, maxlength: 300 },
    imageAlt: { type: String, required: true, maxlength: 200 },
    illustrative: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
    published: { type: Boolean, default: true },
  },
  { timestamps: true },
);
schema.index({ published: 1, order: 1 });

export type GalleryItemDoc = InferSchemaType<typeof schema>;
export const GalleryItem =
  (models.GalleryItem as Model<GalleryItemDoc>) || model<GalleryItemDoc>("GalleryItem", schema);
