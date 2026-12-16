"use client";
import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { addInquiryNote, setInquiryStatus } from "@/lib/actions/inquiries";
import { INQUIRY_STATUSES, type InquiryStatus } from "@/lib/config";

const failed = () => ({ ok: false, message: "That could not be saved. Please try again." });

export function InquiryStatusSelect({ id, status }: { id: string; status: InquiryStatus }) {
  const [pending, start] = useTransition();
  return (
    <div>
      <label htmlFor="inquiry-status" className="mb-1.5 block text-sm font-semibold">Status</label>
      <select
        id="inquiry-status"
        value={status}
        disabled={pending}
        className="field"
        onChange={(e) => {
          const next = e.target.value as InquiryStatus;
          start(async () => {
            const result = await setInquiryStatus(id, next).catch(failed);
            toast[result.ok ? "success" : "error"](result.message);
          });
        }}
      >
        {INQUIRY_STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
    </div>
  );
}

export function NoteForm({ id }: { id: string }) {
  const [body, setBody] = useState("");
  const [pending, start] = useTransition();
  return (
    <form
      className="mt-5"
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const result = await addInquiryNote(id, body).catch(failed);
          toast[result.ok ? "success" : "error"](result.message);
          if (result.ok) setBody("");
        });
      }}
    >
      <label htmlFor="note" className="mb-1.5 block text-sm font-semibold">Add a note</label>
      <textarea id="note" rows={3} maxLength={2000} value={body} onChange={(e) => setBody(e.target.value)} className="field resize-y" />
      <Button type="submit" size="sm" variant="dark" className="mt-3" disabled={pending || !body.trim()}>{pending ? "Saving" : "Add Note"}</Button>
    </form>
  );
}
