"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Bike, Trash2 } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { BikeCard } from "@/components/bikes/bike-card";
import { BikeCardSkeleton } from "@/components/bikes/bike-card-skeleton";
import { LocalizedText } from "@/components/shared/localized-text";
import { useFavourites } from "@/hooks/use-favourites";
import { getBikesByIds, type BikeWithImages } from "@/actions/bike-actions";
import { cn } from "@/lib/utils";

interface FavouritesViewProps {
  whatsappNumber?: string;
}

export function FavouritesView({
  whatsappNumber,
}: FavouritesViewProps): React.JSX.Element {
  const { favouriteIds, count, isHydrated, clearFavourites } = useFavourites();
  const [fetchedBikes, setFetchedBikes] = React.useState<BikeWithImages[]>([]);
  const [hasLoaded, setHasLoaded] = React.useState<boolean>(false);

  React.useEffect(() => {
    if (!isHydrated || favouriteIds.length === 0) {
      return;
    }

    let cancelled = false;
    getBikesByIds(favouriteIds)
      .then((res) => {
        if (!cancelled) {
          setFetchedBikes(res);
          setHasLoaded(true);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setFetchedBikes([]);
          setHasLoaded(true);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [favouriteIds, isHydrated]);

  const bikes = React.useMemo(
    () =>
      favouriteIds.length === 0
        ? []
        : fetchedBikes.filter((b) => favouriteIds.includes(b.id)),
    [fetchedBikes, favouriteIds]
  );

  if (!isHydrated || (favouriteIds.length > 0 && !hasLoaded)) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: Math.min(3, Math.max(1, count || 3)) }).map(
          (_, idx) => (
            <BikeCardSkeleton key={idx} />
          )
        )}
      </div>
    );
  }

  if (bikes.length === 0) {
    return (
      <div className="p-8 sm:p-12 rounded-3xl bg-card border border-border text-center space-y-5 shadow-card max-w-lg mx-auto">
        <div className="h-16 w-16 rounded-full bg-saffron-500/10 text-saffron-500 flex items-center justify-center mx-auto">
          <Bike className="h-8 w-8" />
        </div>
        <div className="space-y-2">
          <h2 className="text-xl font-heading font-bold text-foreground">
            <LocalizedText k="fav.emptyTitle" />
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <LocalizedText k="fav.emptyDesc" />
          </p>
        </div>

        <div className="pt-2">
          <Link
            href="/bikes"
            className={cn(
              buttonVariants(),
              "bg-saffron-500 hover:bg-saffron-600 text-white font-bold gap-2 px-6"
            )}
          >
            <LocalizedText k="fav.browseCta" />
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-muted/40 border border-border rounded-2xl px-4 py-3">
        <p className="text-xs sm:text-sm text-muted-foreground font-medium">
          <span className="font-bold text-foreground">{bikes.length}</span>{" "}
          <LocalizedText
            k={bikes.length === 1 ? "brands.bikeSingular" : "brands.bikePlural"}
          />
        </p>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={clearFavourites}
          className="text-xs font-semibold text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 gap-1.5 cursor-pointer"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <LocalizedText k="fav.clearShortlist" />
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {bikes.map((bike, idx) => (
          <BikeCard
            key={bike.id}
            bike={bike}
            whatsappNumber={whatsappNumber}
            priority={idx < 3}
          />
        ))}
      </div>
    </div>
  );
}
