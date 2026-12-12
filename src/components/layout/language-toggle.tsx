"use client";

import * as React from "react";
import { Languages } from "lucide-react";
import { useLocale } from "@/hooks/use-locale";
import { LOCALE_OPTIONS } from "@/lib/i18n";

interface LanguageToggleProps {
  compact?: boolean;
}

export function LanguageToggle({
  compact = false,
}: LanguageToggleProps): React.JSX.Element {
  const { locale, setLocale } = useLocale();

  return (
    <div
      role="group"
      aria-label="Choose language / भाषा चुनें"
      className="inline-flex items-center rounded-full border border-border bg-muted/70 dark:bg-charcoal-800/80 p-0.5 text-[11px] font-bold"
    >
      {!compact && (
        <Languages className="h-3.5 w-3.5 text-saffron-600 dark:text-saffron-400 ml-2 mr-1 shrink-0 hidden sm:block" />
      )}
      {LOCALE_OPTIONS.map((opt) => {
        const active = locale === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            onClick={() => setLocale(opt.value)}
            aria-pressed={active}
            className={`px-2.5 py-1 rounded-full transition-all cursor-pointer whitespace-nowrap ${
              active
                ? "bg-saffron-500 text-white shadow-xs"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {compact ? opt.shortLabel : opt.label}
          </button>
        );
      })}
    </div>
  );
}
