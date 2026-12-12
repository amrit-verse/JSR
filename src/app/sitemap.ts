import type { MetadataRoute } from "next";
import { db } from "@/lib/db";
import { getOptimizedCloudinaryUrl } from "@/lib/cloudinary-utils";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL || "https://jsrbikepoint.com";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Indexable static public routes (utility pages like /compare & /favourites are excluded)
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: APP_URL,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 1.0,
    },
    {
      url: `${APP_URL}/bikes`,
      lastModified: new Date(),
      changeFrequency: "daily",
      priority: 0.9,
    },
    {
      url: `${APP_URL}/about`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${APP_URL}/contact`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${APP_URL}/privacy-policy`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
    {
      url: `${APP_URL}/terms`,
      lastModified: new Date(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];

  // Dynamic public available bike detail routes with images for Google Images SEO
  try {
    const bikes = await db.bike.findMany({
      where: {
        isSold: false,
      },
      select: {
        slug: true,
        updatedAt: true,
        images: {
          orderBy: { order: "asc" },
          select: { url: true },
        },
      },
    });

    const bikeRoutes: MetadataRoute.Sitemap = bikes.map((bike) => ({
      url: `${APP_URL}/bikes/${bike.slug}`,
      lastModified: bike.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
      ...(bike.images.length > 0 && {
        images: bike.images.map((img) =>
          getOptimizedCloudinaryUrl(img.url, {
            width: 1200,
            format: "jpg",
            quality: "auto",
          })
        ),
      }),
    }));

    return [...staticRoutes, ...bikeRoutes];
  } catch (error) {
    console.error("Failed to generate bike routes for sitemap:", error);
    return staticRoutes;
  }
}
