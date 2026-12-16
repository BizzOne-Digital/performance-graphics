"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useSave } from "@/hooks/use-save";
import { deleteDocument, saveDocument } from "@/lib/actions/content";
import type { FieldDef, Values } from "@/lib/content/fields";
import type { CollectionName } from "@/lib/data/admin";
import { ConfirmButton } from "./confirm-button";
import { Fields } from "./fields";
import { SaveBar } from "./save-bar";

type Props = { collection: CollectionName; id: string | null; fields: FieldDef[]; initial: Values; listPath: string; noun: string };

/** Create and edit form shared by services, gallery items and testimonials. */
export function DocumentForm({ collection, id, fields, initial, listPath, noun }: Props) {
  const [values, setValues] = useState(initial);
  const { pending, errors, dirty, markDirty, save } = useSave();
  const router = useRouter();
  const slugField = fields.some((f) => f.type === "slug");

  function change(next: Values) {
    // Suggest an anchor from the title while creating a service.
    if (!id && slugField && next.title !== values.title) {
      next = { ...next, slug: String(next.title).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 80) };
    }
    setValues(next);
    markDirty();
  }
  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        save(() => saveDocument(collection, id, values), () => router.push(listPath));
      }}
    >
      <div className="rounded-lg border border-line bg-white p-5 sm:p-7"><Fields fields={fields} values={values} errors={errors} onChange={change} /></div>
      <SaveBar pending={pending} dirty={dirty}>
        {id && <ConfirmButton label={`Delete ${noun}`} title={`Delete this ${noun}?`} text="This also removes its image if nothing else uses it. This cannot be undone." action={() => deleteDocument(collection, id)} redirectTo={listPath} className="text-[#b3122c]" />}
      </SaveBar>
    </form>
  );
}
