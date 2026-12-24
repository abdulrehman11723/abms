import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    // The sitemap needs a full address, so it is listed once the live address is set.
    sitemap: site.url ? `${site.url}/sitemap.xml` : undefined,
  };
}
