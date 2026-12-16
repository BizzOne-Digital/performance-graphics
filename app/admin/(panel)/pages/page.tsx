import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { PageHeader, Panel } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/session";
import { pageDefs } from "@/lib/content/page-defs";

export const metadata: Metadata = { title: "Pages" };

export default async function PagesPage() {
  await requireAdmin();
  return (
    <>
      <PageHeader title="Pages" text="Edit headings, text, images, section visibility and search listings." />
      <Panel>
        <ul className="divide-y divide-line">
          {pageDefs.map((p) => (
            <li key={p.slug}>
              <Link href={`/admin/pages/${p.slug}`} className="flex min-h-16 items-center gap-4 px-5 transition-colors hover:bg-mist">
                <span className="font-semibold">{p.label}</span>
                <span className="text-slate">{p.path}</span>
                <ChevronRight aria-hidden className="ml-auto size-5 text-slate" />
              </Link>
            </li>
          ))}
        </ul>
      </Panel>
    </>
  );
}
