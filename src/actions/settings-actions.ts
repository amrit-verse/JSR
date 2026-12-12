"use server";

import { cache } from "react";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { settingsSchema } from "@/schemas/settings-schema";
import { DEFAULT_SETTINGS } from "@/lib/constants";
import { deleteCloudinaryImage } from "@/lib/cloudinary";
import { logger } from "@/lib/logger";
import { type ActionResponse } from "@/types";

export interface PublicSettings {
  id?: string;
  businessName: string;
  phone: string;
  whatsapp: string;
  address: string;
  openingHours: string;
  googleMapsEmbed: string;
  facebook: string | null;
  instagram: string | null;
  logoPublicId: string | null;
  logoUrl: string | null;
}

const FALLBACK_SETTINGS: PublicSettings = {
  businessName: DEFAULT_SETTINGS.businessName,
  phone: DEFAULT_SETTINGS.phone,
  whatsapp: DEFAULT_SETTINGS.whatsapp,
  address: DEFAULT_SETTINGS.address,
  openingHours: DEFAULT_SETTINGS.openingHours,
  googleMapsEmbed: DEFAULT_SETTINGS.googleMapsEmbed,
  facebook: DEFAULT_SETTINGS.facebook,
  instagram: DEFAULT_SETTINGS.instagram,
  logoPublicId: null,
  logoUrl: null,
};

const getSettingsFromCache = unstable_cache(
  async (): Promise<PublicSettings> => {
    const row = await db.settings.findFirst();
    if (!row) {
      return FALLBACK_SETTINGS;
    }

    const phone = row.phone || FALLBACK_SETTINGS.phone;
    const whatsapp = row.whatsapp || FALLBACK_SETTINGS.whatsapp;

    return {
      id: row.id,
      businessName: row.businessName || FALLBACK_SETTINGS.businessName,
      phone,
      whatsapp,
      address: row.address || FALLBACK_SETTINGS.address,
      openingHours: row.openingHours || FALLBACK_SETTINGS.openingHours,
      googleMapsEmbed: row.googleMapsEmbed || FALLBACK_SETTINGS.googleMapsEmbed,
      facebook: row.facebook || FALLBACK_SETTINGS.facebook,
      instagram: row.instagram || FALLBACK_SETTINGS.instagram,
      logoPublicId: row.logoPublicId || null,
      logoUrl: row.logoUrl || null,
    };
  },
  ["public-settings"],
  { tags: ["settings"], revalidate: 300 }
);

const fetchSettingsCached = cache(async (): Promise<PublicSettings> => {
  try {
    return await getSettingsFromCache();
  } catch (error) {
    logger.warn("Failed to load business settings from DB, using defaults:", error);
    return FALLBACK_SETTINGS;
  }
});

/**
 * Fetches dealership public settings cached across requests and deduplicated per render.
 * Falls back safely to DEFAULT_SETTINGS if DB is empty or unreachable.
 */
export async function getPublicSettings(): Promise<PublicSettings> {
  return fetchSettingsCached();
}

/**
 * Fetches dealership settings for the authenticated Admin Settings panel.
 */
export async function getAdminSettings(): Promise<PublicSettings> {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized access. Admin authentication required.");
  }
  return getPublicSettings();
}

/**
 * Updates or creates the dealership's Settings record in PostgreSQL.
 */
export async function updateSettingsAction(
  formData: unknown
): Promise<ActionResponse<PublicSettings>> {
  try {
    const session = await auth();
    if (!session?.user) {
      return { success: false, error: "Unauthorized access." };
    }

    const validated = settingsSchema.safeParse(formData);
    if (!validated.success) {
      return {
        success: false,
        error: validated.error.issues[0]?.message || "Validation error",
      };
    }

    const data = validated.data;
    const existing = await db.settings.findFirst();

    // Clean up old Cloudinary logo if replaced or cleared
    if (
      existing?.logoPublicId &&
      existing.logoPublicId !== (data.logoPublicId || null)
    ) {
      await deleteCloudinaryImage(existing.logoPublicId);
    }

    const payload = {
      businessName: data.businessName,
      phone: data.phone,
      whatsapp: data.whatsapp,
      address: data.address,
      openingHours: data.openingHours || null,
      googleMapsEmbed: data.googleMapsEmbed || null,
      facebook: data.facebook || null,
      instagram: data.instagram || null,
      logoPublicId: data.logoPublicId || null,
      logoUrl: data.logoUrl || null,
    };

    const saved = existing
      ? await db.settings.update({
          where: { id: existing.id },
          data: payload,
        })
      : await db.settings.create({
          data: payload,
        });

    logger.info("Business settings updated successfully.");

    revalidateTag("settings", "max");
    revalidatePath("/", "layout");
    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/bikes");
    revalidatePath("/privacy-policy");
    revalidatePath("/terms");
    revalidatePath("/admin");
    revalidatePath("/admin/settings");

    return {
      success: true,
      data: {
        id: saved.id,
        businessName: saved.businessName,
        phone: saved.phone,
        whatsapp: saved.whatsapp,
        address: saved.address,
        openingHours: saved.openingHours || FALLBACK_SETTINGS.openingHours,
        googleMapsEmbed: saved.googleMapsEmbed || FALLBACK_SETTINGS.googleMapsEmbed,
        facebook: saved.facebook,
        instagram: saved.instagram,
        logoPublicId: saved.logoPublicId,
        logoUrl: saved.logoUrl,
      },
    };
  } catch (error) {
    logger.error("Error updating settings:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to save settings.",
    };
  }
}
