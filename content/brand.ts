import { site } from "./site";

export const brand = {
  metadataDescription: `${site.legalName} builds technology products and information infrastructure for complex markets in Nigeria.`,
  mission:
    "To build and operate useful technology products and information infrastructure that help people understand complex markets, navigate decisions and connect with opportunities.",
  vision:
    "A future in which accessible information and thoughtful technology help Nigerian markets work with greater clarity, connection and resilience.",
  values: [
    {
      name: "Reliability",
      description:
        "Treat commitments as responsibilities and communicate clearly about what can be delivered.",
    },
    {
      name: "Integrity",
      description:
        "Act honestly, handle information responsibly and be transparent about what is known and what is not.",
    },
    {
      name: "Practical innovation",
      description:
        "Pursue technology that responds to real operational needs rather than complexity for its own sake.",
    },
    {
      name: "Stewardship",
      description:
        "Approach relationships, resources and the systems entrusted to us with care and a long-term perspective.",
    },
  ],
  boilerplate: `${site.legalName} is a Nigerian technology company building and operating digital products and information infrastructure for complex markets. Its flagship, ${site.flagship.name}, ${site.flagship.status === "live" ? "is" : "is being developed as"} ${site.flagship.description}.`,
} as const;
