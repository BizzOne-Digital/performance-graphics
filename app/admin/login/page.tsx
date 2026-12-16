import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { LoginForm } from "@/components/admin/login-form";
import { Stripes } from "@/components/ui/stripes";
import { getAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Sign in" };

async function RedirectIfSignedIn() {
  const admin = await getAdmin().catch(() => null);
  if (admin) redirect("/admin/dashboard");
  return null;
}

export default function LoginPage() {
  return (
    <main className="relative isolate grid min-h-dvh place-items-center overflow-hidden bg-ink px-5 py-12">
      <Suspense><RedirectIfSignedIn /></Suspense>
      <Stripes shape="corner" className="absolute top-0 left-0 -z-10 w-40 lg:w-64" />
      <div className="w-full max-w-md">
        <Image src="/logo-light.svg" alt="PG INK, Performance Graphics Ink Inc." width={297} height={40} loading="eager" className="mx-auto mb-8 h-11 w-auto" />
        <div className="rounded-lg bg-white p-6 sm:p-9">
          <h1 className="mb-6 text-2xl">Sign in to the dashboard</h1>
          <LoginForm />
        </div>
        <p className="mt-6 text-center"><Link href="/" className="text-white/80 underline-offset-4 hover:text-white hover:underline">Back to website</Link></p>
      </div>
    </main>
  );
}
