import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { brand } from "@content/brand";
import { founder } from "@content/founder";
import { site, type ComplianceBadge } from "@content/site";
import { Button } from "@/components/ui/button";
import { Container, EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import type { Insight } from "@/lib/content/schemas";

const focusAreas = [
  {
    title: "Energy and fuel markets",
    description:
      "Petroleum product supply and information for the people navigating Nigeria's energy economy.",
  },
  {
    title: "Industrial operations",
    description:
      "A practical focus on the energy and operational needs of businesses, facilities and fleets.",
  },
  {
    title: "Digital and cybersecurity",
    description:
      "Developing digital and security capabilities with industrial systems and their users in mind.",
  },
];

export function PositioningStrip() {
  return (
    <section
      aria-label="Our position"
      className="border-y border-white/10 bg-surface"
    >
      <Container className="py-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <Eyebrow>Energy / Technology / Industry</Eyebrow>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground">
            Connecting an understanding of energy supply with a commitment to
            useful information and practical technology.
          </p>
        </div>
      </Container>
    </section>
  );
}

export function ComplianceBadges({ badges }: { badges: ComplianceBadge[] }) {
  return (
    <div className="mt-5 grid gap-4 sm:grid-cols-2">
      {badges.map((badge) => (
        <div key={badge.id} className="border border-border bg-background p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-sm font-medium">{badge.label}</h3>
            <span className="border border-border px-2 py-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              {badge.status}
            </span>
          </div>
          <p className="mt-3 text-sm leading-6 text-muted-foreground">
            {badge.description}
          </p>
          {badge.status === "verified" && (
            <a
              href={badge.evidenceUrl}
              className="mt-3 inline-flex items-center gap-1 text-sm text-primary"
            >
              View evidence <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          )}
        </div>
      ))}
    </div>
  );
}

export function CompanySections() {
  return (
    <>
      <section className="border-b border-white/10">
        <Container className="py-section">
          <EditorialGrid>
            <div className="col-span-12 lg:col-span-4">
              <Eyebrow>Our perspective / 03</Eyebrow>
            </div>
            <div className="col-span-12 lg:col-span-8">
              <h2 className="max-w-2xl font-serif text-section">
                A company shaped by <span className="italic">purpose.</span>
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">
                {brand.mission}
              </p>
              <div className="mt-10 border-l-2 border-primary/50 pl-6">
                <Eyebrow>The founder</Eyebrow>
                {founder.name && (
                  <p className="mt-3 font-serif text-2xl">{founder.name}</p>
                )}
                {founder.title && (
                  <p className="mt-1 text-sm text-muted-foreground">
                    {founder.title}
                  </p>
                )}
                <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
                  {founder.shortBio}
                </p>
                <Link
                  href="/founder"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-medium hover:text-primary"
                >
                  Discover the founder&apos;s story{" "}
                  <ArrowRight aria-hidden="true" size={16} />
                </Link>
              </div>
            </div>
          </EditorialGrid>
        </Container>
      </section>

      <section className="border-b border-white/10 bg-surface">
        <Container className="py-section">
          <SectionHeading
            eyebrow="How we work / 04"
            title={
              <>
                Principles over <span className="italic">promises.</span>
              </>
            }
            description="The standards that guide our decisions, relationships and approach to building for the long term."
          />
          <div className="mt-14 grid gap-px border border-border bg-border md:grid-cols-2">
            {brand.values.map((value, index) => (
              <article key={value.name} className="bg-surface p-7 sm:p-9">
                <span className="text-xs tracking-widest text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-7 font-serif text-editorial">{value.name}</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
          <div className="mt-12 border-t border-white/10 pt-8">
            <Eyebrow>Corporate information</Eyebrow>
            <ComplianceBadges badges={site.complianceBadges} />
          </div>
        </Container>
      </section>

      <section className="border-b border-white/10">
        <Container className="py-section">
          <SectionHeading
            eyebrow="Where we focus / 05"
            title={
              <>
                Working across connected <span className="italic">fields.</span>
              </>
            }
            description="Our focus spans the physical and digital systems that help industrial markets operate."
          />
          <div className="mt-14 grid gap-8 md:grid-cols-3">
            {focusAreas.map((area, index) => (
              <article
                key={area.title}
                className="border-t border-primary/50 pt-6"
              >
                <span className="text-xs tracking-widest text-muted-foreground">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-6 font-serif text-editorial">{area.title}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {area.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}

export function InsightsSection({ insights }: { insights: Insight[] }) {
  if (!insights.length) return null;
  const recent = [...insights]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .slice(0, 3);

  return (
    <section className="border-b border-white/10 bg-surface">
      <Container className="py-section">
        <SectionHeading
          eyebrow="Insights"
          title={
            <>
              Ideas for a changing <span className="italic">market.</span>
            </>
          }
          description="Perspectives on the markets, technology and questions shaping our work."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {recent.map((insight) => (
            <article
              key={insight.slug}
              className="border-t border-primary/50 pt-6"
            >
              <time
                dateTime={insight.publishedAt}
                className="text-xs text-muted-foreground"
              >
                {new Intl.DateTimeFormat("en-GB", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                  timeZone: "UTC",
                }).format(new Date(insight.publishedAt))}
              </time>
              <h3 className="mt-5 font-serif text-editorial">
                <Link
                  href={`/insights/${insight.slug}`}
                  className="hover:text-primary"
                >
                  {insight.title}
                </Link>
              </h3>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">
                {insight.excerpt}
              </p>
              <Link
                href={`/insights/${insight.slug}`}
                className="mt-5 inline-flex items-center gap-2 text-sm font-medium hover:text-primary"
              >
                Read insight <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function PartnershipSection() {
  return (
    <section id="contact" className="scroll-mt-8">
      <Container className="py-section">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <Eyebrow className="mb-5">
              Partnerships / Start a conversation
            </Eyebrow>
            <h2 className="font-serif text-section">
              Better work begins with{" "}
              <span className="italic">a conversation.</span>
            </h2>
            <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
              Whether you are exploring an energy requirement, a technology
              opportunity or a potential partnership, we would like to hear what
              matters to you.
            </p>
          </div>
          <Button asChild variant="outline" className="shrink-0">
            <Link href="/contact">
              Contact our team <ArrowUpRight aria-hidden="true" size={17} />
            </Link>
          </Button>
        </div>
      </Container>
    </section>
  );
}
