"use client";

import { useStorefront } from "@/components/shared/storefront-provider";
import { MAX_COMPARE_BIKES } from "@/lib/constants";

export interface UseCompareReturn {
  compareIds: string[];
  count: number;
  maxCount: number;
  isHydrated: boolean;
  isCompared: (id: string) => boolean;
  toggleCompare: (id: string, label?: string) => void;
  clearCompare: () => void;
}

export function useCompare(): UseCompareReturn {
  const {
    compareIds,
    isHydrated,
    isCompared,
    toggleCompare,
    clearCompare,
  } = useStorefront();

  return {
    compareIds,
    count: compareIds.length,
    maxCount: MAX_COMPARE_BIKES,
    isHydrated,
    isCompared,
    toggleCompare,
    clearCompare,
  };
}
