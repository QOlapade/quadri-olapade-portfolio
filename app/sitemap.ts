import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";
import { generateStaticParams } from "./work/[slug]/page";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/`, changeFrequency: "monthly", priority: 1 },
    ...generateStaticParams().map(({ slug }) => ({ url: `${siteUrl}/work/${slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
  ];
}
