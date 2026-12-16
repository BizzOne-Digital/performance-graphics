import { Suspense } from "react";
import { Sidebar } from "@/components/admin/sidebar";
import { requireAdmin } from "@/lib/auth/session";

export default function PanelLayout({ children }: LayoutProps<"/admin">) {
  return <Suspense fallback={<PanelSkeleton />}><Panel>{children}</Panel></Suspense>;
}

async function Panel({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="min-h-dvh bg-mist">
      <Sidebar name={admin.name} />
      <main className="px-4 py-7 sm:px-7 lg:ml-60 lg:px-10 lg:py-10"><div className="mx-auto max-w-6xl">{children}</div></main>
    </div>
  );
}

function PanelSkeleton() {
  return (
    <div role="status" aria-label="Loading dashboard" className="min-h-dvh bg-mist">
      <div className="h-16 bg-ink lg:fixed lg:inset-y-0 lg:h-auto lg:w-60" />
    </div>
  );
}
