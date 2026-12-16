import { MessageSquareQuote } from "lucide-react";
import Link from "next/link";
import { TestimonialCard } from "@/components/site/testimonial-card";
import { Arrow } from "@/components/ui/arrow";
import { buttonVariants } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import type { PageContent } from "@/lib/content/defaults";
import { getTestimonials } from "@/lib/data/public";

export async function TestimonialsPreview({ copy }: { copy: PageContent["home"]["testimonials"] }) {
  const { items } = await getTestimonials(1, true);
  return (
    <section aria-labelledby="testimonials-heading" className="section-y bg-mist">
      <div className="wrap">
        {items.length ? (
          <>
            <SectionHeading id="testimonials-heading" heading={copy.heading} highlight={copy.highlight} />
            <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {items.map((item, i) => <li key={item.id}><Reveal delay={i * 0.08} className="h-full"><TestimonialCard item={item} /></Reveal></li>)}
            </ul>
            <Link href="/testimonials" className={buttonVariants({ variant: "outline", className: "mt-10" })}>{copy.buttonLabel}<Arrow /></Link>
          </>
        ) : (
          <div className="flex flex-col items-start gap-x-10 gap-y-6 md:flex-row md:items-center">
            <MessageSquareQuote aria-hidden strokeWidth={1.5} className="size-16 shrink-0 text-magenta" />
            <div className="flex-1">
              <h2 id="testimonials-heading" className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">{copy.emptyHeading}</h2>
              <p className="mt-2 max-w-xl text-lg text-slate">{copy.emptyText}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/testimonials#review" className={buttonVariants({ variant: "dark" })}>{copy.emptyButtonLabel}</Link>
              <Link href="/testimonials" className={buttonVariants({ variant: "outline" })}>{copy.buttonLabel}</Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
