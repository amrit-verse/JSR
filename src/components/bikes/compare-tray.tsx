"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Scale, ArrowRight, X } from "lucide-react";
import { useCompare } from "@/hooks/use-compare";
import { useLocale } from "@/hooks/use-locale";

export function CompareTray(): React.JSX.Element | null {
  const pathname = usePathname();
  const { count, maxCount, clearCompare, isHydrated } = useCompare();
  const { t } = useLocale();

  // Hide on /compare itself or when empty or before mount
  if (!isHydrated || count === 0 || pathname === "/compare") {
    return null;
  }

  const isBikeDetailPage = /^\/bikes\/[^/]+$/.test(pathname);

  return (
    <div
      className={`fixed left-4 z-40 animate-in fade-in slide-in-from-bottom-3 duration-200 ${
        isBikeDetailPage ? "bottom-20 md:bottom-6" : "bottom-5 sm:bottom-6"
      }`}
    >
      <div className="flex items-center gap-1.5 rounded-full bg-card/95 dark:bg-charcoal-800/95 backdrop-blur-md text-foreground dark:text-white border border-border dark:border-charcoal-700 shadow-xl pl-3.5 pr-1.5 py-1.5">
        <Link
          href="/compare"
          className="flex items-center gap-2 text-xs font-bold hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors"
        >
          <Scale className="h-3.5 w-3.5 text-saffron-600 dark:text-saffron-400 shrink-0" />
          <span>
            {t("compareTray.label")} ({count}/{maxCount})
          </span>
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>

        <button
          type="button"
          onClick={clearCompare}
          aria-label="Clear comparison list"
          className="h-6 w-6 rounded-full hover:bg-muted dark:hover:bg-white/15 flex items-center justify-center text-muted-foreground dark:text-charcoal-300 hover:text-foreground dark:hover:text-white transition-colors cursor-pointer"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
