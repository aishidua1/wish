import type { MetadataRoute } from "next";

// F11: installable PWA. TODO: gift-box icons (192/512 + maskable) and a service
// worker; F12 adds `share_target` so the phone share sheet can add wishes.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Wishlist",
    short_name: "Wishlist",
    description: "One wish list for life. Share it for any occasion.",
    start_url: "/home",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#ffffff",
    icons: [{ src: "/favicon.ico", sizes: "any", type: "image/x-icon" }],
  };
}
