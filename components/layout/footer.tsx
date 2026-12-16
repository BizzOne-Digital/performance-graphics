import { Mail, Phone } from "lucide-react";
import { cacheLife } from "next/cache";
import Image from "next/image";
import Link from "next/link";
import { QuoteButton } from "@/components/forms/quote-provider";
import type { PublicSettings, ServiceItem } from "@/lib/content/defaults";
import { NAV } from "@/lib/nav";
import { telHref } from "@/utils/format";
import { SocialLinks } from "./social-links";

async function CurrentYear() {
  "use cache";
  cacheLife("hours");
  return new Date().getFullYear();
}

const link = "py-1.5 text-white/78 transition-colors hover:text-cyan";

export function Footer({ settings, services }: { settings: PublicSettings; services: ServiceItem[] }) {
  return (
    <footer className="on-dark bg-ink text-white">
      <div aria-hidden className="flex h-1.5">
        <span className="flex-1 bg-cyan" />
        <span className="flex-1 bg-magenta" />
        <span className="flex-1 bg-yellow" />
      </div>
      <div className="wrap grid gap-x-10 gap-y-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.6fr_1.1fr_auto]">
        <div>
          <Image src={settings.logoLight} alt={`${settings.brandName}, ${settings.businessName}`} width={297} height={40} className="h-10 w-auto max-w-full object-contain object-left" />
          <p className="mt-6 max-w-sm leading-relaxed text-white/78">{settings.footerText}</p>
          <SocialLinks links={settings} />
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 text-lg">Explore</h2>
          <ul>{NAV.map((n) => <li key={n.href}><Link href={n.href} className={`${link} inline-block`}>{n.label}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Popular services">
          <h2 className="mb-3 text-lg">Popular services</h2>
          <ul>{services.slice(0, 6).map((s) => <li key={s.slug}><Link href={`/services#${s.slug}`} className={`${link} inline-block`}>{s.title}</Link></li>)}</ul>
        </nav>
        <div>
          <h2 className="mb-3 text-lg">Start a project</h2>
          <a href={telHref(settings.phone)} className={`${link} flex items-center gap-3`}><Phone aria-hidden className="size-5 text-cyan" />{settings.phone}</a>
          <a href={`mailto:${settings.email}`} className={`${link} flex items-center gap-3 [overflow-wrap:anywhere]`}><Mail aria-hidden className="size-5 shrink-0 text-cyan" />{settings.email}</a>
          <QuoteButton className="mt-5">Request a Quote</QuoteButton>
        </div>
      </div>
      <div className="border-t border-white/15">
        <div className="wrap flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-5 text-sm text-white/72">
          <p>Copyright <CurrentYear /> {settings.businessName} All rights reserved.</p>
          <Link href="/privacy" className="py-1.5 hover:text-cyan">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
