import { Image as ImageIcon, ArrowRight } from "lucide-react";
import Link from "next/link";

import { brand } from "@content/brand";
import { Button } from "@/components/ui/button";
import { Container, EditorialGrid } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { SectionHeading } from "@/components/ui/section-heading";
import { CorporatePageHero } from "@/features/corporate/components/page-hero";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  path: "/life",
  title: "Life at Sandas",
  description:
    "The principles and working approach behind building technology at Sandas Continental Ltd.",
});

function PhotographyPlaceholder({ label }: { label: string }) {
  return (
    <div className="flex aspect-[4/3] flex-col justify-between border border-border bg-card p-7">
      <Eyebrow>Photography placeholder</Eyebrow>
      <div>
        <ImageIcon aria-hidden="true" size={28} className="text-primary/60" />
        <p className="mt-5 font-serif text-editorial">{label}</p>
        <p className="mt-3 text-sm text-muted-foreground">
          Company photography has not yet been supplied.
        </p>
      </div>
    </div>
  );
}

export default function LifePage() {
  return (
    <article>
      <CorporatePageHero
        eyebrow="Life at Sandas / How we work"
        title={
          <>
            Thoughtful work,{" "}
            <span className="italic text-primary">shared purpose.</span>
          </>
        }
        description="Building useful technology begins with how we approach the work: with curiosity, care and a willingness to learn from the people it is meant to serve."
      />
      <section className="border-b border-border">
        <Container className="py-section">
          <EditorialGrid className="items-center">
            <div className="col-span-12 md:col-span-6">
              <Eyebrow>Culture / The everyday practice</Eyebrow>
              <h2 className="mt-6 font-serif text-section">
                A culture built through the work.
              </h2>
              <p className="mt-6 max-w-xl leading-8 text-muted-foreground">
                We see culture as a practice, not a list of perks. It is
                reflected in the questions we ask, the commitments we keep and
                the care we bring to decisions, particularly when the work is
                complex.
              </p>
              <p className="mt-5 max-w-xl leading-8 text-muted-foreground">
                Our aim is to create room for honest discussion, responsible
                ownership and steady learning. Good ideas become more useful
                when they can be questioned, improved and communicated clearly.
              </p>
            </div>
            <div className="col-span-12 md:col-span-6">
              <PhotographyPlaceholder label="The people and the work" />
            </div>
          </EditorialGrid>
        </Container>
      </section>
      <section className="border-b border-border bg-surface">
        <Container className="py-section">
          <SectionHeading
            eyebrow="Our principles / In practice"
            title={
              <>
                Standards that travel <span className="italic">with us.</span>
              </>
            }
            description="The same values that guide the company also shape how we hope to work with one another."
          />
          <div className="mt-12 grid gap-px border border-border bg-border md:grid-cols-2">
            {brand.values.map((value, index) => (
              <div key={value.name} className="bg-card p-7 sm:p-9">
                <span className="text-xs tracking-widest text-primary">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-7 font-serif text-editorial">{value.name}</h3>
                <p className="mt-4 text-sm leading-7 text-muted-foreground">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <section className="border-b border-border">
        <Container className="py-section">
          <EditorialGrid className="items-center">
            <div className="col-span-12 md:col-span-6">
              <PhotographyPlaceholder label="Making ideas tangible" />
            </div>
            <div className="col-span-12 md:col-span-6">
              <Eyebrow>Collaboration / Building</Eyebrow>
              <h2 className="mt-6 font-serif text-section">
                Different perspectives, practical outcomes.
              </h2>
              <p className="mt-6 leading-8 text-muted-foreground">
                We approach collaboration by making the problem clear before
                deciding on a solution. Technical thinking, market context and
                feedback from the people closest to a challenge all have a place
                in that conversation.
              </p>
              <p className="mt-5 leading-8 text-muted-foreground">
                Our technology-building approach favours useful, understandable
                tools over complexity for its own sake. We aim to test
                assumptions, communicate limitations and improve products as
                knowledge develops.
              </p>
            </div>
          </EditorialGrid>
        </Container>
      </section>
      <section className="bg-surface">
        <Container className="py-section">
          <Eyebrow>The next chapter</Eyebrow>
          <h2 className="mt-6 max-w-2xl font-serif text-section">
            Interested in the work ahead?
          </h2>
          <p className="mt-5 max-w-xl leading-7 text-muted-foreground">
            Explore career information as opportunities are shared, or learn
            more about the company behind the work.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button asChild>
              <Link href="/careers">
                Explore careers <ArrowRight aria-hidden="true" size={17} />
              </Link>
            </Button>
            <Button asChild variant="outline">
              <Link href="/about">About Sandas</Link>
            </Button>
          </div>
        </Container>
      </section>
    </article>
  );
}
