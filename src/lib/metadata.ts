import { Metadata } from "next";
import {
  DEFAULT_SETTINGS,
  CONDITION_LABELS,
  OWNER_NUMBER_LABELS,
  FUEL_TYPE_LABELS,
  TRANSMISSION_LABELS,
} from "@/lib/constants";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-utils";
import { formatOdometer, formatEngineCC } from "@/lib/utils";

// =============================================================================
// SEO Metadata & Schema.org Structured Data Helpers
// =============================================================================

export const APP_NAME = "Jai Shree Ram Bike Point";
export const APP_DESCRIPTION =
  "Buy verified second-hand motorcycles and scooters at Jai Shree Ram Bike Point, Sipahpur, Muzaffarpur. Mechanic-inspected, document-verified, best prices at No-04, Imamganj Naka.";
export const APP_URL =
  process.env.NEXT_PUBLIC_APP_URL || "https://jsrbikepoint.com";

/**
 * Safely serializes JSON-LD so embedded scripts cannot break HTML parsing.
 */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * Generates base metadata shared across all public pages.
 */
export function getBaseMetadata(): Metadata {
  return {
    metadataBase: new URL(APP_URL),
    title: {
      default: `${APP_NAME} — Verified Second-Hand Bikes in Muzaffarpur`,
      template: `%s | ${APP_NAME}`,
    },
    description: APP_DESCRIPTION,
    applicationName: APP_NAME,
    alternates: {
      canonical: "/",
    },
    keywords: [
      "second hand bikes Muzaffarpur",
      "used bikes Muzaffarpur",
      "second hand scooty Muzaffarpur",
      "purani bike Muzaffarpur",
      "second hand bike Sipahpur",
      "EMI par second hand bike Muzaffarpur",
      "सेकंड हैंड बाइक मुजफ्फरपुर",
      "पुरानी मोटरसाइकिल बिहार",
      "used motorcycles Bihar",
      "Sipahpur bike dealer",
      "Imamganj Naka bike showroom",
      "Jai Shree Ram Bike Point",
      "used Hero Splendor Muzaffarpur",
      "used Honda Shine Muzaffarpur",
      "used Honda Activa Muzaffarpur",
      "used Royal Enfield Muzaffarpur",
      "second hand Bajaj Pulsar Bihar",
    ],
    authors: [{ name: APP_NAME, url: APP_URL }],
    creator: APP_NAME,
    publisher: APP_NAME,
    category: "Automotive",
    formatDetection: {
      telephone: true,
      address: true,
      email: false,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: "2Qed6_xczrk_9zQRGHh3F6lYqK4eDRTF9wBTEGgGjRk",
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      alternateLocale: ["hi_IN"],
      url: APP_URL,
      siteName: APP_NAME,
      title: `${APP_NAME} — Verified Second-Hand Bikes in Muzaffarpur`,
      description: APP_DESCRIPTION,
    },
    twitter: {
      card: "summary_large_image",
      title: `${APP_NAME} — Verified Second-Hand Bikes in Muzaffarpur`,
      description: APP_DESCRIPTION,
    },
  };
}

/**
 * Generates per-page metadata with unique canonical, OpenGraph, and Twitter tags
 * without duplicating the root title template suffix.
 */
export function createPageMetadata(options: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}): Metadata {
  const fullTitle = `${options.title} | ${APP_NAME}`;
  const canonicalUrl = `${APP_URL}${options.path}`;

  return {
    title: options.title,
    description: options.description,
    ...(options.keywords && { keywords: options.keywords }),
    alternates: {
      canonical: options.path,
    },
    ...(options.noIndex && {
      robots: {
        index: false,
        follow: true,
      },
    }),
    openGraph: {
      type: "website",
      locale: "en_IN",
      alternateLocale: ["hi_IN"],
      url: canonicalUrl,
      siteName: APP_NAME,
      title: fullTitle,
      description: options.description,
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description: options.description,
    },
  };
}

/**
 * Generates metadata for a specific bike detail page.
 */
