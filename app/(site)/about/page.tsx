import type { Metadata } from "next";
import { CtaBand } from "@/components/site/cta-band";
import { PageBanner } from "@/components/site/page-banner";
import { CmsImage } from "@/components/ui/cms-image";
import { SectionHeading } from "@/components/ui/heading";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { getPage } from "@/lib/data/public";
import { pageMetadata } from "@/lib/seo";
import { paragraphs } from "@/utils/format";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("about", "/about");

const ACCENTS = ["text-cyan", "text-magenta", "text-yellow"];
const MARKS = ["bg-cyan", "bg-magenta", "bg-yellow", "bg-ink"];

export default async function AboutPage() {
  const { content: c } = await getPage("about");
  return (
    <>
      <PageBanner {...c.banner} />
      {c.intro.visible && (
        <section aria-labelledby="intro-heading" className="section-y">
          <div className="wrap grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <SectionHeading id="intro-heading" heading={c.intro.heading} highlight={c.intro.highlight} />
              <div className="mt-6 grid max-w-[62ch] gap-5 text-lg leading-relaxed text-ink/85">
                {paragraphs(c.intro.text).map((p) => <p key={p}>{p}</p>)}
              </div>
            </div>
            <Reveal from="right">
              <div className="relative">
                <span aria-hidden className="absolute -right-3 -bottom-3 left-1/3 flex h-1/2 overflow-hidden rounded-lg sm:-right-5 sm:-bottom-5">
                  <span className="flex-1 bg-cyan" /><span className="flex-1 bg-magenta" /><span className="flex-1 bg-yellow" />
                </span>
                <CmsImage src={c.intro.image} alt={c.intro.imageAlt} width={1200} height={900} sizes="(min-width: 1024px) 44vw, 92vw" className="relative aspect-[4/3] w-full rounded-lg object-cover" />
              </div>
            </Reveal>
          </div>
        </section>
      )}
      {c.expertise.visible && (
        <section aria-labelledby="expertise-heading" className="on-dark section-y bg-charcoal text-white">
          <div className="wrap">
            <SectionHeading dark id="expertise-heading" heading={c.expertise.heading} highlight={c.expertise.highlight} />
            <ul className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {c.expertise.items.map((item, i) => (
                <li key={item.title}>
                  <Reveal delay={(i % 3) * 0.08} className="border-t border-white/20 pt-6">
                    <Icon name={item.icon} className={`size-9 ${ACCENTS[i % 3]}`} />
                    <h3 className="mt-4 text-xl">{item.title}</h3>
                    <p className="mt-2 leading-relaxed text-white/80">{item.text}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {c.clients.visible && (
        <section aria-labelledby="clients-heading" className="section-y">
          <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.6fr]">
            <SectionHeading id="clients-heading" heading={c.clients.heading} highlight={c.clients.highlight} text={c.clients.text} />
            <ul className="grid self-start border-t border-line sm:grid-cols-2 sm:gap-x-10">
              {c.clients.items.map((item, i) => (
                <li key={item} className="flex items-center gap-4 border-b border-line py-5 font-display text-xl font-bold">
                  <span aria-hidden className={`h-6 w-2 -skew-x-12 ${MARKS[i % 4]}`} />{item}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      {c.cta.visible && <CtaBand {...c.cta} />}
    </>
  );
}
