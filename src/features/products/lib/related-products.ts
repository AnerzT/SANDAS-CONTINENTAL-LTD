import type { Product } from "@/lib/content/schemas";

export function relatedProducts(product: Product, products: Product[]) {
  return products
    .filter((item) => item.slug !== product.slug)
    .sort(
      (a, b) =>
        Number(b.category === product.category) -
          Number(a.category === product.category) ||
        Number(b.featured) - Number(a.featured) ||
        a.slug.localeCompare(b.slug),
    )
    .slice(0, 3);
}
