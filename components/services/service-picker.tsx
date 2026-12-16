"use client";
import { useState } from "react";
import { QuoteButton, useQuote } from "@/components/forms/quote-provider";
import type { PageContent } from "@/lib/content/defaults";

export function ServicePicker({ copy }: { copy: PageContent["services"]["cta"] }) {
  const { services } = useQuote();
  const [service, setService] = useState("");
  return (
    <section aria-labelledby="picker-heading" className="on-dark bg-ink text-white">
      <div className="wrap grid items-end gap-x-16 gap-y-8 py-16 lg:grid-cols-2 lg:py-20">
        <div>
          <h2 id="picker-heading" className="text-[clamp(1.9rem,3.4vw,2.9rem)] leading-tight">{copy.heading}</h2>
          <p className="mt-3 max-w-lg text-lg text-white/82">{copy.text}</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <div className="flex-1">
            <label htmlFor="service-picker" className="mb-2 block text-sm font-semibold">Service</label>
            <select id="service-picker" value={service} onChange={(e) => setService(e.target.value)} className="field min-h-14">
              <option value="">Select a service</option>
              {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
              <option value="other">Other or not sure</option>
            </select>
          </div>
          <QuoteButton service={service} size="lg">{copy.buttonLabel}</QuoteButton>
        </div>
      </div>
    </section>
  );
}
