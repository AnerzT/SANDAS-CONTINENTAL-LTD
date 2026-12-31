import { ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container, EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { getVerifiedRc, getVerifiedTin } from "@/lib/company";
import type {
  Brand,
  Founder,
  Site,
  TeamMember,
  TimelineEntry,
} from "@/lib/content/schemas";

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

export function AboutContent({
  site,
  brand,
  founder,
  timeline,
  team,
}: {
  site: Site;
  brand: Brand;
  founder: Founder;
  timeline: TimelineEntry[];
  team: TeamMember[];
}) {
  const registration = site.complianceBadges.find(
    (badge) => badge.id === "company-registration",
  );
  const rc = getVerifiedRc(site.registration.rc, site.complianceBadges);
  const tin = getVerifiedTin(site.registration.tin, site.complianceBadges);

  return (
    <article>
      <header className="relative overflow-hidden border-b border-white/10 bg-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(79,193,148,0.2)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_left,black,transparent)]"
        />
        <Container className="relative py-section-large">
          <Eyebrow>About / {site.legalName}</Eyebrow>
          <h1 className="mt-8 max-w-5xl font-serif text-display">
            Building with clarity, for{" "}
            <span className="italic text-primary">complex markets.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-lg leading-8 text-muted-foreground">
            {site.legalName} builds technology products and information
            infrastructure for complex markets.
          </p>
        </Container>
      </header>

      <section className="border-b border-white/10">
        <Container className="py-section">
          <EditorialGrid>
            <Eyebrow className="col-span-12 lg:col-span-4">
              Our purpose / 01
            </Eyebrow>
            <div className="col-span-12 space-y-12 lg:col-span-8">
              <div>
                <h2 className="font-serif text-section">Our mission.</h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                  {brand.mission}
                </p>
              </div>
              <div className="border-t border-border pt-10">
                <h2 className="font-serif text-section">Our vision.</h2>
                <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
                  {brand.vision}
                </p>
              </div>
            </div>
          </EditorialGrid>
        </Container>
      </section>

      <section className="border-b border-white/10 bg-surface">
        <Container className="py-section">
          <SectionHeading
            eyebrow="Our values / 02"
            title={
              <>
                Principles that guide <span className="italic">the work.</span>
              </>
            }
            description="A practical standard for how we build, communicate and care for the relationships behind our work."
          />
          <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
            {brand.values.map((value, index) => (
              <div key={value.name} className="bg-card p-7 sm:p-9">
                <span className="text-xs tracking-widest text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-7 font-serif text-editorial">{value.name}</h3>
                <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-b border-white/10">
        <Container className="py-section">
          <EditorialGrid>
            <Eyebrow className="col-span-12 lg:col-span-4">
              Company story / 03
            </Eyebrow>
            <div className="col-span-12 lg:col-span-8">
              <h2 className="font-serif text-section">
                From information to{" "}
                <span className="italic">understanding.</span>
              </h2>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground">
                {brand.boilerplate}
              </p>
              <p className="mt-6 max-w-2xl leading-8 text-muted-foreground">
                Our work starts with the information and discovery challenges
                people face in complex markets. We approach those challenges by
                developing products and the systems behind them, with attention
                to usefulness, responsible information and the long-term work of
                operating technology.
              </p>
              <Button asChild variant="outline" className="mt-8">
                <Link href="/products">
                  Explore our products{" "}
                  <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </Button>
            </div>
          </EditorialGrid>
        </Container>
      </section>

      {timeline.length > 0 && (
        <section className="border-b border-white/10 bg-surface">
          <Container className="py-section">
            <EditorialGrid>
              <div className="col-span-12 lg:col-span-4">
                <Eyebrow>Company timeline / 04</Eyebrow>
                <h2 className="mt-6 font-serif text-section">
                  The story in context.
                </h2>
              </div>
              <ol className="col-span-12 border-t border-border lg:col-span-8">
                {timeline.map((entry, index) => (
                  <li
                    key={`${entry.title}-${index}`}
                    className="grid gap-3 border-b border-border py-7 sm:grid-cols-[11rem_1fr]"
                  >
                    <div className="text-sm text-primary">
                      {entry.date && (
                        <time dateTime={entry.date}>
                          {formatDate(entry.date)}
                        </time>
                      )}
                      {entry.status === "provisional" && (
                        <p className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                          Provisional
                        </p>
                      )}
                    </div>
                    <div>
                      <h3 className="font-serif text-editorial">
                        {entry.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-muted-foreground">
                        {entry.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </EditorialGrid>
          </Container>
        </section>
      )}

      <section className="border-b border-white/10">
        <Container className="py-section">
          <SectionHeading
            eyebrow="Leadership / 05"
            title={
              <>
                People behind the <span className="italic">work.</span>
              </>
            }
            description={
              team.length
                ? "Meet the people whose work helps shape the company."
                : "The company is founder-led. Additional leadership profiles will appear when supplied."
            }
          />
          {team.length > 0 && (
            <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {team.map((member) => (
                <Card as="div" key={member.slug} className="overflow-hidden">
                  {member.portraitImage && (
                    <div className="relative aspect-[4/3] bg-surface">
                      <Image
                        src={member.portraitImage}
                        alt={
                          member.portraitImageAlt ??
                          `Portrait of ${member.name}`
                        }
                        fill
                        sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                        unoptimized
                        className="object-cover"
                      />
                    </div>
                  )}
                  <div className="p-7">
                    <h3 className="font-serif text-editorial">{member.name}</h3>
                    <p className="mt-2 text-sm text-primary">{member.title}</p>
                    <p className="mt-4 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                      {member.bio}
                    </p>
                    {member.socialLinks.length > 0 && (
                      <ul className="mt-5 flex flex-wrap gap-4">
                        {member.socialLinks.map((link) => (
                          <li key={link.url}>
                            <a
                              href={link.url}
                              className="inline-flex items-center gap-1 text-sm hover:text-primary"
                            >
                              {link.label}{" "}
                              <ArrowUpRight aria-hidden="true" size={14} />
                            </a>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Container>
      </section>

      <section className="border-b border-white/10 bg-surface">
        <Container className="py-section">
          <EditorialGrid className="items-center">
            <div className="col-span-12 md:col-span-5">
              <div className="relative aspect-[4/5] max-w-md overflow-hidden border border-border bg-background">
                {founder.portraitImage ? (
                  <Image
                    src={founder.portraitImage}
                    alt={
                      founder.portraitImageAlt ??
                      (founder.name
                        ? `Portrait of ${founder.name}`
                        : "Founder portrait")
                    }
                    fill
                    sizes="(min-width: 768px) 40vw, 100vw"
                    unoptimized
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full flex-col justify-between p-7">
                    <Eyebrow>Portrait / To be supplied</Eyebrow>
                    <p className="font-serif text-editorial text-muted-foreground">
                      A portrait will be shared when available.
                    </p>
                  </div>
                )}
              </div>
            </div>
            <div className="col-span-12 md:col-span-7">
              <Eyebrow>Founder feature</Eyebrow>
              <h2 className="mt-6 font-serif text-section">
                {founder.name ?? "The founder"}
              </h2>
              {founder.title && (
                <p className="mt-3 text-sm text-primary">{founder.title}</p>
              )}
              {founder.status === "provisional" && (
                <p className="mt-5 text-xs uppercase tracking-wider text-muted-foreground">
                  Provisional founder profile
                </p>
              )}
              <p className="mt-5 max-w-xl whitespace-pre-line text-base leading-8 text-muted-foreground">
                {founder.shortBio}
              </p>
              <Button asChild variant="outline" className="mt-8">
                <Link href="/founder">
                  Meet the founder <ArrowRight aria-hidden="true" size={17} />
                </Link>
              </Button>
            </div>
          </EditorialGrid>
        </Container>
      </section>

      <section className="border-b border-white/10">
        <Container className="py-section">
          <EditorialGrid>
            <div className="col-span-12 lg:col-span-4">
              <Eyebrow>Corporate information / 06</Eyebrow>
              <h2 className="mt-6 font-serif text-section">
                Registration details.
              </h2>
            </div>
            <div className="col-span-12 lg:col-span-8">
              {registration && (
                <div className="border border-border bg-surface p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-primary">
                    {registration.label}: {registration.status}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    {registration.description}
                  </p>
                  {registration.status === "verified" && (
                    <a
                      href={registration.evidenceUrl}
                      className="mt-3 inline-flex items-center gap-1 text-sm text-primary"
                    >
                      View evidence{" "}
                      <ArrowUpRight aria-hidden="true" size={14} />
                    </a>
                  )}
                </div>
              )}
              <dl className="mt-6 divide-y divide-border border-y border-border text-sm">
                <div className="grid gap-2 py-5 sm:grid-cols-2">
                  <dt className="text-muted-foreground">Legal name</dt>
                  <dd>{site.legalName}</dd>
                </div>
                {site.registration.companyType && (
                  <div className="grid gap-2 py-5 sm:grid-cols-2">
                    <dt className="text-muted-foreground">Company type</dt>
                    <dd>
                      {site.registration.companyType}
                      {registration?.status !== "verified" && " (unverified)"}
                    </dd>
                  </div>
                )}
                {site.registration.incorporatedOn && (
                  <div className="grid gap-2 py-5 sm:grid-cols-2">
                    <dt className="text-muted-foreground">
                      Incorporation date
                    </dt>
                    <dd>
                      <time dateTime={site.registration.incorporatedOn}>
                        {formatDate(site.registration.incorporatedOn)}
                      </time>
                      {registration?.status !== "verified" && " (unverified)"}
                    </dd>
                  </div>
                )}
                <div className="grid gap-2 py-5 sm:grid-cols-2">
                  <dt className="text-muted-foreground">CAC RC number</dt>
                  <dd>
                    {rc ??
                      (site.registration.rc
                        ? "Supplied; not independently verified"
                        : "Not supplied")}
                  </dd>
                </div>
                <div className="grid gap-2 py-5 sm:grid-cols-2">
                  <dt className="text-muted-foreground">
                    Tax identification number
                  </dt>
                  <dd>
                    {tin ??
                      (site.registration.tin
                        ? "Supplied; not independently verified"
                        : "Not supplied")}
                  </dd>
                </div>
              </dl>
            </div>
          </EditorialGrid>
        </Container>
      </section>

      <section className="bg-surface">
        <Container className="py-section">
          <SectionHeading
            eyebrow="The road ahead / 07"
            title={
              <>
                Build the future <span className="italic">with us.</span>
              </>
            }
            description="Explore opportunities and learn more about the people and principles behind the work."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <Card className="flex flex-col p-7 sm:p-9">
              <Eyebrow>Careers</Eyebrow>
              <h3 className="mt-6 font-serif text-editorial">
                Find your place in the work.
              </h3>
              <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
                Discover career information as opportunities are shared.
              </p>
              <Link
                href="/careers"
                className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-medium hover:text-primary"
              >
                Explore careers <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </Card>
            <Card className="flex flex-col p-7 sm:p-9">
              <Eyebrow>Life at Sandas</Eyebrow>
              <h3 className="mt-6 font-serif text-editorial">
                The ideas behind how we work.
              </h3>
              <p className="mt-4 flex-1 text-sm leading-7 text-muted-foreground">
                Learn more about our approach to work and collaboration as the
                story develops.
              </p>
              <Link
                href="/life"
                className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-medium hover:text-primary"
              >
                Life at Sandas <ArrowRight aria-hidden="true" size={16} />
              </Link>
            </Card>
          </div>
        </Container>
      </section>
    </article>
  );
}
