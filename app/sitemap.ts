import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/config";
import { NAV } from "@/lib/nav";

export default function sitemap(): MetadataRoute.Sitemap {
  return [...NAV.map((n) => n.href), "/privacy"].map((path) => ({ url: `${SITE_URL}${path === "/" ? "" : path}` }));
}
