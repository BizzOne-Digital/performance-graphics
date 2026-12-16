"use client";
import { Button } from "@/components/ui/button";

export default function SiteError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap section-y">
      <h1 className="text-4xl">This page did not load properly.</h1>
      <p className="mt-3 max-w-xl text-lg text-slate">Please try again. If the problem continues, call or email us using the details at the bottom of the page.</p>
      <Button className="mt-7" onClick={reset}>Try Again</Button>
    </div>
  );
}
