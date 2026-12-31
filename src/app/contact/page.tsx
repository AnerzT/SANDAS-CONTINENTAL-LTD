import { ArrowUpRight } from "lucide-react";

import { site } from "@content/site";
import { Container, EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ProductStatusBadge } from "@/components/ui/status-badge";
import { ContactForm } from "@/features/contact/components/contact-form";
import { CorporatePageHero } from "@/features/corporate/components/page-hero";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  path: "/contact",
  title: "Contact",
  description:
    "Contact Sandas Continental Ltd for corporate matters or reach FuelIQ NG through its dedicated product channels.",
});

export default function ContactPage() {
  return (
    <article>
      <CorporatePageHero
        eyebrow="Contact / The right conversation"
        title={
          <>
            We are here to <span className="italic text-primary">listen.</span>
          </>
        }
        description="Choose the right team for your inquiry: Sandas Continental Ltd for corporate matters, or FuelIQ NG for product support."
      />
      <section className="border-b border-border">
        <Container className="py-section">
          <EditorialGrid>
            <div className="col-span-12 lg:col-span-4">
              <Eyebrow>Corporate &amp; Legal / 01</Eyebrow>
              <h2 className="mt-6 font-serif text-section">
                Sandas Continental Ltd.
              </h2>
              <p className="mt-5 max-w-sm leading-7 text-muted-foreground">
                For partnerships, corporate press, careers, legal, regulatory,
                investors, ownership, compliance and corporate data requests.
              </p>
              <address className="mt-7 space-y-3 break-words text-sm not-italic">
                <p>
                  <a
                    className="text-primary hover:underline"
                    href={`mailto:${site.contact.email}`}
                  >
                    {site.contact.email}
                  </a>
                </p>
                <p>
                  <a
                    className="hover:text-primary"
                    href={`tel:${site.contact.phone}`}
                  >
                    {site.contact.phone}
                  </a>
                </p>
              </address>
            </div>
            <div className="col-span-12 border border-border bg-card p-6 sm:p-9 lg:col-span-8">
              <h3 className="font-serif text-editorial">
                Send a corporate inquiry.
              </h3>
              <div className="mt-7">
                <ContactForm email={site.contact.email} />
              </div>
            </div>
          </EditorialGrid>
        </Container>
      </section>
      <section
        id="fueliq-support"
        className="border-b border-border bg-surface"
      >
        <Container className="py-section">
          <EditorialGrid>
            <div className="col-span-12 lg:col-span-4">
              <Eyebrow>Product support / 02</Eyebrow>
              <h2 className="mt-6 font-serif text-section">
                FuelIQ NG Support.
              </h2>
              <div className="mt-5">
                <ProductStatusBadge status={site.flagship.status} />
              </div>
            </div>
            <div className="col-span-12 border border-primary/30 bg-background p-7 sm:p-10 lg:col-span-8">
              <p className="max-w-2xl text-lg leading-8 text-foreground">
                For account, billing, bug, feature and product data support, use
                FuelIQ NG&apos;s channels rather than the corporate and legal
                form.
              </p>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground">
                {site.flagship.status === "live"
                  ? "Use these dedicated contacts for product-related inquiries."
                  : "FuelIQ NG is not yet live. These dedicated contacts are provided for product-related inquiries as the service develops."}
              </p>
              <address className="mt-8 grid gap-6 border-t border-border pt-7 not-italic sm:grid-cols-2">
                {(
                  [
                    ["Support", site.flagship.contact.support],
                    ["Sales", site.flagship.contact.sales],
                    ["FuelIQ NG press", site.flagship.contact.press],
                  ] as const
                ).map(([label, address]) => (
                  <div key={label}>
                    <p className="text-xs uppercase tracking-wider text-muted-foreground">
                      {label}
                    </p>
                    <a
                      className="mt-2 inline-block break-all text-sm text-primary hover:underline"
                      href={`mailto:${address}`}
                    >
                      {address}
                    </a>
                  </div>
                ))}
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Phone
                  </p>
                  <a
                    className="mt-2 inline-block text-sm hover:text-primary"
                    href={`tel:${site.contact.phone}`}
                  >
                    {site.contact.phone}
                  </a>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wider text-muted-foreground">
                    Website
                  </p>
                  <a
                    className="mt-2 inline-flex items-center gap-1 text-sm text-primary hover:underline"
                    href={site.flagship.website}
                  >
                    {site.flagship.website}{" "}
                    <ArrowUpRight aria-hidden="true" size={15} />
                  </a>
                </div>
              </address>
            </div>
          </EditorialGrid>
        </Container>
      </section>
    </article>
  );
}
