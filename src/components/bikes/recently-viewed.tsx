"use client";

import * as React from "react";
import { BikeCard } from "@/components/bikes/bike-card";
import { useStorefront } from "@/components/shared/storefront-provider";
import { getBikesByIds, type BikeWithImages } from "@/actions/bike-actions";
import { History } from "lucide-react";

interface RecentlyViewedProps {
  currentBikeId?: string;
  whatsappNumber?: string;
}

export function RecentlyViewed({
  currentBikeId,
  whatsappNumber,
}: RecentlyViewedProps): React.JSX.Element | null {
  const { recentIds, recordRecentBike, isHydrated, t } = useStorefront();
  const [bikes, setBikes] = React.useState<BikeWithImages[]>([]);

  const otherIds = React.useMemo(
    () => recentIds.filter((id) => id !== currentBikeId).slice(0, 3),
    [recentIds, currentBikeId]
  );

  // Record current bike visit once mounted
  React.useEffect(() => {
    if (currentBikeId) {
      recordRecentBike(currentBikeId);
    }
  }, [currentBikeId, recordRecentBike]);

  // Fetch other recently viewed bikes
  React.useEffect(() => {
    if (!isHydrated || otherIds.length === 0) {
      return;
    }

    let cancelled = false;
    getBikesByIds(otherIds)
      .then((res) => {
        if (!cancelled) {
          setBikes(res);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setBikes([]);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [otherIds, isHydrated]);

  const visibleBikes = React.useMemo(
    () => (otherIds.length === 0 ? [] : bikes.filter((b) => otherIds.includes(b.id))),
    [bikes, otherIds]
  );

  if (!isHydrated || visibleBikes.length === 0) {
    return null;
  }

  return (
    <section className="space-y-6 border-t border-border pt-10">
      <div className="flex items-center gap-2">
        <History className="h-5 w-5 text-saffron-500 shrink-0" />
        <h2 className="text-xl sm:text-2xl font-heading font-bold text-foreground">
          {t("recent.title")}
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {visibleBikes.map((bike) => (
          <BikeCard
            key={bike.id}
            bike={bike}
            whatsappNumber={whatsappNumber}
          />
        ))}
      </div>
    </section>
  );
}
