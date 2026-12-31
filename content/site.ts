export type ComplianceBadge =
  | {
      id: string;
      label: string;
      status: "pending" | "informational";
      description: string;
    }
  | {
      id: string;
      label: string;
      status: "verified";
      description: string;
      evidenceUrl: string;
    };

export type FlagshipStatus = "live" | "in_development" | "coming_soon";

export const site = {
  legalName: "Sandas Continental Ltd",
  displayName: "Sandas Continental",
  wordmark: {
    firstLine: "Sandas",
    secondLine: "Continental Ltd",
  },
  website: "https://sandascontinental.com",
  logo: {
    src: "/brand/sandas-mark.svg",
    alt: "Sandas Continental Ltd logo",
  },
  contact: {
    email: "sandascontinental@gmail.com",
    phone: "08034632200",
    location: "Lagos, Nigeria",
  },
  registration: {
    rc: "9426629" as string | null,
    tin: null as string | null,
    incorporatedOn: "2026-03-18" as string | null,
    companyType: "Private company limited by shares" as string | null,
  },
  complianceBadges: [
    {
      id: "company-registration",
      label: "Company registration verification",
      status: "pending",
      description:
        "An incorporation certificate has been supplied; independent registry verification is pending.",
    },
    {
      id: "tax-identification",
      label: "Tax identification",
      status: "informational",
      description: "TIN not supplied.",
    },
  ] as ComplianceBadge[],
  socialLinks: [] as { label: string; url: string }[],
  flagship: {
    slug: "fueliq-ng",
    name: "FuelIQ NG",
    status: "coming_soon" as FlagshipStatus,
    website: "https://fueliq.ng",
    description: "Nigeria's Fuel Intelligence & Market Network",
    contact: {
      support: "support@fueliq.ng",
      sales: "sales@fueliq.ng",
      press: "press@fueliq.ng",
    },
  },
} as const;
