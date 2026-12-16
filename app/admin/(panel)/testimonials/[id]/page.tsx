import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocumentForm } from "@/components/admin/document-form";
import { BackLink, PageHeader } from "@/components/admin/ui";
import { emptyValues } from "@/lib/content/fields";
import { testimonialFields } from "@/lib/content/page-defs";
import { getDocument } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Edit testimonial" };

const NEW_VALUES = { ...emptyValues(testimonialFields), status: "approved" };

export default async function EditTestimonialPage({ params }: PageProps<"/admin/testimonials/[id]">) {
  const { id } = await params;
  const isNew = id === "new";
  const doc = isNew ? null : await getDocument("testimonial", id);
  if (!isNew && !doc) notFound();
  return (
    <>
      <BackLink href="/admin/testimonials">All testimonials</BackLink>
      <PageHeader title={isNew ? "Add testimonial" : "Edit testimonial"} />
      <DocumentForm
        key={doc?.updatedAt ?? "new"}
        collection="testimonial"
        id={isNew ? null : id}
        fields={testimonialFields}
        initial={{ ...(doc ? emptyValues(testimonialFields) : NEW_VALUES), ...doc }}
        listPath="/admin/testimonials"
        noun="testimonial"
      />
    </>
  );
}
