import * as React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { Button, buttonVariants } from "@/components/ui/button";
import { PopularBrands } from "@/components/home/popular-brands";
import { BudgetFinder } from "@/components/home/budget-finder";
import { SellExchangeBanner } from "@/components/home/sell-exchange-banner";
import { BikeCard } from "@/components/bikes/bike-card";
import { LocalizedText } from "@/components/shared/localized-text";
import { MotionReveal } from "@/components/shared/motion-primitives";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { getHomepageData } from "@/actions/bike-actions";
import { getPublicSettings } from "@/actions/settings-actions";
import {
  APP_NAME,
  APP_DESCRIPTION,
  APP_URL,
  getBusinessJsonLd,
  getItemListJsonLd,
  serializeJsonLd,
} from "@/lib/metadata";
import {
  cn,
  formatPhoneDisplay,
  getDealershipPhones,
  getPhoneUrl,
} from "@/lib/utils";
import { DEFAULT_SETTINGS } from "@/lib/constants";
import {
  ShieldCheck,
  Award,
  ThumbsUp,
  ArrowRight,
  PhoneCall,
  Sparkles,
  Search,
  MapPin,
  Clock,
  CheckCircle2,
} from "lucide-react";

export const revalidate = 300;

export const metadata: Metadata = {
  title: {
    absolute: `${APP_NAME} — Verified Second-Hand Bikes in Muzaffarpur`,
  },
  description: APP_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    alternateLocale: ["hi_IN"],
    url: APP_URL,
    siteName: APP_NAME,
    title: `${APP_NAME} — Verified Second-Hand Bikes in Muzaffarpur`,
    description: APP_DESCRIPTION,
  },
};

