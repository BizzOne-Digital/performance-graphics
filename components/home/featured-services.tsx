import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { buttonVariants } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import { SectionHeading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import type { PageContent, ServiceItem } from "@/lib/content/defaults";

const UNDERLINES = ["bg-cyan", "bg-magenta", "bg-yellow", "bg-cyan"];

export function FeaturedServices({ copy, services }: { copy: PageContent["home"]["featured"]; services: ServiceItem[] }) {
  const featured = services.filter((s) => s.featured).slice(0, 4);
  if (!featured.length) return null;
  return (
    <section aria-labelledby="featured-heading" className="section-y">
      <div className="wrap">
        <span aria-hidden className="mb-4 block h-1.5 w-16 bg-magenta" />
        <SectionHeading id="featured-heading" heading={copy.heading} highlight={copy.highlight} text={copy.text} />
        <ul className="mt-10 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((s, i) => (
            <li key={s.slug}>
              <Reveal delay={i * 0.09} className="h-full">
                <Link href={`/services#${s.slug}`} className="group/btn flex h-full flex-col">
                  <span className="block aspect-[5/4] overflow-hidden rounded-lg bg-charcoal">
                    <CmsImage src={s.image} alt={s.imageAlt} width={1200} height={900} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 92vw" className="size-full object-cover transition-transform duration-500 ease-out-soft group-hover/btn:scale-[1.06]" />
                  </span>
                  <h3 className="mt-5 text-xl">{s.cardTitle || s.title}</h3>
                  <p className="mt-2 mb-4 leading-relaxed text-slate">{s.summary}</p>
                  <span aria-hidden className={`mt-auto block h-1 w-12 origin-left transition-transform duration-300 ease-out-soft group-hover/btn:scale-x-[2] ${UNDERLINES[i]}`} />
                </Link>
              </Reveal>
            </li>
          ))}
        </ul>
        <Link href="/services" className={buttonVariants({ variant: "outline", className: "mt-12" })}>{copy.buttonLabel}<Arrow /></Link>
      </div>
    </section>
  );
}
