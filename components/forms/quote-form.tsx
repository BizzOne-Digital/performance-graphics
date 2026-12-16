"use client";
import { CircleCheck, ImagePlus, LoaderCircle, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useFormErrors } from "@/hooks/use-form-errors";
import { CONTACT_METHODS, CUSTOMER_TYPES } from "@/lib/config";
import { issuesToErrors } from "@/lib/content/fields";
import { HONEYPOT, inquirySchema } from "@/lib/validation/forms";
import { IMAGE_ACCEPT, prepareImage } from "@/utils/compress-image";
import { Field, FormAlert } from "./field";
import { useQuote } from "./quote-provider";

type Attachment = { file: File; preview: string };

export function QuoteForm({ defaultService = "" }: { defaultService?: string }) {
  const { services, copy } = useQuote();
  const uid = useId();
  const { formRef, errors, showErrors, clearError } = useFormErrors();
  const [alert, setAlert] = useState("");
  const [sending, setSending] = useState(false);
  const [reference, setReference] = useState("");
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const successRef = useRef<HTMLDivElement>(null);
  const id = (name: string) => `${uid}-${name}`;

  useEffect(() => () => { if (attachment) URL.revokeObjectURL(attachment.preview); }, [attachment]);
  useEffect(() => { if (reference) successRef.current?.focus(); }, [reference]);

  async function pickImage(file?: File) {
    clearError("image");
    if (!file) return;
    try {
      const ready = await prepareImage(file);
      setAttachment({ file: ready, preview: URL.createObjectURL(ready) });
    } catch (error) {
      setAttachment(null);
      showErrors({ ...errors, image: (error as Error).message });
    }
    if (fileInput.current) fileInput.current.value = "";
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const parsed = inquirySchema.safeParse(Object.fromEntries(data));
    setAlert("");
    if (!parsed.success) {
      showErrors(issuesToErrors(parsed.error));
      setAlert("Please check the highlighted fields.");
      return;
    }
    showErrors({});
    if (attachment) data.set("image", attachment.file);
    setSending(true);
    try {
      const response = await fetch("/api/inquiries", { method: "POST", body: data });
      const result = await response.json();
      if (result.success) return setReference(result.reference);
      setAlert(result.message);
      if (result.errors) showErrors(result.errors);
    } catch {
      setAlert("We could not reach the server. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  if (reference) {
    return (
      <div ref={successRef} tabIndex={-1} role="status" className="py-6 text-center focus:outline-none">
        <CircleCheck aria-hidden strokeWidth={1.5} className="mx-auto size-16 text-cyan-deep" />
        <h3 className="mt-4 text-2xl">{copy.successHeading}</h3>
        <p className="mx-auto mt-3 max-w-md text-slate">{copy.successText}</p>
        <p className="mt-5 inline-block rounded-md bg-mist px-4 py-2.5">
          Your reference: <strong>{reference}</strong>
        </p>
        <p className="mt-5">
          <Button variant="ghost" size="sm" onClick={() => { setReference(""); setAttachment(null); }}>Send another request</Button>
        </p>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={submit} onChange={(e) => clearError((e.target as unknown as HTMLInputElement).name)} noValidate className="grid gap-5 sm:grid-cols-2">
      <Field id={id("name")} label="Full name" required error={errors.name}>
        {(c) => <input {...c} name="name" autoComplete="name" maxLength={80} className="field" />}
      </Field>
      <Field id={id("company")} label="Company name" error={errors.company}>
        {(c) => <input {...c} name="company" autoComplete="organization" maxLength={120} className="field" />}
      </Field>
      <Field id={id("email")} label="Email address" required error={errors.email}>
        {(c) => <input {...c} name="email" type="email" autoComplete="email" maxLength={160} className="field" />}
      </Field>
      <Field id={id("phone")} label="Phone number" required error={errors.phone}>
        {(c) => <input {...c} name="phone" type="tel" autoComplete="tel" maxLength={40} className="field" />}
      </Field>
      <Field id={id("type")} label="Customer type" required error={errors.customerType}>
        {(c) => (
          <select {...c} name="customerType" defaultValue="" className="field">
            <option value="" disabled>Select one</option>
            {CUSTOMER_TYPES.map((t) => <option key={t}>{t}</option>)}
          </select>
        )}
      </Field>
      <Field id={id("service")} label="Service required" required error={errors.service}>
        {(c) => (
          <select {...c} name="service" defaultValue={defaultService === "other" || services.some((s) => s.slug === defaultService) ? defaultService : ""} className="field">
            <option value="" disabled>Select a service</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
            <option value="other">Other or not sure</option>
          </select>
        )}
      </Field>
      <Field id={id("location")} label="Project location" required error={errors.location} hint="City or town is fine.">
        {(c) => <input {...c} name="location" autoComplete="address-level2" maxLength={160} className="field" />}
      </Field>
      <Field id={id("method")} label="Preferred contact method" required error={errors.contactMethod}>
        {(c) => (
          <select {...c} name="contactMethod" defaultValue="" className="field">
            <option value="" disabled>Select one</option>
            {CONTACT_METHODS.map((t) => <option key={t}>{t}</option>)}
          </select>
        )}
      </Field>
      <Field id={id("message")} label="Project description" required error={errors.message} className="sm:col-span-2" hint="Sizes, quantities, vehicle types and timing all help us quote accurately.">
        {(c) => <textarea {...c} name="message" rows={4} maxLength={4000} className="field resize-y" />}
      </Field>

      <div className="sm:col-span-2">
        <p className="mb-1.5 text-sm font-semibold" id={id("image-label")}>Reference image</p>
        <input ref={fileInput} type="file" accept={IMAGE_ACCEPT} className="sr-only" tabIndex={-1} aria-hidden onChange={(e) => pickImage(e.target.files?.[0])} />
        {attachment ? (
          <div className="flex items-center gap-4 rounded-md border border-line p-2.5">
            {/* eslint-disable-next-line @next/next/no-img-element -- local preview of a file not yet uploaded */}
            <img src={attachment.preview} alt="Preview of your reference image" className="size-16 rounded object-cover" />
            <p className="flex-1 text-sm">Image ready to send</p>
            <Button variant="ghost" size="sm" onClick={() => setAttachment(null)}>
              <X aria-hidden className="size-4" /> Remove
            </Button>
          </div>
        ) : (
          <button
            type="button"
            aria-describedby={`${id("image-label")} ${id("image-hint")}`}
            onClick={() => fileInput.current?.click()}
            className="flex min-h-16 w-full items-center gap-3 rounded-md border border-dashed border-[#8b949e] px-4 text-left transition-colors hover:border-cyan-deep hover:bg-mist"
          >
            <ImagePlus aria-hidden className="size-6 shrink-0 text-cyan-deep" />
            <span>
              <span className="block font-semibold">Add an image</span>
              <span id={id("image-hint")} className="text-sm text-slate">Optional. JPG, PNG, WebP or AVIF, up to 8 MB.</span>
            </span>
          </button>
        )}
        {errors.image && <p role="alert" className="mt-1.5 text-sm font-medium text-[#b3122c]">{errors.image}</p>}
      </div>

      <div aria-hidden className="absolute -left-[9999px] h-0 overflow-hidden">
        <label>Fax number <input name={HONEYPOT} tabIndex={-1} autoComplete="off" /></label>
      </div>

      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-start gap-3 text-[0.95rem]">
          <input type="checkbox" name="consent" value="yes" aria-required aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? id("consent-error") : undefined} className="mt-0.5 size-5 shrink-0 accent-cyan-deep" />
          <span>
            I agree that Performance Graphics Ink Inc. may contact me about this request. See the{" "}
            <Link href="/privacy" target="_blank" className="font-medium underline underline-offset-2">Privacy Policy</Link>.
            <span aria-hidden className="text-magenta-deep"> *</span>
          </span>
        </label>
        {errors.consent && <p id={id("consent-error")} className="mt-1.5 text-sm font-medium text-[#b3122c]">{errors.consent}</p>}
      </div>

      <div className="grid gap-4 sm:col-span-2">
        <FormAlert message={alert} />
        <Button type="submit" size="lg" disabled={sending} className="w-full sm:w-auto sm:justify-self-start">
          {sending && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
          {sending ? "Sending" : "Send Quote Request"}
        </Button>
      </div>
    </form>
  );
}
