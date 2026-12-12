"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Bike,
  PlusCircle,
  Settings,
  ExternalLink,
  Menu,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { SignOutButton } from "@/components/admin/sign-out-button";
import { cn } from "@/lib/utils";

interface AdminNavProps {
  userName?: string | null;
  userEmail?: string | null;
}

const NAV_ITEMS = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { href: "/admin/bikes", label: "Inventory", icon: Bike, exact: false },
  { href: "/admin/bikes/new", label: "Add Bike", icon: PlusCircle, exact: true },
  { href: "/admin/settings", label: "Settings", icon: Settings, exact: false },
];

export function AdminNav({
  userName,
  userEmail,
}: AdminNavProps): React.JSX.Element {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const isRouteActive = (href: string, exact: boolean): boolean => {
    if (exact) {
      return pathname === href;
    }
    if (href === "/admin/bikes") {
      return pathname === "/admin/bikes" || (pathname.startsWith("/admin/bikes/") && pathname !== "/admin/bikes/new");
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border bg-background/95 backdrop-blur-md">
      <div className="app-container h-16 flex items-center justify-between gap-3">
        {/* Brand */}
        <Link href="/admin" className="flex items-center gap-2.5 min-w-0 group">
          <div className="h-9 w-9 rounded-xl bg-saffron-500 flex items-center justify-center text-white font-heading font-bold text-lg shadow-sm shrink-0">
            J
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-heading font-bold text-sm sm:text-base text-foreground leading-none truncate group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors">
              Jai Shree Ram
            </span>
            <span className="text-[10px] font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 mt-0.5 truncate">
              Admin Portal
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav aria-label="Admin navigation" className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isRouteActive(item.href, item.exact);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold transition-colors ${
                  active
                    ? "bg-saffron-500/10 text-saffron-600 dark:text-saffron-400 dark:bg-saffron-500/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "hidden lg:inline-flex gap-1.5 text-xs"
            )}
          >
            <span>Live Site</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>

          <div className="hidden sm:block">
            <ThemeToggle />
          </div>

          <div className="hidden md:block">
            <SignOutButton />
          </div>

          {/* Mobile Drawer */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden h-9 w-9 cursor-pointer"
                  aria-label="Open Admin Menu"
                />
              }
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[min(85vw,320px)] p-5 flex flex-col justify-between pb-safe"
            >
              <div className="space-y-6">
                <SheetHeader className="text-left border-b border-border pb-4 p-0">
                  <SheetTitle className="text-base font-heading font-bold">
                    {userName || "Admin"}
                  </SheetTitle>
                  {userEmail && (
                    <p className="text-xs text-muted-foreground truncate">
                      {userEmail}
                    </p>
                  )}
                </SheetHeader>

                <nav aria-label="Admin mobile navigation" className="flex flex-col gap-1.5">
                  {NAV_ITEMS.map((item) => {
                    const Icon = item.icon;
                    const active = isRouteActive(item.href, item.exact);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                          active
                            ? "bg-saffron-500/10 text-saffron-600 dark:text-saffron-400 font-semibold"
                            : "text-foreground hover:bg-muted"
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}

                  <Link
                    href="/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted"
                  >
                    <ExternalLink className="h-4 w-4 shrink-0" />
                    <span>View Live Storefront</span>
                  </Link>
                </nav>
              </div>

              <div className="space-y-3 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Theme</span>
                  <ThemeToggle />
                </div>
                <div className="flex justify-end">
                  <SignOutButton />
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
