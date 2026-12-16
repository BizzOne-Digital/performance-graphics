"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { createContext, useCallback, useContext, useState } from "react";
import { usePathname } from "next/navigation";
import type { VariantProps } from "class-variance-authority";
import { Arrow } from "@/components/ui/arrow";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/utils/cn";

const QuoteDialog = dynamic(() => import("./quote-dialog"), { ssr: false });

export type ServiceOption = { slug: string; title: string };
export type FormCopy = { successHeading: string; successText: string };
type Context = { openQuote: (service?: string) => void; services: ServiceOption[]; copy: FormCopy };
const QuoteContext = createContext<Context | null>(null);

export function useQuote() {
  const value = useContext(QuoteContext);
  if (!value) throw new Error("useQuote must be used inside QuoteProvider");
  return value;
}

export function QuoteProvider({ children, services, copy }: { children: React.ReactNode; services: ServiceOption[]; copy: FormCopy }) {
  // `key` gives every opening a fresh form. The dialog code loads on first use.
  const [state, setState] = useState({ open: false, key: 0, service: "" });
  const openQuote = useCallback((service = "") => setState((s) => ({ open: true, key: s.key + 1, service })), []);
  return (
    <QuoteContext.Provider value={{ openQuote, services, copy }}>
      {children}
      {state.key > 0 && (
        <QuoteDialog key={state.key} open={state.open} onOpenChange={(open) => setState((s) => ({ ...s, open }))} service={state.service} />
      )}
    </QuoteContext.Provider>
  );
}

type Props = VariantProps<typeof buttonVariants> & {
  service?: string;
  className?: string;
  children: React.ReactNode;
  arrow?: boolean;
  onOpen?: () => void;
};

/**
 * A real link to the contact form that opens the quote dialog instead when
 * JavaScript is available. On the contact page it scrolls to the form.
 */
export function QuoteButton({ service, className, variant, size, children, arrow = true, onOpen }: Props) {
  const { openQuote } = useQuote();
  const onContactPage = usePathname() === "/contact";
  return (
    <Link
      href={`/contact${service ? `?service=${service}` : ""}#quote`}
      prefetch={false}
      className={cn(buttonVariants({ variant, size }), className)}
      onClick={(event) => {
        onOpen?.();
        if (onContactPage || event.metaKey || event.ctrlKey || event.shiftKey) return;
        event.preventDefault();
        openQuote(service);
      }}
    >
      {children}
      {arrow && <Arrow />}
    </Link>
  );
}
