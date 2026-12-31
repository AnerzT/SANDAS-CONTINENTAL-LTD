import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { CorporatePageHero } from "@/features/corporate/components/page-hero";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  path: "/impact",
  title: "Impact",
  description:
    "How Sandas Continental Ltd aims to contribute to digital infrastructure, market transparency and technology development.",
});

const focusAreas = [
  {
    title: "Digital infrastructure",
    description:
      "Reliable information infrastructure can make essential market context easier to find and use. Our role is to develop products and systems that approach that need with care, clear provenance and attention to long-term operation.",
  },
  {
    title: "Market transparency",
    description:
      "Access to understandable, well-presented information can help participants ask better questions and make more informed decisions. We aim to make the sources and limits of information clear rather than suggest certainty where it does not exist.",
  },
  {
    title: "Energy information",
    description:
      "Nigeria's downstream energy markets involve many facilities, benchmarks and participants. FuelIQ NG is being developed to bring relevant intelligence and discovery into a more accessible experience; it is not yet live.",
  },
  {
    title: "Technology development",
    description:
      "Building for local market contexts can turn complex requirements into practical tools. We aim to learn from real needs, develop responsibly and improve our products as information and feedback become available.",
  },
] as const;

export default function ImpactPage() {
  return (
    <article>
      <CorporatePageHero
        eyebrow="Impact / Our potential contribution"
        title={
          <>
            Better information,{" "}
            <span className="italic text-primary">better possibilities.</span>
          </>
        }
        description="Our ambition is to contribute practical digital tools and information infrastructure to the markets and communities that rely on them."
      />
      <section className="border-b border-border">
        <Container className="py-section">
          <SectionHeading
            eyebrow="Our approach / 01"
            title={
              <>
                Start with a useful{" "}
                <span className="italic">contribution.</span>
              </>
            }
            description="Impact begins with understanding a real information problem and building responsibly around it. The areas below describe our intended contribution, not measured outcomes."
          />
          <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
            {focusAreas.map((area, index) => (
              <div key={area.title} className="bg-card p-7 sm:p-10">
                <span className="text-xs tracking-widest text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-8 font-serif text-editorial">{area.title}</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="bg-surface">
        <Container className="py-section">
          <Eyebrow>Responsible progress / 02</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-serif text-section">
            Clarity matters, including about what remains to be done.
          </h2>
          <p className="mt-6 max-w-2xl leading-8 text-muted-foreground">
            We do not treat intentions as evidence of outcomes. As our products
            develop, our responsibility is to communicate their status honestly,
            identify limitations and share substantiated information when it is
            available.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild>
              <Link href="/products">
                Explore our products <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </Container>
      </section>
    </article>
  );
}
