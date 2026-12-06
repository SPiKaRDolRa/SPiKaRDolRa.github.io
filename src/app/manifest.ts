import type { MetadataRoute } from "next";

// Written to /manifest.webmanifest at build time (static export).
// Gives Android and installable-app contexts the SPiKaR mark; browsers' tabs use icon.svg / favicon.ico.
export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SPiKaR — Thanaphant Phetcharat",
    short_name: "SPiKaR",
    description: "Full stack developer building web, mobile and backend systems.",
    start_url: "/",
    display: "browser",
    background_color: "#f3f3f1",
    theme_color: "#0d0d0c",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
