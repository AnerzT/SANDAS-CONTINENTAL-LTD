import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Container, EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import {
  FounderBackgroundVideo,
  FounderPortraitMotion,
  FounderQuote,
  FounderReveal,
} from "@/features/founder/components/founder-motion";
import type { Founder } from "@/lib/content/schemas";

export function FounderPageContent({ founder }: { founder: Founder }) {
  return (
    <article>
      <header className="relative isolate overflow-hidden border-b border-white/10 bg-surface">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(79,193,148,0.2)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_left,black,transparent)]"
        />
        <FounderBackgroundVideo src={founder.heroVideo} />
        <Container className="relative flex min-h-[calc(100svh-7.5rem)] items-center py-16 sm:py-20">
          <EditorialGrid className="w-full items-center">
            <div className="col-span-12 lg:col-span-6">
              <Eyebrow>The founder / A perspective</Eyebrow>
              {founder.status === "provisional" && (
                <p className="mt-6 inline-block border border-border px-3 py-1 text-label uppercase text-muted-foreground">
                  Provisional founder content
                </p>
              )}
              <h1 className="mt-7 font-serif text-display">
                {founder.name ?? (
                  <>
                    The founder&apos;s{" "}
                    <span className="italic text-primary">story.</span>
                  </>
                )}
              </h1>
              {founder.title && (
                <p className="mt-5 text-sm uppercase tracking-[0.16em] text-primary">
                  {founder.title}
                </p>
              )}
              <p className="mt-8 max-w-xl whitespace-pre-line text-lg leading-8 text-muted-foreground">
                {founder.shortBio}
              </p>
              <a
                href="#story"
                className="mt-9 inline-flex items-center gap-3 text-sm font-medium hover:text-primary"
              >
                Explore the story <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="col-span-12 lg:col-span-6">
              <FounderPortraitMotion>
                <div className="relative aspect-[4/5] border border-border bg-background">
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
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      unoptimized
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 flex flex-col justify-between overflow-hidden p-7 sm:p-10">
                      <Eyebrow>Portrait / To be supplied</Eyebrow>
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-1/4 top-[18%] aspect-square rounded-full border border-primary/20"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-[14%] bottom-[10%] h-1/2 rounded-t-full border border-primary/10"
                      />
                      <p className="relative max-w-xs font-serif text-editorial text-muted-foreground">
                        A portrait will be shared when available.
                      </p>
                    </div>
                  )}
                </div>
              </FounderPortraitMotion>
              {!founder.heroVideo && (
                <p className="mt-3 text-xs text-muted-foreground">
                  Background film not supplied.
                </p>
              )}
            </div>
          </EditorialGrid>
        </Container>
      </header>

      <section id="story" className="scroll-mt-8 border-b border-white/10">
        <Container className="py-section-large">
          <EditorialGrid>
            <Eyebrow className="col-span-12 lg:col-span-4">
              The story / 01
            </Eyebrow>
            <FounderReveal className="col-span-12 lg:col-span-8">
              <h2 className="font-serif text-section">
                A perspective in context.
              </h2>
              <p className="mt-8 max-w-3xl whitespace-pre-line text-lg leading-9 text-muted-foreground">
                {founder.longBio}
              </p>
            </FounderReveal>
          </EditorialGrid>
        </Container>
      </section>

      <section className="border-b border-white/10 bg-surface">
        <Container className="py-section-large">
          <FounderReveal>
            <Eyebrow>Philosophy / 02</Eyebrow>
            {founder.status === "provisional" && (
              <p className="mt-6 text-xs uppercase tracking-wider text-muted-foreground">
                Provisional quotation
              </p>
            )}
            <div className="mt-7 max-w-5xl border-l-2 border-primary/60 pl-6 sm:pl-10">
              <FounderQuote quote={founder.quote} />
              {founder.quoteAttribution && (
                <p className="mt-7 text-sm text-muted-foreground">
                  {founder.quoteAttribution}
                </p>
              )}
            </div>
          </FounderReveal>
        </Container>
      </section>

      {founder.journey.length > 0 && (
        <section className="border-b border-white/10">
          <Container className="py-section">
            <EditorialGrid>
              <div className="col-span-12 lg:col-span-4">
                <Eyebrow>The journey / 03</Eyebrow>
                <h2 className="mt-6 font-serif text-section">
                  A story still unfolding.
                </h2>
              </div>
              <FounderReveal className="col-span-12 lg:col-span-8">
                <ol className="border-t border-border">
                  {founder.journey.map((entry, index) => (
                    <li
                      key={`${entry.title}-${index}`}
                      className="grid gap-4 border-b border-border py-8 sm:grid-cols-[10rem_1fr]"
                    >
                      <div className="text-sm text-primary">
                        {entry.date && (
                          <time dateTime={entry.date}>
                            {new Intl.DateTimeFormat("en-GB", {
                              day: "numeric",
                              month: "long",
                              year: "numeric",
                              timeZone: "UTC",
                            }).format(new Date(entry.date))}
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
                        <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                          {entry.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </FounderReveal>
            </EditorialGrid>
          </Container>
        </section>
      )}

      {founder.principles.length > 0 && (
        <section className="border-b border-white/10 bg-surface">
          <Container className="py-section">
            <Eyebrow>Operating principles / 04</Eyebrow>
            <h2 className="mt-6 font-serif text-section">The way forward.</h2>
            <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
              {founder.principles.map((principle, index) => (
                <FounderReveal
                  key={`${principle.title}-${index}`}
                  className="bg-card p-7 sm:p-9"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="text-xs tracking-widest text-primary">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    {principle.status === "provisional" && (
                      <span className="text-xs uppercase tracking-wider text-muted-foreground">
                        Provisional
                      </span>
                    )}
                  </div>
                  <h3 className="mt-8 font-serif text-editorial">
                    {principle.title}
                  </h3>
                  <p className="mt-4 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                    {principle.description}
                  </p>
                </FounderReveal>
              ))}
            </div>
          </Container>
        </section>
      )}

      {founder.inHisOwnWords.length > 0 && (
        <section className="border-b border-white/10">
          <Container className="py-section">
            <EditorialGrid>
              <div className="col-span-12 lg:col-span-4">
                <Eyebrow>In his own words / 05</Eyebrow>
                <h2 className="mt-6 font-serif text-section">
                  A personal perspective.
                </h2>
                {founder.status === "provisional" && (
                  <p className="mt-5 text-xs uppercase tracking-wider text-muted-foreground">
                    Provisional content
                  </p>
                )}
              </div>
              <FounderReveal className="col-span-12 lg:col-span-8">
                <div className="space-y-10 border-t border-border pt-8">
                  {founder.inHisOwnWords.map((entry, index) => (
                    <div key={`${entry.title}-${index}`}>
                      {entry.status === "provisional" && (
                        <p className="mb-3 text-xs uppercase tracking-wider text-muted-foreground">
                          Provisional
                        </p>
                      )}
                      <h3 className="font-serif text-editorial">
                        {entry.title}
                      </h3>
                      <p className="mt-4 max-w-2xl whitespace-pre-line text-base leading-8 text-muted-foreground">
                        {entry.text}
                      </p>
                    </div>
                  ))}
                </div>
              </FounderReveal>
            </EditorialGrid>
          </Container>
        </section>
      )}

      {founder.pressMentions.length > 0 && (
        <section className="border-b border-white/10 bg-surface">
          <Container className="py-section">
            <Eyebrow>Press mentions</Eyebrow>
            <h2 className="mt-6 font-serif text-section">
              In the conversation.
            </h2>
            <ul className="mt-10 border-t border-border">
              {founder.pressMentions.map((mention, index) => (
                <li
                  key={`${mention.url}-${index}`}
                  className="border-b border-border py-6"
                >
                  <a
                    href={mention.url}
                    className="flex flex-wrap items-center justify-between gap-4 hover:text-primary"
                  >
                    <span>
                      <span className="block text-xs uppercase tracking-wider text-muted-foreground">
                        {mention.publication}
                      </span>
                      <span className="mt-2 block font-serif text-editorial">
                        {mention.title}
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" size={18} />
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      )}

      <section>
        <Container className="flex flex-wrap items-end justify-between gap-6 py-section">
          <div>
            <Eyebrow>The company</Eyebrow>
            <h2 className="mt-5 font-serif text-section">
              Discover the wider story.
            </h2>
          </div>
          <Button asChild variant="outline">
            <Link href="/about">
              About Sandas <ArrowRight aria-hidden="true" size={17} />
            </Link>
          </Button>
        </Container>
      </section>
    </article>
  );
}
