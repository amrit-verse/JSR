"use server";

import { cache } from "react";
import { revalidatePath, revalidateTag, unstable_cache } from "next/cache";
import { db } from "@/lib/db";
import { auth } from "@/lib/auth";
import { bikeCreateSchema } from "@/schemas/bike-schema";
import { generateSlug, appendSlugSuffix } from "@/lib/utils";
import { deleteCloudinaryImages } from "@/lib/cloudinary";
import { MAX_FEATURED_BIKES, BIKES_PER_PAGE } from "@/lib/constants";
import { logger } from "@/lib/logger";
import { type ActionResponse } from "@/types";
import { Bike, BikeImage, Prisma } from "@prisma/client";

export type BikeWithImages = Bike & { images: BikeImage[] };

// =============================================================================
// Helper: Check Admin Authentication & Revalidate Storefront Paths
// =============================================================================

async function requireAdminAuth(): Promise<void> {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized access. Admin authentication required.");
  }
}

function revalidateBikeRoutes(slug?: string, id?: string): void {
  revalidateTag("bikes", "max");
  revalidatePath("/admin/bikes");
  revalidatePath("/admin");
  revalidatePath("/bikes");
  revalidatePath("/");
  revalidatePath("/sitemap.xml");
  if (slug) {
    revalidatePath(`/bikes/${slug}`);
  }
  if (id) {
    revalidatePath(`/admin/bikes/${id}/edit`);
  }
}

// =============================================================================
// 1. Create Bike Action
// =============================================================================

export async function createBikeAction(
  formData: unknown
): Promise<ActionResponse<{ id: string; slug: string }>> {
  try {
    await requireAdminAuth();

    // Validate form input using Zod
    const validated = bikeCreateSchema.safeParse(formData);
    if (!validated.success) {
      const errorMsg = validated.error.issues[0]?.message || "Validation error";
      return { success: false, error: errorMsg };
    }

    const data = validated.data;
    const isSold = Boolean(data.isSold);
    const isFeatured = isSold ? false : data.isFeatured;

    // Check featured bike limit if isFeatured is true
    if (isFeatured) {
      const featuredCount = await db.bike.count({
        where: { isFeatured: true, isSold: false },
      });
      if (featuredCount >= MAX_FEATURED_BIKES) {
        return {
          success: false,
          error: `Maximum ${MAX_FEATURED_BIKES} featured bikes allowed. Please un-feature a bike first.`,
        };
      }
    }

    // Generate unique slug
    const baseSlug = generateSlug(data.year, data.brand, data.model, data.colour);
    let finalSlug = baseSlug;

    const existingSlug = await db.bike.findUnique({
      where: { slug: baseSlug },
    });

    if (existingSlug) {
      finalSlug = appendSlugSuffix(baseSlug);
    }

    // Create bike record with nested images
    const bike = await db.bike.create({
      data: {
        slug: finalSlug,
        brand: data.brand,
        model: data.model,
        year: data.year,
        price: data.price,
        engineCC: data.engineCC,
        odometer: data.odometer,
        fuelType: data.fuelType,
        transmission: data.transmission,
        condition: data.condition,
        ownerNumber: data.ownerNumber,
        colour: data.colour,
        registrationNumber: data.registrationNumber || null,
        description: data.description,
        features: data.features,
        isSold,
        isFeatured,
        rcAvailable: data.rcAvailable,
        insuranceAvailable: data.insuranceAvailable,
        taxPaid: data.taxPaid,
        images: {
          create: data.images.map((img, index) => ({
            publicId: img.publicId,
            url: img.url,
            order: img.order ?? index,
          })),
        },
      },
    });

    logger.info(`Bike created successfully: ${bike.id} (${bike.slug})`);
    revalidateBikeRoutes(bike.slug);

    return {
      success: true,
      data: { id: bike.id, slug: bike.slug },
    };
  } catch (error) {
    logger.error("Error creating bike:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to create bike record.",
    };
  }
}

