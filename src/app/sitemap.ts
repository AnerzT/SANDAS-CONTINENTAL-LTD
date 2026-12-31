import type { MetadataRoute } from "next";

import { getInsights, getPressReleases } from "@/lib/content/editorial";
import { getProducts } from "@/lib/content/products";
import { buildSitemap } from "@/lib/sitemap";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, insights, press] = await Promise.all([
    getProducts(),
    getInsights(),
    getPressReleases(),
  ]);
  return buildSitemap({ products, insights, press });
}
