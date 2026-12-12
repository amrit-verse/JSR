import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { BikeCardSkeleton } from "@/components/bikes/bike-card-skeleton";

export default function InventoryLoading(): React.JSX.Element {
  return (
    <div className="app-container py-6 sm:py-10 space-y-8">
      <div className="border-b border-border pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-4 w-36" />
          <Skeleton className="h-9 w-64 sm:w-80" />
        </div>
        <Skeleton className="h-5 w-40" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3 space-y-4">
          <Skeleton className="h-11 w-full rounded-xl" />
          <Skeleton className="h-11 w-full rounded-xl" />
          <Skeleton className="hidden lg:block h-96 w-full rounded-2xl" />
        </div>

        <div className="lg:col-span-9">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <BikeCardSkeleton key={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
