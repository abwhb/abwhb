import type { MetadataRoute } from "next";
import { SEO } from "@/lib/site";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SEO.siteName,
    short_name: "Abdul",
    description: SEO.description,
    start_url: "/",
    display: "standalone",
    background_color: "#2e2823",
    theme_color: "#2e2823",
    icons: [
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
