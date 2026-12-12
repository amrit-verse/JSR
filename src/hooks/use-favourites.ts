"use client";

import { useStorefront } from "@/components/shared/storefront-provider";

export interface UseFavouritesReturn {
  favouriteIds: string[];
  count: number;
  isHydrated: boolean;
  isFavourite: (id: string) => boolean;
  toggleFavourite: (id: string, label?: string) => void;
  clearFavourites: () => void;
}

export function useFavourites(): UseFavouritesReturn {
  const {
    favouriteIds,
    isHydrated,
    isFavourite,
    toggleFavourite,
    clearFavourites,
  } = useStorefront();

  return {
    favouriteIds,
    count: favouriteIds.length,
    isHydrated,
    isFavourite,
    toggleFavourite,
    clearFavourites,
  };
}
