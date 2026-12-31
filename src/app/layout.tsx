import type { Metadata, Viewport } from "next";

import { site } from "@content/site";
import { SiteFooter } from "@/components/shell/site-footer";
import { SiteHeader } from "@/components/shell/site-header";
import { WhatsAppButton } from "@/components/shell/whatsapp-button";
import { env } from "@/lib/env";
import { createMetadata, organizationJsonLd, serializeJsonLd } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/whatsapp";

import "./globals.css";

export const metadata: Metadata = {
  ...createMetadata(),
  metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL ?? site.website),
  icons: {
    icon: [{ url: site.logo.src, type: "image/svg+xml", sizes: "any" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1724",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(organizationJsonLd()),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-primary focus:px-4 focus:py-3 focus:text-primary-foreground"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main-content" tabIndex={-1}>
          {children}
        </main>
        <SiteFooter />
        <WhatsAppButton
          phone={site.contact.phone}
          whatsappUrl={getWhatsAppUrl()}
        />
      </body>
    </html>
  );
}
