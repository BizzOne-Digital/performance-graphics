import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ConfirmButton } from "@/components/admin/confirm-button";
import { InquiryStatusSelect, NoteForm } from "@/components/admin/inquiry-controls";
import { BackLink, Badge, PageHeader, Panel } from "@/components/admin/ui";
import { buttonVariants } from "@/components/ui/button";
import { deleteInquiry } from "@/lib/actions/inquiries";
import { getInquiry } from "@/lib/data/admin";
import { formatDateTime, telHref } from "@/utils/format";

export const metadata: Metadata = { title: "Inquiry" };

const NOTIFICATION = {
  pending: "Email notification has not been confirmed yet.",
  sent: "Email notification was sent.",
  failed: "Email notification failed. Check the SMTP settings.",
  not_configured: "Email notification was not sent because SMTP is not set up.",
};

export default async function InquiryPage({ params }: PageProps<"/admin/inquiries/[id]">) {
  const { id } = await params;
  const q = await getInquiry(id);
  if (!q) notFound();
  const link = "text-cyan-deep underline underline-offset-4";
  const details: [string, React.ReactNode][] = [
    ["Email", <a key="e" href={`mailto:${q.email}?subject=${encodeURIComponent(`Your quote request ${q.reference}`)}`} className={`${link} break-all`}>{q.email}</a>],
    ["Phone", <a key="p" href={telHref(q.phone)} className={link}>{q.phone}</a>],
    ["Preferred contact", q.contactMethod],
    ["Company", q.company || "Not given"],
    ["Customer type", q.customerType],
    ["Service", q.serviceTitle],
    ["Project location", q.location],
    ["Received", formatDateTime(q.createdAt)],
  ];
  const file = `/api/admin/inquiries/${q._id}/attachment`;
  return (
    <>
      <BackLink href="/admin/inquiries">All inquiries</BackLink>
      <PageHeader title={q.name} text={q.reference}><Badge value={q.status} /></PageHeader>
      <div className="grid items-start gap-5 lg:grid-cols-[1.6fr_1fr]">
        <div className="grid gap-5">
          <Panel className="p-5 sm:p-7">
            <h2 className="text-xl">Project description</h2>
            <p className="mt-3 leading-relaxed break-words whitespace-pre-line">{q.message}</p>
            {q.attachment && (
              <a href={file} target="_blank" rel="noopener" className="mt-5 inline-block">
                {/* eslint-disable-next-line @next/next/no-img-element -- private file, must not pass through the public image cache */}
                <img src={file} alt="Reference image from the customer" className="max-h-80 rounded-md border border-line" />
                <span className={`mt-2 block text-sm ${link}`}>Open full size</span>
              </a>
            )}
          </Panel>
          <Panel className="p-5 sm:p-7">
            <h2 className="text-xl">Internal notes</h2>
            <p className="mt-1 text-sm text-slate">Only visible in this dashboard.</p>
            {q.notes.length > 0 && (
              <ul className="mt-4 grid gap-3">
                {q.notes.map((n) => (
                  <li key={n._id} className="rounded-md bg-mist p-4">
                    <p className="break-words whitespace-pre-line">{n.body}</p>
                    <p className="mt-2 text-sm text-slate">{n.author}, {formatDateTime(n.createdAt)}</p>
                  </li>
                ))}
              </ul>
            )}
            <NoteForm id={q._id} />
          </Panel>
        </div>
        <Panel className="p-5 sm:p-7">
          <InquiryStatusSelect id={q._id} status={q.status} />
          <dl className="mt-6 grid gap-4">
            {details.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-slate">{label}</dt>
                <dd className="font-medium break-words">{value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-6 border-t border-line pt-4 text-sm text-slate">{NOTIFICATION[q.notification]}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a href={telHref(q.phone)} className={buttonVariants({ variant: "outline", size: "sm" })}>Call</a>
            <ConfirmButton
              label="Delete inquiry"
              title="Delete this inquiry?"
              text="The request, notes and any attached image will be permanently removed."
              action={deleteInquiry.bind(null, q._id)}
              redirectTo="/admin/inquiries"
              className="text-[#b3122c]"
            />
          </div>
        </Panel>
      </div>
    </>
  );
}
