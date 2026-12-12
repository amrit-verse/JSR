"use client";

import * as React from "react";
import { RefreshCw, MessageCircle } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";
import { cn, getWhatsAppUrl } from "@/lib/utils";
import { DEFAULT_SETTINGS } from "@/lib/constants";

interface SellExchangeBannerProps {
  businessName?: string;
  whatsapp?: string;
}

export function SellExchangeBanner({
  businessName = DEFAULT_SETTINGS.businessName,
  whatsapp = DEFAULT_SETTINGS.whatsapp,
}: SellExchangeBannerProps): React.JSX.Element {
  const { t } = useLocale();

  const waUrl = getWhatsAppUrl(
    whatsapp,
    `Hello ${businessName}, I want to sell or exchange my old bike. Please share valuation details.`
  );

  return (
    <section className="app-container">
      <div className="rounded-3xl bg-gradient-to-r from-saffron-500/12 via-gold-500/10 to-emerald-500/10 border border-saffron-500/25 p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-mono">
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{t("home.exchangeBadge")}</span>
          </span>
          <h2 className="text-xl sm:text-2xl font-heading font-bold text-foreground">
            {t("home.exchangeTitle")}
          </h2>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {t("home.exchangeDesc")}
          </p>
        </div>

        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            buttonVariants({ size: "lg" }),
            "bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-2 rounded-xl h-11 sm:h-12 px-5 shrink-0 shadow-md"
          )}
        >
          <MessageCircle className="h-4 w-4 fill-current shrink-0" />
          <span>{t("home.exchangeBtn")}</span>
        </a>
      </div>
    </section>
  );
}
