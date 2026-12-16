import { getImageProps } from "next/image";
import Link from "next/link";
import { QuoteButton } from "@/components/forms/quote-provider";
import { buttonVariants } from "@/components/ui/button";
import { Highlighted } from "@/components/ui/heading";
import { Stripes } from "@/components/ui/stripes";
import type { PageContent } from "@/lib/content/defaults";
import { IMAGE_FALLBACK, isUsableImage } from "@/utils/images";

const safe = (src: string) => (isUsableImage(src) ? src : IMAGE_FALLBACK);

/** Art-directed hero: phones load a portrait crop, larger screens the wide scene. */
export function Hero({ hero }: { hero: PageContent["home"]["hero"] }) {
  const common = { alt: hero.imageAlt, sizes: "100vw", quality: 82 };
  const desktop = getImageProps({ ...common, src: safe(hero.imageDesktop), width: 2400, height: 875 }).props;
  const mobile = getImageProps({ ...common, src: safe(hero.imageMobile), width: 1080, height: 1600 }).props;
  return (
    <section className="on-dark relative isolate flex flex-col overflow-hidden bg-ink text-white max-lg:pb-[70vw] lg:min-h-[max(31rem,36.25vw)] lg:justify-center">
      <picture className="absolute inset-x-0 bottom-0 -z-20 max-lg:[mask-image:linear-gradient(transparent,black_35%)] lg:inset-0 lg:max-xl:translate-x-[17%]">
        <source media="(min-width: 1024px)" srcSet={desktop.srcSet} sizes="100vw" />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt and optimized sources come from getImageProps */}
        <img {...mobile} loading="eager" fetchPriority="high" className="h-auto w-full lg:h-full lg:object-cover lg:object-right" />
      </picture>
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-[linear-gradient(90deg,#10151c_0%,rgb(16_21_28/0.9)_30%,rgb(16_21_28/0.5)_42%,transparent_56%)] lg:block lg:max-xl:bg-[linear-gradient(90deg,#10151c_0%,rgb(16_21_28/0.96)_40%,transparent_66%)] 2xl:bg-[linear-gradient(90deg,#10151c_0%,rgb(16_21_28/0.92)_38%,rgb(16_21_28/0.6)_50%,transparent_62%)]" />
      <Stripes shape="corner" className="absolute top-0 left-0 w-[4.5rem] sm:w-24 lg:w-32" />
      <div className="wrap relative pt-20 pb-6 lg:py-12">
        <h1 className="max-w-[11.5em] text-[clamp(2.6rem,4.5vw,5.25rem)] leading-[1.02]">
          <Highlighted text={hero.heading} phrase={hero.highlight} className="text-cyan" />
        </h1>
        <span aria-hidden className="mt-6 block h-1.5 w-16 bg-yellow" />
        <p className="mt-5 max-w-md text-lg leading-relaxed text-white/92 lg:text-xl">{hero.text}</p>
        <div className="mt-8 flex flex-wrap gap-3.5">
          <QuoteButton size="lg">{hero.primaryLabel}</QuoteButton>
          <Link href="/services" className={buttonVariants({ variant: "light", size: "lg" })}>{hero.secondaryLabel}</Link>
        </div>
        {hero.trust.length > 0 && (
          <ul className="mt-8 flex flex-col gap-y-1.5 text-[0.95rem] sm:flex-row sm:flex-wrap sm:items-center font-semibold lg:text-base">
            {hero.trust.map((item, i) => (
              <li key={item} className="flex items-center">
                {i > 0 && <span aria-hidden className="mx-3.5 hidden h-4 w-0.5 -skew-x-12 bg-magenta sm:block" />}
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
