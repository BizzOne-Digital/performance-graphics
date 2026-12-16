import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SaveBar({ pending, dirty, children }: { pending: boolean; dirty: boolean; children?: React.ReactNode }) {
  return (
    <div className="sticky bottom-0 z-20 -mx-1 mt-6 flex flex-wrap items-center gap-3 rounded-t-lg border border-line bg-white px-5 py-3.5 shadow-[0_-8px_24px_-16px_rgb(16_21_28/0.35)]">
      <Button type="submit" disabled={pending}>{pending && <LoaderCircle aria-hidden className="size-5 animate-spin" />}{pending ? "Saving" : "Save Changes"}</Button>
      <p role="status" className="text-sm text-slate">{dirty ? "You have unsaved changes." : ""}</p>
      <div className="ml-auto">{children}</div>
    </div>
  );
}
