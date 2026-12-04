import { Inter_Tight, Sarabun } from "next/font/google";

// Editorial Latin face: set at medium weight with tight tracking for display type.
export const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

// Formal, looped Thai (same family as the Thai CV).
export const sarabun = Sarabun({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sarabun",
  display: "swap",
});
