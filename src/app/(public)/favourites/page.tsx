import * as React from "react";
import type { Metadata } from "next";
import { Heart } from "lucide-react";
import { FavouritesView } from "@/components/bikes/favourites-view";
import { LocalizedText } from "@/components/shared/localized-text";
import { getPublicSettings } from "@/actions/settings-actions";
import { createPageMetadata } from "@/lib/metadata";

export const metadata: Metadata = createPageMetadata({
  title: "Your Saved Favourites",
  description:
    "View your saved pre-owned bikes and scooters shortlist at Jai Shree Ram Bike Point, Muzaffarpur.",
  path: "/favourites",
  noIndex: true,
});

export default async function FavouritesPage(): Promise<React.JSX.Element> {
  const settings = await getPublicSettings();

  return (
    <div className="app-container py-8 sm:py-12 space-y-8">
      <div className="border-b border-border pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-mono">
            Personal Shortlist
          </span>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-foreground mt-1 flex items-center gap-2.5">
            <LocalizedText k="fav.heading" />
            <Heart className="h-6 w-6 sm:h-7 sm:w-7 text-rose-500 fill-current shrink-0" />
          </h1>
        </div>
      </div>

      <FavouritesView whatsappNumber={settings.whatsapp} />
    </div>
  );
}
