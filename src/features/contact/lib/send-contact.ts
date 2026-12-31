import "server-only";

import { corporateMessage, sendCorporateEmail } from "@/lib/server/smtp";
import { contactCategoryLabels } from "./categories";
import type { ContactInquiry } from "./contact";

function contactContent(inquiry: ContactInquiry) {
  const category = contactCategoryLabels[inquiry.category];
  return {
    replyTo: inquiry.email,
    subject: `Corporate Contact: ${category}`,
    text: [
      `Name: ${inquiry.name}`,
      `Email: ${inquiry.email}`,
      `Company: ${inquiry.company || "Not provided"}`,
      `Category: ${category}`,
      "",
      "Message:",
      inquiry.message,
    ].join("\n"),
  };
}

export function contactMessage(inquiry: ContactInquiry, from: string) {
  return corporateMessage(contactContent(inquiry), from);
}

export function sendContact(inquiry: ContactInquiry) {
  return sendCorporateEmail(contactContent(inquiry));
}
