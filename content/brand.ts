import { site } from "./site";

export const brand = {
  metadataDescription: `${site.legalName} supplies petroleum products and is building digital and cybersecurity capabilities for industrial operators in Nigeria.`,
  mission:
    "To support industrial progress through dependable energy supply and thoughtful technology, with integrity, accountability and attention to the needs of the people and businesses we serve.",
  vision:
    "A more resilient industrial future in which access to energy and useful information helps Nigerian businesses make confident decisions and grow.",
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
  boilerplate: `${site.legalName} is a Nigerian energy and industrial technology company focused on petroleum product supply and the development of digital and cybersecurity capabilities for industrial operators. Its flagship, ${site.flagship.name}, ${site.flagship.status === "live" ? "is" : "is being developed as"} ${site.flagship.description}.`,
} as const;
