"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Bike, Heart, Scale, Phone, Info, Home, PhoneCall } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { LanguageToggle } from "@/components/layout/language-toggle";
import { useLocale } from "@/hooks/use-locale";
import {
  cn,
  formatPhoneDisplay,
  getDealershipPhones,
  getPhoneUrl,
} from "@/lib/utils";
import { DEFAULT_SETTINGS } from "@/lib/constants";

interface MobileNavProps {
  favouritesCount?: number;
  compareCount?: number;
  businessName?: string;
  phone?: string;
}

export function MobileNav({
  favouritesCount = 0,
  compareCount = 0,
  businessName = DEFAULT_SETTINGS.businessName,
  phone = DEFAULT_SETTINGS.phone,
}: MobileNavProps): React.JSX.Element {
  const [open, setOpen] = React.useState(false);
  const pathname = usePathname();
  const { t } = useLocale();

  const navLinks = [
    { href: "/", label: t("nav.home"), icon: Home },
    { href: "/bikes", label: t("nav.inventory"), icon: Bike },
    {
      href: "/favourites",
      label: t("nav.favourites"),
      icon: Heart,
      badge: favouritesCount,
    },
    {
      href: "/compare",
      label: t("nav.compare"),
      icon: Scale,
      badge: compareCount,
    },
    { href: "/about", label: t("nav.about"), icon: Info },
    { href: "/contact", label: t("nav.contact"), icon: Phone },
  ];

  const shortTitle = businessName.replace(/\s*Bike Point$/i, "") || businessName;

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-10 w-10 text-foreground cursor-pointer"
            aria-label="Open Navigation Menu"
          />
        }
      >
        <Menu className="h-6 w-6" />
      </SheetTrigger>
      <SheetContent
        side="right"
        className="w-[min(86vw,340px)] p-5 sm:p-6 flex flex-col justify-between pb-safe overflow-y-auto"
      >
        <div className="space-y-5">
          <SheetHeader className="text-left border-b border-border pb-4 p-0">
            <SheetTitle className="flex items-center gap-2.5">
              <span className="h-9 w-9 rounded-lg bg-saffron-500 flex items-center justify-center text-white font-heading font-bold text-lg shadow-sm shrink-0">
                {businessName.charAt(0).toUpperCase()}
              </span>
              <div className="flex flex-col min-w-0">
                <span className="font-heading font-bold text-base text-foreground leading-none truncate">
                  {shortTitle}
                </span>
                <span className="text-xs text-saffron-600 dark:text-saffron-400 font-semibold tracking-wider uppercase mt-1 truncate">
                  Bike Point • Sipahpur
                </span>
              </div>
            </SheetTitle>
          </SheetHeader>

          {/* Language Switcher for Mobile Users */}
          <div className="flex items-center justify-between gap-2 pb-1">
            <span className="text-xs font-semibold text-muted-foreground">
              Language / भाषा
            </span>
            <LanguageToggle />
          </div>

          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1.5">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname === link.href ||
                    pathname.startsWith(`${link.href}/`);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-medium transition-all ${
                    isActive
                      ? "bg-saffron-500/10 text-saffron-600 dark:text-saffron-400 font-semibold dark:bg-saffron-500/20"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon
                      className={`h-5 w-5 ${
                        isActive
                          ? "text-saffron-600 dark:text-saffron-400"
                          : "text-muted-foreground"
                      }`}
                    />
                    <span>{link.label}</span>
                  </div>
                  {typeof link.badge === "number" && link.badge > 0 && (
                    <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-saffron-500 text-white">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="space-y-4 pt-4 border-t border-border">
          <div className="grid grid-cols-1 gap-2">
            {getDealershipPhones(phone).map((num) => (
              <a
                key={num}
                href={getPhoneUrl(num)}
                className={cn(
                  buttonVariants(),
                  "w-full h-10 bg-saffron-500 hover:bg-saffron-600 text-white font-bold gap-2 rounded-xl text-xs"
                )}
              >
                <PhoneCall className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {t("nav.callNow")}: {formatPhoneDisplay(num)}
                </span>
              </a>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground font-medium">
              Switch Theme
            </span>
            <ThemeToggle />
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