// =============================================================================
// 2. Update Bike Action
// =============================================================================

export async function updateBikeAction(
  id: string,
  formData: unknown
): Promise<ActionResponse<{ id: string; slug: string }>> {
  try {
    await requireAdminAuth();

    const validated = bikeCreateSchema.safeParse(formData);
    if (!validated.success) {
      const errorMsg = validated.error.issues[0]?.message || "Validation error";
      return { success: false, error: errorMsg };
    }

    const data = validated.data;

    // Fetch existing bike
    const existingBike = await db.bike.findUnique({
      where: { id },
      include: { images: true },
    });

    if (!existingBike) {
      return { success: false, error: "Bike not found." };
    }

    const isSold = data.isSold ?? existingBike.isSold;
    const isFeatured = isSold ? false : data.isFeatured;

    // Check featured limit if toggled to true
    if (isFeatured && !existingBike.isFeatured) {
      const featuredCount = await db.bike.count({
        where: { isFeatured: true, isSold: false },
      });
      if (featuredCount >= MAX_FEATURED_BIKES) {
        return {
          success: false,
          error: `Maximum ${MAX_FEATURED_BIKES} featured bikes allowed. Please un-feature a bike first.`,
        };
      }
    }

    // Identify images that were removed and delete them from Cloudinary
    const newPublicIds = new Set(data.images.map((img) => img.publicId));
    const removedPublicIds = existingBike.images
      .filter((img) => !newPublicIds.has(img.publicId))
      .map((img) => img.publicId);

    if (removedPublicIds.length > 0) {
      await deleteCloudinaryImages(removedPublicIds);
    }

    // Execute transaction to update bike and replace images
    const updatedBike = await db.$transaction(async (tx) => {
      await tx.bikeImage.deleteMany({
        where: { bikeId: id },
      });

      return tx.bike.update({
        where: { id },
        data: {
          brand: data.brand,
          model: data.model,
          year: data.year,
          price: data.price,
          engineCC: data.engineCC,
          odometer: data.odometer,
          fuelType: data.fuelType,
          transmission: data.transmission,
          condition: data.condition,
          ownerNumber: data.ownerNumber,
          colour: data.colour,
          registrationNumber: data.registrationNumber || null,
          description: data.description,
          features: data.features,
          isSold,
          isFeatured,
          rcAvailable: data.rcAvailable,
          insuranceAvailable: data.insuranceAvailable,
          taxPaid: data.taxPaid,
          images: {
            create: data.images.map((img, index) => ({
              publicId: img.publicId,
              url: img.url,
              order: img.order ?? index,
            })),
          },
        },
      });
    });

    logger.info(`Bike updated successfully: ${updatedBike.id}`);
    revalidateBikeRoutes(updatedBike.slug, id);

    return {
      success: true,
      data: { id: updatedBike.id, slug: updatedBike.slug },
    };
  } catch (error) {
    logger.error("Error updating bike:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to update bike record.",
    };
  }
}

// =============================================================================
// 3. Delete Bike Action
// =============================================================================

export async function deleteBikeAction(id: string): Promise<ActionResponse> {
  try {
    await requireAdminAuth();

    const bike = await db.bike.findUnique({
      where: { id },
      include: { images: true },
    });

    if (!bike) {
      return { success: false, error: "Bike not found." };
    }

    // Delete associated images from Cloudinary only if not shared by another listing
    const publicIds = bike.images.map((img) => img.publicId);
    if (publicIds.length > 0) {
      const sharedImages = await db.bikeImage.findMany({
        where: {
          publicId: { in: publicIds },
          bikeId: { not: id },
        },
        select: { publicId: true },
      });
      const sharedSet = new Set(sharedImages.map((img) => img.publicId));
      const safeToDelete = publicIds.filter((pid) => !sharedSet.has(pid));
      if (safeToDelete.length > 0) {
        await deleteCloudinaryImages(safeToDelete);
      }
    }

    // Delete bike record (cascade deletes BikeImage in DB)
    await db.bike.delete({
      where: { id },
    });

    logger.info(`Bike deleted: ${id}`);
    revalidateBikeRoutes(bike.slug);

    return { success: true };
  } catch (error) {
    logger.error("Error deleting bike:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Failed to delete bike.",
    };
  }
}

