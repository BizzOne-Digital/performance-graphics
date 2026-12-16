"use client";
import { useSearchParams } from "next/navigation";
import { QuoteForm } from "./quote-form";

/** Preselects the service named in /contact?service=... */
export function QuoteFormFromUrl() {
  const service = useSearchParams().get("service") ?? "";
  return <QuoteForm key={service} defaultService={service} />;
}
