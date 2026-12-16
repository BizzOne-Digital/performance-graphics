import type { Metadata } from "next";
import { AboutSplit } from "@/components/home/about-split";
import { FeaturedServices } from "@/components/home/featured-services";
import { Hero } from "@/components/home/hero";
import { Process } from "@/components/home/process";
import { Showcase } from "@/components/home/showcase";
import { Solutions } from "@/components/home/solutions";
import { TestimonialsPreview } from "@/components/home/testimonials-preview";
import { TrustBar } from "@/components/home/trust-bar";
import { WhyUs } from "@/components/home/why-us";
import { CtaBand } from "@/components/site/cta-band";
import { BusinessJsonLd } from "@/components/site/json-ld";
import { getGallery, getPage, getServices } from "@/lib/data/public";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("home", "/");

export default async function HomePage() {
  const [{ content: c }, services, gallery] = await Promise.all([getPage("home"), getServices(), getGallery()]);
  return (
    <>
      <BusinessJsonLd />
      <Hero hero={c.hero} />
      {c.trust.visible && <TrustBar items={c.trust.items} />}
      {c.featured.visible && <FeaturedServices copy={c.featured} services={services} />}
      {c.about.visible && <AboutSplit about={c.about} />}
      {c.solutions.visible && <Solutions copy={c.solutions} services={services} />}
      {c.why.visible && <WhyUs why={c.why} />}
      {c.showcase.visible && <Showcase copy={c.showcase} items={gallery} />}
      {c.process.visible && <Process process={c.process} />}
      {c.testimonials.visible && <TestimonialsPreview copy={c.testimonials} />}
      {c.cta.visible && <CtaBand {...c.cta} />}
    </>
  );
}
