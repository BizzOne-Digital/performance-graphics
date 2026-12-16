import type { Metadata } from "next";
import { CleanUploadsButton, SettingsForm } from "@/components/admin/settings-form";
import { PageHeader, Panel } from "@/components/admin/ui";
import { getSettingsForEdit } from "@/lib/data/admin";
import { isEmailConfigured } from "@/lib/email/send";

export const metadata: Metadata = { title: "Settings" };

export default async function SettingsPage() {
  const { values, version } = await getSettingsForEdit();
  return (
    <>
      <PageHeader
        title="Settings"
        text={`Email delivery is ${isEmailConfigured() ? "set up" : "not set up"}. Passwords and server credentials are never shown here.`}
      />
      <SettingsForm key={version} initial={values} />
      <Panel className="mt-6 flex flex-wrap items-center justify-between gap-4 p-5 sm:p-7">
        <div>
          <h2 className="text-xl">Storage cleanup</h2>
          <p className="mt-1 text-slate">Deletes uploaded images that are more than a day old and not used anywhere.</p>
        </div>
        <CleanUploadsButton />
      </Panel>
    </>
  );
}