// =============================================================================
// 3b. Duplicate Bike Action
// =============================================================================

export async function duplicateBikeAction(
  id: string
): Promise<ActionResponse<{ id: string }>> {
  try {
    await requireAdminAuth();

    const source = await db.bike.findUnique({
      where: { id },
      include: { images: { orderBy: { order: "asc" } } },
    });

    if (!source) {
      return { success: false, error: "Source bike not found." };
    }

    const baseSlug = generateSlug(
      source.year,
      source.brand,
      source.model,
      source.colour
    );
    const clonedSlug = appendSlugSuffix(baseSlug);

    const cloned = await db.bike.create({
      data: {
        slug: clonedSlug,
        brand: source.brand,
        model: `${source.model} (Copy)`,
        year: source.year,
        price: source.price,
        engineCC: source.engineCC,
        odometer: source.odometer,
        fuelType: source.fuelType,
        transmission: source.transmission,
        condition: source.condition,
        ownerNumber: source.ownerNumber,
        colour: source.colour,
        registrationNumber: null,
        description: source.description,
        features: source.features,
        isSold: false,
        isFeatured: false,
        rcAvailable: source.rcAvailable,
        insuranceAvailable: source.insuranceAvailable,
        taxPaid: source.taxPaid,
        images: {
          create: source.images.map((img, index) => ({
            publicId: img.publicId,
            url: img.url,
            order: img.order ?? index,
          })),
        },
      },
    });

    logger.info(`Bike duplicated from ${id} -> ${cloned.id}`);
    revalidateBikeRoutes(cloned.slug);

    return { success: true, data: { id: cloned.id } };
  } catch (error) {
    logger.error("Error duplicating bike:", error);
    return {
      success: false,
      error: "Failed to duplicate bike listing.",
    };
  }
}

// =============================================================================
// 4. Toggle Sold Status Action
// =============================================================================

export async function toggleBikeSoldAction(
  id: string,
  isSold: boolean
): Promise<ActionResponse<{ isSold: boolean }>> {
  try {
    await requireAdminAuth();

    const updatedBike = await db.bike.update({
      where: { id },
      data: {
        isSold,
        ...(isSold && { isFeatured: false }),
      },
    });

    logger.info(`Bike ${id} sold status set to: ${isSold}`);
    revalidateBikeRoutes(updatedBike.slug, id);

    return {
      success: true,
      data: { isSold: updatedBike.isSold },
    };
  } catch (error) {
    logger.error("Error toggling sold status:", error);
    return {
      success: false,
      error: "Failed to update sold status.",
    };
  }
}

// =============================================================================
// 5. Toggle Featured Status Action
// =============================================================================

export async function toggleBikeFeaturedAction(
  id: string,
  isFeatured: boolean
): Promise<ActionResponse<{ isFeatured: boolean }>> {
  try {
    await requireAdminAuth();

    if (isFeatured) {
      const bike = await db.bike.findUnique({ where: { id } });
      if (bike?.isSold) {
        return {
          success: false,
          error: "Sold bikes cannot be set as featured.",
        };
      }

      const featuredCount = await db.bike.count({
        where: { isFeatured: true, isSold: false },
      });
      if (featuredCount >= MAX_FEATURED_BIKES) {
        return {
          success: false,
          error: `Maximum ${MAX_FEATURED_BIKES} featured bikes allowed. Please un-feature a bike first.`,
        };
      }
    }

    const updatedBike = await db.bike.update({
      where: { id },
      data: { isFeatured },
    });

    logger.info(`Bike ${id} featured status set to: ${isFeatured}`);
    revalidateBikeRoutes(updatedBike.slug, id);

    return {
      success: true,
      data: { isFeatured: updatedBike.isFeatured },
    };
  } catch (error) {
    logger.error("Error toggling featured status:", error);
    return {
      success: false,
      error: "Failed to update featured status.",
    };
  }
}

