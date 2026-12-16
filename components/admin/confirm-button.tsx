"use client";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import type { ActionResult } from "@/lib/actions/result";

type Props = {
  label: React.ReactNode;
  ariaLabel?: string;
  title: string;
  text: string;
  confirmLabel?: string;
  action: () => Promise<ActionResult>;
  redirectTo?: string;
  className?: string;
};

/** Asks before doing something that cannot be undone. */
export function ConfirmButton({ label, ariaLabel, title, text, confirmLabel = "Delete", action, redirectTo, className }: Props) {
  const [open, setOpen] = useState(false);
  const [pending, start] = useTransition();
  const router = useRouter();
  const run = () =>
    start(async () => {
      const result = await action().catch(() => ({ ok: false, message: "Something went wrong. Please try again." }));
      toast[result.ok ? "success" : "error"](result.message);
      if (!result.ok) return;
      setOpen(false);
      if (redirectTo) router.push(redirectTo);
      else router.refresh();
    });
  return (
    <>
      <Button variant="ghost" size="sm" aria-label={ariaLabel} onClick={() => setOpen(true)} className={className}>{label}</Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="p-6 sm:max-w-md sm:p-8">
          <DialogTitle className="pr-10 text-xl">{title}</DialogTitle>
          <DialogDescription className="mt-2 text-slate">{text}</DialogDescription>
          <div className="mt-6 flex justify-end gap-3">
            <DialogClose asChild><Button variant="outline" size="sm">Cancel</Button></DialogClose>
            <Button variant="danger" size="sm" disabled={pending} onClick={run}>{pending ? "Working" : confirmLabel}</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
