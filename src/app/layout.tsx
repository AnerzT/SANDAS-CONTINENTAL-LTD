import type { Metadata, Viewport } from "next";

import { env } from "@/lib/env";

import "./globals.css";

export const metadata: Metadata = {
  ...(env.NEXT_PUBLIC_SITE_URL && {
    metadataBase: new URL(env.NEXT_PUBLIC_SITE_URL),
  }),
  title: "Sandas Continental Ltd | Energy & Industrial Technology",
  description:
    "Sandas Continental Ltd supplies petroleum products and is building digital and cybersecurity capabilities for industrial operators in Nigeria.",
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
      <body>{children}</body>
    </html>
  );
}
