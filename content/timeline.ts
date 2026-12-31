import { site } from "./site";

export const timeline = [
  {
    date: site.registration.incorporatedOn,
    status: "provisional",
    title: "Incorporation recorded",
    description:
      "The supplied certificate records the company's incorporation as a private company limited by shares. Independent registry verification is pending.",
  },
] as const;
