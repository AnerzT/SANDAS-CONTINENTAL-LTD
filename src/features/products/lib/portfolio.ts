import type { Product } from "@/lib/content/schemas";

export type PortfolioStatus = Product["status"] | "";

export function portfolioOptions(products: Product[]) {
  return {
    categories: [...new Set(products.map((product) => product.category))].sort(
      (a, b) => a.localeCompare(b),
    ),
    statuses: [...new Set(products.map((product) => product.status))].sort(),
  };
}

export function filterProducts(
  products: Product[],
  category: string,
  status: PortfolioStatus,
) {
  return products.filter(
    (product) =>
      (!category || product.category === category) &&
      (!status || product.status === status),
  );
}
