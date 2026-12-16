import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageForm } from "@/components/admin/page-form";
import { BackLink, PageHeader } from "@/components/admin/ui";
import { buttonVariants } from "@/components/ui/button";
import { getPageDef } from "@/lib/content/page-defs";
import { getPageForEdit } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Edit page" };

export default async function EditPage({ params }: PageProps<"/admin/pages/[slug]">) {
  const def = getPageDef((await params).slug);
  if (!def) notFound();
  const { version, ...initial } = await getPageForEdit(def.slug);
  return (
    <>
      <BackLink href="/admin/pages">All pages</BackLink>
      <PageHeader title={`Edit ${def.label}`}>
        <a href={def.path} target="_blank" rel="noopener" className={buttonVariants({ variant: "outline", size: "sm" })}>View Page</a>
      </PageHeader>
      <PageForm key={version} slug={def.slug} initial={initial} />
    </>
  );
}
