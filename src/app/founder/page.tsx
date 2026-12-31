import { founder } from "@content/founder";
import { FounderPageContent } from "@/features/founder/components/founder-page-content";
import { founderSchema } from "@/lib/content/schemas";
import {
  createMetadata,
  founderPersonJsonLd,
  serializeJsonLd,
} from "@/lib/seo";

const founderContent = founderSchema.parse(founder);

export const metadata = createMetadata({
  path: "/founder",
  title: "Founder",
  description:
    "Explore the founder's perspective and the story behind Sandas Continental Ltd.",
});

export default function FounderPage() {
  const person = founderPersonJsonLd(founderContent);
  return (
    <>
      {person && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializeJsonLd(person) }}
        />
      )}
      <FounderPageContent founder={founderContent} />
    </>
  );
}
