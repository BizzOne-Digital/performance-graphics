"use client";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import { Field } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { emptyValues, type FieldDef, type Values } from "@/lib/content/fields";
import { cn } from "@/utils/cn";
import { ImageUpload } from "./image-upload";

type ListProps = { fields: FieldDef[]; values: Values; path?: string; errors: Record<string, string>; onChange: (values: Values) => void };

/** Renders form controls from field definitions, including nested lists. */
export function Fields({ fields, values, path = "", errors, onChange }: ListProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2">
      {fields.map((f) => (
        <FieldControl key={f.key} field={f} value={values[f.key]} path={path + f.key} errors={errors} onChange={(v) => onChange({ ...values, [f.key]: v })} />
      ))}
    </div>
  );
}

type ControlProps = { field: FieldDef; value: unknown; path: string; errors: Record<string, string>; onChange: (value: unknown) => void };
const iconButton = "grid size-10 place-items-center rounded-md text-slate transition-colors hover:bg-ink/7 hover:text-ink disabled:opacity-30";

function FieldControl({ field: f, value, path, errors, onChange }: ControlProps) {
  const id = `f-${path.replace(/\./g, "-")}`;
  const error = errors[path];
  const wide = f.type !== "text" && f.type !== "slug" && f.type !== "email" && f.type !== "tel" && f.type !== "url" && f.type !== "select" && f.type !== "number";

  if (f.type === "switch") {
    return (
      <div className="sm:col-span-2">
        <label className="flex cursor-pointer items-center gap-3.5">
          <input type="checkbox" role="switch" checked={Boolean(value)} onChange={(e) => onChange(e.target.checked)} aria-describedby={f.hint ? `${id}-hint` : undefined} className="peer sr-only" />
          <span aria-hidden className="relative h-7 w-12 shrink-0 rounded-full bg-[#8b949e] transition-colors peer-checked:bg-cyan-deep peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cyan-deep after:absolute after:top-1 after:left-1 after:size-5 after:rounded-full after:bg-white after:transition-transform peer-checked:after:translate-x-5" />
          <span className="font-semibold">{f.label}</span>
        </label>
        {f.hint && <p id={`${id}-hint`} className="mt-1.5 text-sm text-slate">{f.hint}</p>}
      </div>
    );
  }

  if (f.type === "strings" || f.type === "objects") {
    const list = (Array.isArray(value) ? value : []) as (string | Values)[];
    const update = (i: number, v: string | Values) => onChange(list.map((x, n) => (n === i ? v : x)));
    const move = (i: number, by: number) => {
      const next = [...list];
      [next[i], next[i + by]] = [next[i + by], next[i]];
      onChange(next);
    };
    const noun = f.type === "objects" ? f.itemLabel : "Item";
    const tools = (i: number) => (
      <div className="flex">
        <button type="button" aria-label={`Move ${noun.toLowerCase()} ${i + 1} up`} disabled={i === 0} onClick={() => move(i, -1)} className={iconButton}><ArrowUp aria-hidden className="size-4" /></button>
        <button type="button" aria-label={`Move ${noun.toLowerCase()} ${i + 1} down`} disabled={i === list.length - 1} onClick={() => move(i, 1)} className={iconButton}><ArrowDown aria-hidden className="size-4" /></button>
        <button type="button" aria-label={`Remove ${noun.toLowerCase()} ${i + 1}`} onClick={() => onChange(list.filter((_, n) => n !== i))} className={cn(iconButton, "hover:text-[#b3122c]")}><Trash2 aria-hidden className="size-4" /></button>
      </div>
    );
    return (
      <fieldset className="min-w-0 sm:col-span-2">
        <legend className="mb-2 text-sm font-semibold">{f.label}</legend>
        <ul className="grid gap-3">
          {list.map((item, i) =>
            f.type === "strings" ? (
              <li key={i}>
                <div className="flex gap-1">
                  <input aria-label={`${f.label}, line ${i + 1}`} aria-invalid={errors[`${path}.${i}`] ? true : undefined} value={String(item)} maxLength={f.max} onChange={(e) => update(i, e.target.value)} className="field" />
                  {tools(i)}
                </div>
                {errors[`${path}.${i}`] && <p className="mt-1 text-sm font-medium text-[#b3122c]">{errors[`${path}.${i}`]}</p>}
              </li>
            ) : (
              <li key={i} className="rounded-md border border-line bg-mist/60 p-4">
                <div className="mb-3 flex items-center justify-between"><p className="font-semibold">{noun} {i + 1}</p>{tools(i)}</div>
                <Fields fields={f.fields} values={item as Values} path={`${path}.${i}.`} errors={errors} onChange={(v) => update(i, v)} />
              </li>
            ),
          )}
        </ul>
        {error && <p className="mt-1.5 text-sm font-medium text-[#b3122c]">{error}</p>}
        <Button variant="outline" size="sm" className="mt-3" disabled={list.length >= f.maxItems} onClick={() => onChange([...list, f.type === "strings" ? "" : emptyValues(f.fields)])}>
          <Plus aria-hidden className="size-4" />Add {noun.toLowerCase()}
        </Button>
        {list.length >= f.maxItems && <p className="mt-2 text-sm text-slate">This list can hold up to {f.maxItems}.</p>}
      </fieldset>
    );
  }

  return (
    <Field id={id} label={f.label} error={error} hint={f.hint} required={f.required} className={cn(wide && "sm:col-span-2")}>
      {(c) => {
        const common = { ...c, className: "field", value: value == null ? "" : String(value) };
        if (f.type === "image")
          return <ImageUpload id={c.id} describedBy={c["aria-describedby"]} invalid={Boolean(error)} value={String(value ?? "")} folder={f.folder} label={f.label} removable={!f.required} onChange={onChange} />;
        if (f.type === "textarea")
          return <textarea {...common} rows={f.max > 400 ? 6 : 3} maxLength={f.max} onChange={(e) => onChange(e.target.value)} className="field resize-y" />;
        if (f.type === "select")
          return (
            <select {...common} onChange={(e) => onChange(e.target.value)}>
              {f.options.map((o) => (typeof o === "string" ? <option key={o} value={o}>{o}</option> : <option key={o.value} value={o.value}>{o.label}</option>))}
            </select>
          );
        if (f.type === "number")
          return <input {...common} type="number" min={f.min} max={f.max} onChange={(e) => onChange(e.target.value === "" ? null : e.target.valueAsNumber)} />;
        const type = f.type === "email" || f.type === "tel" || f.type === "url" ? f.type : "text";
        return <input {...common} type={type} maxLength={"max" in f ? f.max : 300} onChange={(e) => onChange(e.target.value)} />;
      }}
    </Field>
  );
}
