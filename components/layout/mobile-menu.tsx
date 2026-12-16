"use client";
import * as Dialog from "@radix-ui/react-dialog";
import { Mail, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { QuoteButton } from "@/components/forms/quote-provider";
import { overlayClass } from "@/components/ui/dialog";
import { NAV } from "@/lib/nav";
import { telHref } from "@/utils/format";

export function MobileMenu({ phone, email }: { phone: string; email: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const close = () => setOpen(false);
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label="Open menu" className="-mr-2 grid size-12 place-items-center rounded-md transition-colors hover:bg-ink/7 lg:hidden">
        <Menu aria-hidden className="size-7" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className={overlayClass} />
        <Dialog.Content
          aria-describedby={undefined}
          className="on-dark fixed inset-y-0 right-0 z-50 flex w-[min(22rem,88vw)] flex-col overflow-y-auto bg-ink px-6 pb-8 text-white data-[state=closed]:animate-drawer-out data-[state=open]:animate-drawer-in focus:outline-none"
        >
          <div className="flex h-[4.75rem] shrink-0 items-center justify-between">
            <Dialog.Title className="text-lg">Menu</Dialog.Title>
            <Dialog.Close aria-label="Close menu" className="-mr-2 grid size-12 place-items-center rounded-md hover:bg-white/10">
              <X aria-hidden className="size-7" />
            </Dialog.Close>
          </div>
          <nav aria-label="Mobile">
            <ul className="border-t border-white/15">
              {NAV.map(({ href, label }) => (
                <li key={href} className="border-b border-white/15">
                  <Link
                    href={href}
                    onClick={close}
                    aria-current={pathname === href ? "page" : undefined}
                    className="flex min-h-14 items-center border-l-4 border-transparent font-display text-xl font-bold transition-[padding,border-color] hover:pl-3 aria-[current=page]:border-magenta aria-[current=page]:pl-3"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <QuoteButton size="lg" className="mt-7 w-full" onOpen={close}>Request a Quote</QuoteButton>
          <div className="mt-6 grid gap-1">
            <a href={telHref(phone)} className="flex min-h-12 items-center gap-3 hover:text-cyan"><Phone aria-hidden className="size-5 text-cyan" />{phone}</a>
            <a href={`mailto:${email}`} className="flex min-h-12 items-center gap-3 break-all hover:text-cyan"><Mail aria-hidden className="size-5 shrink-0 text-cyan" />{email}</a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
