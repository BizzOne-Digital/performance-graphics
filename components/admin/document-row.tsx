"use client";
import { Pencil, Trash2 } from "lucide-react";
import Link from "next/link";
import { useTransition } from "react";
import { toast } from "sonner";
import { buttonVariants } from "@/components/ui/button";
import { CmsImage } from "@/components/ui/cms-image";
import { deleteDocument, quickUpdate } from "@/lib/actions/content";
import type { CollectionName } from "@/lib/data/admin";
import { ConfirmButton } from "./confirm-button";

type Props = {
  collection: CollectionName;
  id: string;
  title: string;
  detail: string;
  image: string;
  editPath: string;
  published: boolean;
  featured?: boolean;
};

export function DocumentRow({ collection, id, title, detail, image, editPath, published, featured }: Props) {
  const [pending, start] = useTransition();
  const toggle = (change: Record<string, boolean>) =>
    start(async () => {
      const result = await quickUpdate(collection, id, change).catch(() => ({ ok: false, message: "That change could not be saved." }));
      toast[result.ok ? "success" : "error"](result.message);
    });
  const check = (label: string, key: string, checked: boolean) => (
    <label className="flex min-h-11 cursor-pointer items-center gap-2">
      <input
        type="checkbox"
        checked={checked}
        disabled={pending}
        onChange={() => toggle({ [key]: !checked })}
        className="size-5 accent-cyan-deep"
        aria-label={`${label}: ${title}`}
      />
      {label}
    </label>
  );
  return (
    <li className="flex flex-wrap items-center gap-x-5 gap-y-2 px-5 py-3">
      <CmsImage src={image} alt="" width={96} height={72} className="h-14 w-20 rounded bg-mist object-cover" />
      <div className="min-w-48 flex-1">
        <Link href={editPath} className="font-semibold underline-offset-4 hover:underline">{title}</Link>
        <p className="text-sm text-slate">{detail}</p>
      </div>
      {check("Published", "published", published)}
      {featured !== undefined && check("Featured", "featured", featured)}
      <div className="flex">
        <Link href={editPath} aria-label={`Edit ${title}`} className={buttonVariants({ variant: "ghost", size: "sm" })}>
          <Pencil aria-hidden className="size-4" />Edit
        </Link>
        <ConfirmButton
          ariaLabel={`Delete ${title}`}
          label={<Trash2 aria-hidden className="size-4" />}
          title={`Delete "${title}"?`}
          text="This cannot be undone. To hide it instead, turn off Published."
          action={() => deleteDocument(collection, id)}
        />
      </div>
    </li>
  );
}
