import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { getPublicBikes, type PublicBikesQueryParams } from "@/actions/bike-actions";
import { getPublicSettings } from "@/actions/settings-actions";
import { BikeCard } from "@/components/bikes/bike-card";
import { BikeFilters } from "@/components/bikes/bike-filters";
import { RecentlyViewed } from "@/components/bikes/recently-viewed";
import { LocalizedText } from "@/components/shared/localized-text";
import { Button, buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  getItemListJsonLd,
  serializeJsonLd,
} from "@/lib/metadata";
import {
  SearchX,
  Bike,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
} from "lucide-react";

export const metadata: Metadata = createPageMetadata({
  title: "Second-Hand Bikes & Scooters Inventory",
  description:
    "Explore available second-hand motorcycles and scooters in Muzaffarpur, Bihar. Multi-brand inventory, inspected engines, best market prices at Sipahpur.",
  path: "/bikes",
});

interface InventoryPageProps {
  searchParams: Promise<{
    query?: string;
    brand?: string | string[];
    minPrice?: string;
    maxPrice?: string;
    condition?: string | string[];
    owner?: string | string[];
    fuel?: string | string[];
    transmission?: string;
    availableOnly?: string;
    status?: string;
    rcOnly?: string;
    sort?: string;
    page?: string;
  }>;
}

const VALID_SORTS = new Set<NonNullable<PublicBikesQueryParams["sort"]>>([
  "newest",
  "price_asc",
  "price_desc",
  "year_desc",
  "odometer_asc",
]);

function toStringArray(val: string | string[] | undefined): string[] {
  if (Array.isArray(val)) {
    return val.filter((v) => v.trim().length > 0);
  }
  return val && val.trim().length > 0 ? [val] : [];
}

function buildPageHref(
  resolved: Awaited<InventoryPageProps["searchParams"]>,
  targetPage: number
): string {
  const params = new URLSearchParams();

  if (resolved.query) {
    params.set("query", resolved.query);
  }
  toStringArray(resolved.brand).forEach((b) => params.append("brand", b));
  if (resolved.minPrice) {
    params.set("minPrice", resolved.minPrice);
  }
  if (resolved.maxPrice) {
    params.set("maxPrice", resolved.maxPrice);
  }
  toStringArray(resolved.condition).forEach((c) => params.append("condition", c));
  toStringArray(resolved.owner).forEach((o) => params.append("owner", o));
  toStringArray(resolved.fuel).forEach((f) => params.append("fuel", f));
  if (resolved.transmission) {
    params.set("transmission", resolved.transmission);
  }
  if (resolved.availableOnly === "false") {
    params.set("availableOnly", "false");
  }
  if (resolved.status) {
    params.set("status", resolved.status);
  }
  if (resolved.rcOnly === "true") {
    params.set("rcOnly", "true");
  }
  if (resolved.sort) {
    params.set("sort", resolved.sort);
  }
  if (targetPage > 1) {
    params.set("page", String(targetPage));
  }

  const qs = params.toString();
  return qs ? `/bikes?${qs}` : "/bikes";
}

