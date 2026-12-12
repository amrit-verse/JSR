"use client";

import * as React from "react";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/lib/utils";
import { DEFAULT_SETTINGS } from "@/lib/constants";

interface FloatingWhatsAppProps {
  phone?: string;
  businessName?: string;
}

export function FloatingWhatsAppButton({
  phone = DEFAULT_SETTINGS.whatsapp,
  businessName = DEFAULT_SETTINGS.businessName,
}: FloatingWhatsAppProps): React.JSX.Element {
  const pathname = usePathname();
  // Bike detail pages have a dedicated sticky mobile bottom bar; hide floating button on mobile there
  const isBikeDetailPage = /^\/bikes\/[^/]+$/.test(pathname);

  const waUrl = getWhatsAppUrl(
    phone,
    `Hello ${businessName}, I am visiting your website and would like to inquire about available second-hand bikes.`
  );

  return (
    <a
      href={waUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 h-13 w-13 sm:h-14 sm:w-14 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white items-center justify-center shadow-lg shadow-emerald-600/30 hover:scale-110 active:scale-95 transition-all duration-300 group ${
        isBikeDetailPage ? "hidden md:flex" : "flex"
      }`}
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7 fill-current" />
      <span className="sr-only">Contact on WhatsApp</span>
      <span className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-20 pointer-events-none" />
    </a>
  );
}
