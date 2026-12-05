import type { ReactNode } from "react";
import { RootDocument } from "@/components/RootDocument";
import { pageMetadata, siteViewport } from "@/lib/metadata";
import "../../globals.css";

export const metadata = pageMetadata("th");
export const viewport = siteViewport;

// Separate root layout so the Thai page is served with <html lang="th">.
export default function ThaiLayout({ children }: { children: ReactNode }) {
  return <RootDocument lang="th">{children}</RootDocument>;
}
