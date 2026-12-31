import type { Metadata } from "next";

import { brand } from "@content/brand";
import { site } from "@content/site";
import type { Founder, Product } from "@/lib/content/schemas";

export function canonicalUrl(pathname: string): string {
  if (
    !pathname.startsWith("/") ||
    pathname.startsWith("//") ||
    pathname.includes("\\")
  ) {
    throw new Error("Canonical paths must be root-relative.");
  }
  const url = new URL(pathname, site.website);
  if (url.origin !== new URL(site.website).origin || url.search || url.hash) {
    throw new Error(
      "Canonical paths must not contain a different origin, query or fragment.",
    );
  }
  return url.href;
}

export function createMetadata({
  path = "/",
  title,
  description = brand.metadataDescription,
  image,
}: {
  path?: string;
  title?: string;
  description?: string;
  image?: { src: string; alt: string };
} = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${site.legalName}`
    : `${site.legalName} | Energy & Industrial Technology`;
  const url = canonicalUrl(path);
  const imageUrl = image
    ? new URL(image.src, site.website).href
    : canonicalUrl("/social-card");

  return {
    title: fullTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      siteName: site.legalName,
      title: fullTitle,
      description,
      images: image
        ? [{ url: imageUrl, alt: image.alt }]
        : [{ url: imageUrl, width: 1200, height: 630, alt: site.logo.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [imageUrl],
    },
  };
}

export function productJsonLd(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.shortDescription,
    url: canonicalUrl(`/products/${product.slug}`),
    brand: { "@type": "Organization", name: site.legalName, url: site.website },
    ...(product.heroImage && {
      image: new URL(product.heroImage, site.website).href,
    }),
  };
}

export function faqPageJsonLd(faq: Product["faq"]) {
  if (!faq.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((entry) => ({
      "@type": "Question",
      name: entry.question,
      acceptedAnswer: { "@type": "Answer", text: entry.answer },
    })),
  };
}

export function founderPersonJsonLd(founder: Founder) {
  if (founder.status !== "verified" || !founder.name) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: founder.name,
    url: canonicalUrl("/founder"),
    ...(founder.title && { jobTitle: founder.title }),
    ...(founder.portraitImage && {
      image: new URL(founder.portraitImage, site.website).href,
    }),
    ...(founder.socialLinks.length > 0 && {
      sameAs: founder.socialLinks.map((link) => link.url),
    }),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.legalName,
    url: site.website,
    logo: canonicalUrl(site.logo.src),
    sameAs: site.socialLinks.map((link) => link.url),
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: site.contact.email,
      telephone: site.contact.phone,
    },
  };
}

export function serializeJsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
