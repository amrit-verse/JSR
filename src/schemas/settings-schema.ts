import { z } from "zod";

// =============================================================================
// Settings Schema
// =============================================================================

function extractGoogleMapsUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) {
    return "";
  }
  if (trimmed.includes("<iframe")) {
    const match = trimmed.match(/src=["']([^"']+)["']/i);
    return match?.[1]?.trim() || trimmed;
  }
  return trimmed;
}

export const settingsSchema = z.object({
  businessName: z
    .string()
    .min(2, "Business name must be at least 2 characters")
    .max(100, "Business name must be at most 100 characters")
    .trim(),
  phone: z
    .string()
    .min(10, "Phone number must be at least 10 digits")
    .max(20, "Phone number is too long")
    .trim(),
  whatsapp: z
    .string()
    .min(10, "WhatsApp number must be at least 10 digits")
    .max(20, "WhatsApp number is too long")
    .trim(),
  address: z
    .string()
    .min(5, "Address must be at least 5 characters")
    .max(500, "Address is too long")
    .trim(),
  googleMapsEmbed: z
    .string()
    .transform(extractGoogleMapsUrl)
    .refine(
      (val) => {
        if (!val) {
          return true;
        }
        try {
          const url = new URL(val);
          return url.protocol === "https:";
        } catch {
          return false;
        }
      },
      { message: "Please enter a valid HTTPS Google Maps embed URL" }
    )
    .optional()
    .or(z.literal("")),
  facebook: z
    .string()
    .trim()
    .url("Please enter a valid Facebook URL")
    .optional()
    .or(z.literal("")),
  instagram: z
    .string()
    .trim()
    .url("Please enter a valid Instagram URL")
    .optional()
    .or(z.literal("")),
  openingHours: z
    .string()
    .max(200, "Opening hours text is too long")
    .trim()
    .optional()
    .or(z.literal("")),
  logoPublicId: z.string().trim().optional().or(z.literal("")),
  logoUrl: z
    .string()
    .trim()
    .url("Invalid logo URL")
    .optional()
    .or(z.literal("")),
});

// =============================================================================
// Inferred Types
// =============================================================================

export type SettingsInput = z.infer<typeof settingsSchema>;
