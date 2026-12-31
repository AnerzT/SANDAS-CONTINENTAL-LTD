import { site } from "@content/site";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ProductPortfolio } from "@/features/products/components/product-portfolio";
import { getProducts } from "@/lib/content/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  path: "/products",
  title: "Products",
  description:
    "Explore the products and ideas being developed by Sandas Continental Ltd for the markets we serve.",
});

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <>
      <section className="border-b border-white/10 bg-surface">
        <Container className="py-section-large">
          <Eyebrow>Our portfolio / Products &amp; ideas</Eyebrow>
          <h1 className="mt-8 max-w-4xl font-serif text-display">
            Useful ideas for{" "}
            <span className="italic text-primary">complex markets.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-muted-foreground">
            We develop products that bring information, discovery and practical
            technology closer to the people navigating demanding markets.
            Explore what is taking shape across our portfolio.
          </p>
        </Container>
      </section>
      <ProductPortfolio products={products.map(({ data }) => data)} />
      <Container className="border-t border-white/10 py-8">
        <p className="text-sm leading-7 text-muted-foreground">
          {site.flagship.name} is a product of {site.legalName}.
        </p>
      </Container>
    </>
  );
}
