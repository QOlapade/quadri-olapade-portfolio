import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { siteUrl } from "@/lib/site";
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-display" });
const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
export const metadata: Metadata = {
  title: "Quadri Olapade | The Systems Builder",
  description: "I design, architect and build intelligent technology systems that solve real-world problems.",
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: { title: "Quadri Olapade | The Systems Builder", description: "From complex problems to intelligent systems.", type: "website", url: "/", siteName: "Quadri Olapade" },
  twitter: { card: "summary_large_image", title: "Quadri Olapade | The Systems Builder", description: "From complex problems to intelligent systems." }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body className={`${space.variable} ${inter.variable}`}>{children}</body></html>;
}