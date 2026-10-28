import type { MetadataRoute } from "next";

// Share links are unlisted; keep them (and the private app) out of search.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/$", disallow: "/" } };
}
