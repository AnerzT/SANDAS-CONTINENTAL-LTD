import { notFound } from "next/navigation";

import { SafeMdx } from "@/components/content/safe-mdx";
import { ProductDetail } from "@/features/products/components/product-detail";
import { relatedProducts } from "@/features/products/lib/related-products";
import { getProducts } from "@/lib/content/products";
import {
  createMetadata,
  faqPageJsonLd,
  productJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getProducts()).map(({ data }) => ({ slug: data.slug }));
}

async function loadProduct(slug: string) {
  const products = await getProducts();
  const product = products.find((entry) => entry.data.slug === slug);
  if (!product) notFound();
  return { product, products: products.map(({ data }) => data) };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { product } = await loadProduct(slug);
  const { data } = product;
  return createMetadata({
    path: `/products/${data.slug}`,
    title: data.name,
    description: data.shortDescription,
    ...(data.heroImage && {
      image: { src: data.heroImage, alt: `${data.name} product image` },
    }),
  });
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { product, products } = await loadProduct(slug);
  const faqData = faqPageJsonLd(product.data.faq);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: serializeJsonLd(productJsonLd(product.data)),
        }}
      />
      {faqData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(faqData) }}
        />
      )}
      <ProductDetail
        product={product.data}
        related={relatedProducts(product.data, products)}
        body={<SafeMdx body={product.body} />}
      />
    </>
  );
}