export default async function HomePage(): Promise<React.JSX.Element> {
  const [{ featuredBikes, latestArrivals, totalAvailable, brandCounts }, settings] =
    await Promise.all([getHomepageData(), getPublicSettings()]);

  const businessJsonLd = getBusinessJsonLd({
    businessName: settings.businessName,
    phone: settings.phone,
    address: settings.address,
    openingHours: settings.openingHours,
    facebook: settings.facebook,
    instagram: settings.instagram,
    logoUrl: settings.logoUrl,
  });

  const showcaseBikes =
    featuredBikes.length > 0 ? featuredBikes : latestArrivals;
  const itemListJsonLd = getItemListJsonLd(
    showcaseBikes,
    "Featured Second-Hand Bikes at Jai Shree Ram Bike Point"
  );

  return (
    <div className="space-y-10 sm:space-y-14 py-5 sm:py-9">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(businessJsonLd) }}
      />
      {showcaseBikes.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(itemListJsonLd) }}
        />
      )}

      {/* 1. Theme-Adaptive Inventory-Focused Hero Section */}
      <section className="app-container">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-white via-warm-50 to-saffron-50/90 dark:from-charcoal-950 dark:via-charcoal-900 dark:to-saffron-950/35 border border-saffron-200/80 dark:border-charcoal-700/80 dark:ring-1 dark:ring-white/10 text-charcoal-950 dark:text-white p-4 xs:p-5 sm:p-8 lg:p-11 shadow-[0_18px_45px_-16px_oklch(0.65_0.19_50/0.18)] dark:shadow-2xl transition-colors duration-300">
          {/* Subtle decorative radial glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-saffron-400/15 dark:bg-saffron-500/15 blur-3xl"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center relative z-10">
            <div className="lg:col-span-7 xl:col-span-8 space-y-4 sm:space-y-5">
              {/* Top Row: Stock Pill + Quick Language Selector */}
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-saffron-500/12 dark:bg-saffron-500/20 text-saffron-700 dark:text-saffron-400 border border-saffron-500/25 dark:border-saffron-500/30">
                  <Sparkles className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    {totalAvailable} <LocalizedText k="hero.badgeSuffix" />
                  </span>
                </span>

                <div className="flex items-center gap-2 bg-white/80 dark:bg-white/10 rounded-full pl-2.5 pr-1 py-0.5 border border-border dark:border-white/15 shadow-xs">
                  <span className="text-[11px] font-semibold text-muted-foreground dark:text-charcoal-200">
                    Language / भाषा:
                  </span>
                  <LanguageToggle compact />
                </div>
              </div>

              <h1 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-heading font-extrabold tracking-tight leading-[1.12] text-charcoal-950 dark:text-white">
                Browse Inspected{" "}
                <span className="text-saffron-600 dark:text-saffron-400">
                  Second-Hand Bikes
                </span>{" "}
                Ready For Transfer.
              </h1>

              <p className="text-sm sm:text-base text-muted-foreground dark:text-charcoal-200 max-w-2xl leading-relaxed">
                <LocalizedText k="hero.subtitle" />
              </p>

              {/* Quick Inventory Search Bar */}
              <form
                action="/bikes"
                method="GET"
                className="flex flex-col xs:flex-row gap-2.5 max-w-xl pt-1"
              >
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground dark:text-charcoal-400 pointer-events-none" />
                  <input
                    type="text"
                    name="query"
                    aria-label="Search bikes by brand, model, or engine cc"
                    placeholder='Search bike e.g. "Honda Shine", "Activa", "150cc"...'
                    className="w-full h-11 sm:h-12 pl-10 pr-4 rounded-xl bg-white dark:bg-white/10 border border-border dark:border-white/15 text-sm text-foreground dark:text-white placeholder:text-muted-foreground dark:placeholder:text-charcoal-400 shadow-xs focus:outline-none focus:ring-2 focus:ring-saffron-500"
                  />
                </div>
                <Button
                  type="submit"
                  className="h-11 sm:h-12 px-5 bg-saffron-500 hover:bg-saffron-600 text-white font-bold rounded-xl cursor-pointer shrink-0 shadow-sm"
                >
                  <LocalizedText k="hero.searchBtn" />
                </Button>
              </form>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  href="/bikes"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "bg-charcoal-950 text-white hover:bg-charcoal-800 dark:bg-white dark:text-charcoal-950 dark:hover:bg-charcoal-100 font-bold h-11 sm:h-12 px-5 sm:px-6 rounded-xl gap-2 shadow-lg"
                  )}
                >
                  <span>Browse Full Inventory ({totalAvailable})</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                {getDealershipPhones(settings.phone).map((num, idx) => (
                  <a
                    key={num}
                    href={getPhoneUrl(num)}
                    className={cn(
                      buttonVariants({ variant: "outline", size: "lg" }),
                      "border-border bg-white/90 hover:bg-muted text-foreground dark:border-charcoal-700 dark:bg-charcoal-900/70 dark:hover:bg-charcoal-800 dark:hover:text-white dark:text-white font-bold h-11 sm:h-12 px-4 sm:px-5 rounded-xl gap-2 shadow-xs"
                    )}
                  >
                    <PhoneCall className="h-4 w-4 text-saffron-600 dark:text-saffron-400 shrink-0" />
                    <span>
                      {idx === 0 ? (
                        <>
                          <LocalizedText k="hero.callBtn" />:{" "}
                        </>
                      ) : null}
                      {formatPhoneDisplay(num)}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right Dealership Highlights Panel */}
            <div className="lg:col-span-5 xl:col-span-4">
              <div className="rounded-2xl bg-white/90 dark:bg-white/5 backdrop-blur-md border border-saffron-200/70 dark:border-white/10 p-5 sm:p-6 space-y-4 shadow-md dark:shadow-none">
                <div className="space-y-1 border-b border-border/70 dark:border-white/10 pb-3">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-saffron-600 dark:text-saffron-400 font-mono">
                    <LocalizedText k="hero.snapshotTitle" />
                  </span>
                  <h2 className="text-lg font-heading font-bold text-foreground dark:text-white">
                    {settings.businessName}
                  </h2>
                </div>

                <ul className="space-y-3 text-xs text-muted-foreground dark:text-charcoal-200">
                  <li className="flex items-start gap-2.5">
                    <MapPin className="h-4 w-4 text-saffron-600 dark:text-saffron-400 shrink-0 mt-0.5" />
                    <span>{settings.address}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Clock className="h-4 w-4 text-saffron-600 dark:text-saffron-400 shrink-0 mt-0.5" />
                    <span>{settings.openingHours}</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <PhoneCall className="h-4 w-4 text-saffron-600 dark:text-saffron-400 shrink-0 mt-0.5" />
                    <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-semibold text-foreground dark:text-white">
                      {getDealershipPhones(settings.phone).map((num) => (
                        <a
                          key={num}
                          href={getPhoneUrl(num)}
                          className="hover:text-saffron-600 dark:hover:text-saffron-400 transition-colors"
                        >
                          {formatPhoneDisplay(num)}
                        </a>
                      ))}
                    </div>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <LocalizedText k="hero.snapshotPoint1" />
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                    <LocalizedText k="hero.snapshotPoint2" />
                  </li>
                </ul>

                <div className="pt-2 border-t border-border/70 dark:border-white/10 flex items-center justify-between text-xs">
                  <span className="text-muted-foreground dark:text-charcoal-400">
                    Located in
                  </span>
                  <span className="font-semibold text-foreground dark:text-white">
                    {DEFAULT_SETTINGS.locatedIn}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Budget & Need Quick Finder */}
      <BudgetFinder />

      {/* 3. Featured Bikes Showcase */}
      {featuredBikes.length > 0 && (
        <section className="app-container cv-auto">
          <MotionReveal className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-mono">
                  <LocalizedText k="home.featuredTag" />
                </span>
                <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mt-1">
                  <LocalizedText k="home.featuredHeading" />
                </h2>
              </div>
              <Link
                href="/bikes?status=featured"
                className="text-sm font-bold text-saffron-600 hover:text-saffron-700 dark:text-saffron-400 dark:hover:text-saffron-300 flex items-center gap-1"
              >
                <span>View All Featured ({featuredBikes.length})</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredBikes.map((bike, idx) => (
                <BikeCard
                  key={bike.id}
                  bike={bike}
                  whatsappNumber={settings.whatsapp}
                  priority={idx < 3}
                />
              ))}
            </div>
          </MotionReveal>
        </section>
      )}

      {/* 4. Popular Brands Section (3D Logos & Cards) */}
      <PopularBrands brandCounts={brandCounts} />

      {/* 5. Latest Arrivals Grid */}
      <section className="app-container cv-auto">
        <MotionReveal className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-border pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-mono">
                <LocalizedText k="home.latestTag" />
              </span>
              <h2 className="text-2xl sm:text-3xl font-heading font-bold text-foreground mt-1">
                <LocalizedText k="home.latestHeading" />
              </h2>
            </div>
            <Link
              href="/bikes"
              className="text-sm font-bold text-saffron-600 hover:text-saffron-700 dark:text-saffron-400 dark:hover:text-saffron-300 flex items-center gap-1"
            >
              <LocalizedText k="home.viewAll" />
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {latestArrivals.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestArrivals.map((bike, idx) => (
                <BikeCard
                  key={bike.id}
                  bike={bike}
                  whatsappNumber={settings.whatsapp}
                  priority={featuredBikes.length === 0 && idx < 3}
                />
              ))}
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-muted/40 border border-border text-center space-y-3">
              <p className="text-sm font-semibold text-foreground">
                New checked bikes are being added shortly. Call us directly for
                today&apos;s fresh stock.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {getDealershipPhones(settings.phone).map((num) => (
                  <a
                    key={num}
                    href={getPhoneUrl(num)}
                    className={cn(
                      buttonVariants({ size: "sm" }),
                      "bg-saffron-500 hover:bg-saffron-600 text-white font-bold gap-1.5"
                    )}
                  >
                    <PhoneCall className="h-3.5 w-3.5" />
                    <span>Call {formatPhoneDisplay(num)}</span>
                  </a>
                ))}
              </div>
            </div>
          )}
        </MotionReveal>
      </section>

      {/* 6. Sell / Exchange Old Bike Banner */}
      <MotionReveal>
        <SellExchangeBanner
          businessName={settings.businessName}
          whatsapp={settings.whatsapp}
        />
      </MotionReveal>

      {/* 7. Dealership Trust Badges */}
      <section className="app-container cv-auto">
        <MotionReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6 sm:p-8 rounded-3xl bg-card border border-border shadow-card">
            <div className="space-y-2">
              <ShieldCheck className="h-8 w-8 text-saffron-500" />
              <h3 className="text-base font-heading font-bold text-foreground">
                <LocalizedText k="home.trust1Title" />
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <LocalizedText k="home.trust1Desc" />
              </p>
            </div>
            <div className="space-y-2">
              <Award className="h-8 w-8 text-gold-500" />
              <h3 className="text-base font-heading font-bold text-foreground">
                <LocalizedText k="home.trust2Title" />
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <LocalizedText k="home.trust2Desc" />
              </p>
            </div>
            <div className="space-y-2">
              <ThumbsUp className="h-8 w-8 text-emerald-500" />
              <h3 className="text-base font-heading font-bold text-foreground">
                <LocalizedText k="home.trust3Title" />
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                <LocalizedText k="home.trust3Desc" />
              </p>
            </div>
          </div>
        </MotionReveal>
      </section>
    </div>
  );
}
