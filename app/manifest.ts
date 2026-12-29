import type { MetadataRoute } from "next";
import { SEO_ENTITY } from "@/lib/seo";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: SEO_ENTITY.defaultTitle,
    short_name: SEO_ENTITY.shortName,
    description: SEO_ENTITY.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#fafaf4",
    theme_color: "#fa500f",
    icons: [
      {
        src: "/assets/icons/pixel-f-favicon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
