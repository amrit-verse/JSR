"use client";

import * as React from "react";
import { Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLocale } from "@/hooks/use-locale";
import { getWhatsAppUrl } from "@/lib/utils";
import { DEFAULT_SETTINGS } from "@/lib/constants";

interface ContactInquiryFormProps {
  businessName?: string;
  whatsapp?: string;
}

export function ContactInquiryForm({
  businessName = DEFAULT_SETTINGS.businessName,
  whatsapp = DEFAULT_SETTINGS.whatsapp,
}: ContactInquiryFormProps): React.JSX.Element {
  const { t } = useLocale();
  const [name, setName] = React.useState("");
  const [phone, setPhone] = React.useState("");
  const [bikeNeeded, setBikeNeeded] = React.useState("");
  const [message, setMessage] = React.useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
    e.preventDefault();
    const parts = [
      `Hello ${businessName},`,
      ``,
      `Name: ${name || "Not provided"}`,
      `Mobile: ${phone || "Not provided"}`,
      bikeNeeded ? `Bike / Budget: ${bikeNeeded}` : null,
      message ? `Message: ${message}` : null,
    ]
      .filter((line): line is string => line !== null)
      .join("\n");

    const waUrl = getWhatsAppUrl(whatsapp, parts);
    window.open(waUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm font-medium">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className="text-foreground font-semibold text-xs">
            {t("contact.nameLabel")} <span className="text-rose-500">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Ramesh Kumar"
            className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron-500/50"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-phone" className="text-foreground font-semibold text-xs">
            {t("contact.mobileLabel")} <span className="text-rose-500">*</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 98765 43210"
            className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron-500/50"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-bike" className="text-foreground font-semibold text-xs">
          {t("contact.bikeLabel")}
        </label>
        <input
          id="contact-bike"
          type="text"
          value={bikeNeeded}
          onChange={(e) => setBikeNeeded(e.target.value)}
          placeholder="e.g. Hero Splendor under ₹50,000 or Honda Activa"
          className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron-500/50"
        />
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-message" className="text-foreground font-semibold text-xs">
          {t("contact.messageLabel")}
        </label>
        <textarea
          id="contact-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Any question about RC transfer, bike condition, or visit timing..."
          className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-background text-foreground text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-saffron-500/50"
        />
      </div>

      <Button
        type="submit"
        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold h-11 rounded-xl gap-2 cursor-pointer"
      >
        <Send className="h-4 w-4" />
        <span>{t("contact.submitBtn")}</span>
      </Button>
    </form>
  );
}
