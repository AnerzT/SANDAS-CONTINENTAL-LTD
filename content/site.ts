export type ComplianceBadge =
  | {
      label: string;
      status: "pending" | "informational";
      description: string;
    }
  | {
      label: string;
      status: "verified";
      description: string;
      evidenceUrl: string;
    };

export const site = {
  legalName: "Sandas Continental Ltd",
  displayName: "Sandas Continental",
  wordmark: {
    firstLine: "Sandas",
    secondLine: "Continental Ltd",
  },
  website: "https://sandascontinental.com",
  contact: {
    email: "sandascontinental@gmail.com",
    phone: "08034632200",
    location: "Lagos, Nigeria",
  },
  registration: {
    rc: null as string | null,
    tin: null as string | null,
  },
  complianceBadges: [
    {
      label: "Company registration",
      status: "informational",
      description: "RC number not supplied.",
    },
    {
      label: "Tax identification",
      status: "informational",
      description: "TIN not supplied.",
    },
  ] satisfies ComplianceBadge[],
  flagship: {
    name: "FuelIQ NG",
    website: "https://fueliq.ng",
    description: "Nigeria's Live Fuel Intelligence & Market Network",
    contact: {
      support: "support@fueliq.ng",
      sales: "sales@fueliq.ng",
      press: "press@fueliq.ng",
    },
  },
} as const;
