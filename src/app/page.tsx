import { HomeHero } from "@/features/home/components/hero";
import {
  CompanySections,
  InsightsSection,
  PartnershipSection,
  PositioningStrip,
} from "@/features/home/components/company-sections";
import {
  FlagshipSection,
  ProductsSection,
} from "@/features/home/components/product-sections";
import { MarketPulse } from "@/features/market-pulse/components/market-pulse";
import { site } from "@content/site";
import { getInsights } from "@/lib/content/editorial";
import { getProducts } from "@/lib/content/products";

export default async function Home() {
  const [products, insights] = await Promise.all([
    getProducts(),
    getInsights(),
  ]);
  const flagship = products.find(
    ({ data }) => data.slug === site.flagship.slug,
  );

  if (!flagship) {
    throw new Error(`Flagship product "${site.flagship.slug}" was not found.`);
  }

  return (
    <>
      <HomeHero />
      <PositioningStrip />
      <MarketPulse />
      <ProductsSection products={products.map(({ data }) => data)} />
      <FlagshipSection product={flagship.data} />
      <CompanySections />
      <InsightsSection insights={insights.map(({ data }) => data)} />
      <PartnershipSection />
    </>
  );
}
