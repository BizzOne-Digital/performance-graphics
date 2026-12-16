"use client";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useSave } from "@/hooks/use-save";
import { cleanUploads, saveSettings } from "@/lib/actions/content";
import type { Values } from "@/lib/content/fields";
import { settingsGroups } from "@/lib/content/page-defs";
import { Fields } from "./fields";
import { SaveBar } from "./save-bar";

export function SettingsForm({ initial }: { initial: Values }) {
  const [values, setValues] = useState(initial);
  const { pending, errors, dirty, markDirty, save } = useSave();
  return (
    <form noValidate onSubmit={(e) => { e.preventDefault(); save(() => saveSettings(values)); }}>
      <div className="grid gap-5">
        {settingsGroups.map((g) => (
          <section key={g.label} className="rounded-lg border border-line bg-white p-5 sm:p-7">
            <h2 className="text-xl">{g.label}</h2>
            {g.hint && <p className="mt-1 text-slate">{g.hint}</p>}
            <div className="mt-5"><Fields fields={g.fields} values={values} errors={errors} onChange={(v) => { setValues(v); markDirty(); }} /></div>
          </section>
        ))}
      </div>
      <SaveBar pending={pending} dirty={dirty} />
    </form>
  );
}

export function CleanUploadsButton() {
  const [pending, start] = useTransition();
  return (
    <Button variant="outline" size="sm" disabled={pending} onClick={() => start(async () => {
      const result = await cleanUploads().catch(() => ({ ok: false, message: "The cleanup could not run." }));
      toast[result.ok ? "success" : "error"](result.message);
    })}>
      {pending ? "Checking" : "Remove Unused Images"}
    </Button>
  );
}
