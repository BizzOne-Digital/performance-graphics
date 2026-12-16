"use client";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import { useSave } from "@/hooks/use-save";
import { savePage } from "@/lib/actions/content";
import type { Values } from "@/lib/content/fields";
import { getPageDef, seoFields } from "@/lib/content/page-defs";
import { cn } from "@/utils/cn";
import { Fields } from "./fields";
import { SaveBar } from "./save-bar";

type State = { seo: Values; content: Record<string, Values> };

export function PageForm({ slug, initial }: { slug: string; initial: State }) {
  const def = getPageDef(slug)!;
  const [state, setState] = useState(initial);
  const { pending, errors, dirty, markDirty, save } = useSave();
  const update = (next: State) => { setState(next); markDirty(); };
  const sections = [
    ...def.sections.map((s) => ({ ...s, path: `content.${s.key}.`, values: state.content[s.key], set: (v: Values) => update({ ...state, content: { ...state.content, [s.key]: v } }) })),
    { key: "seo", label: "Search engine listing", hint: undefined, fields: seoFields, path: "seo.", values: state.seo, set: (v: Values) => update({ ...state, seo: v }) },
  ];
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); save(() => savePage(slug, state)); }}>
      <div className="grid gap-3">
        {sections.map((s, i) => {
          const hasError = Object.keys(errors).some((k) => k.startsWith(s.path));
          return (
            <details key={s.key} open={i === 0 || hasError || undefined} className={cn("group rounded-lg border border-line bg-white", hasError && "border-[#c4122f]")}>
              <summary className="flex min-h-14 cursor-pointer list-none items-center gap-3 px-5 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
                {s.label}
                {s.values.visible === false && <span className="rounded bg-line px-2 py-0.5 font-sans text-sm font-semibold text-slate">Hidden</span>}
                <ChevronDown aria-hidden className="ml-auto size-5 transition-transform group-open:rotate-180" />
              </summary>
              <div className="border-t border-line p-5 sm:p-6">
                {s.hint && <p className="mb-5 text-slate">{s.hint}</p>}
                <Fields fields={s.fields} values={s.values} path={s.path} errors={errors} onChange={s.set} />
              </div>
            </details>
          );
        })}
      </div>
      <SaveBar pending={pending} dirty={dirty} />
    </form>
  );
}
