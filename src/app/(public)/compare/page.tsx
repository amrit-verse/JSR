import * as React from "react";
import type { Metadata } from "next";
import { Scale } from "lucide-react";
import { CompareView } from "@/components/bikes/compare-view";
import { LocalizedText } from "@/components/shared/localized-text";
import { getPublicSettings } from "@/actions/settings-actions";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Compare Bikes Side-by-Side",
  description:
    "Compare specifications, prices, mileage, and condition of pre-owned motorcycles side by side at Jai Shree Ram Bike Point.",
  path: "/compare",
  noIndex: true,
});

export default async function ComparePage(): Promise<React.JSX.Element> {
  const settings = await getPublicSettings();

  return (
    <div className="app-container py-8 sm:py-12 space-y-8">
      <div className="border-b border-border pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-mono">
            Vehicle Comparison
          </span>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-foreground mt-1 flex items-center gap-2.5">
            <LocalizedText k="compare.heading" />
            <Scale className="h-6 w-6 sm:h-7 sm:w-7 text-saffron-500 shrink-0" />
          </h1>
        </div>
      </div>

      <CompareView whatsappNumber={settings.whatsapp} />
    </div>
  );
}
