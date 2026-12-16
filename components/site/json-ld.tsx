import { SITE_URL } from "@/lib/config";
import { getServices, getSettings } from "@/lib/data/public";

/** Business facts only. No street address or hours until they are verified. */
export async function BusinessJsonLd() {
  const [s, services] = await Promise.all([getSettings(), getServices()]);
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: s.businessName,
    alternateName: s.brandName,
    description: s.seoDescription,
    url: SITE_URL,
    telephone: s.phone,
    email: s.email,
    logo: `${SITE_URL}${s.logo}`,
    image: `${SITE_URL}${s.seoImage}`,
    areaServed: { "@type": "Country", name: "Canada" },
    sameAs: [s.facebook, s.instagram, s.linkedin, s.youtube].filter(Boolean),
    makesOffer: services.map((x) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: x.title, description: x.summary, url: `${SITE_URL}/services#${x.slug}` },
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
