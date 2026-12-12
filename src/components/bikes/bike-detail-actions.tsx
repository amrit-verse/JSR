"use client";

import * as React from "react";
import { Heart, Scale, Share2, MessageCircle, PhoneCall, Check } from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { useFavourites } from "@/hooks/use-favourites";
import { useCompare } from "@/hooks/use-compare";
import { useLocale } from "@/hooks/use-locale";
import { cn, formatPrice, getPhoneUrl } from "@/lib/utils";
import { toast } from "sonner";

interface BikeDetailActionsProps {
  bikeId: string;
  bikeTitle: string;
  price: number;
  isSold: boolean;
  whatsappUrl: string;
  phone: string;
}

export function BikeDetailActions({
  bikeId,
  bikeTitle,
  price,
  isSold,
  whatsappUrl,
  phone,
}: BikeDetailActionsProps): React.JSX.Element {
  const { isFavourite, toggleFavourite, isHydrated: favReady } = useFavourites();
  const { isCompared, toggleCompare, isHydrated: compareReady } = useCompare();
  const { t } = useLocale();
  const [copied, setCopied] = React.useState(false);

  const saved = favReady && isFavourite(bikeId);
  const compared = compareReady && isCompared(bikeId);

  const handleShare = async (): Promise<void> => {
    const shareUrl = window.location.href;
    const shareText = `Check out ${bikeTitle} (${formatPrice(price)}) at Jai Shree Ram Bike Point, Muzaffarpur`;

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: bikeTitle,
          text: shareText,
          url: shareUrl,
        });
        return;
      } catch {
        // Fall through to clipboard if cancelled or unsupported
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      toast.success("Listing link copied to clipboard!");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Unable to copy link");
    }
  };

  return (
    <>
      {/* Utility Row: Save / Compare / Share */}
      <div className="grid grid-cols-3 gap-2 pt-1">
        <Button
          type="button"
          variant={saved ? "default" : "outline"}
          size="sm"
          onClick={() => toggleFavourite(bikeId, bikeTitle)}
          aria-pressed={saved}
          className={`h-9 text-xs font-semibold gap-1.5 cursor-pointer ${
            saved ? "bg-rose-500 hover:bg-rose-600 text-white border-rose-500" : ""
          }`}
        >
          <Heart className={`h-3.5 w-3.5 shrink-0 ${saved ? "fill-current" : ""}`} />
          <span className="truncate">
            {saved ? t("detail.saved") : t("detail.save")}
          </span>
        </Button>

        <Button
          type="button"
          variant={compared ? "default" : "outline"}
          size="sm"
          onClick={() => toggleCompare(bikeId, bikeTitle)}
          aria-pressed={compared}
          className={`h-9 text-xs font-semibold gap-1.5 cursor-pointer ${
            compared
              ? "bg-saffron-500 hover:bg-saffron-600 text-white border-saffron-500"
              : ""
          }`}
        >
          <Scale className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">
            {compared ? t("detail.compared") : t("detail.compare")}
          </span>
        </Button>

        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={handleShare}
          className="h-9 text-xs font-semibold gap-1.5 cursor-pointer"
        >
          {copied ? (
            <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
          ) : (
            <Share2 className="h-3.5 w-3.5 shrink-0" />
          )}
          <span className="truncate">
            {copied ? t("detail.copied") : t("detail.share")}
          </span>
        </Button>
      </div>

      {/* Sticky Mobile Bottom Conversion Bar (< md) */}
      {!isSold && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-background/95 backdrop-blur-md border-t border-border px-3 pt-2.5 pb-safe shadow-2xl">
          <div className="flex items-center gap-2 max-w-lg mx-auto">
            <div className="min-w-0 pr-1">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
                {t("detail.fixedPrice")}
              </p>
              <p className="text-base font-heading font-extrabold text-saffron-600 dark:text-saffron-400 truncate">
                {formatPrice(price)}
              </p>
            </div>

            <a
              href={getPhoneUrl(phone)}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "shrink-0 h-10 px-3 rounded-xl font-bold gap-1.5"
              )}
              aria-label="Call dealership"
            >
              <PhoneCall className="h-4 w-4 text-saffron-500" />
              <span>{t("detail.callShort")}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ size: "sm" }),
                "flex-1 min-w-0 h-10 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl gap-1.5 shadow-md"
              )}
            >
              <MessageCircle className="h-4 w-4 fill-current shrink-0" />
              <span className="truncate">{t("card.whatsappShort")}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
