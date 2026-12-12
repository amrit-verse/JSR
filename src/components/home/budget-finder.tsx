"use client";

import * as React from "react";
import Link from "next/link";
import {
  IndianRupee,
  Zap,
  ShieldCheck,
  Award,
  Sparkles,
  Bike,
  ArrowRight,
} from "lucide-react";
import { MotionHoverCard, MotionReveal } from "@/components/shared/motion-primitives";
import { useLocale } from "@/hooks/use-locale";
import type { Locale } from "@/lib/i18n";

interface BudgetPreset {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  accent: string;
  title: Record<Locale, string>;
  subtitle: Record<Locale, string>;
}

const PRESETS: BudgetPreset[] = [
  {
    href: "/bikes?maxPrice=50000",
    icon: IndianRupee,
    accent: "bg-emerald-500/12 text-emerald-600 dark:text-emerald-400",
    title: {
      en: "Under ₹50,000",
      hi: "₹50,000 से कम",
    },
    subtitle: {
      en: "Daily ride & top mileage bikes",
      hi: "रोज़ चलाने और बढ़िया माइलेज",
    },
  },
  {
    href: "/bikes?minPrice=50000&maxPrice=100000",
    icon: Zap,
    accent: "bg-saffron-500/12 text-saffron-600 dark:text-saffron-400",
    title: {
      en: "₹50k – ₹1 Lakh",
      hi: "₹50 हज़ार – ₹1 लाख",
    },
    subtitle: {
      en: "Popular 125cc – 160cc models",
      hi: "लोकप्रिय 125cc – 160cc बाइक",
    },
  },
  {
    href: "/bikes?minPrice=100000",
    icon: Award,
    accent: "bg-gold-500/15 text-gold-700 dark:text-gold-400",
    title: {
      en: "₹1 Lakh & Above",
      hi: "₹1 लाख से ऊपर",
    },
    subtitle: {
      en: "Royal Enfield & sports bikes",
      hi: "रॉयल एनफील्ड और स्पोर्ट्स बाइक",
    },
  },
  {
    href: "/bikes?transmission=AUTOMATIC",
    icon: Bike,
    accent: "bg-sky-500/12 text-sky-600 dark:text-sky-400",
    title: {
      en: "Scooters & Activa",
      hi: "स्कूटर और एक्टिवा",
    },
    subtitle: {
      en: "Easy gearless family ride",
      hi: "परिवार और शहर के लिए आसान",
    },
  },
  {
    href: "/bikes?owner=FIRST",
    icon: ShieldCheck,
    accent: "bg-indigo-500/12 text-indigo-600 dark:text-indigo-400",
    title: {
      en: "1st Owner Bikes",
      hi: "पहला मालिक (1st Owner)",
    },
    subtitle: {
      en: "Single-hand saaf condition",
      hi: "एक हाथ से चलाई साफ़ बाइक",
    },
  },
  {
    href: "/bikes?status=featured",
    icon: Sparkles,
    accent: "bg-rose-500/12 text-rose-600 dark:text-rose-400",
    title: {
      en: "Showroom Top Picks",
      hi: "शोरूम की बेस्ट डील",
    },
    subtitle: {
      en: "Best inspected value bikes",
      hi: "सबसे बेहतरीन कंडीशन बाइक",
    },
  },
];

export function BudgetFinder(): React.JSX.Element {
  const { locale, t } = useLocale();

  return (
    <section className="app-container cv-auto">
      <MotionReveal className="space-y-5">
        <div className="flex flex-col xs:flex-row xs:items-end justify-between gap-2">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-mono">
              {t("home.budgetTag")}
            </span>
            <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mt-0.5">
              {t("home.budgetHeading")}
            </h2>
          </div>

          <Link
            href="/bikes"
            className="text-xs sm:text-sm font-bold text-saffron-600 hover:text-saffron-700 dark:text-saffron-400 dark:hover:text-saffron-300 flex items-center gap-1"
          >
            <span>{t("home.viewAll")}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {PRESETS.map((preset) => {
            const Icon = preset.icon;
            return (
              <MotionHoverCard key={preset.href} className="h-full">
                <Link
                  href={preset.href}
                  className="group h-full p-4 rounded-2xl bg-card border border-border hover:border-saffron-500/60 shadow-card hover:shadow-card-hover transition-all duration-200 flex flex-col justify-between gap-3"
                >
                  <div
                    className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${preset.accent} group-hover:scale-105 transition-transform`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-0.5">
                    <h3 className="font-heading font-bold text-xs sm:text-sm text-foreground group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors">
                      {preset.title[locale]}
                    </h3>
                    <p className="text-[11px] text-muted-foreground leading-snug">
                      {preset.subtitle[locale]}
                    </p>
                  </div>
                </Link>
              </MotionHoverCard>
            );
          })}
        </div>
      </MotionReveal>
    </section>
  );
}
