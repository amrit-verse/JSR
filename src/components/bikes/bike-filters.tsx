"use client";

import * as React from "react";
import { useRouter, usePathname, useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useLocale } from "@/hooks/use-locale";
import { Search, SlidersHorizontal, RotateCcw, X, Filter } from "lucide-react";
import {
  BIKE_BRANDS,
  CONDITION_LABELS,
  OWNER_NUMBER_LABELS,
  FUEL_TYPE_LABELS,
  TRANSMISSION_LABELS,
  SORT_OPTIONS,
} from "@/lib/constants";

interface BikeFiltersProps {
  brandCounts?: Record<string, number>;
  totalResults: number;
}

export function BikeFilters({
  brandCounts = {},
  totalResults,
}: BikeFiltersProps): React.JSX.Element {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const { t } = useLocale();
  const [isPending, startTransition] = React.useTransition();

  const [isOpenMobile, setIsOpenMobile] = React.useState<boolean>(false);

  const currentSearch = searchParams.get("query") || "";
  const [searchQuery, setSearchQuery] = React.useState<string>(currentSearch);

  React.useEffect(() => {
    const syncOnPopState = (): void => {
      const params = new URLSearchParams(window.location.search);
      setSearchQuery(params.get("query") || "");
    };
    window.addEventListener("popstate", syncOnPopState);
    return () => window.removeEventListener("popstate", syncOnPopState);
  }, []);

  // Lock body scroll when mobile filter drawer is open
  React.useEffect(() => {
    if (!isOpenMobile) {
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        setIsOpenMobile(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpenMobile]);

  const selectedBrands = searchParams.getAll("brand");
  const selectedCondition = searchParams.getAll("condition");
  const selectedOwner = searchParams.getAll("owner");
  const selectedFuel = searchParams.getAll("fuel");
  const selectedTransmission = searchParams.get("transmission") || "all";
  const minPrice = searchParams.get("minPrice") || "";
  const maxPrice = searchParams.get("maxPrice") || "";
  const availableOnly = searchParams.get("availableOnly") !== "false";
  const featuredOnly = searchParams.get("status") === "featured";
  const rcAvailableOnly = searchParams.get("rcOnly") === "true";
  const currentSort = searchParams.get("sort") || "newest";

  const updateUrl = React.useCallback(
    (newParams: Record<string, string | string[] | null>) => {
      const params = new URLSearchParams(searchParams.toString());

      Object.entries(newParams).forEach(([key, value]) => {
        params.delete(key);
        if (Array.isArray(value)) {
          value.forEach((val) => {
            if (val) {
              params.append(key, val);
            }
          });
        } else if (value !== null && value !== "") {
          params.set(key, value);
        }
      });

      // Only add page=1 if there are other params or page was already set, keeping clean URLs
      if (params.has("page")) {
        params.set("page", "1");
      }

      const qs = params.toString();
      startTransition(() => {
        router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      });
    },
    [pathname, router, searchParams]
  );

  // 300ms Debounced Search
  React.useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery.trim() !== currentSearch.trim()) {
        updateUrl({ query: searchQuery.trim() || null });
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery, currentSearch, updateUrl]);

  const toggleBrand = (brand: string): void => {
    const updated = selectedBrands.includes(brand)
      ? selectedBrands.filter((b) => b !== brand)
      : [...selectedBrands, brand];
    updateUrl({ brand: updated });
  };

  const toggleCondition = (cond: string): void => {
    const updated = selectedCondition.includes(cond)
      ? selectedCondition.filter((c) => c !== cond)
      : [...selectedCondition, cond];
    updateUrl({ condition: updated });
  };

  const toggleOwner = (owner: string): void => {
    const updated = selectedOwner.includes(owner)
      ? selectedOwner.filter((o) => o !== owner)
      : [...selectedOwner, owner];
    updateUrl({ owner: updated });
  };

  const toggleFuel = (fuel: string): void => {
    const updated = selectedFuel.includes(fuel)
      ? selectedFuel.filter((f) => f !== fuel)
      : [...selectedFuel, fuel];
    updateUrl({ fuel: updated });
  };

  const clearAllFilters = (): void => {
    setSearchQuery("");
    startTransition(() => {
      router.push(pathname, { scroll: false });
    });
  };

  const activeFilterCount =
    selectedBrands.length +
    selectedCondition.length +
    selectedOwner.length +
    selectedFuel.length +
    (selectedTransmission !== "all" ? 1 : 0) +
    (minPrice || maxPrice ? 1 : 0) +
    (currentSearch ? 1 : 0) +
    (rcAvailableOnly ? 1 : 0) +
    (featuredOnly ? 1 : 0) +
    (!availableOnly ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0;

  return (
    <div
      aria-busy={isPending}
      className={
        isPending
          ? "space-y-4 opacity-75 transition-opacity duration-150"
          : "space-y-4 transition-opacity duration-150"
      }
    >
      {/* Search Bar & Mobile Filter Trigger + Sort Bar */}
      <div className="flex flex-col sm:flex-row lg:flex-col items-stretch gap-3">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
          <Input
            type="text"
            aria-label="Search motorcycles and scooters"
            placeholder='Search brand, model, e.g., "Honda Activa" or "150cc"...'
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10 h-11 text-sm bg-card border-border rounded-xl font-medium focus-visible:ring-saffron-500"
          />
          {searchQuery && (
            <button
              type="button"
              aria-label="Clear search query"
              onClick={() => setSearchQuery("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 h-7 w-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5">
          {/* Mobile/Tablet Slide-Over Filter Button */}
          <Button
            type="button"
            variant="outline"
            onClick={() => setIsOpenMobile(true)}
            className="lg:hidden flex-1 sm:flex-initial h-11 px-4 border-border rounded-xl font-semibold gap-2 justify-between cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-saffron-500" />
              <span>{t("filters.filtersBtn")}</span>
            </div>
            {hasActiveFilters && (
              <span className="h-5 min-w-5 px-1.5 rounded-full bg-saffron-500 text-white font-bold text-[10px] flex items-center justify-center">
                {activeFilterCount}
              </span>
            )}
          </Button>

          {/* Sort Order Selector */}
          <select
            aria-label="Sort bikes"
            value={currentSort}
            onChange={(e) => updateUrl({ sort: e.target.value })}
            className="h-11 flex-1 lg:w-full px-3 text-xs sm:text-sm font-semibold rounded-xl bg-card border border-border text-foreground outline-none focus:border-saffron-500 cursor-pointer"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Active Filter Pills Bar */}
      {hasActiveFilters && (
        <div className="flex flex-wrap items-center gap-1.5 pt-1 animate-in fade-in duration-200">
          <span className="text-xs font-bold text-muted-foreground mr-1">
            Active:
          </span>
          {currentSearch && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-saffron-500/10 text-saffron-600 dark:text-saffron-400 border border-saffron-500/20">
              Query: &quot;{currentSearch}&quot;
              <button
                type="button"
                aria-label="Remove search filter"
                onClick={() => {
                  setSearchQuery("");
                  updateUrl({ query: null });
                }}
                className="hover:text-foreground cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {featuredOnly && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-gold-500/15 text-gold-700 dark:text-gold-400 border border-gold-500/30">
              Featured Only
              <button
                type="button"
                aria-label="Remove featured filter"
                onClick={() => updateUrl({ status: null })}
                className="hover:text-foreground cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {selectedBrands.map((b) => (
            <span
              key={b}
              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-muted text-foreground border border-border"
            >
              Brand: {b}
              <button
                type="button"
                aria-label={`Remove ${b} brand filter`}
                onClick={() => toggleBrand(b)}
                className="hover:text-destructive cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
          {selectedCondition.map((c) => (
            <span
              key={c}
              className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-muted text-foreground border border-border"
            >
              {CONDITION_LABELS[c] || c}
              <button
                type="button"
                aria-label={`Remove ${CONDITION_LABELS[c] || c} filter`}
                onClick={() => toggleCondition(c)}
                className="hover:text-destructive cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          ))}
          {selectedTransmission !== "all" && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-muted text-foreground border border-border">
              {TRANSMISSION_LABELS[selectedTransmission] || selectedTransmission}
              <button
                type="button"
                aria-label="Remove transmission filter"
                onClick={() => updateUrl({ transmission: null })}
                className="hover:text-destructive cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          {rcAvailableOnly && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
              RC Available Only
              <button
                type="button"
                aria-label="Remove RC filter"
                onClick={() => updateUrl({ rcOnly: null })}
                className="hover:text-foreground cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </span>
          )}
          <Button
            type="button"
            variant="ghost"
            size="xs"
            onClick={clearAllFilters}
            className="text-xs font-bold text-rose-600 hover:text-rose-700 dark:text-rose-400 dark:hover:text-rose-300 gap-1 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{t("filters.clearAll")}</span>
          </Button>
        </div>
      )}

      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={() => setIsOpenMobile(false)}
          aria-hidden="true"
        />
      )}

      {/* Single Filter Panel (Slide-Over Drawer on <lg, Sticky Sidebar on >=lg) */}
      <aside
        aria-label="Inventory filters"
        className={
          isOpenMobile
            ? "fixed inset-y-0 left-0 z-50 w-[min(88vw,340px)] bg-card border-r border-border p-5 space-y-5 overflow-y-auto shadow-2xl pb-safe lg:static lg:inset-auto lg:z-auto lg:w-full lg:rounded-2xl lg:border lg:shadow-card lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)]"
            : "hidden lg:block p-5 rounded-2xl bg-card border border-border space-y-5 shadow-card lg:sticky lg:top-20 lg:max-h-[calc(100dvh-6rem)] lg:overflow-y-auto"
        }
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2 font-heading font-bold text-base text-foreground">
            <SlidersHorizontal className="h-4 w-4 text-saffron-500" />
            <span>{t("filters.panelTitle")}</span>
          </div>
          <div className="flex items-center gap-2">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearAllFilters}
                className="text-xs font-bold text-saffron-600 hover:text-saffron-700 dark:text-saffron-400 dark:hover:text-saffron-300 cursor-pointer"
              >
                {t("filters.reset")}
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsOpenMobile(false)}
              aria-label="Close filters drawer"
              className="lg:hidden h-8 w-8 rounded-lg flex items-center justify-center hover:bg-muted text-foreground cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Available Only & Featured Switches */}
        <div className="space-y-3 border-b border-border pb-4">
          <label className="flex items-center justify-between text-xs font-bold text-foreground cursor-pointer">
            <span>{t("filters.availableOnly")}</span>
            <input
              type="checkbox"
              checked={availableOnly}
              onChange={(e) =>
                updateUrl({ availableOnly: e.target.checked ? null : "false" })
              }
              className="h-4 w-4 rounded border-border accent-saffron-500 cursor-pointer"
            />
          </label>
          <label className="flex items-center justify-between text-xs font-bold text-foreground cursor-pointer">
            <span>{t("filters.featuredOnly")}</span>
            <input
              type="checkbox"
              checked={featuredOnly}
              onChange={(e) =>
                updateUrl({ status: e.target.checked ? "featured" : null })
              }
              className="h-4 w-4 rounded border-border accent-saffron-500 cursor-pointer"
            />
          </label>
        </div>

        {/* Brand Checkboxes */}
        <div className="space-y-3 border-b border-border pb-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {t("filters.brandLabel")}
          </h4>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {BIKE_BRANDS.map((brand) => (
              <label
                key={brand}
                className="flex items-center justify-between text-xs text-foreground cursor-pointer hover:text-saffron-600 dark:hover:text-saffron-400"
              >
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={selectedBrands.includes(brand)}
                    onChange={() => toggleBrand(brand)}
                    className="h-4 w-4 rounded border-border accent-saffron-500 cursor-pointer"
                  />
                  <span>{brand}</span>
                </div>
                {brandCounts[brand] !== undefined && (
                  <span className="text-[11px] font-semibold text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                    {brandCounts[brand]}
                  </span>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Price Range Presets */}
        <div className="space-y-3 border-b border-border pb-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {t("filters.pricePresets")}
          </h4>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <Button
              type="button"
              variant={maxPrice === "50000" && !minPrice ? "default" : "outline"}
              size="xs"
              onClick={() =>
                updateUrl({
                  minPrice: null,
                  maxPrice: maxPrice === "50000" && !minPrice ? null : "50000",
                })
              }
              className="cursor-pointer h-8"
            >
              Under ₹50k
            </Button>
            <Button
              type="button"
              variant={
                minPrice === "50000" && maxPrice === "100000"
                  ? "default"
                  : "outline"
              }
              size="xs"
              onClick={() =>
                updateUrl({
                  minPrice:
                    minPrice === "50000" && maxPrice === "100000"
                      ? null
                      : "50000",
                  maxPrice:
                    minPrice === "50000" && maxPrice === "100000"
                      ? null
                      : "100000",
                })
              }
              className="cursor-pointer h-8"
            >
              ₹50k – ₹1 Lakh
            </Button>
            <Button
              type="button"
              variant={minPrice === "100000" && !maxPrice ? "default" : "outline"}
              size="xs"
              onClick={() =>
                updateUrl({
                  minPrice:
                    minPrice === "100000" && !maxPrice ? null : "100000",
                  maxPrice: null,
                })
              }
              className="cursor-pointer col-span-2 h-8"
            >
              ₹1 Lakh &amp; Above
            </Button>
          </div>
        </div>

        {/* Transmission Quick Toggle (Bike vs Scooter) */}
        <div className="space-y-3 border-b border-border pb-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {t("filters.transmission")}
          </h4>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              { value: "all", label: "All" },
              { value: "MANUAL", label: "Manual" },
              { value: "AUTOMATIC", label: "Scooter" },
            ].map((item) => (
              <Button
                key={item.value}
                type="button"
                variant={selectedTransmission === item.value ? "default" : "outline"}
                size="xs"
                onClick={() =>
                  updateUrl({
                    transmission: item.value === "all" ? null : item.value,
                  })
                }
                className="cursor-pointer h-8 text-[11px]"
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Condition Checkboxes */}
        <div className="space-y-3 border-b border-border pb-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {t("filters.condition")}
          </h4>
          <div className="space-y-2">
            {Object.entries(CONDITION_LABELS).map(([value, label]) => (
              <label
                key={value}
                className="flex items-center gap-2 text-xs text-foreground cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedCondition.includes(value)}
                  onChange={() => toggleCondition(value)}
                  className="h-4 w-4 rounded border-border accent-saffron-500 cursor-pointer"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Owner Checkboxes */}
        <div className="space-y-3 border-b border-border pb-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {t("filters.owner")}
          </h4>
          <div className="space-y-2">
            {Object.entries(OWNER_NUMBER_LABELS).map(([value, label]) => (
              <label
                key={value}
                className="flex items-center gap-2 text-xs text-foreground cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedOwner.includes(value)}
                  onChange={() => toggleOwner(value)}
                  className="h-4 w-4 rounded border-border accent-saffron-500 cursor-pointer"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Fuel Type Checkboxes */}
        <div className="space-y-3 border-b border-border pb-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
            {t("filters.fuelType")}
          </h4>
          <div className="space-y-2">
            {Object.entries(FUEL_TYPE_LABELS).map(([value, label]) => (
              <label
                key={value}
                className="flex items-center gap-2 text-xs text-foreground cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={selectedFuel.includes(value)}
                  onChange={() => toggleFuel(value)}
                  className="h-4 w-4 rounded border-border accent-saffron-500 cursor-pointer"
                />
                <span>{label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Document Status Switch */}
        <div className="space-y-2 pt-1">
          <label className="flex items-center justify-between text-xs font-semibold text-foreground cursor-pointer">
            <span>{t("filters.rcOnly")}</span>
            <input
              type="checkbox"
              checked={rcAvailableOnly}
              onChange={(e) =>
                updateUrl({ rcOnly: e.target.checked ? "true" : null })
              }
              className="h-4 w-4 rounded border-border accent-saffron-500 cursor-pointer"
            />
          </label>
        </div>

        {/* Mobile Apply Button */}
        {isOpenMobile && (
          <div className="lg:hidden sticky bottom-0 pt-3 pb-1 bg-card border-t border-border">
            <Button
              type="button"
              onClick={() => setIsOpenMobile(false)}
              className="w-full h-11 bg-saffron-500 hover:bg-saffron-600 text-white font-bold rounded-xl cursor-pointer"
            >
              Show {totalResults} Matching {totalResults === 1 ? "Bike" : "Bikes"}
            </Button>
          </div>
        )}
      </aside>
    </div>
  );
}
