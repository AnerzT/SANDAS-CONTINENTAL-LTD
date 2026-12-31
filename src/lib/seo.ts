import type { Metadata } from "next";

import { brand } from "@content/brand";
import { site } from "@content/site";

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
}: {
  path?: string;
  title?: string;
  description?: string;
} = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${site.legalName}`
    : `${site.legalName} | Energy & Industrial Technology`;
  const url = canonicalUrl(path);
  const image = canonicalUrl("/social-card");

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
      images: [{ url: image, width: 1200, height: 630, alt: site.logo.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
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
