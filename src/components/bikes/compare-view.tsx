"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Bike,
  CheckCircle,
  MessageCircle,
  Trash2,
  X,
  XCircle,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { useCompare } from "@/hooks/use-compare";
import { getBikesByIds, type BikeWithImages } from "@/actions/bike-actions";
import {
  cn,
  formatPrice,
  formatOdometer,
  formatEngineCC,
  getWhatsAppUrl,
} from "@/lib/utils";
import {
  CONDITION_LABELS,
  FUEL_TYPE_LABELS,
  OWNER_NUMBER_LABELS,
  TRANSMISSION_LABELS,
  DEFAULT_SETTINGS,
  getWhatsAppMessage,
} from "@/lib/constants";
import {
  getOptimizedCloudinaryUrl,
  BLUR_IMAGE_DATA_URL,
} from "@/lib/cloudinary-utils";

interface CompareViewProps {
  whatsappNumber?: string;
}

interface SpecRow {
  label: string;
  getValue: (bike: BikeWithImages) => string;
  render?: (bike: BikeWithImages) => React.ReactNode;
}

export function CompareView({
  whatsappNumber = DEFAULT_SETTINGS.whatsapp,
}: CompareViewProps): React.JSX.Element {
  const { compareIds, isHydrated, toggleCompare, clearCompare } = useCompare();
  const [fetchedBikes, setFetchedBikes] = React.useState<BikeWithImages[]>([]);
  const [hasLoaded, setHasLoaded] = React.useState<boolean>(false);
  const [highlightDiff, setHighlightDiff] = React.useState<boolean>(true);

  React.useEffect(() => {
    if (!isHydrated || compareIds.length === 0) {
      return;
    }

    let cancelled = false;
    getBikesByIds(compareIds)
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
  }, [compareIds, isHydrated]);

  const bikes = React.useMemo(
    () =>
      compareIds.length === 0
        ? []
        : fetchedBikes.filter((b) => compareIds.includes(b.id)),
    [fetchedBikes, compareIds]
  );
  const isLoading = !isHydrated || (compareIds.length > 0 && !hasLoaded);

  const specRows: SpecRow[] = React.useMemo(
    () => [
      {
        label: "Price",
        getValue: (b) => String(b.price),
        render: (b) => (
          <span className="font-heading font-extrabold text-base text-saffron-600 dark:text-saffron-400">
            {formatPrice(b.price)}
          </span>
        ),
      },
      {
        label: "Availability",
        getValue: (b) => (b.isSold ? "Sold" : "Available"),
        render: (b) =>
          b.isSold ? (
            <Badge variant="destructive" className="text-[11px]">
              Sold Out
            </Badge>
          ) : (
            <Badge className="bg-emerald-600 text-white border-none text-[11px]">
              Available
            </Badge>
          ),
      },
      {
        label: "Model Year",
        getValue: (b) => String(b.year),
      },
      {
        label: "Engine CC",
        getValue: (b) => formatEngineCC(b.engineCC),
      },
      {
        label: "Kilometers Driven",
        getValue: (b) => formatOdometer(b.odometer),
      },
      {
        label: "Condition",
        getValue: (b) => CONDITION_LABELS[b.condition] || b.condition,
      },
      {
        label: "Ownership",
        getValue: (b) => OWNER_NUMBER_LABELS[b.ownerNumber] || b.ownerNumber,
      },
      {
        label: "Fuel Type",
        getValue: (b) => FUEL_TYPE_LABELS[b.fuelType] || b.fuelType,
      },
      {
        label: "Transmission",
        getValue: (b) => TRANSMISSION_LABELS[b.transmission] || b.transmission,
      },
      {
        label: "Colour",
        getValue: (b) => b.colour,
      },
      {
        label: "RC Book",
        getValue: (b) => (b.rcAvailable ? "Available" : "Pending"),
        render: (b) => (
          <span className="inline-flex items-center gap-1 font-semibold">
            {b.rcAvailable ? (
              <>
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Available</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-rose-500" />
                <span>Not Available</span>
              </>
            )}
          </span>
        ),
      },
      {
        label: "Insurance",
        getValue: (b) => (b.insuranceAvailable ? "Active" : "Expired"),
        render: (b) => (
          <span className="inline-flex items-center gap-1 font-semibold">
            {b.insuranceAvailable ? (
              <>
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Active</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-rose-500" />
                <span>No</span>
              </>
            )}
          </span>
        ),
      },
      {
        label: "Road Tax",
        getValue: (b) => (b.taxPaid ? "Paid" : "Pending"),
        render: (b) => (
          <span className="inline-flex items-center gap-1 font-semibold">
            {b.taxPaid ? (
              <>
                <CheckCircle className="h-4 w-4 text-emerald-500" />
                <span>Paid</span>
              </>
            ) : (
              <>
                <XCircle className="h-4 w-4 text-rose-500" />
                <span>Pending</span>
              </>
            )}
          </span>
        ),
      },
    ],
    []
  );

  if (!isHydrated || isLoading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-12 w-full rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Skeleton className="h-80 w-full rounded-2xl" />
          <Skeleton className="h-80 w-full rounded-2xl" />
          <Skeleton className="h-80 w-full rounded-2xl hidden md:block" />
        </div>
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
            No bikes selected for comparison
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Browse our pre-owned inventory and tap the scale icon on up to 3
            bikes to compare engine capacity, odometer, price, and documents
            side-by-side.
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
            <span>Browse All Inventory</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-muted/40 border border-border rounded-2xl px-4 py-3">
        <label className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-foreground cursor-pointer">
          <input
            type="checkbox"
            checked={highlightDiff}
            onChange={(e) => setHighlightDiff(e.target.checked)}
            className="h-4 w-4 rounded border-border accent-saffron-500 cursor-pointer"
          />
          <span>Highlight Differences</span>
        </label>

        <div className="flex items-center gap-2">
          {bikes.length < 3 && (
            <Link
              href="/bikes"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "text-xs"
              )}
            >
              + Add Another Bike
            </Link>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={clearCompare}
            className="text-xs font-semibold text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 gap-1.5 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Clear All</span>
          </Button>
        </div>
      </div>

      {/* Desktop/Tablet Comparison Matrix (md+) */}
      <div className="hidden md:block rounded-2xl border border-border bg-card shadow-card overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-border bg-muted/30">
              <th className="w-48 p-4 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground align-top">
                Vehicle Overview
              </th>
              {bikes.map((bike) => {
                const title = `${bike.year} ${bike.brand} ${bike.model}`;
                const imgUrl = getOptimizedCloudinaryUrl(
                  bike.images[0]?.url ||
                    "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800",
                  { width: 600, quality: "auto" }
                );
                return (
                  <th
                    key={bike.id}
                    className="p-4 text-left align-top min-w-[220px] border-l border-border"
                  >
                    <div className="space-y-3">
                      <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-muted">
                        <Link href={`/bikes/${bike.slug}`}>
                          <Image
                            src={imgUrl}
                            alt={title}
                            fill
                            sizes="280px"
                            placeholder="blur"
                            blurDataURL={BLUR_IMAGE_DATA_URL}
                            className="object-cover"
                          />
                        </Link>
                        <button
                          type="button"
                          onClick={() => toggleCompare(bike.id, title)}
                          aria-label={`Remove ${title} from comparison`}
                          className="absolute top-2 right-2 h-7 w-7 rounded-full bg-black/65 hover:bg-black text-white flex items-center justify-center cursor-pointer"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <Link
                        href={`/bikes/${bike.slug}`}
                        className="block font-heading font-bold text-base text-foreground hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors"
                      >
                        {title}
                      </Link>
                    </div>
                  </th>
                );
              })}
            </tr>
          </thead>

          <tbody className="divide-y divide-border">
            {specRows.map((row) => {
              const values = bikes.map((b) => row.getValue(b));
              const isDifferent =
                bikes.length > 1 && new Set(values).size > 1;

              return (
                <tr
                  key={row.label}
                  className={
                    highlightDiff && isDifferent
                      ? "bg-saffron-500/[0.06]"
                      : undefined
                  }
                >
                  <td className="p-4 text-xs font-bold text-muted-foreground">
                    {row.label}
                  </td>
                  {bikes.map((bike) => (
                    <td
                      key={bike.id}
                      className="p-4 text-xs sm:text-sm font-medium text-foreground border-l border-border"
                    >
                      {row.render ? row.render(bike) : row.getValue(bike)}
                    </td>
                  ))}
                </tr>
              );
            })}

            {/* Action Row */}
            <tr className="bg-muted/20">
              <td className="p-4 text-xs font-bold text-muted-foreground">
                Quick Action
              </td>
              {bikes.map((bike) => {
                const title = `${bike.year} ${bike.brand} ${bike.model}`;
                const waUrl = getWhatsAppUrl(
                  whatsappNumber,
                  getWhatsAppMessage(title, formatPrice(bike.price))
                );
                return (
                  <td key={bike.id} className="p-4 border-l border-border">
                    <div className="flex flex-col gap-2">
                      <Link
                        href={`/bikes/${bike.slug}`}
                        className={cn(
                          buttonVariants({ variant: "outline", size: "sm" }),
                          "w-full"
                        )}
                      >
                        View Details
                      </Link>
                      {!bike.isSold && (
                        <a
                          href={waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={cn(
                            buttonVariants({ size: "sm" }),
                            "w-full bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5"
                          )}
                        >
                          <MessageCircle className="h-3.5 w-3.5 fill-current" />
                          <span>Enquire</span>
                        </a>
                      )}
                    </div>
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Mobile Stacked Comparison Cards (< md) */}
      <div className="md:hidden space-y-5">
        {bikes.map((bike) => {
          const title = `${bike.year} ${bike.brand} ${bike.model}`;
          const imgUrl = getOptimizedCloudinaryUrl(
            bike.images[0]?.url ||
              "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800",
            { width: 640, quality: "auto" }
          );
          const waUrl = getWhatsAppUrl(
            whatsappNumber,
            getWhatsAppMessage(title, formatPrice(bike.price))
          );

          return (
            <div
              key={bike.id}
              className="rounded-2xl border border-border bg-card overflow-hidden shadow-card"
            >
              <div className="relative aspect-[16/10] w-full bg-muted">
                <Image
                  src={imgUrl}
                  alt={title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
                <button
                  type="button"
                  onClick={() => toggleCompare(bike.id, title)}
                  aria-label={`Remove ${title} from comparison`}
                  className="absolute top-3 right-3 h-8 w-8 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-4 space-y-4">
                <div>
                  <Link
                    href={`/bikes/${bike.slug}`}
                    className="font-heading font-bold text-lg text-foreground hover:text-saffron-600 dark:hover:text-saffron-400"
                  >
                    {title}
                  </Link>
                </div>

                <dl className="divide-y divide-border text-xs">
                  {specRows.map((row) => (
                    <div
                      key={row.label}
                      className="py-2 flex items-center justify-between gap-2"
                    >
                      <dt className="text-muted-foreground font-medium">
                        {row.label}
                      </dt>
                      <dd className="font-semibold text-foreground text-right">
                        {row.render ? row.render(bike) : row.getValue(bike)}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <Link
                    href={`/bikes/${bike.slug}`}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "sm" }),
                      "w-full"
                    )}
                  >
                    View Details
                  </Link>
                  {!bike.isSold && (
                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ size: "sm" }),
                        "w-full bg-emerald-600 hover:bg-emerald-700 text-white gap-1.5"
                      )}
                    >
                      <MessageCircle className="h-3.5 w-3.5 fill-current" />
                      <span>WhatsApp</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
