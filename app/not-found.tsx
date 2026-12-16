import type { Metadata } from "next";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Stripes } from "@/components/ui/stripes";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="on-dark relative isolate flex min-h-dvh items-center overflow-hidden bg-ink text-white">
      <Stripes shape="corner" className="absolute top-0 left-0 w-32" />
      <div className="wrap py-28">
        <h1 className="max-w-2xl text-[clamp(2.4rem,6vw,4.5rem)] leading-[1.04]">We could not find that page.</h1>
        <p className="mt-5 max-w-lg text-lg text-white/85">The link may be out of date, or the page may have moved.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className={buttonVariants({})}>Go to Home</Link>
          <Link href="/services" className={buttonVariants({ variant: "light" })}>View Services</Link>
        </div>
      </div>
    </main>
  );
}
