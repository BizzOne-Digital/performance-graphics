"use client";
import { useEffect, useState, useTransition } from "react";
import { toast } from "sonner";
import type { ActionResult } from "@/lib/actions/result";

/** Runs a save action, shows the outcome, and warns before leaving with unsaved edits. */
export function useSave() {
  const [pending, start] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [dirty, setDirty] = useState(false);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const save = (action: () => Promise<ActionResult>, onSuccess?: (result: ActionResult) => void) =>
    start(async () => {
      const result = await action().catch((): ActionResult => ({ ok: false, message: "Your changes could not be saved. Check your connection and try again." }));
      setErrors(result.errors ?? {});
      toast[result.ok ? "success" : "error"](result.message);
      if (result.ok) {
        setDirty(false);
        onSuccess?.(result);
      } else {
        requestAnimationFrame(() => document.querySelector<HTMLElement>('form [aria-invalid="true"]')?.focus());
      }
    });
  return { pending, errors, dirty, markDirty: () => setDirty(true), save };
}
