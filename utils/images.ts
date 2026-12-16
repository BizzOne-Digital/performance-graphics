export const IMAGE_FALLBACK = "/images/project-placeholder.webp";

/** Kept separate from the validator so public pages do not load the form library. */
export const isUsableImage = (src: string) => /^\/(images|api\/uploads)\/[\w/-]+\.\w+$|^\/[\w-]+\.svg$/.test(src);
