"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  MessageCircle,
  Gauge,
  Calendar,
  ShieldCheck,
  MapPin,
  Heart,
  Scale,
  FileCheck,
} from "lucide-react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  cn,
  formatPrice,
  formatOdometer,
  formatEngineCC,
  getWhatsAppUrl,
  isWithinDays,
} from "@/lib/utils";
import {
  CONDITION_LABELS,
  OWNER_NUMBER_LABELS,
  NEW_BIKE_DAYS,
  DEFAULT_SETTINGS,
  getWhatsAppMessage,
} from "@/lib/constants";
import {
  getOptimizedCloudinaryUrl,
  BLUR_IMAGE_DATA_URL,
} from "@/lib/cloudinary-utils";
import { useFavourites } from "@/hooks/use-favourites";
import { useCompare } from "@/hooks/use-compare";
import { useLocale } from "@/hooks/use-locale";

export interface BikeCardData {
  id: string;
  slug: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  engineCC: number;
  odometer: number;
  fuelType: string;
  transmission: string;
  condition: string;
  ownerNumber: string;
  colour: string;
  rcAvailable?: boolean;
  isSold: boolean;
  isFeatured: boolean;
  createdAt: Date | string;
  images: { url: string; publicId: string }[];
}

interface BikeCardProps {
  bike: BikeCardData;
  whatsappNumber?: string;
  priority?: boolean;
}

