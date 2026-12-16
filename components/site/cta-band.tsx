import { QuoteButton } from "@/components/forms/quote-provider";
import { Stripes } from "@/components/ui/stripes";

export function CtaBand({ heading, text, buttonLabel }: { heading: string; text: string; buttonLabel: string }) {
  return (
    <section aria-labelledby="cta-heading" className="relative isolate overflow-hidden border-t border-line bg-white">
      <Stripes shape="band" className="absolute inset-y-0 right-0 -z-10 h-full w-56 max-lg:hidden xl:w-[19rem]" />
      <div className="wrap flex flex-col gap-x-12 gap-y-7 py-14 lg:flex-row lg:items-center lg:py-20 lg:pr-60 2xl:pr-48">
        <div className="flex-1">
          <h2 id="cta-heading" className="text-[clamp(1.9rem,2.7vw,2.5rem)] leading-tight">{heading}</h2>
          {text && <p className="mt-2 text-lg text-slate">{text}</p>}
        </div>
        <QuoteButton size="lg" className="self-start lg:self-center">{buttonLabel}</QuoteButton>
      </div>
      <div aria-hidden className="flex h-2 lg:hidden">
        <span className="flex-1 bg-cyan" /><span className="flex-1 bg-magenta" /><span className="flex-1 bg-yellow" />
      </div>
    </section>
  );
}
