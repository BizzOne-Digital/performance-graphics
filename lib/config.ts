export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://pgink.ca").replace(/\/$/, "");

/** Cache tags shared by public queries and admin mutations. */
export const TAGS = {
  settings: "settings",
  pages: "pages",
  services: "services",
  gallery: "gallery",
  testimonials: "testimonials",
} as const;

/** Largest original image a user may select. */
export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
/**
 * Largest image sent over the wire and stored. Vercel Functions reject request
 * and response bodies above 4.5 MB, so larger originals are compressed in the
 * browser before upload.
 */
export const MAX_TRANSFER_BYTES = 4 * 1024 * 1024;

export const PUBLIC_FOLDERS = ["products", "gallery", "pages", "misc"] as const;
export type PublicFolder = (typeof PUBLIC_FOLDERS)[number];
/** Private folder for customer reference images. Never served publicly. */
export const PRIVATE_FOLDER = "inquiries";

export const GALLERY_CATEGORIES = [
  "Commercial vehicle lettering",
  "Fleet graphics",
  "Interior wall murals",
  "Storefront signage",
  "Window frosting",
  "Wide-format printing",
] as const;

export const INQUIRY_STATUSES = ["New", "Contacted", "In Progress", "Completed", "Archived"] as const;
export type InquiryStatus = (typeof INQUIRY_STATUSES)[number];

export const CUSTOMER_TYPES = ["Individual", "Business", "Trade Partner"] as const;
export const CONTACT_METHODS = ["Phone", "Email", "Text message"] as const;
export const REVIEW_STATUSES = ["pending", "approved", "rejected"] as const;
export type ReviewStatus = (typeof REVIEW_STATUSES)[number];
