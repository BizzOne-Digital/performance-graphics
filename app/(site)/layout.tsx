import { QuoteProvider } from "@/components/forms/quote-provider";
import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { MobileBar } from "@/components/layout/mobile-bar";
import { MotionProvider } from "@/components/ui/reveal";
import { getPage, getServices, getSettings } from "@/lib/data/public";

export default async function SiteLayout({ children }: LayoutProps<"/">) {
  const [settings, services, contact] = await Promise.all([getSettings(), getServices(), getPage("contact")]);
  const { successHeading, successText } = contact.content.form;
  return (
    <QuoteProvider services={services.map(({ slug, title }) => ({ slug, title }))} copy={{ successHeading, successText }}>
      <MotionProvider>
        <Header settings={settings} />
        <main id="main" className="overflow-x-clip">{children}</main>
        <Footer settings={settings} services={services} />
        {settings.mobileBar && <MobileBar phone={settings.phone} />}
      </MotionProvider>
    </QuoteProvider>
  );
}
