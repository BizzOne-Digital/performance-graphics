import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocumentForm } from "@/components/admin/document-form";
import { BackLink, PageHeader } from "@/components/admin/ui";
import { emptyValues } from "@/lib/content/fields";
import { galleryFields } from "@/lib/content/page-defs";
import { getDocument } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Edit gallery item" };

const NEW_VALUES = { ...emptyValues(galleryFields), published: true, order: 50 };

export default async function EditGalleryItemPage({ params }: PageProps<"/admin/gallery/[id]">) {
  const { id } = await params;
  const isNew = id === "new";
  const doc = isNew ? null : await getDocument("gallery", id);
  if (!isNew && !doc) notFound();
  return (
    <>
      <BackLink href="/admin/gallery">All gallery items</BackLink>
      <PageHeader title={isNew ? "Add gallery item" : "Edit gallery item"} />
      <DocumentForm
        key={doc?.updatedAt ?? "new"}
        collection="gallery"
        id={isNew ? null : id}
        fields={galleryFields}
        initial={{ ...(doc ? emptyValues(galleryFields) : NEW_VALUES), ...doc }}
        listPath="/admin/gallery"
        noun="gallery item"
      />
    </>
  );
}