export default async function InventoryPage({
  searchParams,
}: InventoryPageProps): Promise<React.JSX.Element> {
  const resolved = await searchParams;

  const brands = toStringArray(resolved.brand);
  const condition = toStringArray(resolved.condition);
  const ownerNumber = toStringArray(resolved.owner);
  const fuelType = toStringArray(resolved.fuel);

  const parsedPage = parseInt(resolved.page || "1", 10);
  const page = Number.isFinite(parsedPage) && parsedPage > 0 ? parsedPage : 1;
  const minPrice = resolved.minPrice ? parseInt(resolved.minPrice, 10) : undefined;
  const maxPrice = resolved.maxPrice ? parseInt(resolved.maxPrice, 10) : undefined;
  const sort = VALID_SORTS.has(
    resolved.sort as NonNullable<PublicBikesQueryParams["sort"]>
  )
    ? (resolved.sort as PublicBikesQueryParams["sort"])
    : "newest";

  const [data, settings] = await Promise.all([
    getPublicBikes({
      query: resolved.query,
      brands,
      minPrice: minPrice && !isNaN(minPrice) ? minPrice : undefined,
      maxPrice: maxPrice && !isNaN(maxPrice) ? maxPrice : undefined,
      condition,
      ownerNumber,
      fuelType,
      transmission: resolved.transmission,
      availableOnly: resolved.availableOnly !== "false",
      featuredOnly: resolved.status === "featured",
      rcAvailableOnly: resolved.rcOnly === "true",
      sort,
      page,
    }),
    getPublicSettings(),
  ]);

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Inventory", path: "/bikes" },
  ]);
  const itemListJsonLd = getItemListJsonLd(
    data.bikes,
    "Used Bikes Inventory in Muzaffarpur"
  );

  // Build visible page numbers window
  const pageNumbers: number[] = [];
  for (let p = 1; p <= data.totalPages; p++) {
    if (
      p === 1 ||
      p === data.totalPages ||
      Math.abs(p - data.currentPage) <= 1
    ) {
      pageNumbers.push(p);
    }
  }

  return (
    <div className="app-container py-6 sm:py-10 space-y-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />
      {data.bikes.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(itemListJsonLd) }}
        />
      )}

      {/* Header Banner */}
      <div className="border-b border-border pb-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-mono">
            <LocalizedText k="bikes.tag" />
          </span>
          <h1 className="text-2xl sm:text-4xl font-heading font-extrabold text-foreground mt-1">
            <LocalizedText k="bikes.heading" />
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-muted-foreground font-medium">
          <span className="font-bold text-foreground">{data.bikes.length}</span>{" "}
          / <span className="font-bold text-foreground">{data.total}</span>{" "}
          <LocalizedText
            k={data.total === 1 ? "brands.bikeSingular" : "brands.bikePlural"}
          />
        </p>
      </div>

      {/* Main Grid Layout: 3-col sticky sidebar + 9-col responsive grid (1 / 2 / 3 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-3">
          <BikeFilters brandCounts={data.brandCounts} totalResults={data.total} />
        </div>

        <div className="lg:col-span-9 space-y-8">
          {data.bikes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {data.bikes.map((bike, idx) => (
                <BikeCard
                  key={bike.id}
                  bike={bike}
                  whatsappNumber={settings.whatsapp}
                  priority={idx < 3}
                />
              ))}
            </div>
          ) : (
            <div className="p-8 sm:p-12 rounded-3xl bg-card border border-border text-center space-y-5 shadow-card max-w-lg mx-auto">
              <div className="h-16 w-16 rounded-full bg-saffron-500/10 text-saffron-500 flex items-center justify-center mx-auto">
                <SearchX className="h-8 w-8" />
              </div>
              <div className="space-y-2">
                <h2 className="text-xl font-heading font-bold text-foreground">
                  <LocalizedText k="bikes.noMatchTitle" />
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  <LocalizedText k="bikes.noMatchDesc" />
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-muted/50 border border-border text-left space-y-2 text-xs">
                <span className="font-bold text-foreground flex items-center gap-1.5">
                  <Bike className="h-3.5 w-3.5 text-saffron-500" />
                  <LocalizedText k="bikes.suggestionsTitle" />
                </span>
                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                  <li>
                    Try searching by engine capacity like &quot;125cc&quot; or
                    &quot;150cc&quot;
                  </li>
                  <li>Clear specific brand or condition filters</li>
                  <li>
                    Toggle &quot;Available Bikes Only&quot; to inspect all
                    listings
                  </li>
                </ul>
              </div>

              <div className="pt-2">
                <Link
                  href="/bikes"
                  className={cn(
                    buttonVariants(),
                    "bg-saffron-500 hover:bg-saffron-600 text-white font-bold gap-2 px-6"
                  )}
                >
                  <RotateCcw className="h-4 w-4" />
                  <LocalizedText k="bikes.resetFilters" />
                </Link>
              </div>
            </div>
          )}

          {/* Preserved-Params Pagination Controls */}
          {data.totalPages > 1 && (
            <nav
              aria-label="Inventory pagination"
              className="flex flex-wrap items-center justify-center gap-2 pt-4"
            >
              {data.currentPage > 1 ? (
                <Link
                  href={buildPageHref(resolved, data.currentPage - 1)}
                  rel="prev"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "gap-1 h-9"
                  )}
                >
                  <ChevronLeft className="h-4 w-4" />
                  <LocalizedText k="bikes.prevPage" />
                </Link>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  disabled
                  className="gap-1 opacity-50 h-9"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <LocalizedText k="bikes.prevPage" />
                </Button>
              )}

              <div className="flex items-center gap-1.5">
                {pageNumbers.map((p, index) => {
                  const prevPage = pageNumbers[index - 1];
                  const showEllipsis = prevPage !== undefined && p - prevPage > 1;
                  return (
                    <React.Fragment key={p}>
                      {showEllipsis && (
                        <span className="px-1.5 text-xs text-muted-foreground">
                          …
                        </span>
                      )}
                      <Link
                        href={buildPageHref(resolved, p)}
                        aria-current={p === data.currentPage ? "page" : undefined}
                        className={cn(
                          buttonVariants({
                            variant: p === data.currentPage ? "default" : "outline",
                            size: "sm",
                          }),
                          "h-9 w-9 p-0 font-bold",
                          p === data.currentPage &&
                            "bg-saffron-500 hover:bg-saffron-600 text-white"
                        )}
                      >
                        {p}
                      </Link>
                    </React.Fragment>
                  );
                })}
              </div>

              {data.currentPage < data.totalPages ? (
                <Link
                  href={buildPageHref(resolved, data.currentPage + 1)}
                  rel="next"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "gap-1 h-9"
                  )}
                >
                  <LocalizedText k="bikes.nextPage" />
                  <ChevronRight className="h-4 w-4" />
                </Link>
              ) : (
                <Button
                  variant="outline"
                  size="sm"
                  disabled
                  className="gap-1 opacity-50 h-9"
                >
                  <LocalizedText k="bikes.nextPage" />
                  <ChevronRight className="h-4 w-4" />
                </Button>
              )}
            </nav>
          )}
        </div>
      </div>

      {/* Recently Viewed Bikes */}
      <RecentlyViewed whatsappNumber={settings.whatsapp} />
    </div>
  );
}
