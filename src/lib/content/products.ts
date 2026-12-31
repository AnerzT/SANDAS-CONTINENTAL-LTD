import "server-only";

import path from "node:path";

import { findMdxBySlug, readMdxCollection } from "./mdx";
import { productSchema } from "./schemas";

const productsDirectory = path.join(process.cwd(), "content", "products");

export async function getProducts() {
  const products = await readMdxCollection(productsDirectory, productSchema);
  return products.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      a.data.slug.localeCompare(b.data.slug),
  );
}

export async function getProductBySlug(slug: string) {
  return findMdxBySlug(productsDirectory, productSchema, slug);
}
