import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { auth } from "@/lib/auth";
import { getAdminDashboardStats } from "@/actions/bike-actions";
import { SignOutButton } from "@/components/admin/sign-out-button";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Bike,
  Plus,
  CheckCircle,
  XCircle,
  Star,
  ArrowRight,
  IndianRupee,
  TrendingUp,
  Settings,
} from "lucide-react";
import { cn, formatPrice, formatDate } from "@/lib/utils";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-utils";
import { MAX_FEATURED_BIKES } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description: "Manage inventory and settings for Jai Shree Ram Bike Point.",
};

export default async function AdminDashboardPage(): Promise<React.JSX.Element> {
  const [session, stats] = await Promise.all([
    auth(),
    getAdminDashboardStats(),
  ]);

  const maxBrandCount = Math.max(
    1,
    ...stats.brandDistribution.map((b) => b.count)
  );

  return (
    <div className="max-w-6xl mx-auto space-y-6 sm:space-y-8">
      {/* Header Welcome Card */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-card">
        <div>
          <h1 className="text-2xl md:text-3xl font-heading font-bold text-charcoal-900 dark:text-charcoal-50">
            Welcome back, {session?.user?.name || "Admin"}!
          </h1>
          <p className="text-xs text-muted-foreground mt-1">
            Jai Shree Ram Bike Point • Muzaffarpur Admin Portal
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/admin/settings"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "gap-1.5"
            )}
          >
            <Settings className="h-4 w-4" />
            <span>Settings</span>
          </Link>
          <Link
            href="/admin/bikes/new"
            className={cn(
              buttonVariants(),
              "bg-saffron-500 hover:bg-saffron-600 text-white font-semibold gap-2 h-9 px-3.5"
            )}
          >
            <Plus className="h-4 w-4" />
            <span>Add Bike</span>
          </Link>
          <div className="md:hidden">
            <SignOutButton />
          </div>
        </div>
      </div>

      {/* Primary KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-card space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider">
              Total Inventory
            </span>
            <Bike className="h-5 w-5 text-saffron-500 shrink-0" />
          </div>
          <p className="text-2xl sm:text-3xl font-heading font-bold text-foreground">
            {stats.totalBikes}
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-card space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider">
              Available Bikes
            </span>
            <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
          </div>
          <p className="text-2xl sm:text-3xl font-heading font-bold text-emerald-600 dark:text-emerald-400">
            {stats.availableBikes}
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-card space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider">
              Sold Vehicles
            </span>
            <XCircle className="h-5 w-5 text-rose-500 shrink-0" />
          </div>
          <p className="text-2xl sm:text-3xl font-heading font-bold text-rose-600 dark:text-rose-400">
            {stats.soldBikes}
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-card space-y-2">
          <div className="flex items-center justify-between text-muted-foreground">
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider">
              Featured Showcase
            </span>
            <Star className="h-5 w-5 text-gold-500 fill-current shrink-0" />
          </div>
          <p className="text-2xl sm:text-3xl font-heading font-bold text-gold-600 dark:text-gold-400">
            {stats.featuredBikes}/{MAX_FEATURED_BIKES}
          </p>
        </div>
      </div>

      {/* Portfolio Value & Brand Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Financial Summary */}
        <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
          <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-card space-y-1.5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-bold uppercase tracking-wider">
                Active Stock Value
              </span>
              <IndianRupee className="h-4 w-4 text-saffron-500" />
            </div>
            <p className="text-2xl sm:text-3xl font-heading font-extrabold text-foreground">
              {formatPrice(stats.availableInventoryValue)}
            </p>
            <p className="text-xs text-muted-foreground">
              Avg. bike price:{" "}
              <span className="font-semibold text-foreground">
                {formatPrice(stats.averageAvailablePrice)}
              </span>
            </p>
          </div>

          <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-card space-y-1.5">
            <div className="flex items-center justify-between text-muted-foreground">
              <span className="text-xs font-bold uppercase tracking-wider">
                Completed Sales Volume
              </span>
              <TrendingUp className="h-4 w-4 text-emerald-500" />
            </div>
            <p className="text-2xl sm:text-3xl font-heading font-extrabold text-emerald-600 dark:text-emerald-400">
              {formatPrice(stats.soldRevenueValue)}
            </p>
            <p className="text-xs text-muted-foreground">
              Across {stats.soldBikes} sold{" "}
              {stats.soldBikes === 1 ? "vehicle" : "vehicles"}
            </p>
          </div>
        </div>

        {/* Brand Distribution */}
        <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-card space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base sm:text-lg font-heading font-bold text-foreground">
              Available Stock by Brand
            </h2>
            <Link
              href="/admin/bikes?status=available"
              className="text-xs font-semibold text-saffron-600 hover:text-saffron-700 dark:text-saffron-400 dark:hover:text-saffron-300 flex items-center gap-1"
            >
              <span>Filter Stock</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {stats.brandDistribution.length > 0 ? (
            <div className="space-y-3">
              {stats.brandDistribution.map((item) => {
                const widthPct = Math.max(
                  10,
                  Math.round((item.count / maxBrandCount) * 100)
                );
                return (
                  <div key={item.brand} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-foreground">{item.brand}</span>
                      <span className="text-muted-foreground">
                        {item.count} {item.count === 1 ? "unit" : "units"}
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-muted overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-saffron-500 to-gold-500 transition-all"
                        style={{ width: `${widthPct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-xs text-muted-foreground py-6 text-center">
              No available bikes in stock yet. Click &quot;Add Bike&quot; to
              list your first vehicle.
            </p>
          )}
        </div>
      </div>

      {/* Recent Listings */}
      <div className="p-5 sm:p-6 rounded-2xl bg-card border border-border shadow-card space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-lg font-heading font-bold text-foreground">
            Recent Listings
          </h2>
          <Link
            href="/admin/bikes"
            className="text-xs font-semibold text-saffron-600 hover:text-saffron-700 dark:text-saffron-400 dark:hover:text-saffron-300 flex items-center gap-1"
          >
            <span>Manage All Bikes</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {stats.recentBikes.length > 0 ? (
          <div className="divide-y divide-border">
            {stats.recentBikes.map((bike) => {
              const thumbUrl = bike.images[0]?.url
                ? getOptimizedCloudinaryUrl(bike.images[0].url, {
                    width: 160,
                    quality: "auto",
                  })
                : null;

              return (
                <div
                  key={bike.id}
                  className="py-3 flex flex-col xs:flex-row xs:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="h-11 w-14 rounded-lg bg-muted overflow-hidden relative shrink-0">
                      {thumbUrl && (
                        <Image
                          src={thumbUrl}
                          alt={`${bike.brand} ${bike.model}`}
                          fill
                          sizes="56px"
                          className="object-cover"
                        />
                      )}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-heading font-bold text-sm text-foreground truncate">
                          {bike.year} {bike.brand} {bike.model}
                        </p>
                        {bike.isSold ? (
                          <Badge variant="destructive" className="text-[10px]">
                            SOLD
                          </Badge>
                        ) : bike.isFeatured ? (
                          <Badge className="bg-gold-500 text-charcoal-950 text-[10px]">
                            FEATURED
                          </Badge>
                        ) : null}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(new Date(bike.createdAt))}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between xs:justify-end gap-3 shrink-0">
                    <span className="font-heading font-bold text-sm text-foreground">
                      {formatPrice(bike.price)}
                    </span>
                    <Link
                      href={`/admin/bikes/${bike.id}/edit`}
                      className={cn(
                        buttonVariants({ variant: "outline", size: "xs" })
                      )}
                    >
                      Edit
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <p className="text-xs text-muted-foreground py-4">
            No bikes in database yet.
          </p>
        )}
      </div>
    </div>
  );
}
