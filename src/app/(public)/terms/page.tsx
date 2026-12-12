import * as React from "react";
import type { Metadata } from "next";
import { getPublicSettings } from "@/actions/settings-actions";
import { createPageMetadata } from "@/lib/metadata";
import { formatPhoneDisplay, getDealershipPhones } from "@/lib/utils";

export const revalidate = 300;

export const metadata: Metadata = createPageMetadata({
  title: "Terms & RC Guidelines",
  description:
    "Dealership terms, paper transfer guidelines, and purchase conditions for Jai Shree Ram Bike Point, Sipahpur, Muzaffarpur.",
  path: "/terms",
});

export default async function TermsPage(): Promise<React.JSX.Element> {
  const settings = await getPublicSettings();
  const formattedPhones = getDealershipPhones(settings.phone)
    .map(formatPhoneDisplay)
    .join(" / ");

  return (
    <div className="app-container py-8 sm:py-12">
      <div className="max-w-3xl mx-auto space-y-6 text-xs sm:text-sm text-muted-foreground leading-relaxed">
        <div className="border-b border-border pb-4">
          <h1 className="text-2xl sm:text-3xl font-heading font-extrabold text-foreground">
            Terms &amp; Registration Transfer Guidelines
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            {settings.businessName} • {settings.address}
          </p>
        </div>

        <section className="space-y-2">
          <h2 className="text-sm sm:text-base font-heading font-bold text-foreground">
            1. Vehicle Inspection &amp; Sale Terms
          </h2>
          <p>
            All pre-owned motorcycles and scooters displayed at{" "}
            {settings.businessName} are sold following physical mechanic
            inspection and test ride at our Sipahpur showroom. Prices listed on
            the website are indicative and confirmed upon in-person vehicle
            inspection.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm sm:text-base font-heading font-bold text-foreground">
            2. Document &amp; RC Transfer Support
          </h2>
          <p>
            We assist buyers with complete Registration Certificate (RC) paper
            transfer requirements. Buyers are required to submit valid Aadhaar /
            address proof and complete necessary RTO signatures as per Bihar
            state transport guidelines.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm sm:text-base font-heading font-bold text-foreground">
            3. Payment &amp; Delivery
          </h2>
          <p>
            Full vehicle payment and document verification must be completed
            prior to taking delivery of the vehicle from our showroom.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-sm sm:text-base font-heading font-bold text-foreground">
            4. Contact Information
          </h2>
          <p>
            For any clarifications regarding dealership terms or document
            status, contact us at {settings.address} or call {formattedPhones}.
          </p>
        </section>
      </div>
    </div>
  );
}
