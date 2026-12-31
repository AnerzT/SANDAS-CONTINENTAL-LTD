import "server-only";

import nodemailer from "nodemailer";
import { z } from "zod";

import { site } from "@content/site";

const smtpSchema = z.object({
  SMTP_HOST: z.string().trim().min(1).regex(/^\S+$/),
  SMTP_PORT: z.coerce.number().int().min(1).max(65535),
  SMTP_SECURE: z.enum(["true", "false"]),
  SMTP_USER: z.string().min(1),
  SMTP_PASSWORD: z.string().min(1),
  SMTP_FROM_EMAIL: z.string().trim().email(),
});

export class SmtpConfigurationError extends Error {
  constructor() {
    super("SMTP is not configured correctly");
    this.name = "SmtpConfigurationError";
  }
}

interface CorporateEmail {
  replyTo: string;
  subject: string;
  text: string;
}

export function corporateMessage(message: CorporateEmail, from: string) {
  return {
    from,
    to: site.contact.email,
    replyTo: message.replyTo,
    subject: message.subject,
    text: message.text,
  };
}

export async function sendCorporateEmail(message: CorporateEmail) {
  const parsed = smtpSchema.safeParse({
    SMTP_HOST: process.env.SMTP_HOST,
    SMTP_PORT: process.env.SMTP_PORT,
    SMTP_SECURE: process.env.SMTP_SECURE,
    SMTP_USER: process.env.SMTP_USER,
    SMTP_PASSWORD: process.env.SMTP_PASSWORD,
    SMTP_FROM_EMAIL: process.env.SMTP_FROM_EMAIL,
  });
  if (!parsed.success) throw new SmtpConfigurationError();

  const config = parsed.data;
  const secure = config.SMTP_SECURE === "true";
  const transport = nodemailer.createTransport({
    host: config.SMTP_HOST,
    port: config.SMTP_PORT,
    secure,
    requireTLS: !secure,
    auth: { user: config.SMTP_USER, pass: config.SMTP_PASSWORD },
    connectionTimeout: 10_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
  const result = await transport.sendMail(
    corporateMessage(message, config.SMTP_FROM_EMAIL),
  );
  if (
    !result.accepted.some(
      (address) => address.toLowerCase() === site.contact.email.toLowerCase(),
    )
  ) {
    throw new Error("SMTP did not accept the corporate recipient");
  }
}
