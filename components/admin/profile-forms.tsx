"use client";
import { useActionState } from "react";
import { Field, FormAlert } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { changePassword, updateProfile } from "@/lib/actions/auth";
import type { ActionResult } from "@/lib/actions/result";

function Message({ state }: { state: ActionResult | null }) {
  if (state?.ok) return <p role="status" className="rounded-md bg-[#dcf3e2] px-4 py-3 font-medium text-[#14532d]">{state.message}</p>;
  return <FormAlert message={state?.message ?? ""} />;
}
const card = "grid gap-5 rounded-lg border border-line bg-white p-5 sm:p-7";

export function ProfileForm({ name, email }: { name: string; email: string }) {
  const [state, action, pending] = useActionState(updateProfile, null);
  return (
    <form action={action} className={card}>
      <h2 className="text-xl">Your details</h2>
      <Message state={state} />
      <Field id="name" label="Name" error={state?.errors?.name}>
        {(c) => <input {...c} name="name" defaultValue={name} autoComplete="name" maxLength={80} className="field" />}
      </Field>
      <Field id="email" label="Sign-in email" error={state?.errors?.email}>
        {(c) => <input {...c} name="email" type="email" defaultValue={email} autoComplete="username" maxLength={160} className="field" />}
      </Field>
      <Field id="profile-current" label="Current password" error={state?.errors?.currentPassword}>
        {(c) => <input {...c} name="currentPassword" type="password" autoComplete="current-password" className="field" />}
      </Field>
      <Button type="submit" disabled={pending} className="justify-self-start">{pending ? "Saving" : "Save Details"}</Button>
    </form>
  );
}

export function PasswordForm() {
  const [state, action, pending] = useActionState(changePassword, null);
  return (
    <form action={action} className={card}>
      <h2 className="text-xl">Change password</h2>
      <Message state={state} />
      <Field id="currentPassword" label="Current password" error={state?.errors?.currentPassword}>
        {(c) => <input {...c} name="currentPassword" type="password" autoComplete="current-password" className="field" />}
      </Field>
      <Field id="newPassword" label="New password" hint="At least 12 characters." error={state?.errors?.newPassword}>
        {(c) => <input {...c} name="newPassword" type="password" autoComplete="new-password" className="field" />}
      </Field>
      <Field id="confirmPassword" label="Repeat new password" error={state?.errors?.confirmPassword}>
        {(c) => <input {...c} name="confirmPassword" type="password" autoComplete="new-password" className="field" />}
      </Field>
      <Button type="submit" disabled={pending} className="justify-self-start">{pending ? "Saving" : "Change Password"}</Button>
    </form>
  );
}
