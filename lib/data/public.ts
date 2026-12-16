import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { TAGS } from "@/lib/config";
import { connectDB } from "@/lib/db/connect";
import {
  galleryDefaults, pageDefaults, seoDefaults, serviceDefaults, settingsDefaults,
  type GalleryEntry, type PageContent, type PageSlug, type PublicSettings, type ServiceItem,
} from "@/lib/content/defaults";
import { GalleryItem } from "@/models/GalleryItem";
import { Page } from "@/models/Page";
import { Service } from "@/models/Service";
import { SiteSettings } from "@/models/SiteSettings";
import { Testimonial } from "@/models/Testimonial";

/**
 * Cached reads for the public site. Each is tagged, and admin saves expire the
 * matching tag. If the database cannot be reached, starter content is cached
 * for one minute only, so the site recovers without a redeploy.
 */
const FALLBACK_LIFE = { stale: 60, revalidate: 60, expire: 3600 };

async function cached<T>(tag: string, read: () => Promise<T>, fallback: T): Promise<T> {
  cacheTag(tag);
  try {
    await connectDB();
    const value = await read();
    cacheLife("hours");
    return value;
  } catch (error) {
    if (process.env.MONGODB_URI) console.error(`[content] Using starter content for "${tag}":`, (error as Error).message);
    cacheLife(FALLBACK_LIFE);
    return fallback;
  }
}

type Sections = Record<string, Record<string, unknown>>;

/** Saved sections override defaults field by field, so new fields always have a value. */
export function mergeContent<T>(defaults: T, saved: unknown): T {
  const stored = (saved ?? {}) as Sections;
  return Object.fromEntries(
    Object.entries(defaults as Sections).map(([key, value]) => [key, { ...value, ...stored[key] }]),
  ) as T;
}

export async function getSettings(): Promise<PublicSettings> {
  "use cache";
  const toPublic = (values: typeof settingsDefaults): PublicSettings => {
    const copy: Partial<typeof settingsDefaults> = { ...values };
    delete copy.notificationEmail;
    delete copy.sendAcknowledgement;
    return copy as PublicSettings;
  };
  return cached(
    TAGS.settings,
    async () => {
      const doc = await SiteSettings.findOne({ key: "site" }).select("values").lean();
      return toPublic({ ...settingsDefaults, ...(doc?.values as object) });
    },
    toPublic(settingsDefaults),
  );
}

export async function getPage<S extends PageSlug>(slug: S): Promise<{ content: PageContent[S]; seo: { title: string; description: string } }> {
  "use cache";
  const fallback = { content: pageDefaults[slug], seo: seoDefaults[slug] };
  return cached(
    TAGS.pages,
    async () => {
      const doc = await Page.findOne({ slug }).select("content seo").lean();
      if (!doc) return fallback;
      return {
        content: mergeContent(pageDefaults[slug], doc.content),
        seo: {
          title: doc.seo?.title || seoDefaults[slug].title,
          description: doc.seo?.description || seoDefaults[slug].description,
        },
      };
    },
    fallback,
  );
}

const isSeeded = async () => Boolean(await SiteSettings.exists({ key: "site", seededAt: { $ne: null } }));

export async function getServices(): Promise<ServiceItem[]> {
  "use cache";
  return cached(
    TAGS.services,
    async () => {
      if (!(await isSeeded())) return serviceDefaults;
      const docs = await Service.find({ published: true }).sort({ order: 1, title: 1 }).select("-_id -__v -createdAt -updatedAt").lean();
      return docs as ServiceItem[];
    },
    serviceDefaults,
  );
}

export type PublicGalleryItem = GalleryEntry & { id: string };

export async function getGallery(): Promise<PublicGalleryItem[]> {
  "use cache";
  const starter = galleryDefaults.map((g) => ({ ...g, id: `starter-${g.order}` }));
  return cached(
    TAGS.gallery,
    async () => {
      if (!(await isSeeded())) return starter;
      const docs = await GalleryItem.find({ published: true })
        .sort({ order: 1, createdAt: -1 })
        .limit(60)
        .select("-__v -createdAt -updatedAt")
        .lean();
      return docs.map(({ _id, ...rest }) => ({ ...rest, id: String(_id) }) as PublicGalleryItem);
    },
    starter,
  );
}

export type PublicTestimonial = {
  id: string;
  name: string;
  company: string;
  content: string;
  rating: number | null;
  serviceTitle: string;
  image: string;
};
export const TESTIMONIALS_PER_PAGE = 9;

/** Only approved reviews, and never the reviewer's email address. */
export async function getTestimonials(page: number, featuredOnly = false): Promise<{ items: PublicTestimonial[]; pages: number }> {
  "use cache";
  return cached(
    TAGS.testimonials,
    async () => {
      const perPage = featuredOnly ? 3 : TESTIMONIALS_PER_PAGE;
      const filter = { status: "approved" as const };
      const [docs, total] = await Promise.all([
        Testimonial.find(filter)
          .sort({ featured: -1, createdAt: -1, _id: -1 })
          .skip((page - 1) * perPage)
          .limit(perPage)
          .select("name company content rating serviceTitle image")
          .lean(),
        Testimonial.countDocuments(filter),
      ]);
      return {
        pages: Math.ceil(total / perPage),
        items: docs.map((d) => ({
          id: String(d._id),
          name: d.name,
          company: d.company ?? "",
          content: d.content,
          rating: d.rating ?? null,
          serviceTitle: d.serviceTitle ?? "",
          image: d.image ?? "",
        })),
      };
    },
    { items: [], pages: 0 },
  );
}
