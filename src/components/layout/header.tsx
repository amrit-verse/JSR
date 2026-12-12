"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Heart, Scale, Phone } from "lucide-react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MobileNav } from "@/components/layout/mobile-nav";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { buttonVariants } from "@/components/ui/button";
import { useFavourites } from "@/hooks/use-favourites";
import { useCompare } from "@/hooks/use-compare";
import { useLocale } from "@/hooks/use-locale";
import { cn, getDealershipPhones, getPhoneUrl } from "@/lib/utils";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-utils";
import { DEFAULT_SETTINGS } from "@/lib/constants";
import type { PublicSettings } from "@/actions/settings-actions";

interface HeaderProps {
  settings?: PublicSettings;
}

export function Header({ settings }: HeaderProps): React.JSX.Element {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { count: favouritesCount } = useFavourites();
  const { count: compareCount } = useCompare();
  const { t } = useLocale();

  const businessName = settings?.businessName || DEFAULT_SETTINGS.businessName;
  const phone = getDealershipPhones(settings?.phone)[0];
  const logoUrl = settings?.logoUrl
    ? getOptimizedCloudinaryUrl(settings.logoUrl, {
        width: 96,
        height: 96,
        crop: "fill",
      })
    : null;

  React.useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 16);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: t("nav.home") },
    { href: "/bikes", label: t("nav.inventory") },
    { href: "/about", label: t("nav.about") },
    { href: "/contact", label: t("nav.contact") },
  ];

  const shortTitle = businessName.replace(/\s*Bike Point$/i, "") || businessName;
  const hasBikePointSuffix = /Bike Point$/i.test(businessName);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-background/92 backdrop-blur-md shadow-sm border-b border-border/70"
          : "bg-background/95 backdrop-blur-xs border-b border-border/40"
      }`}
    >
      <div className="app-container h-16 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 group min-w-0">
          {logoUrl ? (
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 rounded-xl overflow-hidden border border-border shadow-xs shrink-0">
              <Image
                src={logoUrl}
                alt={businessName}
                fill
                unoptimized={logoUrl.includes("res.cloudinary.com")}
                sizes="40px"
                className="object-cover"
                loading="eager"
              />
            </div>
          ) : (
            <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-saffron-500 flex items-center justify-center text-white font-heading font-bold text-lg sm:text-xl shadow-md shadow-saffron-500/25 group-hover:scale-105 transition-transform shrink-0">
              {businessName.charAt(0).toUpperCase()}
            </div>
          )}
          <div className="flex flex-col min-w-0">
            <span className="font-heading font-bold text-base sm:text-xl text-foreground tracking-tight leading-none group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors truncate">
              {shortTitle}
            </span>
            <span className="text-[10px] sm:text-xs text-saffron-600 dark:text-saffron-400 font-semibold tracking-wider sm:tracking-widest uppercase mt-0.5 truncate">
              {hasBikePointSuffix
                ? "Bike Point • Sipahpur"
                : "Sipahpur • Muzaffarpur"}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-1 lg:gap-1.5">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`px-2.5 lg:px-3 py-2 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? "text-saffron-600 dark:text-saffron-400 bg-saffron-500/10 dark:bg-saffron-500/20"
                    : "text-foreground/80 hover:text-foreground hover:bg-muted"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Controls & Utilities */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Language Toggle (Desktop & Compact Tablet) */}
          <div className="hidden xl:block">
            <LanguageToggle />
          </div>
          <div className="hidden sm:block xl:hidden">
            <LanguageToggle compact />
          </div>

          {/* Favourites Badge Link */}
          <Link
            href="/favourites"
            className={cn(
              buttonVariants({ variant: "outline", size: "icon" }),
              "relative hidden sm:inline-flex h-9 w-9 rounded-full border-border bg-background hover:bg-muted"
            )}
            aria-label={`${t("nav.favourites")} (${favouritesCount})`}
          >
            <Heart
              className={`h-4 w-4 ${
                favouritesCount > 0
                  ? "text-rose-500 fill-rose-500"
                  : "text-saffron-600 dark:text-saffron-400"
              }`}
            />
            {favouritesCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-saffron-500 text-white text-[10px] font-bold flex items-center justify-center shadow-sm">
                {favouritesCount}
              </span>
            )}
          </Link>

          {/* Compare Badge Link */}
          <Link
            href="/compare"
            className={cn(
              buttonVariants({ variant: "outline", size: "icon" }),
              "relative hidden sm:inline-flex h-9 w-9 rounded-full border-border bg-background hover:bg-muted"
            )}
            aria-label={`${t("nav.compare")} (${compareCount})`}
          >
            <Scale className="h-4 w-4 text-foreground dark:text-gold-400" />
            {compareCount > 0 && (
              <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-foreground dark:bg-gold-500 text-background dark:text-charcoal-950 text-[10px] font-bold flex items-center justify-center shadow-sm">
                {compareCount}
              </span>
            )}
          </Link>

          {/* Call Quick Action */}
          <a
            href={getPhoneUrl(phone)}
            className={cn(
              buttonVariants({ size: "sm" }),
              "hidden lg:inline-flex bg-saffron-500 hover:bg-saffron-600 text-white font-semibold rounded-lg shadow-sm gap-1.5 h-9 px-3.5"
            )}
          >
            <Phone className="h-3.5 w-3.5 fill-current" />
            <span>{t("nav.callNow")}</span>
          </a>

          {/* Dark Mode Toggle */}
          <ThemeToggle />

          {/* Mobile Navigation Drawer */}
          <MobileNav
            favouritesCount={favouritesCount}
            compareCount={compareCount}
            businessName={businessName}
            phone={phone}
          />
        </div>
      </div>
    </header>
  );
}
