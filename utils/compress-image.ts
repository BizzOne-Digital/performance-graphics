import { MAX_IMAGE_BYTES, MAX_TRANSFER_BYTES } from "@/lib/config";

const TYPES = ["image/jpeg", "image/png", "image/webp", "image/avif"];
export const IMAGE_ACCEPT = TYPES.join(",");

/**
 * Checks an image and, when it is too big to send in one request, shrinks it
 * in the browser. Throws an Error whose message can be shown to the user.
 */
export async function prepareImage(file: File): Promise<File> {
  if (!TYPES.includes(file.type)) throw new Error("Use a JPG, PNG, WebP or AVIF image.");
  if (file.size > MAX_IMAGE_BYTES) throw new Error("This image is over 8 MB. Choose a smaller one.");
  if (file.size <= MAX_TRANSFER_BYTES) return file;

  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => {
    throw new Error("This image could not be read. It may be damaged.");
  });
  for (const [edge, quality] of [[2600, 0.86], [2200, 0.8], [1600, 0.75]]) {
    const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    // Safari cannot encode WebP and returns PNG, so fall back to JPEG there.
    let blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/webp", quality));
    if (blob?.type !== "image/webp") blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, "image/jpeg", quality));
    if (blob && blob.size <= MAX_TRANSFER_BYTES) {
      bitmap.close();
      return new File([blob], blob.type === "image/webp" ? "image.webp" : "image.jpg", { type: blob.type });
    }
  }
  throw new Error("This image is too detailed to send. Choose a smaller version, under 4 MB.");
}
