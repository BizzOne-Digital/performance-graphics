import type { Metadata } from "next";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { Suspense } from "react";
import { QuoteForm } from "@/components/forms/quote-form";
import { QuoteFormFromUrl } from "@/components/forms/quote-form-from-url";
import { PageBanner } from "@/components/site/page-banner";
import { getPage, getSettings } from "@/lib/data/public";
import { pageMetadata } from "@/lib/seo";
import { telHref } from "@/utils/format";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("contact", "/contact");

export default async function ContactPage() {
  const [{ content: c }, s] = await Promise.all([getPage("contact"), getSettings()]);
  const rows = [
    { icon: Phone, label: "Phone", value: s.phone, href: telHref(s.phone) },
    { icon: Mail, label: "Email", value: s.email, href: `mailto:${s.email}` },
    { icon: Globe, label: "Website", value: s.website.replace(/^https?:\/\/|\/$/g, ""), href: s.website },
    { icon: MapPin, label: "Service availability", value: s.serviceArea },
  ];
  return (
    <>
      <PageBanner {...c.banner} />
      <section aria-label="Contact details and quote form" className="section-y bg-mist">
        <div className="wrap grid gap-x-14 gap-y-12 lg:grid-cols-[0.8fr_1.4fr]">
          <div>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] leading-tight">{c.details.heading}</h2>
            <p className="mt-3 text-lg leading-relaxed text-slate">{c.details.text}</p>
            <p className="mt-8 font-display text-lg font-bold">{s.businessName}</p>
            <dl className="mt-3 border-t border-line">
              {rows.filter((r) => r.value).map(({ icon: Glyph, label, value, href }) => (
                <div key={label} className="grid grid-cols-[2.75rem_1fr] items-center border-b border-line py-4">
                  <Glyph aria-hidden strokeWidth={1.75} className="row-span-2 size-6 text-cyan-deep" />
                  <dt className="text-sm text-slate">{label}</dt>
                  <dd className="col-start-2 min-w-0 font-semibold break-words">
                    {href ? <a href={href} className="-my-1 inline-block py-1 underline-offset-4 hover:text-cyan-deep hover:underline">{value}</a> : value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
          <div id="quote" className="rounded-lg border border-line bg-white p-5 sm:p-8 lg:p-10">
            <h2 className="text-2xl sm:text-3xl">{c.form.heading}</h2>
            <p className="mt-2 mb-7 text-slate">{c.form.text}</p>
            <Suspense fallback={<QuoteForm />}><QuoteFormFromUrl /></Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
