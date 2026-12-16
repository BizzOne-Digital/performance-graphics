import type { Metadata } from "next";
import Link from "next/link";
import { DocumentRow } from "@/components/admin/document-row";
import { Empty, PageHeader, Panel } from "@/components/admin/ui";
import { buttonVariants } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { listGallery } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Gallery" };

export default async function GalleryAdminPage({ searchParams }: PageProps<"/admin/gallery">) {
  const page = Math.max(1, Math.floor(Number((await searchParams).page)) || 1);
  const { rows, pages } = await listGallery(page);
  return (
    <>
      <PageHeader title="Gallery" text="Photos in the homepage project showcase. Images marked illustrative carry a label on the website.">
        <Link href="/admin/gallery/new" className={buttonVariants({ size: "sm" })}>Add Gallery Item</Link>
      </PageHeader>
      <Panel>
        {rows.length ? (
          <ul className="divide-y divide-line">
            {rows.map((r) => (
              <DocumentRow
                key={r._id}
                collection="gallery"
                id={r._id}
                title={r.title}
                detail={`${r.category}, order ${r.order}${r.illustrative ? ", illustrative" : ""}`}
                image={r.image}
                editPath={`/admin/gallery/${r._id}`}
                published={r.published}
              />
            ))}
          </ul>
        ) : (
          <Empty title="The gallery is empty" text="Add project photos to show them on the homepage." />
        )}
      </Panel>
      <Pagination page={page} pages={pages} path="/admin/gallery" />
    </>
  );
}
