import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";

const schema = new Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 80 },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true, maxlength: 160 },
    passwordHash: { type: String, required: true, select: false },
    lastLoginAt: Date,
  },
  { timestamps: true },
);

export type AdminDoc = InferSchemaType<typeof schema>;
export const Admin = (models.Admin as Model<AdminDoc>) || model<AdminDoc>("Admin", schema);
