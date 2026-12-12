import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "Admin Login",
  description: "Secure login for Jai Shree Ram Bike Point admin dashboard.",
  robots: { index: false, follow: false },
};

export default function AdminLoginPage(): React.JSX.Element {
  return (
    <div className="min-h-dvh flex-1 flex flex-col items-center justify-center p-4 sm:p-6 bg-warm-50 dark:bg-charcoal-950 transition-colors duration-300">
      <div className="w-full max-w-md flex flex-col gap-6 sm:gap-8">
        {/* Visual Brand Header */}
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center text-primary-foreground font-heading text-2xl font-bold shadow-md shadow-primary/20">
            J
          </div>
          <h1 className="text-xl font-heading font-semibold text-charcoal-900 dark:text-charcoal-50 tracking-wide mt-2">
            Jai Shree Ram Bike Point
          </h1>
          <p className="text-xs text-muted-foreground">
            Imamganj Naka, Sipahpur · Muzaffarpur, Bihar
          </p>
        </div>

        <LoginForm />

        <div className="flex flex-col items-center gap-3 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-saffron-600 dark:text-saffron-400 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Public Storefront</span>
          </Link>
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Jai Shree Ram Bike Point. All rights
            reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
