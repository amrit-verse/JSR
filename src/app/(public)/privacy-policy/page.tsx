import * as React from "react";
import type { Metadata } from "next";
import { getPublicSettings } from "@/actions/settings-actions";
import { createPageMetadata } from "@/lib/metadata";
import { formatPhoneDisplay, getDealershipPhones } from "@/lib/utils";

export const revalidate = 300;

export const metadata: Metadata = createPageMetadata({
  title: "Privacy Policy",
  description:
    "Privacy Policy for Jai Shree Ram Bike Point, No-04, Imamganj Naka, Sipahpur, Bihar.",
  path: "/privacy-policy",
});

export default async function PrivacyPolicyPage(): Promise<React.JSX.Element> {
  const settings = await getPublicSettings();
  const formattedPhones = getDealershipPhones(settings.phone)
    .map(formatPhoneDisplay)
    .join(" / ");

  return (
    <div className="app-container py-8 sm:py-12">
      <div className="max-w-3xl mx-auto space-y-6 text-xs sm:text-sm text-muted-foreground leading-relaxed">
        <div className="border-b border-border pb-4">
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-foreground">
            Privacy Policy
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Effective Date: {new Date().getFullYear()} • {settings.businessName},
            Sipahpur, Muzaffarpur
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="text-sm sm:text-base font-heading font-bold text-foreground">
            1. Information We Collect
          </h2>
          <p>
            {settings.businessName} collects basic contact information (such as
            your name, mobile number, and bike preferences) when you submit an
            inquiry form or initiate a WhatsApp/phone call with our dealership
            team at {settings.address}.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm sm:text-base font-heading font-bold text-foreground">
            2. How We Use Your Information
          </h2>
          <p>
            We use your contact details solely to respond to your motorcycle
            inquiry, schedule test rides, verify RC paper transfer requirements,
            and assist you with your purchase or sale at our showroom. We do not
            sell or share your personal data with third-party advertisers.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm sm:text-base font-heading font-bold text-foreground">
            3. Vehicle Document Processing
          </h2>
          <p>
            For customers completing a vehicle transfer, required government
            identification and vehicle registration documents are handled
            strictly for state RTO paper transfer processing.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm sm:text-base font-heading font-bold text-foreground">
            4. Contact Us
          </h2>
          <p>
            If you have any questions regarding your data or privacy, visit us
            at {settings.address} or call {formattedPhones}.
          </p>
        </section>
      </div>
    </div>
  );
}
