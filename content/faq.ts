import { site } from "./site";

export const faq = [
  {
    question: `What does ${site.displayName} do?`,
    answer:
      "The company builds and operates technology products and information infrastructure for complex markets.",
  },
  {
    question: `What is ${site.flagship.name}?`,
    answer: `${site.flagship.name} ${site.flagship.status === "live" ? "is" : "is being developed as"} ${site.flagship.description}. Learn more on our products page.`,
  },
  {
    question: "How can I contact the company?",
    answer: `Email ${site.contact.email} or call ${site.contact.phone}.`,
  },
  {
    question: `How can I contact ${site.flagship.name}?`,
    answer: `For support, sales or press enquiries, email ${site.flagship.contact.support}, ${site.flagship.contact.sales} or ${site.flagship.contact.press}, respectively.`,
  },
  {
    question: "Where can I find registration and tax details?",
    answer:
      "Registration and tax details can be requested from the company. RC and TIN values are published once verified.",
  },
] as const;
