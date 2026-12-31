import { notFound } from "next/navigation";

import { site } from "@content/site";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { navigationItems, supportingNavigationItems } from "@/lib/navigation";
import { createMetadata } from "@/lib/seo";

export const dynamicParams = false;

const placeholderItems = [
  ...navigationItems,
  ...supportingNavigationItems,
].filter(
  (item) =>
    item.href !== "/" &&
    item.href !== "/about" &&
    item.href !== "/products" &&
    item.href !== "/founder" &&
    item.href !== "/life" &&
    item.href !== "/impact" &&
    item.href !== "/investors" &&
    item.href !== "/contact",
);

export function generateStaticParams() {
  return placeholderItems.map((item) => ({ section: item.href.slice(1) }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const item = placeholderItems.find((entry) => entry.href === `/${section}`);
  if (!item) notFound();
  return createMetadata({ path: item.href, title: item.label });
}

export default async function SectionPage({
  params,
}: {
  params: Promise<{ section: string }>;
}) {
  const { section } = await params;
  const item = placeholderItems.find((entry) => entry.href === `/${section}`);
  if (!item) notFound();

  return (
    <Container className="min-h-[45vh] py-section-large">
      <Eyebrow className="mb-6">{site.displayName}</Eyebrow>
      <h1 className="font-serif text-display">{item.label}</h1>
      <p className="mt-6 max-w-xl leading-7 text-muted-foreground">
        This page is being prepared. Please contact us for more information.
      </p>
    </Container>
  );
}
