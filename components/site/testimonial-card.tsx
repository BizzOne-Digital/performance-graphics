import { Star } from "lucide-react";
import { CmsImage } from "@/components/ui/cms-image";
import type { PublicTestimonial } from "@/lib/data/public";
import { cn } from "@/utils/cn";

export function TestimonialCard({ item }: { item: PublicTestimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-lg border border-line bg-white p-7">
      {item.rating && (
        <p role="img" aria-label={`Rated ${item.rating} out of 5`} className="mb-4 flex gap-1">
          {[1, 2, 3, 4, 5].map((n) => <Star key={n} aria-hidden className={cn("size-5", n <= item.rating! ? "fill-yellow text-[#c9a500]" : "text-line")} />)}
        </p>
      )}
      <blockquote className="flex-1 leading-relaxed whitespace-pre-line">{item.content}</blockquote>
      <figcaption className="mt-6 flex items-center gap-4 border-t border-line pt-5">
        {item.image ? (
          <CmsImage src={item.image} alt="" width={48} height={48} className="size-12 rounded-full object-cover" />
        ) : (
          <span aria-hidden className="grid size-12 shrink-0 place-items-center rounded-full bg-ink font-display text-lg font-bold text-white">{item.name.charAt(0).toUpperCase()}</span>
        )}
        <span className="min-w-0">
          <span className="block font-semibold break-words">{item.name}</span>
          {(item.company || item.serviceTitle) && <span className="block text-sm text-slate">{[item.company, item.serviceTitle].filter(Boolean).join(", ")}</span>}
        </span>
      </figcaption>
    </figure>
  );
}
