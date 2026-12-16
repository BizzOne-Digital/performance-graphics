"use client";
import { Button } from "@/components/ui/button";

export default function PanelError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-lg border border-line bg-white p-8">
      <h1 className="text-2xl">This screen could not be loaded.</h1>
      <p className="mt-2 text-slate">The database may be temporarily unavailable. Your saved content is not affected.</p>
      <Button className="mt-5" onClick={reset}>Try Again</Button>
    </div>
  );
}
