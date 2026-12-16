import type { Metadata } from "next";
import Link from "next/link";
import { DocumentRow } from "@/components/admin/document-row";
import { Empty, PageHeader, Panel } from "@/components/admin/ui";
import { buttonVariants } from "@/components/ui/button";
import { listServices } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Services" };

export default async function ServicesAdminPage() {
  const rows = await listServices();
  return (
    <>
      <PageHeader title="Services" text="Lower display numbers appear first. The first four featured services show on the homepage.">
        <Link href="/admin/services/new" className={buttonVariants({ size: "sm" })}>Add Service</Link>
      </PageHeader>
      <Panel>
        {rows.length ? (
          <ul className="divide-y divide-line">
            {rows.map((r) => (
              <DocumentRow
                key={r._id}
                collection="service"
                id={r._id}
                title={r.title}
                detail={`Order ${r.order}`}
                image={r.image}
                editPath={`/admin/services/${r._id}`}
                published={r.published}
                featured={r.featured}
              />
            ))}
          </ul>
        ) : (
          <Empty title="No services" text="Add a service to show it on the website." />
        )}
      </Panel>
    </>
  );
}
