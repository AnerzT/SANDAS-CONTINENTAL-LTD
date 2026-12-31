import {
  ArrowDownRight,
  ArrowUpRight,
  Droplets,
  ShieldCheck,
} from "lucide-react";

import { site } from "@content/site";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Container, EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { HeroArt } from "@/features/home/components/hero-art";

const divisions = [
  {
    number: "01",
    icon: Droplets,
    title: "Petroleum supply",
    description:
      "Petroleum products for the industrial operations, fleets and facilities that keep business moving.",
    detail: "DPK / AGO / PMS / LPG",
  },
  {
    number: "02",
    icon: ShieldCheck,
    title: "Digital & cybersecurity",
    description:
      "Building digital and security capabilities for the systems behind industrial and oil & gas operations.",
    detail: "Industrial technology / Security",
  },
];

export default function Home() {
  return (
    <>
      <header className="border-b border-white/10">
        <Container className="flex min-h-20 items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-3"
            aria-label={`${site.displayName} home`}
          >
            <span className="flex h-10 w-10 items-center justify-center border border-primary/50 font-serif text-3xl italic text-primary">
              S
            </span>
            <span className="text-xs font-semibold uppercase leading-relaxed tracking-[0.16em]">
              {site.wordmark.firstLine}
              <span className="block text-[9px] font-medium tracking-[0.2em] text-muted-foreground">
                {site.wordmark.secondLine}
              </span>
            </span>
          </a>
          <nav aria-label="Main navigation" className="flex items-center gap-6">
            <a
              href="#divisions"
              className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:block"
            >
              What we do
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              Get in touch <ArrowUpRight aria-hidden="true" size={16} />
            </a>
          </nav>
        </Container>
      </header>

      <main id="top">
        <section>
          <Container className="py-section-large">
            <EditorialGrid className="items-center gap-y-12">
              <div className="col-span-12 lg:col-span-7">
                <Eyebrow className="mb-8">
                  <span className="h-px w-8 bg-primary" />
                  Energy &amp; industrial technology
                </Eyebrow>
                <h1 className="max-w-3xl font-serif text-display">
                  Powering industry.
                  <br />
                  <span className="italic text-primary">
                    Building resilience.
                  </span>
                </h1>
                <p className="mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
                  From petroleum supply to emerging digital and cybersecurity
                  capabilities, {site.displayName} is focused on the essentials
                  that keep industry moving.
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-5">
                  <Button asChild>
                    <a href="#divisions">
                      Explore our work{" "}
                      <ArrowDownRight aria-hidden="true" size={17} />
                    </a>
                  </Button>
                  <a
                    href="#contact"
                    className="text-sm font-medium text-foreground transition-colors hover:text-primary"
                  >
                    Contact us <span aria-hidden="true">&rarr;</span>
                  </a>
                </div>
              </div>
              <div className="col-span-12 lg:col-span-5">
                <HeroArt />
              </div>
            </EditorialGrid>
          </Container>
        </section>

        <section
          id="divisions"
          className="scroll-mt-8 border-y border-white/10 bg-surface"
        >
          <Container className="py-section">
            <SectionHeading
              eyebrow="Our focus / 01"
              title={
                <>
                  Two disciplines.{" "}
                  <span className="italic">One commitment.</span>
                </>
              }
              description="Grounded in energy supply and looking ahead to the digital systems that support modern industry."
            />
            <EditorialGrid className="mt-14">
              {divisions.map(
                ({ number, icon: Icon, title, description, detail }) => (
                  <Card
                    as="article"
                    key={number}
                    className="col-span-12 p-8 sm:p-10 md:col-span-6"
                  >
                    <div className="flex items-start justify-between">
                      <Icon
                        aria-hidden="true"
                        size={28}
                        strokeWidth={1.4}
                        className="text-primary"
                      />
                      <span className="text-xs tracking-widest text-muted-foreground">
                        {number}
                      </span>
                    </div>
                    <h3 className="mt-12 font-serif text-editorial">{title}</h3>
                    <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
                      {description}
                    </p>
                    <p className="mt-8 border-t border-white/10 pt-5 text-[10px] font-medium uppercase tracking-[0.14em] text-primary">
                      {detail}
                    </p>
                  </Card>
                ),
              )}
            </EditorialGrid>
          </Container>
        </section>

        <section id="contact" className="scroll-mt-8">
          <Container className="py-section">
            <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
              <div>
                <Eyebrow className="mb-5">Start a conversation / 02</Eyebrow>
                <h2 className="font-serif text-section">
                  Let&apos;s get to <span className="italic">work.</span>
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Tell us what your operation needs.
                </p>
              </div>
              <Button asChild variant="outline">
                <a href={`mailto:${site.contact.email}`}>
                  Contact {site.wordmark.firstLine}{" "}
                  <ArrowUpRight aria-hidden="true" size={17} />
                </a>
              </Button>
            </div>
          </Container>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-7 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {site.legalName}.
          </p>
          <p>
            {site.contact.location} &middot; Energy &amp; industrial technology
          </p>
        </Container>
      </footer>
    </>
  );
}
