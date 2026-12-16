import type { Metadata } from "next";
import { MessageSquareQuote } from "lucide-react";
import { Suspense } from "react";
import { ReviewForm } from "@/components/forms/review-form";
import { PageBanner } from "@/components/site/page-banner";
import { TestimonialCard } from "@/components/site/testimonial-card";
import { SectionHeading } from "@/components/ui/heading";
import { Pagination } from "@/components/ui/pagination";
import { Reveal } from "@/components/ui/reveal";
import type { PageContent } from "@/lib/content/defaults";
import { getPage, getTestimonials } from "@/lib/data/public";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("testimonials", "/testimonials");

type SearchParams = PageProps<"/testimonials">["searchParams"];

export default async function TestimonialsPage({ searchParams }: PageProps<"/testimonials">) {
  const { content: c } = await getPage("testimonials");
  return (
    <>
      <PageBanner {...c.banner} />
      <section aria-label="Customer reviews" className="section-y">
        <div className="wrap">
          <Suspense fallback={<ReviewsSkeleton />}>
            <Reviews searchParams={searchParams} copy={c.list} />
          </Suspense>
        </div>
      </section>
      {c.form.visible && (
        <section id="review" aria-labelledby="review-heading" className="section-y bg-mist">
          <div className="wrap grid gap-x-16 gap-y-8 lg:grid-cols-[0.8fr_1.3fr]">
            <SectionHeading id="review-heading" heading={c.form.heading} highlight={c.form.highlight} text={c.form.text} />
            <div className="rounded-lg border border-line bg-white p-5 sm:p-8"><ReviewForm /></div>
          </div>
        </section>
      )}
    </>
  );
}

async function Reviews({ searchParams, copy }: { searchParams: SearchParams; copy: PageContent["testimonials"]["list"] }) {
  const requested = Number((await searchParams).page);
  const page = Number.isInteger(requested) && requested > 0 && requested < 1000 ? requested : 1;
  const { items, pages } = await getTestimonials(page);
  if (!items.length) {
    return (
      <div className="mx-auto max-w-2xl text-center">
        <MessageSquareQuote aria-hidden strokeWidth={1.4} className="mx-auto size-16 text-magenta" />
        <h2 className="mt-5 text-3xl">{copy.emptyHeading}</h2>
        <p className="mt-3 text-lg leading-relaxed text-slate">{copy.emptyText}</p>
      </div>
    );
  }
  return (
    <>
      <h2 className="sr-only">Reviews</h2>
      <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => <li key={item.id}><Reveal delay={(i % 3) * 0.08} className="h-full"><TestimonialCard item={item} /></Reveal></li>)}
      </ul>
      <Pagination page={page} pages={pages} path="/testimonials" />
    </>
  );
}

function ReviewsSkeleton() {
  return (
    <div role="status" aria-label="Loading reviews" className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {[0, 1, 2].map((n) => <div key={n} className="h-56 animate-pulse rounded-lg bg-mist" />)}
    </div>
  );
}
