import { notFound } from "next/navigation";

import { ContentPage } from "@/components/content/content-page";
import {
  getPressReleaseBySlug,
  getPressReleases,
} from "@/lib/content/editorial";
import { createMetadata } from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getPressReleases()).map(({ data }) => ({ slug: data.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const release = await getPressReleaseBySlug(slug);
  if (!release) notFound();
  return createMetadata({
    path: `/press/${release.data.slug}`,
    title: release.data.title,
    description: release.data.summary,
  });
}

export default async function PressPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const release = await getPressReleaseBySlug(slug);
  if (!release) notFound();
  return (
    <ContentPage
      eyebrow="Press"
      title={release.data.title}
      description={release.data.summary}
      body={release.body}
    />
  );
}
