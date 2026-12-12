import * as React from "react";
import Link from "next/link";
import { Phone, MapPin, Clock, Heart, ExternalLink } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { LocalizedText } from "@/components/shared/localized-text";
import { SocialLinks } from "@/components/shared/social-links";
import { DEFAULT_SETTINGS } from "@/lib/constants";
import {
  cn,
  formatPhoneDisplay,
  getDealershipPhones,
  getPhoneUrl,
} from "@/lib/utils";
import type { PublicSettings } from "@/actions/settings-actions";

interface FooterProps {
  settings?: PublicSettings;
}

export function Footer({ settings }: FooterProps): React.JSX.Element {
  const businessName = settings?.businessName || DEFAULT_SETTINGS.businessName;
  const phones = getDealershipPhones(settings?.phone);
  const address = settings?.address || DEFAULT_SETTINGS.address;
  const openingHours = settings?.openingHours || DEFAULT_SETTINGS.openingHours;
  const facebook = settings?.facebook;
  const instagram = settings?.instagram;

  return (
    <footer className="bg-charcoal-950 dark:bg-[oklch(0.08_0.005_250)] text-charcoal-300 border-t border-charcoal-800 dark:border-charcoal-800/80 mt-auto">
      <div className="app-container py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {/* Dealership Info & Branding */}
          <div className="space-y-4">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-saffron-400 font-mono">
                Imamganj Naka, Sipahpur
              </span>
              <h2 className="font-heading font-extrabold text-xl text-white">
                {businessName}
              </h2>
            </div>
            <p className="text-xs text-charcoal-300 leading-relaxed">
              <LocalizedText k="footer.tagline" />
            </p>
            <div className="pt-1 flex flex-wrap gap-2">
              {phones.map((num) => (
                <a
                  key={num}
                  href={getPhoneUrl(num)}
                  className={cn(
                    buttonVariants({ size: "sm" }),
                    "bg-saffron-500 hover:bg-saffron-600 text-white font-bold gap-1.5 rounded-xl h-9 px-3 text-xs"
                  )}
                >
                  <Phone className="h-3.5 w-3.5 shrink-0" />
                  <span>{formatPhoneDisplay(num)}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              <LocalizedText k="footer.quickNav" />
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link href="/" className="hover:text-saffron-400 transition-colors">
                  <LocalizedText k="nav.home" />
                </Link>
              </li>
              <li>
                <Link href="/bikes" className="hover:text-saffron-400 transition-colors">
                  <LocalizedText k="nav.inventory" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-saffron-400 transition-colors">
                  <LocalizedText k="nav.about" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-saffron-400 transition-colors">
                  <LocalizedText k="nav.contact" />
                </Link>
              </li>
              <li>
                <Link href="/admin/login" className="hover:text-saffron-400 transition-colors">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Support & Legal */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              <LocalizedText k="footer.supportLegal" />
            </h3>
            <ul className="space-y-2.5 text-xs font-medium">
              <li>
                <Link href="/favourites" className="hover:text-saffron-400 transition-colors">
                  <LocalizedText k="nav.favourites" />
                </Link>
              </li>
              <li>
                <Link href="/compare" className="hover:text-saffron-400 transition-colors">
                  <LocalizedText k="nav.compare" />
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-saffron-400 transition-colors">
                  <LocalizedText k="footer.privacyLink" />
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-saffron-400 transition-colors">
                  <LocalizedText k="footer.termsLink" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Location & Timings */}
          <div className="space-y-4">
            <h3 className="font-heading font-bold text-sm text-white uppercase tracking-wider">
              <LocalizedText k="footer.visitShowroom" />
            </h3>
            <div className="space-y-3 text-xs">
              <a
                href={DEFAULT_SETTINGS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-2 hover:text-saffron-400 transition-colors group"
              >
                <MapPin className="h-4 w-4 text-saffron-500 shrink-0 mt-0.5" />
                <div>
                  <span className="block font-medium text-charcoal-200 group-hover:text-saffron-400">
                    {address}
                  </span>
                  <span className="text-[11px] text-charcoal-400 mt-0.5 block">
                    Located in: {DEFAULT_SETTINGS.locatedIn}
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-saffron-400 font-bold mt-1">
                    <LocalizedText k="footer.openMaps" /> <ExternalLink className="h-3 w-3" />
                  </span>
                </div>
              </a>
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-saffron-500 shrink-0 mt-0.5" />
                <span>{openingHours}</span>
              </div>

              <SocialLinks
                facebook={facebook}
                instagram={instagram}
                variant="footer"
                className="pt-1.5"
              />
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="border-t border-charcoal-800 mt-12 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-charcoal-400">
          <p>© {new Date().getFullYear()} {businessName}. All rights reserved.</p>
          <div className="flex items-center gap-1 text-charcoal-300">
            <span>Sipahpur • Muzaffarpur</span>
            <Heart className="h-3.5 w-3.5 text-rose-500 fill-current" />
          </div>
        </div>
      </div>
    </footer>
  );
}
