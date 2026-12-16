import Link from "next/link";
import { Arrow } from "@/components/ui/arrow";
import { buttonVariants } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import { Reveal } from "@/components/ui/reveal";
import type { PageContent } from "@/lib/content/defaults";
import { paragraphs } from "@/utils/format";

export function AboutSplit({ about }: { about: PageContent["home"]["about"] }) {
  return (
    <section aria-labelledby="about-heading" className="on-dark grid bg-charcoal text-white lg:grid-cols-[1.2fr_1fr]">
      <div className="relative min-h-[17rem] sm:min-h-[26rem] lg:min-h-[31rem]">
        <CmsImage src={about.image} alt={about.imageAlt} fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-[78%_center]" />
        <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[14%] bg-linear-to-r from-transparent to-charcoal lg:block" />
      </div>
      <div className="flex items-center px-[clamp(1.25rem,5vw,4.5rem)] py-16">
        <Reveal from="right" className="max-w-xl">
          <div className="border-l-[5px] border-yellow pl-6">
            <h2 id="about-heading" className="text-[clamp(2rem,2.9vw,3.1rem)] leading-[1.08]">{about.heading}</h2>
          </div>
          <div className="mt-6 grid gap-4 text-lg leading-relaxed text-white/85">
            {paragraphs(about.text).map((p) => <p key={p}>{p}</p>)}
          </div>
          <Link href="/about" className={buttonVariants({ variant: "light", className: "mt-8" })}>{about.buttonLabel}<Arrow /></Link>
        </Reveal>
      </div>
    </section>
  );
}
