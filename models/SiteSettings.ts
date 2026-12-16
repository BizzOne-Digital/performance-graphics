import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

/** Single document (key: "site"). Never store credentials here. */
const schema = new Schema(
  {
    key: { type: String, required: true, unique: true, default: "site" },
    values: { type: Schema.Types.Mixed, default: {} },
    /** Set once starter services and gallery items are in the database. */
    seededAt: Date,
  },
  { timestamps: true, minimize: false },
);

export type SiteSettingsDoc = InferSchemaType<typeof schema>;
export const SiteSettings =
  (models.SiteSettings as Model<SiteSettingsDoc>) || model<SiteSettingsDoc>("SiteSettings", schema);
