"use client";
import { LoaderCircle } from "lucide-react";
import { useActionState } from "react";
import { Field, FormAlert } from "@/components/forms/field";
import { Button } from "@/components/ui/button";
import { login } from "@/lib/actions/auth";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="grid gap-5">
      <FormAlert message={state && !state.ok ? state.message : ""} />
      <Field id="email" label="Email address">{(c) => <input {...c} name="email" type="email" autoComplete="username" required className="field" />}</Field>
      <Field id="password" label="Password">{(c) => <input {...c} name="password" type="password" autoComplete="current-password" required className="field" />}</Field>
      <Button type="submit" disabled={pending}>
        {pending && <LoaderCircle aria-hidden className="size-5 animate-spin" />}
        {pending ? "Signing in" : "Sign In"}
      </Button>
    </form>
  );
}
