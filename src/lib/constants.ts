// =============================================================================
// Application Constants
// =============================================================================

/** Maximum number of bikes that can be featured at once */
export const MAX_FEATURED_BIKES = 6;

/** Number of bikes per page in inventory grid */
export const BIKES_PER_PAGE = 12;

/** Maximum number of images allowed per bike */
export const MAX_IMAGES_PER_BIKE = 10;

/** Number of days a bike is considered "new" */
export const NEW_BIKE_DAYS = 7;

/** Maximum bikes allowed in comparison tray */
export const MAX_COMPARE_BIKES = 3;

// =============================================================================
// Predefined Brand List
// =============================================================================

export const BIKE_BRANDS = [
  "Hero",
  "Honda",
  "Bajaj",
  "TVS",
  "Royal Enfield",
  "Yamaha",
  "Suzuki",
  "KTM",
  "Jawa",
  "Benelli",
  "Kawasaki",
  "BMW",
  "Harley-Davidson",
  "Triumph",
  "Other",
] as const;

export type BikeBrand = (typeof BIKE_BRANDS)[number];

// =============================================================================
// Fuel Type Labels
// =============================================================================

export const FUEL_TYPE_LABELS: Record<string, string> = {
  PETROL: "Petrol",
  ELECTRIC: "Electric",
} as const;

// =============================================================================
// Transmission Labels
// =============================================================================

export const TRANSMISSION_LABELS: Record<string, string> = {
  MANUAL: "Manual",
  AUTOMATIC: "Automatic",
} as const;

// =============================================================================
// Bike Condition Labels
// =============================================================================

export const CONDITION_LABELS: Record<string, string> = {
  EXCELLENT: "Excellent",
  VERY_GOOD: "Very Good",
  GOOD: "Good",
  AVERAGE: "Average",
} as const;

// =============================================================================
// Owner Number Labels
// =============================================================================

export const OWNER_NUMBER_LABELS: Record<string, string> = {
  FIRST: "1st Owner",
  SECOND: "2nd Owner",
  THIRD_PLUS: "3rd+ Owner",
} as const;

// =============================================================================
// EMI Calculator Defaults
// =============================================================================

export const EMI_DEFAULTS = {
  MIN_LOAN_AMOUNT: 7000,
  MAX_LOAN_AMOUNT: 2000000,
  MAX_LTV_PERCENT: 90,
  MIN_TENURE_MONTHS: 9,
  MAX_TENURE_MONTHS: 60,
  DEFAULT_TENURE_MONTHS: 24,
  MIN_INTEREST_RATE: 9,
  MAX_INTEREST_RATE: 26,
  DEFAULT_INTEREST_RATE: 9,
  MIN_DOWN_PAYMENT_PERCENT: 0,
  MAX_DOWN_PAYMENT_PERCENT: 90,
  DEFAULT_DOWN_PAYMENT_PERCENT: 10,
} as const;

// =============================================================================
// WhatsApp Message Template
// =============================================================================

export function getWhatsAppMessage(bikeName: string, bikePrice: string): string {
  return `Hello Jai Shree Ram Bike Point,

I am interested in this bike.

Bike:
${bikeName}

Price:
${bikePrice}

Could you please let me know if it is still available?

Thank you.`;
}

// =============================================================================
// Default Business Settings (fallback & seeding)
// =============================================================================

export const DEALERSHIP_PHONES = ["+917979996299", "+916203777760"] as const;

export const DEFAULT_SETTINGS = {
  businessName: "Jai Shree Ram Bike Point",
  phone: "+917979996299",
  secondaryPhone: "+916203777760",
  whatsapp: "+916203777760",
  address: "No-04, Imamganj, Naka, Sipahpur, Bihar 842001, India",
  openingHours: "Mon – Sat: 9:00 AM – 7:00 PM",
  googleMapsUrl:
    "https://www.google.com/maps/place/JAI+SHREE+RAM+BIKE+POINT/@26.155375,85.4114003,17z",
  googleMapsEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3597.8762744365775!2d85.4114003!3d26.155375!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed117d17a322f9%3A0xb509c0e45b2772f3!2sJAI%20SHREE%20RAM%20BIKE%20POINT!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin",
  locatedIn: "Radha Hari Motors First Choice",
  facebook: "https://www.facebook.com/profile.php?id=61578118295391",
  instagram: "https://www.instagram.com/jsrbike",
  coordinates: {
    latitude: 26.155375,
    longitude: 85.4114003,
  },
} as const;

// =============================================================================
// Sort Options
// =============================================================================

export const SORT_OPTIONS = [
  { value: "newest", label: "Sort: Newest First" },
  { value: "price_asc", label: "Sort: Price (Low to High)" },
  { value: "price_desc", label: "Sort: Price (High to Low)" },
  { value: "year_desc", label: "Sort: Year (Newest First)" },
  { value: "odometer_asc", label: "Sort: Kilometers (Low to High)" },
] as const;

export type SortOption = (typeof SORT_OPTIONS)[number]["value"];

// =============================================================================
// Cloudinary Paths
// =============================================================================

export const CLOUDINARY_FOLDER = "jsr-bike-point/bikes";
export const CLOUDINARY_ASSETS_FOLDER = "jsr-bike-point/assets";

