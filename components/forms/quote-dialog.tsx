"use client";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { QuoteForm } from "./quote-form";

export default function QuoteDialog({ open, onOpenChange, service }: { open: boolean; onOpenChange: (open: boolean) => void; service: string }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onInteractOutside={(e) => e.preventDefault()}>
        <div aria-hidden className="flex h-1.5 overflow-hidden rounded-t-lg">
          <span className="flex-1 bg-cyan" />
          <span className="flex-1 bg-magenta" />
          <span className="flex-1 bg-yellow" />
        </div>
        <div className="p-5 sm:p-8">
          <DialogTitle className="pr-12 text-2xl sm:text-3xl">Request a Quote</DialogTitle>
          <DialogDescription className="mt-2 mb-6 text-slate">Fields marked with an asterisk are required.</DialogDescription>
          <QuoteForm defaultService={service} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
