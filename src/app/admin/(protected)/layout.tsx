import * as React from "react";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { AdminNav } from "@/components/admin/admin-nav";

export default async function ProtectedAdminLayout({
  children,
}: {
  children: React.ReactNode;
}): Promise<React.JSX.Element> {
  const session = await auth();

  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">
      <AdminNav userName={session.user.name} userEmail={session.user.email} />
      <main className="app-container py-6 sm:py-8 flex-1">{children}</main>
    </div>
  );
}
