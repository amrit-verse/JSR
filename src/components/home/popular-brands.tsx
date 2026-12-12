"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { BrandLogo } from "@/components/home/brand-logo";
import {
  MotionBrandCard,
  MotionReveal,
} from "@/components/shared/motion-primitives";
import { LocalizedText } from "@/components/shared/localized-text";

const FEATURED_BRANDS = [
  {
    name: "Hero",
    aura: "from-red-500/10 via-rose-500/5 to-transparent dark:from-red-500/18",
    ringGlow: "group-hover:border-red-500/50",
  },
  {
    name: "Honda",
    aura: "from-rose-500/10 via-red-500/5 to-transparent dark:from-rose-500/18",
    ringGlow: "group-hover:border-rose-500/50",
  },
  {
    name: "Bajaj",
    aura: "from-sky-500/10 via-blue-500/5 to-transparent dark:from-sky-500/18",
    ringGlow: "group-hover:border-sky-500/50",
  },
  {
    name: "TVS",
    aura: "from-blue-600/10 via-indigo-500/5 to-transparent dark:from-blue-500/18",
    ringGlow: "group-hover:border-blue-500/50",
  },
  {
    name: "Royal Enfield",
    aura: "from-amber-500/12 via-red-500/5 to-transparent dark:from-amber-500/18",
    ringGlow: "group-hover:border-amber-500/50",
  },
  {
    name: "Yamaha",
    aura: "from-indigo-500/10 via-blue-500/5 to-transparent dark:from-indigo-500/18",
    ringGlow: "group-hover:border-indigo-500/50",
  },
  {
    name: "Suzuki",
    aura: "from-rose-500/10 via-blue-500/5 to-transparent dark:from-rose-500/18",
    ringGlow: "group-hover:border-rose-500/50",
  },
  {
    name: "KTM",
    aura: "from-orange-500/12 via-saffron-500/6 to-transparent dark:from-orange-500/18",
    ringGlow: "group-hover:border-orange-500/50",
  },
] as const;

interface PopularBrandsProps {
  brandCounts?: Record<string, number>;
}

export function PopularBrands({
  brandCounts = {},
}: PopularBrandsProps): React.JSX.Element {
  return (
    <section className="py-10 sm:py-12 bg-background border-y border-border/60 cv-auto">
      <MotionReveal className="app-container space-y-6">
        <div className="flex flex-col xs:flex-row xs:items-end justify-between gap-3">
          <div>
            <span className="text-xs font-bold text-saffron-600 dark:text-saffron-400 uppercase tracking-widest font-mono">
              <LocalizedText k="brands.tag" />
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground tracking-tight mt-0.5">
              <LocalizedText k="brands.heading" />
            </h2>
          </div>

          <Link
            href="/bikes"
            className="text-xs sm:text-sm font-semibold text-saffron-600 hover:text-saffron-700 dark:text-saffron-400 dark:hover:text-saffron-300 flex items-center gap-1 group"
          >
            <LocalizedText k="brands.viewAll" />
            <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        {/* Responsive 3D Showroom Plaque Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3 sm:gap-4 [perspective:1100px]">
          {FEATURED_BRANDS.map((brand, index) => {
            const count = brandCounts[brand.name];
            return (
              <MotionBrandCard
                key={brand.name}
                index={index}
                className="[transform-style:preserve-3d]"
              >
                <Link
                  href={`/bikes?brand=${encodeURIComponent(brand.name)}`}
                  className={`group relative overflow-hidden p-3 sm:p-3.5 rounded-2xl bg-card border border-border/80 ${brand.ringGlow} shadow-[0_8px_20px_-8px_oklch(0_0_0/0.09),inset_0_1px_0_oklch(1_0_0/0.85)] dark:shadow-[inset_0_1px_0_oklch(1_0_0/0.09),0_12px_26px_-8px_oklch(0_0_0/0.65)] hover:shadow-[0_18px_36px_-10px_oklch(0.65_0.19_50/0.22)] dark:hover:shadow-[inset_0_1px_0_oklch(1_0_0/0.16),0_18px_36px_-10px_oklch(0_0_0/0.8)] transition-all duration-300 flex flex-col items-center justify-center gap-2.5 text-center h-full min-h-[126px]`}
                >
                  {/* Ambient radial aura */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${brand.aura} opacity-75 group-hover:opacity-100 transition-opacity duration-300`}
                  />

                  {/* Specular light sweep on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-x-8 -top-12 h-24 rotate-12 bg-gradient-to-b from-white/40 to-transparent dark:from-white/12 opacity-0 group-hover:opacity-100 group-hover:translate-y-8 transition-all duration-500"
                  />

                  {/* Raised 3D Porcelain Metallic Plinth preserving exact official colors in both themes */}
                  <div className="relative z-10 w-full h-14 px-2 py-1.5 rounded-xl bg-gradient-to-b from-white via-warm-50 to-charcoal-100/90 border border-black/8 dark:border-white/25 flex items-center justify-center shadow-[0_7px_16px_-5px_rgba(0,0,0,0.16),0_2px_0_0_rgba(0,0,0,0.06),inset_0_1.5px_0_rgba(255,255,255,0.95)] dark:shadow-[0_10px_20px_-5px_rgba(0,0,0,0.65),0_2px_0_0_rgba(255,255,255,0.12),inset_0_1.5px_0_rgba(255,255,255,0.9)] group-hover:scale-105 group-hover:-translate-y-1 transition-transform duration-300">
                    <BrandLogo
                      brand={brand.name}
                      className="drop-shadow-[0_2px_4px_rgba(0,0,0,0.12)]"
                    />
                  </div>

                  <div className="relative z-10 space-y-0.5">
                    <span className="block font-heading font-bold text-xs sm:text-[13px] text-foreground group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors">
                      {brand.name}
                    </span>
                    {typeof count === "number" && count > 0 && (
                      <span className="block text-[10px] font-semibold text-muted-foreground">
                        {count}{" "}
                        <LocalizedText
                          k={count === 1 ? "brands.bikeSingular" : "brands.bikePlural"}
                        />
                      </span>
                    )}
                  </div>
                </Link>
              </MotionBrandCard>
            );
          })}
        </div>
      </MotionReveal>
    </section>
  );
}
