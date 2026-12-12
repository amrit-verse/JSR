import * as React from "react";
import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { getAdminSettings } from "@/actions/settings-actions";
import { SettingsForm } from "@/components/admin/settings-form";

export const metadata: Metadata = {
  title: "Business Settings",
  description: "Manage dealership contacts, Google Maps embed, and security.",
};

export default async function AdminSettingsPage(): Promise<React.JSX.Element> {
  const [settings, session] = await Promise.all([getAdminSettings(), auth()]);

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="border-b border-border pb-4">
        <h1 className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
          Business Settings
        </h1>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Configure live dealership information, showroom location map, and
          admin security.
        </p>
      </div>

      <SettingsForm
        initialSettings={settings}
        adminEmail={session?.user?.email}
      />
    </div>
  );
}
