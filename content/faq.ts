import { site } from "./site";

export const faq = [
  {
    question: `What does ${site.displayName} do?`,
    answer:
      "The company focuses on petroleum product supply and is developing digital and cybersecurity capabilities for industrial operators.",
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
      "The company's RC number and TIN have not been supplied for publication. Please contact the company for enquiries.",
  },
] as const;
