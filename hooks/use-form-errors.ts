"use client";
import { useCallback, useRef, useState } from "react";

/** Tracks field errors and moves focus to the first invalid control. */
export function useFormErrors() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const showErrors = useCallback((next: Record<string, string>) => {
    setErrors(next);
    requestAnimationFrame(() => formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus());
  }, []);
  const clearError = useCallback(
    (name: string) =>
      setErrors((current) => {
        if (!current[name]) return current;
        const next = { ...current };
        delete next[name];
        return next;
      }),
    [],
  );
  return { formRef, errors, showErrors, clearError };
}
