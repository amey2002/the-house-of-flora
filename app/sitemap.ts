import type { MetadataRoute } from "next";
import { getAllProductSlugs } from "@/lib/queries/public";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllProductSlugs();
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://the-house-of-flora.vercel.app";
  return [
    "",
    "/shop",
    "/offers",
    "/gallery",
    "/about",
    "/contact",
    "/saved",
    ...slugs.map((slug) => `/product/${slug}`),
  ].map((path) => ({ url: `${base}${path}`, changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.7 }));
}
