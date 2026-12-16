import type { Metadata } from "next";
import Link from "next/link";
import { Badge, Empty, PageHeader, Panel } from "@/components/admin/ui";
import { buttonVariants } from "@/components/ui/button";
import { getDashboard } from "@/lib/data/admin";
import { isEmailConfigured } from "@/lib/email/send";
import { formatDateTime } from "@/utils/format";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const d = await getDashboard();
  const stats = [
    { label: "New inquiries", value: d.newInquiries, href: "/admin/inquiries?status=New", alert: d.newInquiries > 0 },
    { label: "Total inquiries", value: d.inquiries, href: "/admin/inquiries" },
    { label: "Reviews to approve", value: d.pending, href: "/admin/testimonials?status=pending", alert: d.pending > 0 },
    { label: "Published testimonials", value: d.published, href: "/admin/testimonials?status=approved" },
    { label: "Services", value: d.services, href: "/admin/services" },
    { label: "Gallery items", value: d.gallery, href: "/admin/gallery" },
  ];
  return (
    <>
      <PageHeader title="Dashboard" />
      {!isEmailConfigured() && (
        <p className="mb-6 rounded-md border border-[#c9a500] bg-[#fffae0] px-4 py-3">
          <strong>Email notifications are off.</strong> Inquiries are still saved here. Add the SMTP settings on the server to receive them by email.
        </p>
      )}
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {stats.map((s) => (
          <li key={s.label}>
            <Link
              href={s.href}
              className={`flex h-full flex-col justify-between gap-3 rounded-lg border bg-white p-5 transition-colors hover:border-ink ${s.alert ? "border-magenta" : "border-line"}`}
            >
              <span className="font-medium text-slate">{s.label}</span>
              <span className={`font-display text-4xl font-extrabold ${s.alert ? "text-magenta-deep" : ""}`}>{s.value}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2.5">
        <Link href="/admin/gallery/new" className={buttonVariants({ size: "sm" })}>Add Gallery Item</Link>
        <Link href="/admin/services/new" className={buttonVariants({ variant: "outline", size: "sm" })}>Add Service</Link>
        <Link href="/admin/testimonials/new" className={buttonVariants({ variant: "outline", size: "sm" })}>Add Testimonial</Link>
        <Link href="/admin/pages/home" className={buttonVariants({ variant: "outline", size: "sm" })}>Edit Homepage</Link>
      </div>
      <Panel className="mt-8">
        <div className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="text-xl">Recent inquiries</h2>
          <Link href="/admin/inquiries" className="font-medium text-cyan-deep underline-offset-4 hover:underline">View all</Link>
        </div>
        {d.recent.length ? (
          <ul className="divide-y divide-line">
            {d.recent.map((r) => (
              <li key={r._id}>
                <Link
                  href={`/admin/inquiries/${r._id}`}
                  className="grid gap-x-5 gap-y-1 px-5 py-4 transition-colors hover:bg-mist sm:grid-cols-[1fr_1.2fr_auto_auto] sm:items-center"
                >
                  <span className="font-semibold">{r.name}</span>
                  <span className="text-slate">{r.serviceTitle}</span>
                  <span className="text-sm text-slate">{formatDateTime(r.createdAt)}</span>
                  <span><Badge value={r.status} /></span>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <Empty title="No inquiries yet" text="Quote requests from the website will appear here." />
        )}
      </Panel>
    </>
  );
}