export function BikeCard({
  bike,
  whatsappNumber = DEFAULT_SETTINGS.whatsapp,
  priority = false,
}: BikeCardProps): React.JSX.Element {
  const { isFavourite, toggleFavourite, isHydrated: favHydrated } =
    useFavourites();
  const { isCompared, toggleCompare, isHydrated: compareHydrated } =
    useCompare();
  const { t } = useLocale();

  const saved = favHydrated && isFavourite(bike.id);
  const compared = compareHydrated && isCompared(bike.id);

  const bikeTitle = `${bike.year} ${bike.brand} ${bike.model}`;
  const isNew = isWithinDays(new Date(bike.createdAt), NEW_BIKE_DAYS);
  const rawCover =
    bike.images[0]?.url ||
    "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&q=80&w=800";

  const coverImage = getOptimizedCloudinaryUrl(rawCover, {
    width: 640,
    quality: "auto",
  });
  const isCloudinary = coverImage.includes("res.cloudinary.com");

  const waMessage = getWhatsAppMessage(bikeTitle, formatPrice(bike.price));
  const waUrl = getWhatsAppUrl(whatsappNumber, waMessage);

  return (
    <div className="h-full transition-transform duration-200 hover:-translate-y-1 active:scale-[0.99]">
      <Card className="group overflow-hidden rounded-2xl border-border/80 bg-card shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col h-full">
      {/* Image Container with Badges & Quick Actions */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-muted">
        <Link
          href={`/bikes/${bike.slug}`}
          className="block relative h-full w-full"
          aria-label={`View ${bikeTitle}`}
        >
          <Image
            src={coverImage}
            alt={bikeTitle}
            fill
            unoptimized={isCloudinary}
            loading={priority ? "eager" : "lazy"}
            fetchPriority={priority ? "high" : "auto"}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 420px"
            placeholder="blur"
            blurDataURL={BLUR_IMAGE_DATA_URL}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/25 opacity-85" />
        </Link>

        {/* Top Status Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5 z-10 pointer-events-none max-w-[65%]">
          {bike.isSold ? (
            <Badge
              variant="destructive"
              className="font-bold text-xs px-2.5 py-0.5 shadow-sm"
            >
              SOLD
            </Badge>
          ) : (
            <>
              {bike.isFeatured && (
                <Badge className="bg-gold-500 text-charcoal-950 font-bold text-[11px] px-2.5 py-0.5 shadow-sm border-none">
                  FEATURED
                </Badge>
              )}
              {isNew && (
                <Badge className="bg-saffron-500 text-white font-bold text-[11px] px-2.5 py-0.5 shadow-sm border-none">
                  NEW ARRIVAL
                </Badge>
              )}
              {bike.rcAvailable && (
                <Badge className="bg-emerald-600/90 text-white font-bold text-[10px] px-2 py-0.5 shadow-sm border-none gap-1">
                  <FileCheck className="h-3 w-3" />
                  <span>{t("card.rcReady")}</span>
                </Badge>
              )}
            </>
          )}
        </div>

        {/* Top-Right Quick Action Buttons (Favourite & Compare) */}
        <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-20">
          <button
            type="button"
            onClick={() => toggleFavourite(bike.id, bikeTitle)}
            aria-label={
              saved
                ? `Remove ${bikeTitle} from favourites`
                : `Save ${bikeTitle} to favourites`
            }
            aria-pressed={saved}
            className={`h-9 w-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-all cursor-pointer ${
              saved
                ? "bg-rose-500 border-rose-400 text-white shadow-md"
                : "bg-black/45 border-white/20 text-white hover:bg-black/70"
            }`}
          >
            <Heart className={`h-4 w-4 ${saved ? "fill-current" : ""}`} />
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(bike.id, bikeTitle)}
            aria-label={
              compared
                ? `Remove ${bikeTitle} from comparison`
                : `Add ${bikeTitle} to comparison`
            }
            aria-pressed={compared}
            className={`h-9 w-9 rounded-full backdrop-blur-md border flex items-center justify-center transition-all cursor-pointer ${
              compared
                ? "bg-saffron-500 border-saffron-400 text-white shadow-md"
                : "bg-black/45 border-white/20 text-white hover:bg-black/70"
            }`}
          >
            <Scale className="h-4 w-4" />
          </button>
        </div>

        {/* Price Tag Overlay on Bottom of Image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 z-10 text-white pointer-events-none">
          <span className="font-heading font-extrabold text-xl sm:text-2xl drop-shadow-md text-white truncate">
            {formatPrice(bike.price)}
          </span>
          <span className="text-[11px] font-semibold bg-black/55 backdrop-blur-md px-2.5 py-0.5 rounded-full border border-white/20 truncate max-w-[42%]">
            {bike.colour}
          </span>
        </div>
      </div>

      {/* Card Content & Specifications */}
      <CardContent className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1">
          <Link
            href={`/bikes/${bike.slug}`}
            className="block group-hover:text-saffron-600 dark:group-hover:text-saffron-400 transition-colors"
          >
            <h3 className="font-heading font-bold text-base sm:text-lg text-foreground line-clamp-1">
              {bikeTitle}
            </h3>
          </Link>
          <p className="text-xs text-muted-foreground flex items-center gap-1">
            <MapPin className="h-3 w-3 text-saffron-500 shrink-0" />
            <span className="truncate">Jai Shree Ram Bike Point • Sipahpur</span>
          </p>
        </div>

        {/* Specs Grid Chips */}
        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-1.5 bg-muted/60 px-2.5 py-1.5 rounded-lg min-w-0">
            <Gauge className="h-3.5 w-3.5 text-saffron-500 shrink-0" />
            <span className="truncate">{formatOdometer(bike.odometer)}</span>
          </div>

          <div className="flex items-center gap-1.5 bg-muted/60 px-2.5 py-1.5 rounded-lg min-w-0">
            <Calendar className="h-3.5 w-3.5 text-saffron-500 shrink-0" />
            <span className="truncate">{formatEngineCC(bike.engineCC)}</span>
          </div>

          <div className="flex items-center gap-1.5 bg-muted/60 px-2.5 py-1.5 rounded-lg min-w-0">
            <ShieldCheck className="h-3.5 w-3.5 text-saffron-500 shrink-0" />
            <span className="truncate">
              {CONDITION_LABELS[bike.condition] || bike.condition}
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-muted/60 px-2.5 py-1.5 rounded-lg min-w-0">
            <span className="font-bold text-saffron-500 text-[11px] shrink-0">
              #
            </span>
            <span className="truncate">
              {OWNER_NUMBER_LABELS[bike.ownerNumber] || bike.ownerNumber}
            </span>
          </div>
        </div>
      </CardContent>

      {/* Card Footer Actions */}
      <CardFooter className="p-4 sm:p-5 pt-0 gap-2.5">
        <Link
          href={`/bikes/${bike.slug}`}
          className={cn(
            buttonVariants({ variant: "outline", size: "sm" }),
            "flex-1 min-w-0 h-9.5 font-semibold border-border/90 hover:border-saffron-500/60 hover:bg-muted/80 shadow-xs"
          )}
          aria-label={`View specs for ${bikeTitle}`}
        >
          <span className="truncate">{t("card.viewSpecs")}</span>
        </Link>

        {!bike.isSold && (
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ size: "sm" }),
              "flex-1 min-w-0 h-9.5 bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-semibold gap-1.5 shadow-[0_6px_16px_-6px_rgba(5,150,105,0.5)] hover:-translate-y-0.5 transition-all"
            )}
            aria-label={`Enquire on WhatsApp about ${bikeTitle}`}
          >
            <MessageCircle className="h-4 w-4 fill-current shrink-0" />
            <span className="truncate xs:hidden">{t("card.whatsappShort")}</span>
            <span className="hidden xs:inline truncate">{t("card.whatsapp")}</span>
          </a>
        )}
      </CardFooter>
      </Card>
    </div>
  );
}
