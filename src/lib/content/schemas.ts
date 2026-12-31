import { z } from "zod";

const text = z.string().trim().min(1);
export const slugSchema = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const webUrl = z
  .string()
  .url()
  .refine((value) => /^https?:\/\//i.test(value), {
    message: "Must be an HTTP or HTTPS URL",
  });
const mediaUrl = z.union([
  webUrl,
  z.string().regex(/^\/(?!\/)[^\s]*$/, "Must be a local absolute path"),
]);
const date = z.string().date();
const provisionalStatus = z.enum(["provisional", "verified"]);
const socialLinkSchema = z.object({ label: text, url: webUrl }).strict();
export const faqSchema = z.object({ question: text, answer: text }).strict();
export const timelineSchema = z
  .object({
    date: date.nullable(),
    status: provisionalStatus,
    title: text,
    description: text,
  })
  .strict();

export const founderSchema = z
  .object({
    status: provisionalStatus,
    name: text.nullable(),
    title: text.nullable(),
    portraitImage: mediaUrl.nullable(),
    portraitImageAlt: text.nullable(),
    heroVideo: mediaUrl.nullable(),
    shortBio: text,
    longBio: text,
    quote: text,
    quoteAttribution: text.nullable(),
    journey: z.array(timelineSchema),
    principles: z.array(
      z
        .object({ title: text, description: text, status: provisionalStatus })
        .strict(),
    ),
    socialLinks: z.array(socialLinkSchema),
    pressMentions: z.array(
      z.object({ title: text, publication: text, url: webUrl }).strict(),
    ),
    inHisOwnWords: z.array(
      z.object({ title: text, text, status: provisionalStatus }).strict(),
    ),
  })
  .strict();

export const productSchema = z
  .object({
    slug: slugSchema,
    name: text,
    tagline: text,
    shortDescription: text,
    longDescription: text,
    category: text,
    status: z.enum(["live", "in_development", "coming_soon"]),
    heroImage: mediaUrl.nullable(),
    logoImage: mediaUrl.nullable(),
    accentColor: z.string().regex(/^#[0-9a-fA-F]{6}$/),
    externalUrl: webUrl.nullable(),
    keyFeatures: z.array(z.object({ title: text, description: text }).strict()),
    launchDate: date.nullable(),
    featured: z.boolean(),
    screenshots: z.array(z.object({ src: mediaUrl, alt: text }).strict()),
    changelog: z.array(z.object({ date, description: text }).strict()),
    faq: z.array(faqSchema),
  })
  .strict();

const complianceBadgeSchema = z.discriminatedUnion("status", [
  z
    .object({
      id: slugSchema,
      label: text,
      status: z.literal("pending"),
      description: text,
    })
    .strict(),
  z
    .object({
      id: slugSchema,
      label: text,
      status: z.literal("informational"),
      description: text,
    })
    .strict(),
  z
    .object({
      id: slugSchema,
      label: text,
      status: z.literal("verified"),
      description: text,
      evidenceUrl: webUrl,
    })
    .strict(),
]);

export const siteSchema = z
  .object({
    legalName: text,
    displayName: text,
    wordmark: z.object({ firstLine: text, secondLine: text }).strict(),
    website: webUrl,
    logo: z
      .object({
        src: z
          .string()
          .regex(/^\/(?!\/)[^\s]*$/, "Must be a local absolute path"),
        alt: text,
      })
      .strict(),
    contact: z
      .object({ email: z.string().email(), phone: text, location: text })
      .strict(),
    registration: z
      .object({
        rc: text.nullable(),
        tin: text.nullable(),
        incorporatedOn: date.nullable(),
        companyType: text.nullable(),
      })
      .strict(),
    complianceBadges: z.array(complianceBadgeSchema),
    socialLinks: z.array(socialLinkSchema),
    flagship: z
      .object({
        slug: slugSchema,
        name: text,
        status: z.enum(["live", "in_development", "coming_soon"]),
        website: webUrl,
        description: text,
        contact: z
          .object({
            support: z.string().email(),
            sales: z.string().email(),
            press: z.string().email(),
          })
          .strict(),
      })
      .strict(),
  })
  .strict();

export const brandSchema = z
  .object({
    metadataDescription: text,
    mission: text,
    vision: text,
    values: z.array(z.object({ name: text, description: text }).strict()),
    boilerplate: text,
  })
  .strict();

export const teamSchema = z
  .object({
    slug: slugSchema,
    name: text,
    title: text,
    bio: text,
    portraitImage: mediaUrl.nullable(),
    portraitImageAlt: text.nullable(),
    socialLinks: z.array(socialLinkSchema),
  })
  .strict();

export const pressSchema = z
  .object({
    slug: slugSchema,
    title: text,
    publication: text,
    publishedAt: date,
    summary: text,
    url: webUrl,
  })
  .strict();

export const insightSchema = z
  .object({
    slug: slugSchema,
    title: text,
    excerpt: text,
    publishedAt: date,
    author: text.nullable(),
    coverImage: mediaUrl.nullable(),
    tags: z.array(text),
  })
  .strict();

export const careerSchema = z
  .object({
    slug: slugSchema,
    title: text,
    location: text,
    employmentType: z.enum([
      "full_time",
      "part_time",
      "contract",
      "internship",
    ]),
    status: z.enum(["open", "closed"]),
    postedAt: date.nullable(),
    applyUrl: webUrl.nullable(),
  })
  .strict();

export type Founder = z.infer<typeof founderSchema>;
export type Product = z.infer<typeof productSchema>;
export type Site = z.infer<typeof siteSchema>;
export type TeamMember = z.infer<typeof teamSchema>;
export type Press = z.infer<typeof pressSchema>;
export type Insight = z.infer<typeof insightSchema>;
export type Career = z.infer<typeof careerSchema>;
export type FAQ = z.infer<typeof faqSchema>;
export type TimelineEntry = z.infer<typeof timelineSchema>;
export type Brand = z.infer<typeof brandSchema>;
