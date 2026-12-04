import type { ReactNode } from "react";
import { RootDocument } from "@/components/RootDocument";
import { pageMetadata } from "@/lib/metadata";
import "../../globals.css";

export const metadata = pageMetadata("th");

// Separate root layout so the Thai page is served with <html lang="th">.
export default function ThaiLayout({ children }: { children: ReactNode }) {
  return <RootDocument lang="th">{children}</RootDocument>;
}