// =============================================================================
// 6. Get Admin Paginated Bikes
// =============================================================================

export async function getAdminBikes(params?: {
  query?: string;
  brand?: string;
  status?: string; // "available" | "sold" | "featured" | "all"
  page?: number;
}): Promise<{
  bikes: BikeWithImages[];
  total: number;
  totalPages: number;
  currentPage: number;
}> {
  await requireAdminAuth();

  const page = Math.max(1, params?.page || 1);
  const take = BIKES_PER_PAGE;
  const skip = (page - 1) * take;

  const where: Prisma.BikeWhereInput = {};

  if (params?.query) {
    const q = params.query.trim();
    if (q) {
      where.OR = [
        { brand: { contains: q, mode: "insensitive" } },
        { model: { contains: q, mode: "insensitive" } },
        { registrationNumber: { contains: q, mode: "insensitive" } },
        { colour: { contains: q, mode: "insensitive" } },
      ];
    }
  }

  if (params?.brand && params.brand !== "all") {
    where.brand = params.brand;
  }

  if (params?.status === "available") {
    where.isSold = false;
  } else if (params?.status === "sold") {
    where.isSold = true;
  } else if (params?.status === "featured") {
    where.isFeatured = true;
    where.isSold = false;
  }

  const [bikes, total] = await Promise.all([
    db.bike.findMany({
      where,
      include: {
        images: {
          orderBy: { order: "asc" },
        },
      },
      orderBy: { createdAt: "desc" },
      skip,
      take,
    }),
    db.bike.count({ where }),
  ]);

  return {
    bikes,
    total,
    totalPages: Math.ceil(total / take) || 1,
    currentPage: page,
  };
}

// =============================================================================
// 7. Get Public Paginated & Multi-Filtered Bikes
// =============================================================================

export interface PublicBikesQueryParams {
  query?: string;
  brands?: string[];
  minPrice?: number;
  maxPrice?: number;
  minEngineCC?: number;
  maxEngineCC?: number;
  condition?: string[];
  ownerNumber?: string[];
  fuelType?: string[];
  transmission?: string;
  availableOnly?: boolean;
  featuredOnly?: boolean;
  rcAvailableOnly?: boolean;
  sort?: "newest" | "price_asc" | "price_desc" | "year_desc" | "odometer_asc";
  page?: number;
  limit?: number;
}

function buildSearchConditions(rawQuery: string): Prisma.BikeWhereInput[] {
  const tokens = rawQuery
    .trim()
    .split(/\s+/)
    .filter((t) => t.length > 0)
    .slice(0, 6);

  return tokens.map((token) => {
    const ccMatch = token.match(/^(\d{2,4})(?:cc)?$/i);
    const numericVal = ccMatch ? parseInt(ccMatch[1], 10) : NaN;
    const isLikelyYear = !isNaN(numericVal) && numericVal >= 1990 && numericVal <= 2030 && !/cc$/i.test(token);
    const isLikelyCC = !isNaN(numericVal) && numericVal >= 50 && numericVal <= 2500 && !isLikelyYear;

    return {
      OR: [
        { brand: { contains: token, mode: "insensitive" } },
        { model: { contains: token, mode: "insensitive" } },
        { colour: { contains: token, mode: "insensitive" } },
        { description: { contains: token, mode: "insensitive" } },
        ...(isLikelyCC ? [{ engineCC: numericVal }] : []),
        ...(isLikelyYear ? [{ year: numericVal }] : []),
      ],
    };
  });
}

