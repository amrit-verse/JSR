import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

// =============================================================================
// Class Name Utility
// =============================================================================

/**
 * Merges Tailwind CSS classes with proper conflict resolution.
 * Uses clsx for conditional classes and tailwind-merge for deduplication.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// =============================================================================
// Price Formatting
// =============================================================================

/**
 * Formats a price integer to Indian Rupee notation.
 * e.g., 85000 → "₹85,000" | 150000 → "₹1,50,000"
 */
export function formatPrice(price: number): string {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

// =============================================================================
// Number Formatting
// =============================================================================

/**
 * Formats a number with Indian comma notation.
 * e.g., 45000 → "45,000"
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat("en-IN").format(num);
}

/**
 * Formats engine CC for display.
 * e.g., 110 → "110cc"
 */
export function formatEngineCC(cc: number): string {
  return `${formatNumber(cc)}cc`;
}

/**
 * Formats odometer reading for display.
 * e.g., 45000 → "45,000 km"
 */
export function formatOdometer(km: number): string {
  return `${formatNumber(km)} km`;
}

// =============================================================================
// Slug Generation
// =============================================================================

/**
 * Generates a URL-friendly slug from bike details.
 * e.g., (2022, "Honda", "Shine", "Black") → "2022-honda-shine-black"
 */
export function generateSlug(
  year: number,
  brand: string,
  model: string,
  colour: string
): string {
  const parts = [year.toString(), brand, model, colour];
  return parts
    .join("-")
    .toLowerCase()
    .replace(/[^a-z0-9-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Appends a random suffix to a slug for uniqueness.
 * e.g., "2022-honda-shine-black" → "2022-honda-shine-black-a3f2"
 */
export function appendSlugSuffix(slug: string): string {
  const suffix = Math.random().toString(36).substring(2, 6);
  return `${slug}-${suffix}`;
}

// =============================================================================
// Date Utilities
// =============================================================================

/**
 * Checks if a date is within the last N days.
 */
export function isWithinDays(date: Date, days: number): boolean {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = diffMs / (1000 * 60 * 60 * 24);
  return diffDays <= days;
}

/**
 * Formats a date for display.
 * e.g., "15 Jul 2026"
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

// =============================================================================
// WhatsApp URL
// =============================================================================

/**
 * Generates a WhatsApp click-to-chat URL with a pre-filled message.
 */
export function getWhatsAppUrl(phone: string, message: string): string {
  const cleanPhone = phone.replace(/[^0-9]/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}

/**
 * Generates a tel: URL for direct calling.
 */
export function getPhoneUrl(phone: string): string {
  const cleanPhone = phone.replace(/[^0-9+]/g, "");
  return `tel:${cleanPhone}`;
}

/**
 * Formats an Indian mobile number cleanly (e.g., "+917979996299" → "+91 79799 96299").
 */
export function formatPhoneDisplay(phone: string): string {
  const digits = phone.replace(/[^0-9]/g, "");
  const last10 = digits.length >= 10 ? digits.slice(-10) : digits;
  if (last10.length === 10) {
    return `+91 ${last10.slice(0, 5)} ${last10.slice(5)}`;
  }
  return phone;
}

/**
 * Returns deduplicated list containing both primary dealership phone and +917979996299 / +916203777760.
 */
export function getDealershipPhones(primaryPhone?: string | null): string[] {
  const ordered = ["+917979996299", "+916203777760"];
  if (primaryPhone && primaryPhone.trim()) {
    const cleanPrimary = primaryPhone.replace(/[^0-9]/g, "").slice(-10);
    const hasMatch = ordered.some((p) => p.slice(-10) === cleanPrimary);
    if (cleanPrimary && !hasMatch) {
      ordered.unshift(primaryPhone.trim());
    }
  }
  return ordered;
}

// =============================================================================
// EMI Calculator
// =============================================================================

export interface LoanEmiBreakdown {
  emi: number;
  totalInterest: number;
  totalAmount: number;
}

/**
 * Calculates reducing-balance monthly EMI, total interest payable, and total amount payable
 * matching IDFC FIRST Bank Pre-Owned Two-Wheeler Loan calculator logic.
 *
 * @param principal - Loan amount in INR
 * @param annualRate - Annual interest rate in % (e.g., 9 for 9% p.a.)
 * @param tenureMonths - Loan tenure in months (e.g., 9 to 60)
 */
export function calculateLoanBreakdown(
  principal: number,
  annualRate: number,
  tenureMonths: number
): LoanEmiBreakdown {
  if (principal <= 0 || tenureMonths <= 0) {
    return { emi: 0, totalInterest: 0, totalAmount: 0 };
  }
  if (annualRate <= 0) {
    const flatEmi = Math.round(principal / tenureMonths);
    return { emi: flatEmi, totalInterest: 0, totalAmount: Math.round(principal) };
  }

  const monthlyRate = annualRate / 1200;
  const factor = Math.pow(1 + monthlyRate, tenureMonths);
  const exactMonthly = (principal * factor * monthlyRate) / (factor - 1);
  const totalPaid = exactMonthly * tenureMonths;
  const totalInterest = Math.max(0, totalPaid - principal);

  return {
    emi: Math.round(exactMonthly),
    totalInterest: Math.round(totalInterest),
    totalAmount: Math.round(totalPaid),
  };
}

/**
 * Calculates monthly EMI using standard reducing-balance formula.
 */
export function calculateEMI(
  principal: number,
  annualRate: number,
  tenureMonths: number
): number {
  return calculateLoanBreakdown(principal, annualRate, tenureMonths).emi;
}

// =============================================================================
// Misc
// =============================================================================

/**
 * Truncates text to a maximum length with ellipsis.
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) {return text;}
  return text.substring(0, maxLength).trim() + "…";
}

/**
 * Capitalizes the first letter of each word.
 */
export function titleCase(text: string): string {
  return text
    .toLowerCase()
    .replace(/\b\w/g, (char) => char.toUpperCase());
}
