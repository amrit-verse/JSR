import * as React from "react";
import { Skeleton } from "@/components/ui/skeleton";

export default function BikeDetailLoading(): React.JSX.Element {
  return (
    <div className="app-container py-6 sm:py-10 space-y-10">
      <Skeleton className="h-4 w-56" />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7 space-y-3">
          <Skeleton className="aspect-[4/3] sm:aspect-[16/10] w-full rounded-2xl" />
          <div className="flex gap-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <Skeleton key={idx} className="h-14 w-20 rounded-xl" />
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <Skeleton className="h-96 w-full rounded-2xl" />
          <Skeleton className="h-28 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}
