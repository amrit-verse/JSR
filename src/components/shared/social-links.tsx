import * as React from "react";
import { cn } from "@/lib/utils";
import { DEFAULT_SETTINGS } from "@/lib/constants";

interface SocialLinksProps {
  facebook?: string | null;
  instagram?: string | null;
  variant?: "footer" | "surface";
  className?: string;
}

/**
 * Polished Facebook & Instagram brand pill buttons with official vector icons.
 */
export function SocialLinks({
  facebook,
  instagram,
  variant = "surface",
  className,
}: SocialLinksProps): React.JSX.Element | null {
  const fbUrl = facebook?.trim() || DEFAULT_SETTINGS.facebook;
  const igUrl = instagram?.trim() || DEFAULT_SETTINGS.instagram;

  if (!fbUrl && !igUrl) {
    return null;
  }

  const isFooter = variant === "footer";

  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {fbUrl && (
        <a
          href={fbUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Jai Shree Ram Bike Point on Facebook"
          className={cn(
            "group inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0",
            isFooter
              ? "bg-white/8 hover:bg-[#1877F2] text-charcoal-100 hover:text-white border border-white/12 hover:border-[#1877F2] shadow-xs"
              : "bg-card hover:bg-[#1877F2] text-foreground hover:text-white border border-border hover:border-[#1877F2] shadow-xs hover:shadow-[0_6px_16px_-4px_rgba(24,119,242,0.45)]"
          )}
        >
          <span className="h-5 w-5 rounded-full bg-[#1877F2] group-hover:bg-white/20 text-white flex items-center justify-center shrink-0 transition-colors">
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 fill-current"
              aria-hidden="true"
            >
              <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V5c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.6v3h2.7v8h3.2z" />
            </svg>
          </span>
          <span>Facebook</span>
        </a>
      )}

      {igUrl && (
        <a
          href={igUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Jai Shree Ram Bike Point on Instagram"
          className={cn(
            "group inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0",
            isFooter
              ? "bg-white/8 hover:bg-gradient-to-r hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] text-charcoal-100 hover:text-white border border-white/12 hover:border-transparent shadow-xs"
              : "bg-card hover:bg-gradient-to-r hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] text-foreground hover:text-white border border-border hover:border-transparent shadow-xs hover:shadow-[0_6px_16px_-4px_rgba(238,42,123,0.4)]"
          )}
        >
          <span className="h-5 w-5 rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] group-hover:bg-white/20 group-hover:bg-none text-white flex items-center justify-center shrink-0 transition-all">
            <svg
              viewBox="0 0 24 24"
              className="h-3.5 w-3.5 fill-none stroke-current"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </span>
          <span>Instagram</span>
        </a>
      )}
    </div>
  );
}
