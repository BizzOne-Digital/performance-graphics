import { SectionHeading } from "@/components/ui/heading";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import type { PageContent } from "@/lib/content/defaults";

const TILES = ["bg-cyan text-ink", "bg-magenta text-white", "bg-yellow text-ink", "bg-ink text-white"];

export function Process({ process }: { process: PageContent["home"]["process"] }) {
  return (
    <section aria-labelledby="process-heading" className="section-y">
      <div className="wrap">
        <SectionHeading id="process-heading" heading={process.heading} highlight={process.highlight} text={process.text} />
        <ol className="mt-12 grid gap-y-9 sm:grid-cols-2 sm:gap-x-8 lg:grid-cols-4">
          {process.items.map((step, i) => (
            <li key={step.title} className="relative">
              {i < process.items.length - 1 && <span aria-hidden className="absolute top-8 right-0 left-24 hidden h-0.5 bg-line lg:block" />}
              <Reveal delay={i * 0.1} className="max-sm:flex max-sm:gap-5">
                <span className={`grid size-16 shrink-0 -skew-x-6 place-items-center rounded-md ${TILES[i % 4]}`}>
                  <Icon name={step.icon} className="size-8 skew-x-6" />
                </span>
                <div>
                  <h3 className="text-xl leading-snug sm:mt-6"><span className="text-slate">{i + 1}.</span> {step.title}</h3>
                  <p className="mt-2 leading-relaxed text-slate">{step.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
