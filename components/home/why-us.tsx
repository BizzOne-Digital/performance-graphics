import { SectionHeading } from "@/components/ui/heading";
import { Reveal } from "@/components/ui/reveal";
import type { PageContent } from "@/lib/content/defaults";

const MARKS = ["bg-cyan", "bg-magenta", "bg-yellow"];

export function WhyUs({ why }: { why: PageContent["home"]["why"] }) {
  return (
    <section aria-labelledby="why-heading" className="section-y">
      <div className="wrap grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.35fr]">
        <Reveal from="left">
          <div className="on-dark relative isolate overflow-hidden rounded-lg bg-ink px-8 py-12 text-white sm:px-12 sm:py-16">
            {/* CMYK bands cut across the panel like a vehicle wrap */}
            <svg aria-hidden viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-y-0 right-0 -z-10 h-full w-3/5">
              <path fill="#00bfea" d="M72 0H88L38 100H22Z" />
              <path fill="#ec008c" d="M88 0H100V8L54 100H38Z" />
              <path fill="#ffd600" d="M100 8V40L70 100H54Z" />
            </svg>
            <p>
              <span className="-ml-1.5 block font-display text-[clamp(6.5rem,15vw,11rem)] leading-[0.85] font-extrabold tracking-[-0.06em]">{why.statValue}</span>
              <span className="mt-5 block max-w-[9em] font-display text-2xl leading-tight font-bold">{why.statLabel}</span>
            </p>
          </div>
        </Reveal>
        <div>
          <SectionHeading id="why-heading" heading={why.heading} highlight={why.highlight} text={why.text} />
          <ul className="mt-9 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {why.items.map((item, i) => (
              <li key={item.title} className="flex gap-4">
                <span aria-hidden className={`mt-1.5 h-5 w-2 shrink-0 -skew-x-12 ${MARKS[i % 3]}`} />
                <div>
                  <h3 className="text-lg leading-snug">{item.title}</h3>
                  <p className="mt-1 leading-relaxed text-slate">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
