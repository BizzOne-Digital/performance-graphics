import { Schema, model, models, type InferSchemaType, type Model } from "mongoose";
import { PRIVATE_FOLDER, PUBLIC_FOLDERS } from "@/lib/config";

const schema = new Schema(
  {
    folder: { type: String, required: true, enum: [...PUBLIC_FOLDERS, PRIVATE_FOLDER] },
    filename: { type: String, required: true, maxlength: 120 },
    mimeType: { type: String, required: true },
    size: { type: Number, required: true },
    data: { type: Buffer, required: true },
  },
  { timestamps: true },
);
schema.index({ folder: 1, filename: 1 }, { unique: true });

export type StoredUploadDoc = InferSchemaType<typeof schema>;
export const StoredUpload =
  (models.StoredUpload as Model<StoredUploadDoc>) || model<StoredUploadDoc>("StoredUpload", schema);
