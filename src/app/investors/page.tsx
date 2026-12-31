import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { brand } from "@content/brand";
import { site } from "@content/site";
import { Button } from "@/components/ui/button";
import { Container, EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProductStatusBadge } from "@/components/ui/status-badge";
import { CorporatePageHero } from "@/features/corporate/components/page-hero";
import { InvestorInquiryForm } from "@/features/investors/components/inquiry-form";
import { getProducts } from "@/lib/content/products";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  path: "/investors",
  title: "Investors",
  description:
    "Corporate overview, product portfolio and investor inquiries for Sandas Continental Ltd.",
});

export default async function InvestorsPage() {
  const products = await getProducts();
  const registration = site.complianceBadges.find(
    (badge) => badge.id === "company-registration",
  );

  return (
    <article>
      <CorporatePageHero
        eyebrow="Investors / Corporate overview"
        title={
          <>
            Building with a{" "}
            <span className="italic text-primary">long view.</span>
          </>
        }
        description="An introduction to Sandas Continental Ltd, our product portfolio and the opportunity to begin a considered conversation."
        action={
          <Button asChild>
            <a href="#inquiry">
              Make an investor inquiry{" "}
              <ArrowRight aria-hidden="true" size={17} />
            </a>
          </Button>
        }
      />
      <section className="border-b border-border">
        <Container className="py-section">
          <EditorialGrid>
            <Eyebrow className="col-span-12 lg:col-span-4">
              Company / 01
            </Eyebrow>
            <div className="col-span-12 lg:col-span-8">
              <h2 className="font-serif text-section">
                A technology company for complex markets.
              </h2>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
                {brand.boilerplate}
              </p>
              <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
                Our approach combines product development with the ongoing work
                of operating information infrastructure. We focus on useful
                tools, responsible communication and an understanding of the
                markets they are intended to serve.
              </p>
              <Link
                href="/about"
                className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-primary hover:underline"
              >
                More about the company{" "}
                <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </div>
          </EditorialGrid>
        </Container>
      </section>
      <section className="border-b border-border bg-surface">
        <Container className="py-section">
          <SectionHeading
            eyebrow="Portfolio / 02"
            title={
              <>
                Products and ideas <span className="italic">taking shape.</span>
              </>
            }
            description="Portfolio entries are shown with their current status. Illustrative entries are examples, not announced offerings or investment opportunities."
          />
          {products.length > 0 ? (
            <div className="mt-12 grid gap-6 md:grid-cols-2">
              {products.map(({ data: product }) => (
                <article
                  key={product.slug}
                  className="flex flex-col border border-border bg-card p-7 sm:p-9"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <Eyebrow>{product.category}</Eyebrow>
                    <ProductStatusBadge status={product.status} />
                  </div>
                  <h3 className="mt-7 font-serif text-editorial">
                    {product.name}
                  </h3>
                  <p className="mt-3 text-sm text-primary">{product.tagline}</p>
                  <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
                    {product.shortDescription}
                  </p>
                  <Link
                    href={`/products/${product.slug}`}
                    className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-medium hover:text-primary"
                  >
                    View product <ArrowRight aria-hidden="true" size={16} />
                    <span className="sr-only"> {product.name}</span>
                  </Link>
                </article>
              ))}
            </div>
          ) : (
            <p className="mt-10 text-muted-foreground">
              Product information will appear here when available.
            </p>
          )}
          <p className="mt-8 text-sm text-muted-foreground">
            {site.flagship.name} is a product of {site.legalName}.
          </p>
        </Container>
      </section>
      <section className="border-b border-border">
        <Container className="py-section">
          <EditorialGrid>
            <Eyebrow className="col-span-12 lg:col-span-4">
              Ownership / 03
            </Eyebrow>
            <div className="col-span-12 lg:col-span-8">
              <h2 className="font-serif text-section">Corporate structure.</h2>
              {site.registration.companyType ? (
                <p className="mt-6 max-w-2xl leading-8 text-muted-foreground">
                  The supplied incorporation certificate describes{" "}
                  {site.legalName} as a{" "}
                  {site.registration.companyType.toLowerCase()}.
                  {registration?.status !== "verified" &&
                    " Independent registry verification is pending."}
                </p>
              ) : (
                <p className="mt-6 max-w-2xl leading-8 text-muted-foreground">
                  Corporate structure details can be requested directly from the
                  company.
                </p>
              )}
              <p className="mt-5 max-w-2xl leading-8 text-muted-foreground">
                Shareholder details and confidential financial information are
                not published here. Please contact the company for appropriate
                corporate inquiries.
              </p>
            </div>
          </EditorialGrid>
        </Container>
      </section>
      <section id="inquiry" className="bg-surface">
        <Container className="py-section">
          <EditorialGrid>
            <div className="col-span-12 lg:col-span-4">
              <Eyebrow>Investor inquiry / 04</Eyebrow>
              <h2 className="mt-6 font-serif text-section">
                Start a conversation.
              </h2>
              <p className="mt-5 max-w-sm leading-7 text-muted-foreground">
                Introduce yourself and the nature of your interest. Your inquiry
                will be sent to our corporate email address.
              </p>
              <a
                href={`mailto:${site.contact.email}?subject=Investor%20Inquiry`}
                className="mt-5 inline-block break-all text-sm text-primary hover:underline"
              >
                {site.contact.email}
              </a>
            </div>
            <div className="col-span-12 border border-border bg-card p-6 sm:p-9 lg:col-span-8">
              <InvestorInquiryForm contactEmail={site.contact.email} />
            </div>
          </EditorialGrid>
        </Container>
      </section>
    </article>
  );
}
