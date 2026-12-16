import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { SectionHeading } from "@/components/ui/heading";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import type { PageContent, ServiceItem } from "@/lib/content/defaults";

export function Solutions({ copy, services }: { copy: PageContent["home"]["solutions"]; services: ServiceItem[] }) {
  const slugs = new Set(services.map((s) => s.slug));
  return (
    <section aria-labelledby="solutions-heading" className="section-y bg-mist">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[0.8fr_1.6fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <SectionHeading id="solutions-heading" heading={copy.heading} highlight={copy.highlight} text={copy.text} />
        </div>
        <ul className="grid border-t border-line md:grid-cols-2 md:gap-x-12">
          {copy.items.map((item, i) => (
            <li key={item.title} className="border-b border-line">
              <Reveal delay={(i % 2) * 0.08} className="h-full">
                <Link href={slugs.has(item.serviceSlug) ? `/services#${item.serviceSlug}` : "/services"} className="group/btn flex h-full items-start gap-5 py-7">
                  <Icon name={item.icon} className="size-9 shrink-0 text-cyan-deep transition-colors group-hover/btn:text-magenta" />
                  <span className="flex-1">
                    <span className="flex items-start justify-between gap-4 font-display text-lg leading-snug font-bold">{item.title}<Arrow /></span>
                    <span className="mt-1.5 block leading-relaxed text-slate">{item.text}</span>
                  </span>
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
