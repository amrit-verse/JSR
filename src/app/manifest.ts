import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Jai Shree Ram Bike Point",
    short_name: "JSR Bikes",
    description:
      "Verified second-hand motorcycles and scooters at No-04, Imamganj Naka, Sipahpur, Muzaffarpur, Bihar.",
    start_url: "/",
    display: "standalone",
    background_color: "#fdfcfa",
    theme_color: "#f97316",
    orientation: "any",
    categories: ["automotive", "shopping"],
    icons: [
      {
        src: "/icon",
        sizes: "32x32",
        type: "image/png",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
