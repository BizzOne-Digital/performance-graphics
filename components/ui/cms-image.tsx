"use client";
import Image, { type ImageProps } from "next/image";
import { useState } from "react";
import { IMAGE_FALLBACK, isUsableImage } from "@/utils/images";

/** next/image with a placeholder when an editor's image is missing or uses an old local path. */
export function CmsImage({ src, alt, ...props }: Omit<ImageProps, "src"> & { src: string }) {
  const [failed, setFailed] = useState<string | null>(null);
  const usable = isUsableImage(src) && failed !== src;
  return <Image {...props} alt={alt} src={usable ? src : IMAGE_FALLBACK} onError={() => setFailed(src)} />;
}
