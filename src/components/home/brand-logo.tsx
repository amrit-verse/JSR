import * as React from "react";
import Image from "next/image";

const BRAND_LOGO_ASSETS: Record<
  string,
  { src: string; alt: string; boxClass: string }
> = {
  Hero: {
    src: "/images/brands/hero.svg",
    alt: "Hero MotoCorp official logo",
    boxClass: "h-8 w-full max-w-[96px]",
  },
  Honda: {
    src: "/images/brands/honda.svg",
    alt: "Honda official logo",
    boxClass: "h-8 w-full max-w-[108px]",
  },
  Bajaj: {
    src: "/images/brands/bajaj.svg",
    alt: "Bajaj Auto official logo",
    boxClass: "h-7 w-full max-w-[98px]",
  },
  TVS: {
    src: "/images/brands/tvs.svg",
    alt: "TVS Motor Company official logo",
    boxClass: "h-9 w-full max-w-[106px]",
  },
  "Royal Enfield": {
    src: "/images/brands/royal-enfield.svg",
    alt: "Royal Enfield official logo",
    boxClass: "h-6 w-full max-w-[104px]",
  },
  Yamaha: {
    src: "/images/brands/yamaha.svg",
    alt: "Yamaha Motor Company official logo",
    boxClass: "h-9 w-full max-w-[106px]",
  },
  Suzuki: {
    src: "/images/brands/suzuki.svg",
    alt: "Suzuki Motor official logo",
    boxClass: "h-8 w-full max-w-[82px]",
  },
  KTM: {
    src: "/images/brands/ktm.svg",
    alt: "KTM official logo",
    boxClass: "h-7 w-full max-w-[76px] rounded-[5px] overflow-hidden shadow-xs",
  },
};

interface BrandLogoProps {
  brand: string;
  className?: string;
}

/**
 * Renders genuine official vector brand logos stored locally under public/images/brands.
 */
export function BrandLogo({
  brand,
  className = "",
}: BrandLogoProps): React.JSX.Element {
  const asset = BRAND_LOGO_ASSETS[brand];

  if (!asset) {
    return (
      <div className="h-11 w-24 rounded-xl bg-gradient-to-br from-saffron-500 to-saffron-700 text-white font-heading font-black text-sm flex items-center justify-center shadow-md">
        {brand.slice(0, 4).toUpperCase()}
      </div>
    );
  }

  return (
    <div className={`relative ${asset.boxClass} ${className}`.trim()}>
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        unoptimized
        sizes="180px"
        className="object-contain select-none"
      />
    </div>
  );
}
