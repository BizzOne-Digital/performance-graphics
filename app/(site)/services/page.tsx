import type { Metadata } from "next";
import { ServicePicker } from "@/components/services/service-picker";
import { ServiceSection } from "@/components/services/service-section";
import { PageBanner } from "@/components/site/page-banner";
import { getPage, getServices } from "@/lib/data/public";
import { pageMetadata } from "@/lib/seo";

export const generateMetadata = (): Promise<Metadata> => pageMetadata("services", "/services");

export default async function ServicesPage() {
  const [{ content: c }, services] = await Promise.all([getPage("services"), getServices()]);
  return (
    <>
      <PageBanner {...c.banner} />
      {services.length > 0 && (
        <nav aria-label="Services on this page" className="border-b border-line bg-white">
          <ul className="wrap flex gap-x-7 overflow-x-auto py-2 lg:flex-wrap">
            {services.map((s) => (
              <li key={s.slug} className="shrink-0">
                <a href={`#${s.slug}`} className="block py-3 text-[0.95rem] font-semibold whitespace-nowrap underline-offset-4 hover:text-cyan-deep hover:underline">{s.cardTitle || s.title}</a>
              </li>
            ))}
          </ul>
        </nav>
      )}
      {services.map((s, i) => <ServiceSection key={s.slug} service={s} index={i} />)}
      {services.length === 0 && <p className="wrap section-y text-lg">Our services list is being updated. Please contact us to discuss your project.</p>}
      {c.cta.visible && <ServicePicker copy={c.cta} />}
    </>
  );
}
