import type { Metadata } from "next";
import Link from "next/link";
import { ReviewActions } from "@/components/admin/review-actions";
import { Badge, Empty, PageHeader, Panel } from "@/components/admin/ui";
import { buttonVariants } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { REVIEW_STATUSES } from "@/lib/config";
import { listTestimonials } from "@/lib/data/admin";
import { cn } from "@/utils/cn";
import { formatDateTime } from "@/utils/format";

export const metadata: Metadata = { title: "Testimonials" };

const TABS = [
  { label: "All", value: undefined },
  ...REVIEW_STATUSES.map((s) => ({ label: s[0].toUpperCase() + s.slice(1), value: s })),
];

export default async function TestimonialsAdminPage({ searchParams }: PageProps<"/admin/testimonials">) {
  const query = await searchParams;
  const status = typeof query.status === "string" ? query.status : undefined;
  const page = Math.max(1, Math.floor(Number(query.page)) || 1);
  const { rows, pages } = await listTestimonials(status, page);
  return (
    <>
      <PageHeader title="Testimonials" text="Only approved reviews appear on the website. Publish genuine customer feedback only.">
        <Link href="/admin/testimonials/new" className={buttonVariants({ size: "sm" })}>Add Testimonial</Link>
      </PageHeader>
      <nav aria-label="Filter by status" className="mb-4 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <Link
            key={t.label}
            href={t.value ? `/admin/testimonials?status=${t.value}` : "/admin/testimonials"}
            aria-current={status === t.value ? "page" : undefined}
            className={cn(
              "flex min-h-11 items-center rounded-md border border-line bg-white px-4 font-medium hover:border-ink",
              status === t.value && "border-ink bg-ink text-white",
            )}
          >
            {t.label}
          </Link>
        ))}
      </nav>
      <Panel>
        {rows.length ? (
          <ul className="divide-y divide-line">
            {rows.map((r) => (
              <li key={r._id} className="p-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                  <h2 className="text-lg">{r.name}</h2>
                  {r.company && <span className="text-slate">{r.company}</span>}
                  <Badge value={r.status} />
                  {r.featured && <span className="text-sm font-semibold text-magenta-deep">Featured</span>}
                </div>
                <p className="mt-1 text-sm text-slate">
                  {[formatDateTime(r.createdAt), r.rating && `${r.rating} out of 5`, r.serviceTitle, r.email, r.source === "admin" && "Added by admin"]
                    .filter(Boolean)
                    .join(" | ")}
                </p>
                <p className="mt-3 max-w-[75ch] leading-relaxed break-words whitespace-pre-line">{r.content}</p>
                <ReviewActions id={r._id} status={r.status} featured={r.featured} />
              </li>
            ))}
          </ul>
        ) : (
          <Empty title="No testimonials here" text="Reviews submitted on the website arrive as pending until you approve them." />
        )}
      </Panel>
      <Pagination page={page} pages={pages} path="/admin/testimonials" params={{ status }} />
    </>
  );
}
