import "server-only";

import { corporateMessage, sendCorporateEmail } from "@/lib/server/smtp";
import type { InvestorInquiry } from "./inquiry";

export { SmtpConfigurationError } from "@/lib/server/smtp";

function investorContent(inquiry: InvestorInquiry) {
  return {
    replyTo: inquiry.email,
    subject: "Investor Inquiry",
    text: [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Organization: ${inquiry.organization || "Not provided"}`,
      `Role: ${inquiry.role || "Not provided"}`,
      "",
      "Inquiry:",
      inquiry.message,
    ].join("\n"),
  };
}

export function investorMessage(inquiry: InvestorInquiry, from: string) {
  return corporateMessage(investorContent(inquiry), from);
}

export function sendInvestorInquiry(inquiry: InvestorInquiry) {
  return sendCorporateEmail(investorContent(inquiry));
}