const getCachedBrandCounts = unstable_cache(
  async (): Promise<Record<string, number>> => {
    const allBrands = await db.bike.groupBy({
      by: ["brand"],
      where: { isSold: false },
      _count: { brand: true },
    });

    const brandCounts: Record<string, number> = {};
    allBrands.forEach((item) => {
      brandCounts[item.brand] = item._count.brand;
    });
    return brandCounts;
  },
  ["public-brand-counts"],
  { tags: ["bikes"], revalidate: 120 }
);

async function executePublicBikesQuery(params: PublicBikesQueryParams): Promise<{
  bikes: BikeWithImages[];
  total: number;
  totalPages: number;
  currentPage: number;
  brandCounts: Record<string, number>;
}> {
  const page = Math.max(1, Number.isFinite(params.page) ? (params.page as number) : 1);
  const take = params.limit || BIKES_PER_PAGE;
  const skip = (page - 1) * take;

  const where: Prisma.BikeWhereInput = {};
  const andConditions: Prisma.BikeWhereInput[] = [];

  if (params.availableOnly !== false) {
    where.isSold = false;
  }

  if (params.featuredOnly) {
    where.isFeatured = true;
    where.isSold = false;
  }

  if (params.rcAvailableOnly) {
    where.rcAvailable = true;
  }

  if (params.query && params.query.trim()) {
    andConditions.push(...buildSearchConditions(params.query));
  }

  if (params.brands && params.brands.length > 0) {
    where.brand = { in: params.brands };
  }

  if (params.minPrice !== undefined || params.maxPrice !== undefined) {
    where.price = {};
    if (params.minPrice !== undefined && params.minPrice > 0) {
      where.price.gte = params.minPrice;
    }
    if (params.maxPrice !== undefined && params.maxPrice > 0) {
      where.price.lte = params.maxPrice;
    }
  }

  if (params.minEngineCC !== undefined || params.maxEngineCC !== undefined) {
    where.engineCC = {};
    if (params.minEngineCC !== undefined && params.minEngineCC > 0) {
      where.engineCC.gte = params.minEngineCC;
    }
    if (params.maxEngineCC !== undefined && params.maxEngineCC > 0) {
      where.engineCC.lte = params.maxEngineCC;
    }
  }

  if (params.condition && params.condition.length > 0) {
    where.condition = { in: params.condition as Prisma.EnumBikeConditionFilter["in"] };
  }

  if (params.ownerNumber && params.ownerNumber.length > 0) {
    where.ownerNumber = { in: params.ownerNumber as Prisma.EnumOwnerNumberFilter["in"] };
  }

  if (params.fuelType && params.fuelType.length > 0) {
    where.fuelType = { in: params.fuelType as Prisma.EnumFuelTypeFilter["in"] };
  }

  if (params.transmission && params.transmission !== "all") {
    where.transmission = params.transmission as Prisma.EnumTransmissionFilter["equals"];
  }

  if (andConditions.length > 0) {
    where.AND = andConditions;
  }

  let orderBy: Prisma.BikeOrderByWithRelationInput = { createdAt: "desc" };
  if (params.sort === "price_asc") {
    orderBy = { price: "asc" };
  } else if (params.sort === "price_desc") {
    orderBy = { price: "desc" };
  } else if (params.sort === "year_desc") {
    orderBy = { year: "desc" };
  } else if (params.sort === "odometer_asc") {
    orderBy = { odometer: "asc" };
  }

  const [bikes, total, brandCounts] = await Promise.all([
    db.bike.findMany({
      where,
      include: {
        images: {
          orderBy: { order: "asc" },
          take: 1,
        },
      },
      orderBy,
      skip,
      take,
    }),
    db.bike.count({ where }),
    getCachedBrandCounts(),
  ]);

  return {
    bikes,
    total,
    totalPages: Math.ceil(total / take) || 1,
    currentPage: page,
    brandCounts,
  };
}

