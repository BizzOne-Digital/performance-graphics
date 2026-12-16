import "server-only";
import type { Metadata } from "next";
import type { PageSlug } from "@/lib/content/defaults";
import { getPage, getSettings } from "@/lib/data/public";

export async function pageMetadata(slug: PageSlug, path: string): Promise<Metadata> {
  const [{ seo }, settings] = await Promise.all([getPage(slug), getSettings()]);
  const full = `${seo.title} | ${settings.seoSuffix}`;
  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_CA",
      siteName: settings.businessName,
      title: full,
      description: seo.description,
      url: path,
      images: [{ url: settings.seoImage, width: 1200, height: 630, alt: settings.businessName }],
    },
    twitter: { card: "summary_large_image", title: full, description: seo.description, images: [settings.seoImage] },
  };
}
