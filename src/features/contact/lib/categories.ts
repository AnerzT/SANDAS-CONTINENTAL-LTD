export const contactCategories = [
  "partnerships",
  "press",
  "careers",
  "legal",
  "regulatory",
  "investors",
  "ownership",
  "compliance",
  "data-requests",
] as const;

export const contactCategoryLabels: Record<
  (typeof contactCategories)[number],
  string
> = {
  partnerships: "Partnerships",
  press: "Corporate press",
  careers: "Careers",
  legal: "Legal",
  regulatory: "Regulatory",
  investors: "Investors",
  ownership: "Ownership",
  compliance: "Compliance",
  "data-requests": "Corporate data requests",
};