export function getBikeMetadata(bike: {
  brand: string;
  model: string;
  year: number;
  price: number;
  odometer: number;
  condition: string;
  slug: string;
  description: string;
  images: { url: string }[];
}): Metadata {
  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
  }).format(bike.price);

  const title = `${bike.year} ${bike.brand} ${bike.model} in Muzaffarpur — ${formattedPrice}`;
  const conditionLabel = CONDITION_LABELS[bike.condition] || bike.condition;
  const description = `Buy inspected ${bike.year} ${bike.brand} ${bike.model} for ${formattedPrice} at ${APP_NAME}, Sipahpur, Muzaffarpur. ${formatOdometer(bike.odometer)}, ${conditionLabel} condition, instant RC transfer.`;

  const rawImage = bike.images[0]?.url;
  const ogImage = rawImage
    ? getOptimizedCloudinaryUrl(rawImage, {
        width: 1200,
        height: 630,
        crop: "fill",
        format: "jpg",
        quality: "auto",
      })
    : undefined;

  return {
    title,
    description,
    keywords: [
      `${bike.year} ${bike.brand} ${bike.model}`,
      `second hand ${bike.brand} ${bike.model} Muzaffarpur`,
      `used ${bike.brand} bike Bihar`,
      APP_NAME,
    ],
    alternates: {
      canonical: `/bikes/${bike.slug}`,
    },
    openGraph: {
      title: `${title} | ${APP_NAME}`,
      description,
      url: `${APP_URL}/bikes/${bike.slug}`,
      type: "website",
      locale: "en_IN",
      siteName: APP_NAME,
      ...(ogImage && {
        images: [
          {
            url: ogImage,
            width: 1200,
            height: 630,
            alt: `${bike.year} ${bike.brand} ${bike.model}`,
          },
        ],
      }),
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${APP_NAME}`,
      description,
      ...(ogImage && { images: [ogImage] }),
    },
  };
}

/**
 * Generates JSON-LD structured data for the dealership (MotorcycleDealer & LocalBusiness schema).
 */
export function getBusinessJsonLd(settings: {
  businessName: string;
  phone: string;
  address: string;
  openingHours?: string | null;
  facebook?: string | null;
  instagram?: string | null;
  logoUrl?: string | null;
}): Record<string, unknown> {
  const sameAs = [settings.facebook, settings.instagram].filter(
    (u): u is string => Boolean(u && u.trim())
  );

  return {
    "@context": "https://schema.org",
    "@type": ["MotorcycleDealer", "LocalBusiness"],
    "@id": `${APP_URL}/#organization`,
    name: settings.businessName,
    description: APP_DESCRIPTION,
    url: APP_URL,
    telephone: ["+917979996299", "+916203777760"],
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+917979996299",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      {
        "@type": "ContactPoint",
        telephone: "+916203777760",
        contactType: "customer service",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    image: settings.logoUrl || `${APP_URL}/opengraph-image`,
    ...(settings.logoUrl && { logo: settings.logoUrl }),
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: "Sipahpur, Muzaffarpur",
      addressRegion: "Bihar",
      postalCode: "842001",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: DEFAULT_SETTINGS.coordinates.latitude,
      longitude: DEFAULT_SETTINGS.coordinates.longitude,
    },
    hasMap: DEFAULT_SETTINGS.googleMapsUrl,
    areaServed: [
      { "@type": "City", name: "Muzaffarpur" },
      { "@type": "State", name: "Bihar" },
    ],
    priceRange: "₹₹",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
        ],
        opens: "09:00",
        closes: "19:00",
      },
    ],
    ...(settings.openingHours && {
      openingHours: settings.openingHours,
    }),
    ...(sameAs.length > 0 && { sameAs }),
  };
}

/**
 * Generates JSON-LD structured data for an individual bike (Product + Vehicle specs).
 */
export function getBikeJsonLd(bike: {
  id: string;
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
  rcAvailable: boolean;
  description: string;
  slug: string;
  isSold: boolean;
  images: { url: string }[];
}): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: `${bike.year} ${bike.brand} ${bike.model}`,
    sku: bike.id,
    color: bike.colour,
    category: "Motorcycles & Scooters",
    description: bike.description,
    url: `${APP_URL}/bikes/${bike.slug}`,
    brand: {
      "@type": "Brand",
      name: bike.brand,
    },
    additionalProperty: [
      {
        "@type": "PropertyValue",
        name: "Model Year",
        value: String(bike.year),
      },
      {
        "@type": "PropertyValue",
        name: "Engine Displacement",
        value: formatEngineCC(bike.engineCC),
      },
      {
        "@type": "PropertyValue",
        name: "Odometer",
        value: formatOdometer(bike.odometer),
      },
      {
        "@type": "PropertyValue",
        name: "Fuel Type",
        value: FUEL_TYPE_LABELS[bike.fuelType] || bike.fuelType,
      },
      {
        "@type": "PropertyValue",
        name: "Transmission",
        value: TRANSMISSION_LABELS[bike.transmission] || bike.transmission,
      },
      {
        "@type": "PropertyValue",
        name: "Condition",
        value: CONDITION_LABELS[bike.condition] || bike.condition,
      },
      {
        "@type": "PropertyValue",
        name: "Ownership",
        value: OWNER_NUMBER_LABELS[bike.ownerNumber] || bike.ownerNumber,
      },
      {
        "@type": "PropertyValue",
        name: "RC Paper Available",
        value: bike.rcAvailable ? "Yes" : "No",
      },
    ],
    offers: {
      "@type": "Offer",
      url: `${APP_URL}/bikes/${bike.slug}`,
      price: bike.price,
      priceCurrency: "INR",
      itemCondition: "https://schema.org/UsedCondition",
      availability: bike.isSold
        ? "https://schema.org/SoldOut"
        : "https://schema.org/InStock",
      seller: {
        "@type": "MotorcycleDealer",
        name: APP_NAME,
        url: APP_URL,
      },
    },
    ...(bike.images.length > 0 && {
      image: bike.images.map((img) =>
        getOptimizedCloudinaryUrl(img.url, {
          width: 1200,
          format: "jpg",
          quality: "auto",
        })
      ),
    }),
  };
}

/**
 * Generates BreadcrumbList JSON-LD structured data.
 */
export function getBreadcrumbJsonLd(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${APP_URL}${item.path}`,
    })),
  };
}

/**
 * Generates ItemList JSON-LD for bike listing grids.
 */
export function getItemListJsonLd(
  bikes: {
    brand: string;
    model: string;
    year: number;
    slug: string;
    price: number;
    images: { url: string }[];
  }[],
  listName: string
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    numberOfItems: bikes.length,
    itemListElement: bikes.map((bike, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: `${APP_URL}/bikes/${bike.slug}`,
      name: `${bike.year} ${bike.brand} ${bike.model}`,
    })),
  };
}

/**
 * Generates FAQPage JSON-LD structured data for local SEO rich snippets.
 */
export function getFaqJsonLd(
  faqs: { question: string; answer: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
