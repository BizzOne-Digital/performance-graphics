import { z } from "zod";
import { ICON_NAMES } from "./icons";
import { GALLERY_CATEGORIES, REVIEW_STATUSES } from "@/lib/config";
import { fieldsSchema, type FieldDef } from "./fields";
import type { PageSlug } from "./defaults";

export type SectionDef = { key: string; label: string; hint?: string; fields: FieldDef[] };
export type PageDef = { slug: PageSlug; label: string; path: string; sections: SectionDef[] };

const text = (key: string, label: string, max = 160, required = false, hint?: string): FieldDef => ({
  type: "text", key, label, max, required, hint,
});
const area = (key: string, label: string, max = 600, required = false, hint?: string): FieldDef => ({
  type: "textarea", key, label, max, required, hint,
});
const image = (key: string, label: string, hint?: string): FieldDef => ({
  type: "image", key, label, folder: "pages", required: true, hint,
});
const heading = text("heading", "Heading", 120, true);
const highlight = text("highlight", "Highlighted words", 60, false, "Must match words in the heading exactly. These appear in colour.");
const support = area("text", "Supporting text", 240);
const button = text("buttonLabel", "Button text", 40, true);
const visible: FieldDef = { type: "switch", key: "visible", label: "Show this section" };
const alt = text("imageAlt", "Image description", 200, true, "Read aloud to visitors using a screen reader.");
const icon: FieldDef = { type: "select", key: "icon", label: "Icon", options: ICON_NAMES };
const title = text("title", "Title", 100, true);
const body = area("text", "Description", 300);
const items = (fields: FieldDef[], maxItems: number, itemLabel: string): FieldDef => ({
  type: "objects", key: "items", label: "Items", fields, maxItems, itemLabel,
});
const banner = (hasImage = true): SectionDef => ({
  key: "banner",
  label: "Page banner",
  fields: [heading, support, ...(hasImage ? [image("image", "Banner image", "Best at 2400 x 800 pixels.")] : [])],
});
const cta: SectionDef = { key: "cta", label: "Call to action", fields: [visible, heading, support, button] };

export const pageDefs: PageDef[] = [
  {
    slug: "home",
    label: "Home",
    path: "/",
    sections: [
      {
        key: "hero",
        label: "Hero",
        fields: [
          heading,
          highlight,
          area("text", "Supporting text", 240, true),
          text("primaryLabel", "Main button text", 40, true),
          text("secondaryLabel", "Second button text", 40, true),
          { type: "strings", key: "trust", label: "Trust line", max: 60, maxItems: 4 },
          image("imageDesktop", "Desktop image", "Best at 2400 pixels wide, with the subject on the right."),
          image("imageMobile", "Mobile image", "Portrait, best at 1080 x 1600 pixels, with the subject at the bottom."),
          alt,
        ],
      },
      { key: "trust", label: "Trust bar", fields: [visible, items([icon, title, body], 3, "Trust point")] },
      {
        key: "featured",
        label: "Featured services",
        hint: "Choose which services appear here from the Services screen.",
        fields: [visible, heading, highlight, support, button],
      },
      {
        key: "about",
        label: "About section",
        fields: [visible, heading, area("text", "Text", 1500, true, "Leave a blank line between paragraphs."), button, image("image", "Image"), alt],
      },
      {
        key: "solutions",
        label: "Complete graphics solutions",
        fields: [
          visible, heading, highlight, support,
          items([icon, title, body, text("serviceSlug", "Linked service anchor", 80, false, "The page anchor of a service, for example window-tinting.")], 9, "Solution"),
        ],
      },
      {
        key: "why",
        label: "Why choose PG INK",
        fields: [visible, heading, highlight, support, text("statValue", "Large number", 8, true), text("statLabel", "Number label", 60, true), items([title, body], 8, "Reason")],
      },
      {
        key: "showcase",
        label: "Project showcase",
        hint: "Manage the photos from the Gallery screen.",
        fields: [visible, heading, highlight, support],
      },
      { key: "process", label: "Process steps", fields: [visible, heading, highlight, support, items([icon, title, body], 6, "Step")] },
      {
        key: "testimonials",
        label: "Testimonials preview",
        fields: [
          visible, heading, highlight, button,
          text("emptyHeading", "Heading when there are no reviews", 100, true),
          area("emptyText", "Text when there are no reviews", 240),
          text("emptyButtonLabel", "Button when there are no reviews", 40, true),
        ],
      },
      cta,
    ],
  },
  {
    slug: "about",
    label: "About Us",
    path: "/about",
    sections: [
      banner(),
      {
        key: "intro",
        label: "Company introduction",
        fields: [visible, heading, highlight, area("text", "Text", 2500, true, "Leave a blank line between paragraphs."), image("image", "Image"), alt],
      },
      { key: "expertise", label: "Experience and expertise", fields: [visible, heading, highlight, items([icon, title, body], 9, "Point")] },
      {
        key: "clients",
        label: "Who we work with",
        fields: [visible, heading, highlight, support, { type: "strings", key: "items", label: "Customer types", max: 60, maxItems: 12 }],
      },
      cta,
    ],
  },
  { slug: "services", label: "Services", path: "/services", sections: [banner(), cta] },
  {
    slug: "testimonials",
    label: "Testimonials",
    path: "/testimonials",
    sections: [
      banner(),
      { key: "list", label: "When there are no reviews", fields: [text("emptyHeading", "Heading", 100, true), area("emptyText", "Text", 300)] },
      { key: "form", label: "Review form", fields: [visible, heading, highlight, support] },
    ],
  },
  {
    slug: "contact",
    label: "Contact",
    path: "/contact",
    sections: [
      banner(),
      { key: "details", label: "Contact details", hint: "Phone and email are managed in Settings.", fields: [heading, support] },
      {
        key: "form",
        label: "Quote form",
        fields: [heading, support, text("successHeading", "Confirmation heading", 100, true), area("successText", "Confirmation text", 300, true)],
      },
    ],
  },
  {
    slug: "privacy",
    label: "Privacy Policy",
    path: "/privacy",
    sections: [banner(false), { key: "body", label: "Policy text", fields: [items([title, area("text", "Text", 3000, true)], 20, "Section")] }],
  },
];

