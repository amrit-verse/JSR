import * as React from "react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Admin Portal",
    template: "%s | Admin — Jai Shree Ram Bike Point",
  },
  robots: {
    index: false,
    follow: false,
  },
};

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({
  children,
}: AdminLayoutProps): React.JSX.Element {
  return <>{children}</>;
}
