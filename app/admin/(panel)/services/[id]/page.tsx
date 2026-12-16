import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DocumentForm } from "@/components/admin/document-form";
import { BackLink, PageHeader } from "@/components/admin/ui";
import { emptyValues } from "@/lib/content/fields";
import { serviceFields } from "@/lib/content/page-defs";
import { getDocument } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Edit service" };

const NEW_VALUES = { ...emptyValues(serviceFields), published: true, benefitsHeading: "Included", order: 50 };

export default async function EditServicePage({ params }: PageProps<"/admin/services/[id]">) {
  const { id } = await params;
  const isNew = id === "new";
  const doc = isNew ? null : await getDocument("service", id);
  if (!isNew && !doc) notFound();
  return (
    <>
      <BackLink href="/admin/services">All services</BackLink>
      <PageHeader title={isNew ? "Add service" : "Edit service"} />
      <DocumentForm
        key={doc?.updatedAt ?? "new"}
        collection="service"
        id={isNew ? null : id}
        fields={serviceFields}
        initial={{ ...(doc ? emptyValues(serviceFields) : NEW_VALUES), ...doc }}
        listPath="/admin/services"
        noun="service"
      />
    </>
  );
}
