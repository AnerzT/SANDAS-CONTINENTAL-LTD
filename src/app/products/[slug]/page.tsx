import { notFound } from "next/navigation";

import { ContentPage } from "@/components/content/content-page";
import { StatusBadge } from "@/components/ui/status-badge";
import { getProductBySlug, getProducts } from "@/lib/content/products";
import { createMetadata } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProducts()).map(({ data }) => ({ slug: data.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  return createMetadata({
    path: `/products/${product.data.slug}`,
    title: product.data.name,
    description: product.data.shortDescription,
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();
  const badgeStatus = {
    live: "available",
    in_development: "in-development",
    coming_soon: "coming-soon",
  } as const;
  return (
    <ContentPage
      eyebrow={product.data.category}
      title={product.data.name}
      description={product.data.shortDescription}
      body={product.body}
      badge={<StatusBadge status={badgeStatus[product.data.status]} />}
    />
  );
}
