import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

/** `content` is validated against lib/content/page-defs.ts before every write. */
const schema = new Schema(
  {
    slug: { type: String, required: true, unique: true, maxlength: 40 },
    seo: {
      title: { type: String, maxlength: 120 },
      description: { type: String, maxlength: 320 },
    },
    content: { type: Schema.Types.Mixed, default: {} },
  },
  { timestamps: true, minimize: false },
);

export type PageDoc = InferSchemaType<typeof schema>;
export const Page = (models.Page as Model<PageDoc>) || model<PageDoc>("Page", schema);
