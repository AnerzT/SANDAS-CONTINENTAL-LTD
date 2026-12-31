import { brand } from "@content/brand";
import { founder } from "@content/founder";
import { site } from "@content/site";
import { timeline } from "@content/timeline";
import { AboutContent } from "@/features/about/components/about-content";
import {
  brandSchema,
  founderSchema,
  siteSchema,
  timelineSchema,
} from "@/lib/content/schemas";
import { getTeam } from "@/lib/content/team";
import { createMetadata } from "@/lib/seo";

export const metadata = createMetadata({
  path: "/about",
  title: "About",
  description: brand.metadataDescription,
});

export default async function AboutPage() {
  const team = await getTeam();
  return (
    <AboutContent
      site={siteSchema.parse(site)}
      brand={brandSchema.parse(brand)}
      founder={founderSchema.parse(founder)}
      timeline={timeline.map((entry) => timelineSchema.parse(entry))}
      team={team.map(({ data }) => data)}
    />
  );
}
