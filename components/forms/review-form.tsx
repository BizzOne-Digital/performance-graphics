"use client";
import { CircleCheck, LoaderCircle } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useFormErrors } from "@/hooks/use-form-errors";
import { issuesToErrors } from "@/lib/content/fields";
import { HONEYPOT, reviewSchema } from "@/lib/validation/forms";
import { Field, FormAlert } from "./field";
import { useQuote } from "./quote-provider";

export function ReviewForm() {
  const { services } = useQuote();
  const uid = useId();
  const { formRef, errors, showErrors, clearError } = useFormErrors();
  const [alert, setAlert] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done">("idle");
  const doneRef = useRef<HTMLDivElement>(null);
  const id = (name: string) => `${uid}-${name}`;
  useEffect(() => { if (state === "done") doneRef.current?.focus(); }, [state]);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const parsed = reviewSchema.safeParse(data);
    setAlert("");
    if (!parsed.success) {
      showErrors(issuesToErrors(parsed.error));
      setAlert("Please check the highlighted fields.");
      return;
    }
    showErrors({});
    setState("sending");
    try {
      const response = await fetch("/api/testimonials", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      const result = await response.json();
      if (result.success) return setState("done");
      setAlert(result.message);
      if (result.errors) showErrors(result.errors);
    } catch {
      setAlert("We could not reach the server. Check your connection and try again.");
    }
    setState("idle");
  }

  if (state === "done") {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className="py-8 text-center focus:outline-none">
        <CircleCheck aria-hidden strokeWidth={1.5} className="mx-auto size-16 text-cyan-deep" />
        <h3 className="mt-4 text-2xl">Thank you for your review.</h3>
        <p className="mt-2 text-slate">It has been sent for approval and will appear here once it has been read.</p>
      </div>
    );
  }
  return (
    <form ref={formRef} onSubmit={submit} onChange={(e) => clearError((e.target as unknown as HTMLInputElement).name)} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field id={id("name")} label="Your name" required error={errors.name}>{(c) => <input {...c} name="name" autoComplete="name" maxLength={80} className="field" />}</Field>
      <Field id={id("company")} label="Company name" error={errors.company}>{(c) => <input {...c} name="company" autoComplete="organization" maxLength={120} className="field" />}</Field>
      <Field id={id("email")} label="Email address" required error={errors.email} hint="Used to verify your review. Never published." className="sm:col-span-2">{(c) => <input {...c} name="email" type="email" autoComplete="email" maxLength={160} className="field" />}</Field>
      <Field id={id("service")} label="Service" error={errors.service}>
        {(c) => (
          <select {...c} name="service" defaultValue="" className="field">
            <option value="">Not specified</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
          </select>
        )}
      </Field>
      <Field id={id("rating")} label="Rating" error={errors.rating}>
        {(c) => (
          <select {...c} name="rating" defaultValue="" className="field">
            <option value="">No rating</option>
            {[5, 4, 3, 2, 1].map((n) => <option key={n} value={n}>{n} out of 5</option>)}
          </select>
        )}
      </Field>
      <Field id={id("content")} label="Your review" required error={errors.content} className="sm:col-span-2">{(c) => <textarea {...c} name="content" rows={5} maxLength={1500} className="field resize-y" />}</Field>
      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden"><label>Fax number <input name={HONEYPOT} tabIndex={-1} autoComplete="off" /></label></div>
      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-[0.95rem]">
          <input type="checkbox" name="consent" value="yes" aria-required aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? id("consent-error") : undefined} className="mt-0.5 size-5 shrink-0 accent-cyan-deep" />
          <span>This review reflects my own experience, and it may be published with my name and company.<span aria-hidden className="text-magenta-deep"> *</span></span>
        </label>
        {errors.consent && <p id={id("consent-error")} className="mt-1.5 text-sm font-medium text-[#b3122c]">{errors.consent}</p>}
      </div>
      <div className="grid gap-4 sm:col-span-2">
        <FormAlert message={alert} />
        <Button type="submit" size="lg" disabled={state === "sending"} className="w-full sm:w-auto sm:justify-self-start">
          {state === "sending" && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
          {state === "sending" ? "Sending" : "Submit Review"}
        </Button>
      </div>
    </form>
  );
}
