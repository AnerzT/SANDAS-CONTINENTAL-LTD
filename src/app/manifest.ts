import type { MetadataRoute } from "next";

import { site } from "@content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.legalName,
    short_name: site.displayName,
    description: "Energy and industrial technology.",
    start_url: "/",
    display: "browser",
    background_color: "#0B1724",
    theme_color: "#0B1724",
    icons: [{ src: site.logo.src, sizes: "any", type: "image/svg+xml" }],
  };
}
