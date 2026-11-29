import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      other: {
        "Content-Signal": "search=yes, ai-train=no, ai-input=yes",
      },
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
