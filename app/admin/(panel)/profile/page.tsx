import type { Metadata } from "next";
import { PasswordForm, ProfileForm } from "@/components/admin/profile-forms";
import { PageHeader } from "@/components/admin/ui";
import { requireAdmin } from "@/lib/auth/session";

export const metadata: Metadata = { title: "Profile" };

export default async function ProfilePage() {
  const { name, email } = await requireAdmin();
  return (
    <>
      <PageHeader title="Profile" />
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <ProfileForm name={name} email={email} />
        <PasswordForm />
      </div>
    </>
  );
}
