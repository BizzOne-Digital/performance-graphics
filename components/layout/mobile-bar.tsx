import { Phone } from "lucide-react";
import { QuoteButton } from "@/components/forms/quote-provider";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";
import { telHref } from "@/utils/format";

/** Phone-only shortcuts. Takes its own space at the end of the page, so it never covers content. */
export function MobileBar({ phone }: { phone: string }) {
  return (
    <div className="sticky bottom-0 z-30 grid grid-cols-2 gap-2.5 border-t border-line bg-white px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] sm:hidden">
      <a href={telHref(phone)} className={cn(buttonVariants({ variant: "outline" }), "px-2")}>
        <Phone aria-hidden className="size-5" /> Call Now
      </a>
      <QuoteButton arrow={false} className="px-2">Get a Quote</QuoteButton>
    </div>
  );
}