export const getPageDef = (slug: string) => pageDefs.find((p) => p.slug === slug);

export const seoFields: FieldDef[] = [
  text("title", "Search title", 120, true, "Aim for about 50 characters. The brand name is added automatically."),
  area("description", "Search description", 320, true, "Aim for about 155 characters."),
];

export const pageSchema = (def: PageDef) =>
  z.object({
    seo: fieldsSchema(seoFields),
    content: z.object(Object.fromEntries(def.sections.map((s) => [s.key, fieldsSchema(s.fields)]))),
  });

export const serviceFields: FieldDef[] = [
  text("title", "Title", 120, true),
  { type: "slug", key: "slug", label: "Page anchor", required: true, hint: "Used in links such as /services#wall-murals. Avoid changing it once published." },
  area("summary", "Short description", 240, true, "Shown on homepage cards."),
  area("description", "Full description", 2000, true),
  text("benefitsHeading", "List heading", 60, true),
  { type: "strings", key: "benefits", label: "List items", max: 100, maxItems: 12 },
  image("image", "Image", "Best at 1200 x 900 pixels."),
  alt,
  text("cardTitle", "Homepage card title", 60, false, "Optional. Uses the service title when blank."),
  { type: "number", key: "order", label: "Display order", min: 0, max: 999, hint: "Lower numbers appear first." },
  { type: "switch", key: "published", label: "Published" },
  { type: "switch", key: "featured", label: "Feature on the homepage", hint: "The first four featured services are shown." },
];

export const galleryFields: FieldDef[] = [
  text("title", "Title", 120, true),
  area("description", "Description", 400),
  { type: "select", key: "category", label: "Category", options: GALLERY_CATEGORIES },
  { type: "image", key: "image", label: "Image", folder: "gallery", required: true },
  alt,
  { type: "switch", key: "illustrative", label: "Illustrative image", hint: "Turn off only when this is a real, completed PG INK project." },
  { type: "number", key: "order", label: "Display order", min: 0, max: 999, hint: "Lower numbers appear first." },
  { type: "switch", key: "published", label: "Published" },
];

export const testimonialFields: FieldDef[] = [
  text("name", "Customer name", 80, true),
  text("company", "Company", 120),
  area("content", "Review", 1500, true),
  { type: "number", key: "rating", label: "Rating (1 to 5)", min: 1, max: 5, nullable: true, hint: "Leave blank if the customer did not give one." },
  text("serviceTitle", "Service", 120),
  { type: "image", key: "image", label: "Customer photo or logo", folder: "misc" },
  {
    type: "select",
    key: "status",
    label: "Status",
    options: REVIEW_STATUSES.map((value) => ({ value, label: value[0].toUpperCase() + value.slice(1) })),
  },
  { type: "switch", key: "featured", label: "Feature on the homepage", hint: "Only approved reviews are shown." },
];

export const settingsGroups: { label: string; hint?: string; fields: FieldDef[] }[] = [
  {
    label: "Business information",
    fields: [
      text("businessName", "Business name", 120, true),
      text("brandName", "Brand name", 60, true),
      { type: "tel", key: "phone", label: "Phone number", required: true },
      { type: "email", key: "email", label: "Public email address", required: true },
      { type: "url", key: "website", label: "Website", required: true },
      area("serviceArea", "Service availability", 240),
    ],
  },
  {
    label: "Logo and favicon",
    hint: "PNG or WebP with a transparent background works best.",
    fields: [
      { type: "image", key: "logo", label: "Logo for light backgrounds", folder: "misc", required: true },
      { type: "image", key: "logoLight", label: "Logo for dark backgrounds", folder: "misc", required: true },
      { type: "image", key: "favicon", label: "Favicon", folder: "misc", required: true, hint: "Square image." },
    ],
  },
  {
    label: "Contact and notifications",
    fields: [
      { type: "email", key: "notificationEmail", label: "Send notifications to", hint: "Private. Uses the CONTACT_EMAIL server setting when blank." },
      { type: "switch", key: "sendAcknowledgement", label: "Email customers a confirmation", hint: "Turn on after SMTP has been set up and tested." },
      { type: "switch", key: "mobileBar", label: "Show the call and quote bar on phones" },
    ],
  },
  {
    label: "Social media",
    hint: "Icons appear in the footer only for links you add.",
    fields: [
      { type: "url", key: "facebook", label: "Facebook" },
      { type: "url", key: "instagram", label: "Instagram" },
      { type: "url", key: "linkedin", label: "LinkedIn" },
      { type: "url", key: "youtube", label: "YouTube" },
    ],
  },
  {
    label: "Search and sharing",
    fields: [
      text("seoSuffix", "Title suffix", 60, true, "Added after each page title, for example Services | PG INK."),
      area("seoDescription", "Default description", 320, true),
      { type: "image", key: "seoImage", label: "Sharing image", folder: "misc", required: true, hint: "Best at 1200 x 630 pixels." },
    ],
  },
  { label: "Footer", fields: [area("footerText", "Company description", 300, true)] },
];
export const settingsFields = settingsGroups.flatMap((g) => g.fields);
