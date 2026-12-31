import type { MetadataRoute } from "next";

import { canonicalUrl } from "@/lib/seo";
import { navigationItems, supportingNavigationItems } from "@/lib/navigation";

interface SitemapContent {
  products: readonly { data: { slug: string } }[];
  insights: readonly { data: { slug: string } }[];
  press: readonly { data: { slug: string } }[];
}

export function buildSitemap({
  products,
  insights,
  press,
}: SitemapContent): MetadataRoute.Sitemap {
  return [
    ...navigationItems.map(({ href }) => ({ url: canonicalUrl(href) })),
    ...supportingNavigationItems.map(({ href }) => ({
      url: canonicalUrl(href),
    })),
    ...products.map(({ data }) => ({
      url: canonicalUrl(`/products/${data.slug}`),
    })),
    ...insights.map(({ data }) => ({
      url: canonicalUrl(`/insights/${data.slug}`),
    })),
    ...press.map(({ data }) => ({ url: canonicalUrl(`/press/${data.slug}`) })),
  ];
}
