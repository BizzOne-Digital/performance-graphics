import Image from "next/image";
import Link from "next/link";
import { QuoteButton } from "@/components/forms/quote-provider";
import type { PublicSettings } from "@/lib/content/defaults";
import { MobileMenu } from "./mobile-menu";
import { NavLinks } from "./nav-links";

export function Header({ settings }: { settings: PublicSettings }) {
  return (
    <header className="site-header sticky top-0 z-40 bg-white">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:bg-ink focus:px-4 focus:py-3 focus:text-white">
        Skip to content
      </a>
      <div className="wrap flex h-[4.25rem] items-center justify-between gap-6 lg:h-[5.25rem]">
        <Link href="/" aria-label={`${settings.brandName} home`} className="shrink-0">
          <Image src={settings.logo} alt={`${settings.brandName}, ${settings.businessName}`} width={297} height={40} loading="eager" className="h-8 w-auto max-w-[62vw] object-contain object-left sm:h-9 xl:h-11" />
        </Link>
        <div className="flex items-center gap-6 xl:gap-9">
          <NavLinks />
          <QuoteButton variant="dark" size="sm" className="hidden min-h-11 px-5 sm:inline-flex">Request a Quote</QuoteButton>
          <MobileMenu phone={settings.phone} email={settings.email} />
        </div>
      </div>
    </header>
  );
}
