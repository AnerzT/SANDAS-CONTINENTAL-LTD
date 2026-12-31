import { site } from "@content/site";

export function getWhatsAppUrl(
  message = `Hello ${site.legalName}, I have an inquiry about...`,
): string {
  const phone = site.contact.phone.replace(/[\s()-]/g, "");
  const international = /^0[789]\d{9}$/.test(phone)
    ? `234${phone.slice(1)}`
    : phone;

  if (!/^234[789]\d{9}$/.test(international)) {
    throw new Error(
      "The corporate phone must be a valid Nigerian mobile number.",
    );
  }

  return `https://wa.me/${international}?text=${encodeURIComponent(message)}`;
}
