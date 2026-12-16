import type { Metadata } from "next";
import { Download } from "lucide-react";
import Form from "next/form";
import Link from "next/link";
import { Badge, Empty, PageHeader, Panel } from "@/components/admin/ui";
import { Button, buttonVariants } from "@/components/ui/button";
import { Pagination } from "@/components/ui/pagination";
import { INQUIRY_STATUSES } from "@/lib/config";
import { listInquiries } from "@/lib/data/admin";
import { formatDateTime } from "@/utils/format";

export const metadata: Metadata = { title: "Inquiries" };

export default async function InquiriesPage({ searchParams }: PageProps<"/admin/inquiries">) {
  const query = await searchParams;
  const { rows, total, page, pages, services } = await listInquiries(query);
  const pick = (key: string) => {
    const value = query[key];
    return typeof value === "string" ? value : "";
  };
  const filters = { q: pick("q"), service: pick("service"), status: pick("status") };
  const active = Object.entries(filters).filter(([, v]) => v);
  const label = "mb-1.5 block text-sm font-semibold";
  return (
    <>
      <PageHeader title="Inquiries" text={`${total} ${total === 1 ? "request" : "requests"}${active.length ? " matching your filters" : ""}`}>
        <a href={`/api/admin/inquiries/export?${new URLSearchParams(active)}`} download className={buttonVariants({ variant: "outline", size: "sm" })}>
          <Download aria-hidden className="size-4" />Export CSV
        </a>
      </PageHeader>
      <Form key={JSON.stringify(filters)} action="/admin/inquiries" className="mb-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_0.8fr_auto_auto] lg:items-end">
        <div>
          <label htmlFor="q" className={label}>Search</label>
          <input id="q" name="q" type="search" defaultValue={filters.q} placeholder="Name, email, phone or reference" className="field" />
        </div>
        <div>
          <label htmlFor="service" className={label}>Service</label>
          <select id="service" name="service" defaultValue={filters.service} className="field">
            <option value="">All services</option>
            {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
            <option value="other">Other or not sure</option>
          </select>
        </div>
        <div>
          <label htmlFor="status" className={label}>Status</label>
          <select id="status" name="status" defaultValue={filters.status} className="field">
            <option value="">All statuses</option>
            {INQUIRY_STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        <Button type="submit" variant="dark" size="sm" className="min-h-[2.875rem]">Apply</Button>
        {active.length > 0 && <Link href="/admin/inquiries" className={buttonVariants({ variant: "ghost", size: "sm", className: "min-h-[2.875rem]" })}>Clear</Link>}
      </Form>
      <Panel>
        {rows.length ? (
          <ul className="divide-y divide-line">
            {rows.map((r) => (
              <li key={r._id}>
                <Link href={`/admin/inquiries/${r._id}`} className="grid gap-x-5 gap-y-1 px-5 py-4 transition-colors hover:bg-mist md:grid-cols-[1.1fr_1.3fr_1fr_auto] md:items-center">
                  <span className="min-w-0">
                    <span className="block truncate font-semibold">{r.name}</span>
                    <span className="block truncate text-sm text-slate">{r.company || r.email}</span>
                  </span>
                  <span className="min-w-0">
                    <span className="block">{r.serviceTitle}</span>
                    <span className="block truncate text-sm text-slate">{r.location}</span>
                  </span>
                  <span className="text-sm text-slate">{formatDateTime(r.createdAt)}<span className="block">{r.reference}</span></span>
                  <span><Badge value={r.status} /></span>
                </Link>
              </li>
            ))}
          </ul>
        ) : active.length ? (
          <Empty title="No inquiries match" text="Try a different search or clear the filters." />
        ) : (
          <Empty title="No inquiries yet" text="Quote requests from the website will appear here." />
        )}
      </Panel>
      <Pagination page={page} pages={pages} path="/admin/inquiries" params={filters} />
    </>
  );
}
