import {
  ArrowDownRight,
  ArrowUpRight,
  Droplets,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";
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
        <div className="container flex min-h-20 items-center justify-between gap-6">
          <a
            href="#top"
            className="flex items-center gap-3"
            aria-label="Sandas Continental home"
          >
            <span className="flex h-10 w-10 items-center justify-center border border-primary/50 font-serif text-3xl italic text-primary">
              S
            </span>
            <span className="text-xs font-semibold uppercase leading-relaxed tracking-[0.16em]">
              Sandas
              <span className="block text-[9px] font-medium tracking-[0.2em] text-muted-foreground">
                Continental Ltd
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
        </div>
      </header>

      <main id="top">
        <section className="container grid items-center gap-12 py-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
          <div>
            <p className="mb-8 flex items-center gap-3 text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
              <span className="h-px w-8 bg-primary" />
              Energy &amp; industrial technology
            </p>
            <h1 className="max-w-3xl font-serif text-6xl leading-[0.98] tracking-[-0.025em] sm:text-7xl xl:text-[6rem]">
              Powering industry.
              <br />
              <span className="italic text-primary">Building resilience.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
              From petroleum supply to emerging digital and cybersecurity
              capabilities, Sandas Continental is focused on the essentials that
              keep industry moving.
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
          <HeroArt />
        </section>

        <section
          id="divisions"
          className="scroll-mt-8 border-y border-white/10 bg-[#0F1E2E]"
        >
          <div className="container py-20 sm:py-24">
            <div className="grid gap-6 lg:grid-cols-2 lg:gap-16">
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                Our focus / 01
              </p>
              <div>
                <h2 className="max-w-xl font-serif text-4xl leading-tight sm:text-5xl">
                  Two disciplines.{" "}
                  <span className="italic">One commitment.</span>
                </h2>
                <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
                  Grounded in energy supply and looking ahead to the digital
                  systems that support modern industry.
                </p>
              </div>
            </div>
            <div className="mt-14 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
              {divisions.map(
                ({ number, icon: Icon, title, description, detail }) => (
                  <article key={number} className="bg-[#132538] p-8 sm:p-10">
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
                    <h3 className="mt-12 font-serif text-3xl">{title}</h3>
                    <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">
                      {description}
                    </p>
                    <p className="mt-8 border-t border-white/10 pt-5 text-[10px] font-medium uppercase tracking-[0.14em] text-primary">
                      {detail}
                    </p>
                  </article>
                ),
              )}
            </div>
          </div>
        </section>

        <section id="contact" className="container scroll-mt-8 py-20 sm:py-24">
          <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
            <div>
              <p className="mb-5 text-[11px] font-medium uppercase tracking-[0.2em] text-primary">
                Start a conversation / 02
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl">
                Let&apos;s get to <span className="italic">work.</span>
              </h2>
              <p className="mt-4 text-muted-foreground">
                Tell us what your operation needs.
              </p>
            </div>
            <Button asChild variant="outline">
              <a href="mailto:sandascontinental@gmail.com">
                Contact Sandas <ArrowUpRight aria-hidden="true" size={17} />
              </a>
            </Button>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10">
        <div className="container flex flex-col gap-3 py-7 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>&copy; {new Date().getFullYear()} Sandas Continental Ltd.</p>
          <p>Lagos, Nigeria &middot; Energy &amp; industrial technology</p>
        </div>
      </footer>
    </>
  );
}