const getPublicBikesFromCache = unstable_cache(
  async (serializedParams: string) =>
    executePublicBikesQuery(JSON.parse(serializedParams) as PublicBikesQueryParams),
  ["public-bikes-list"],
  { tags: ["bikes"], revalidate: 60 }
);

function normalizePublicBikesParams(params?: PublicBikesQueryParams): string {
  const sortStrings = (arr?: string[]): string[] | undefined =>
    arr && arr.length > 0 ? [...arr].sort() : undefined;

  return JSON.stringify({
    query: params?.query?.trim().toLowerCase() || undefined,
    brands: sortStrings(params?.brands),
    minPrice: params?.minPrice,
    maxPrice: params?.maxPrice,
    minEngineCC: params?.minEngineCC,
    maxEngineCC: params?.maxEngineCC,
    condition: sortStrings(params?.condition),
    ownerNumber: sortStrings(params?.ownerNumber),
    fuelType: sortStrings(params?.fuelType),
    transmission: params?.transmission && params.transmission !== "all" ? params.transmission : undefined,
    availableOnly: params?.availableOnly !== false,
    featuredOnly: Boolean(params?.featuredOnly),
    rcAvailableOnly: Boolean(params?.rcAvailableOnly),
    sort: params?.sort || "newest",
    page: Math.max(1, Number.isFinite(params?.page) ? (params?.page as number) : 1),
    limit: params?.limit || BIKES_PER_PAGE,
  });
}

export async function getPublicBikes(params?: PublicBikesQueryParams): Promise<{
  bikes: BikeWithImages[];
  total: number;
  totalPages: number;
  currentPage: number;
  brandCounts: Record<string, number>;
}> {
  return getPublicBikesFromCache(normalizePublicBikesParams(params));
}

// =============================================================================
// 8. Get Single Public Bike By Slug with Similar Bike Recommendations
// =============================================================================

const getPublicBikeBySlugFromCache = unstable_cache(
  async (
    slug: string
  ): Promise<{
    bike: BikeWithImages | null;
    similarBikes: BikeWithImages[];
  }> => {
    const bike = await db.bike.findUnique({
      where: { slug },
      include: {
        images: {
          orderBy: { order: "asc" },
        },
      },
    });

    if (!bike) {
      return { bike: null, similarBikes: [] };
    }

    const similarBikes = await db.bike.findMany({
      where: {
        id: { not: bike.id },
        isSold: false,
        OR: [
          { brand: bike.brand },
          {
            price: {
              gte: Math.max(0, bike.price - 25000),
              lte: bike.price + 25000,
            },
          },
        ],
      },
      include: {
        images: {
          orderBy: { order: "asc" },
          take: 1,
        },
      },
      take: 3,
      orderBy: { createdAt: "desc" },
    });

    return { bike, similarBikes };
  },
  ["public-bike-by-slug"],
  { tags: ["bikes"], revalidate: 180 }
);

const fetchPublicBikeBySlugCached = cache(
  async (
    slug: string
  ): Promise<{
    bike: BikeWithImages | null;
    similarBikes: BikeWithImages[];
  }> => getPublicBikeBySlugFromCache(slug)
);

export async function getPublicBikeBySlug(slug: string): Promise<{
  bike: BikeWithImages | null;
  similarBikes: BikeWithImages[];
}> {
  return fetchPublicBikeBySlugCached(slug);
}

// =============================================================================
// 9. Get Homepage Data
// =============================================================================

