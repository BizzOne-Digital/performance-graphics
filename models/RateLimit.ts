import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const schema = new Schema({
  _id: { type: String, required: true },
  count: { type: Number, default: 0 },
  expiresAt: { type: Date, required: true },
});
schema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export type RateLimitDoc = InferSchemaType<typeof schema>;
export const RateLimit =
  (models.RateLimit as Model<RateLimitDoc>) || model<RateLimitDoc>("RateLimit", schema);
