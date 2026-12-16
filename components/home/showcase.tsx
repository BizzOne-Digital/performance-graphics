"use client";
import { AnimatePresence } from "framer-motion";
import * as m from "framer-motion/m";
import { Expand } from "lucide-react";
import dynamic from "next/dynamic";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import { SectionHeading } from "@/components/ui/heading";
import { GALLERY_CATEGORIES } from "@/lib/config";
import type { PageContent } from "@/lib/content/defaults";
import type { PublicGalleryItem } from "@/lib/data/public";

const Lightbox = dynamic(() => import("./lightbox"), { ssr: false });
const STEP = 9;

export function Showcase({ copy, items }: { copy: PageContent["home"]["showcase"]; items: PublicGalleryItem[] }) {
  const [category, setCategory] = useState("All");
  const [limit, setLimit] = useState(STEP);
  const [active, setActive] = useState<number | null>(null);
  const categories = useMemo(() => ["All", ...GALLERY_CATEGORIES.filter((c) => items.some((i) => i.category === c))], [items]);
  const matching = category === "All" ? items : items.filter((i) => i.category === category);
  const shown = matching.slice(0, limit);
  if (!items.length) return null;

  return (
    <section aria-labelledby="showcase-heading" className="on-dark section-y bg-charcoal text-white">
      <div className="wrap">
        <SectionHeading dark id="showcase-heading" heading={copy.heading} highlight={copy.highlight} text={copy.text} />
        <div role="group" aria-label="Filter projects by category" className="-mx-5 mt-8 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {categories.map((c) => (
            <button
              key={c}
              type="button"
              aria-pressed={category === c}
              onClick={() => { setCategory(c); setLimit(STEP); }}
              className="min-h-11 shrink-0 rounded-md border border-white/35 px-4 text-[0.95rem] font-medium whitespace-nowrap transition-colors hover:border-white aria-pressed:border-cyan aria-pressed:bg-cyan aria-pressed:text-ink"
            >
              {c}
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">{matching.length} images shown for {category}</p>
        <ul className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((item, i) => (
              <m.li key={item.id} initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}>
                <button type="button" onClick={() => setActive(i)} aria-label={`View larger: ${item.title}`} className="group relative block w-full overflow-hidden rounded-lg text-left">
                  <CmsImage src={item.image} alt={item.imageAlt} width={1200} height={900} sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 92vw" className="aspect-[4/3] w-full object-cover transition-transform duration-500 ease-out-soft group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-linear-to-t from-ink via-ink/75 to-transparent px-5 pt-14 pb-4">
                    <span>
                      <span className="block font-display text-lg font-bold">{item.title}</span>
                      <span className="block text-sm text-white/85">{item.category}</span>
                    </span>
                    <Expand aria-hidden className="mb-1 size-5 shrink-0" />
                  </span>
                  {item.illustrative && <span className="absolute top-3 left-3 rounded bg-ink/85 px-2.5 py-1 text-xs font-medium">Illustrative image</span>}
                </button>
              </m.li>
            ))}
          </AnimatePresence>
        </ul>
        {matching.length > limit && (
          <Button variant="light" className="mt-8" onClick={() => setLimit((n) => n + STEP)}>Show More</Button>
        )}
        {active !== null && shown[active] && <Lightbox items={shown} index={active} onChange={setActive} onClose={() => setActive(null)} />}
      </div>
    </section>
  );
}
