import { Check } from "lucide-react";
import { QuoteButton } from "@/components/forms/quote-provider";
import { CmsImage } from "@/components/ui/cms-image";
import { Reveal } from "@/components/ui/reveal";
import type { ServiceItem } from "@/lib/content/defaults";
import { cn } from "@/utils/cn";
import { paragraphs } from "@/utils/format";

const BARS = ["bg-cyan", "bg-magenta", "bg-yellow"];

export function ServiceSection({ service: s, index }: { service: ServiceItem; index: number }) {
  const flipped = index % 2 === 1;
  return (
    <section id={s.slug} aria-labelledby={`${s.slug}-title`} className={cn("py-14 lg:py-20", flipped && "bg-mist")}>
      <div className="wrap grid items-center gap-x-16 gap-y-8 lg:grid-cols-2">
        <Reveal from={flipped ? "right" : "left"} className={cn(flipped && "lg:order-2")}>
          <CmsImage src={s.image} alt={s.imageAlt} width={1200} height={900} sizes="(min-width: 1024px) 46vw, 92vw" className="aspect-[4/3] w-full rounded-lg object-cover" />
        </Reveal>
        <div>
          <span aria-hidden className={`mb-4 block h-1.5 w-14 ${BARS[index % 3]}`} />
          <h2 id={`${s.slug}-title`} className="text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.12]">{s.title}</h2>
          <div className="mt-4 grid max-w-[60ch] gap-4 text-lg leading-relaxed text-slate">
            {paragraphs(s.description).map((p) => <p key={p}>{p}</p>)}
          </div>
          {s.benefits.length > 0 && (
            <>
              <h3 className="mt-6 text-lg">{s.benefitsHeading}</h3>
              <ul className="mt-3 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
                {s.benefits.map((b) => (
                  <li key={b} className="flex gap-3"><Check aria-hidden strokeWidth={3} className="mt-1 size-4 shrink-0 text-cyan-deep" />{b}</li>
                ))}
              </ul>
            </>
          )}
          <QuoteButton service={s.slug} className="mt-8">Request a Quote<span className="sr-only"> for {s.title}</span></QuoteButton>
        </div>
      </div>
    </section>
  );
}
