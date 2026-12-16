"use client";
import Link from "next/link";
import { useTransition } from "react";
import { toast } from "sonner";
import { Button, buttonVariants } from "@/components/ui/button";
import { deleteDocument, quickUpdate } from "@/lib/actions/content";
import type { ReviewStatus } from "@/lib/config";
import { ConfirmButton } from "./confirm-button";

export function ReviewActions({ id, status, featured }: { id: string; status: ReviewStatus; featured: boolean }) {
  const [pending, start] = useTransition();
  const set = (change: Record<string, unknown>) =>
    start(async () => {
      const result = await quickUpdate("testimonial", id, change).catch(() => ({ ok: false, message: "That change could not be saved." }));
      toast[result.ok ? "success" : "error"](result.message);
    });
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      {status !== "approved" && <Button size="sm" disabled={pending} onClick={() => set({ status: "approved" })}>Approve</Button>}
      {status !== "rejected" && (
        <Button size="sm" variant="outline" disabled={pending} onClick={() => set({ status: "rejected" })}>
          {status === "approved" ? "Unpublish" : "Reject"}
        </Button>
      )}
      {status === "approved" && (
        <Button size="sm" variant="outline" disabled={pending} onClick={() => set({ featured: !featured })}>
          {featured ? "Stop Featuring" : "Feature"}
        </Button>
      )}
      <Link href={`/admin/testimonials/${id}`} className={buttonVariants({ variant: "ghost", size: "sm" })}>Edit</Link>
      <ConfirmButton label="Delete" title="Delete this testimonial?" text="This cannot be undone." action={() => deleteDocument("testimonial", id)} className="text-[#b3122c]" />
    </div>
  );
}
