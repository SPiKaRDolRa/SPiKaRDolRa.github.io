import type { ReactNode } from "react";
import { RootDocument } from "@/components/RootDocument";
import { pageMetadata, siteViewport } from "@/lib/metadata";
import "../globals.css";

export const metadata = pageMetadata("en");
export const viewport = siteViewport;

export default function EnglishLayout({ children }: { children: ReactNode }) {
  return <RootDocument lang="en">{children}</RootDocument>;
}
