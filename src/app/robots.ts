import type { MetadataRoute } from "next";

// Share links are unlisted; keep them out of search.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/$", disallow: "/" } };
}
