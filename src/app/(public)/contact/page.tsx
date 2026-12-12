import * as React from "react";
import type { Metadata } from "next";
import { buttonVariants } from "@/components/ui/button";
import { ContactInquiryForm } from "@/components/contact/contact-inquiry-form";
import { LocalizedText } from "@/components/shared/localized-text";
import { SocialLinks } from "@/components/shared/social-links";
import { getPublicSettings } from "@/actions/settings-actions";
import {
  createPageMetadata,
  getBreadcrumbJsonLd,
  serializeJsonLd,
} from "@/lib/metadata";
import { DEFAULT_SETTINGS } from "@/lib/constants";
import {
  cn,
  formatPhoneDisplay,
  getDealershipPhones,
  getPhoneUrl,
  getWhatsAppUrl,
} from "@/lib/utils";
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  ExternalLink,
} from "lucide-react";

export const revalidate = 300;

export const metadata: Metadata = createPageMetadata({
  title: "Contact Us — Sipahpur, Muzaffarpur",
  description:
    "Contact Jai Shree Ram Bike Point at Imamganj Naka, Sipahpur, Muzaffarpur. Call +91 79799 96299 or +91 62037 77760, WhatsApp inquiry, or visit our showroom. Mon–Sat 9 AM–7 PM.",
  path: "/contact",
});

export default async function ContactPage(): Promise<React.JSX.Element> {
  const settings = await getPublicSettings();
  const phones = getDealershipPhones(settings.phone);

  const breadcrumbJsonLd = getBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Contact Us", path: "/contact" },
  ]);

  const directWhatsAppUrl = getWhatsAppUrl(
    settings.whatsapp,
    `Hello ${settings.businessName}, I have an inquiry about your bikes.`
  );

  return (
    <div className="app-container py-8 sm:py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbJsonLd) }}
      />

      <div className="max-w-5xl mx-auto space-y-10">
        {/* Page Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="text-xs font-bold uppercase tracking-wider text-saffron-600 dark:text-saffron-400 font-mono">
            <LocalizedText k="contact.tag" />
          </span>
          <h1 className="text-3xl sm:text-4xl font-heading font-extrabold text-foreground">
            <LocalizedText k="contact.headingPrefix" /> {settings.businessName}
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            <LocalizedText k="contact.subtitle" />
          </p>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Info */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-6 rounded-2xl bg-card border border-border shadow-card space-y-5">
              <h2 className="font-heading font-bold text-lg text-foreground border-b border-border pb-3">
                <LocalizedText k="contact.directTitle" />
              </h2>

              {/* Phone */}
              <div className="flex items-start gap-3.5">
                <div className="h-10 w-10 rounded-xl bg-saffron-500/10 text-saffron-600 dark:text-saffron-400 flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Phone Call
                  </span>
                  <div className="space-y-2 pt-0.5">
                    {phones.map((num) => (
                      <div key={num} className="flex flex-wrap items-center gap-2.5">
                        <p className="font-heading font-bold text-sm text-foreground">
                          {formatPhoneDisplay(num)}
                        </p>
                        <a
                          href={getPhoneUrl(num)}
                          className={cn(
                            buttonVariants({ size: "xs" }),
                            "bg-saffron-500 hover:bg-saffron-600 text-white font-bold gap-1"
                          )}
                        >
                          <Phone className="h-3 w-3" />
                          <LocalizedText k="contact.callNow" />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="flex items-start gap-3.5 border-t border-border pt-4">
                <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
                  <MessageCircle className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    WhatsApp
                  </span>
                  <p className="font-heading font-bold text-sm text-foreground">
                    {formatPhoneDisplay(settings.whatsapp)}
                  </p>
                  <a
                    href={directWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      buttonVariants({ size: "xs" }),
                      "bg-emerald-600 hover:bg-emerald-700 text-white font-bold gap-1 mt-1"
                    )}
                  >
                    <MessageCircle className="h-3 w-3" />
                    <LocalizedText k="contact.chatWhatsapp" />
                  </a>
                </div>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5 border-t border-border pt-4">
                <div className="h-10 w-10 rounded-xl bg-saffron-500/10 text-saffron-600 dark:text-saffron-400 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Showroom Address
                  </span>
                  <p className="font-heading font-bold text-xs sm:text-sm text-foreground leading-snug">
                    {settings.address}
                  </p>
                  <p className="text-[11px] text-muted-foreground">
                    Located in: {DEFAULT_SETTINGS.locatedIn}
                  </p>
                  <a
                    href={DEFAULT_SETTINGS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-saffron-600 dark:text-saffron-400 font-bold pt-1"
                  >
                    <LocalizedText k="footer.openMaps" />
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5 border-t border-border pt-4">
                <div className="h-10 w-10 rounded-xl bg-muted text-muted-foreground flex items-center justify-center shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div className="space-y-0.5">
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    Opening Hours
                  </span>
                  <p className="font-heading font-bold text-xs sm:text-sm text-foreground">
                    {settings.openingHours}
                  </p>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="border-t border-border pt-4 space-y-2.5">
                <span className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Follow JSR Bike Point
                </span>
                <SocialLinks
                  facebook={settings.facebook}
                  instagram={settings.instagram}
                  variant="surface"
                />
              </div>
            </div>
          </div>

          {/* Right: Inquiry Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border shadow-card space-y-6">
              <div className="space-y-1">
                <h2 className="font-heading font-bold text-xl text-foreground">
                  <LocalizedText k="contact.formTitle" />
                </h2>
                <p className="text-xs text-muted-foreground">
                  <LocalizedText k="contact.formDesc" />
                </p>
              </div>

              <ContactInquiryForm
                businessName={settings.businessName}
                whatsapp={settings.whatsapp}
              />
            </div>
          </div>
        </div>

        {/* Showroom Map Embed */}
        {settings.googleMapsEmbed && (
          <section className="rounded-2xl border border-border bg-card overflow-hidden shadow-card">
            <div className="px-5 py-3.5 border-b border-border flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-heading font-bold text-sm sm:text-base text-foreground flex items-center gap-2">
                <MapPin className="h-4 w-4 text-saffron-500" />
                <LocalizedText k="contact.mapHeading" />
              </h2>
              <a
                href={DEFAULT_SETTINGS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-bold text-saffron-600 dark:text-saffron-400 inline-flex items-center gap-1 hover:underline"
              >
                <LocalizedText k="footer.openMaps" />
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="relative aspect-[16/10] sm:aspect-[21/9] w-full bg-muted">
              <iframe
                title={`${settings.businessName} Showroom Location Map`}
                src={settings.googleMapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 dark:brightness-[0.88] dark:contrast-[1.05] transition-[filter]"
                allowFullScreen
              />
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
