import type { MetadataRoute } from "next";

// Installable PWA. TODO: gift-box icons (192/512 + maskable) and a service worker.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "wish.",
    short_name: "wish.",
    description: "Create and share your perfect wishlist.",
    start_url: "/",
    display: "standalone",
    background_color: "#faf7f2",
    theme_color: "#faf7f2",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
