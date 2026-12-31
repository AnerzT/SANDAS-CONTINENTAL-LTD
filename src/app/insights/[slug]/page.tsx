import { notFound } from "next/navigation";

import { ContentPage } from "@/components/content/content-page";
import { getInsightBySlug, getInsights } from "@/lib/content/editorial";
import { createMetadata } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getInsights()).map(({ data }) => ({ slug: data.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = await getInsightBySlug(slug);
  if (!insight) notFound();
  return createMetadata({
    path: `/insights/${insight.data.slug}`,
    title: insight.data.title,
    description: insight.data.excerpt,
  });
}

export default async function InsightPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const insight = await getInsightBySlug(slug);
  if (!insight) notFound();
  return (
    <ContentPage
      eyebrow="Insights"
      title={insight.data.title}
      description={insight.data.excerpt}
      body={insight.body}
    />
  );
}
