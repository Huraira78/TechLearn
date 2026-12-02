import type { MetadataRoute } from "next";
import { getProducts } from "@/data/products";
import { ROUTES } from "@/lib/constants";
import { siteUrl } from "@/lib/env";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  return [
    { url: `${siteUrl}${ROUTES.home}`, changeFrequency: "daily", priority: 1 },
    { url: `${siteUrl}${ROUTES.store}`, changeFrequency: "daily", priority: 0.9 },
    ...products.map((p) => ({
      url: `${siteUrl}${ROUTES.product(p.slug)}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}