const getHomepageDataFromCache = unstable_cache(
  async (): Promise<{
    featuredBikes: BikeWithImages[];
    latestArrivals: BikeWithImages[];
    totalAvailable: number;
    brandCounts: Record<string, number>;
  }> => {
    const [featuredBikes, latestArrivals, totalAvailable, brandCounts] =
      await Promise.all([
        db.bike.findMany({
          where: { isFeatured: true, isSold: false },
          take: 6,
          orderBy: { createdAt: "desc" },
          include: { images: { orderBy: { order: "asc" }, take: 1 } },
        }),
        db.bike.findMany({
          where: { isSold: false },
          take: 6,
          orderBy: { createdAt: "desc" },
          include: { images: { orderBy: { order: "asc" }, take: 1 } },
        }),
        db.bike.count({ where: { isSold: false } }),
        getCachedBrandCounts(),
      ]);

    return {
      featuredBikes,
      latestArrivals,
      totalAvailable,
      brandCounts,
    };
  },
  ["public-homepage-data"],
  { tags: ["bikes"], revalidate: 120 }
);

const fetchHomepageDataCached = cache(async () => getHomepageDataFromCache());

export async function getHomepageData(): Promise<{
  featuredBikes: BikeWithImages[];
  latestArrivals: BikeWithImages[];
  totalAvailable: number;
  brandCounts: Record<string, number>;
}> {
  return fetchHomepageDataCached();
}

// =============================================================================
// 10. Get Bikes By IDs (for Favourites & Compare localStorage sync)
// =============================================================================

export async function getBikesByIds(
  ids: string[]
): Promise<BikeWithImages[]> {
  if (!Array.isArray(ids) || ids.length === 0) {
    return [];
  }

  const sanitizedIds = Array.from(
    new Set(
      ids.filter((id) => typeof id === "string" && id.trim().length > 0)
    )
  ).slice(0, 24);

  if (sanitizedIds.length === 0) {
    return [];
  }

  const bikes = await db.bike.findMany({
    where: {
      id: { in: sanitizedIds },
    },
    include: {
      images: {
        orderBy: { order: "asc" },
        take: 1,
      },
    },
  });

  // Preserve the user's saved/selected order
  const byId = new Map(bikes.map((b) => [b.id, b]));
  return sanitizedIds
    .map((id) => byId.get(id))
    .filter((b): b is BikeWithImages => Boolean(b));
}

// =============================================================================
// 11. Admin Dashboard Analytics & Aggregations
// =============================================================================

export async function getAdminDashboardStats(): Promise<{
  totalBikes: number;
  availableBikes: number;
  soldBikes: number;
  featuredBikes: number;
  availableInventoryValue: number;
  soldRevenueValue: number;
  averageAvailablePrice: number;
  brandDistribution: { brand: string; count: number }[];
  recentBikes: BikeWithImages[];
}> {
  await requireAdminAuth();

  const [
    totalBikes,
    availableBikes,
    soldBikes,
    featuredBikes,
    availableAgg,
    soldAgg,
    brandGroups,
    recentBikes,
  ] = await Promise.all([
    db.bike.count(),
    db.bike.count({ where: { isSold: false } }),
    db.bike.count({ where: { isSold: true } }),
    db.bike.count({ where: { isFeatured: true, isSold: false } }),
    db.bike.aggregate({
      where: { isSold: false },
      _sum: { price: true },
      _avg: { price: true },
    }),
    db.bike.aggregate({
      where: { isSold: true },
      _sum: { price: true },
    }),
    db.bike.groupBy({
      by: ["brand"],
      where: { isSold: false },
      _count: { brand: true },
      orderBy: { _count: { brand: "desc" } },
      take: 6,
    }),
    db.bike.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { images: { take: 1, orderBy: { order: "asc" } } },
    }),
  ]);

  return {
    totalBikes,
    availableBikes,
    soldBikes,
    featuredBikes,
    availableInventoryValue: availableAgg._sum.price || 0,
    soldRevenueValue: soldAgg._sum.price || 0,
    averageAvailablePrice: Math.round(availableAgg._avg.price || 0),
    brandDistribution: brandGroups.map((g) => ({
      brand: g.brand,
      count: g._count.brand,
    })),
    recentBikes,
  };
}

