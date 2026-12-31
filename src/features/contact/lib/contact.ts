import { z } from "zod";

import { contactCategories } from "./categories";

const singleLine = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .regex(/^[^\r\n]*$/, "Must be a single line");

export const contactSchema = z
  .object({
    name: singleLine(120).pipe(z.string().min(1)),
    email: singleLine(254).pipe(z.string().email()),
    company: singleLine(160).optional().default(""),
    category: z.enum(contactCategories),
    message: z.string().trim().min(1).max(5000),
    website: z.string().max(0).optional().default(""),
  })
  .strict();

export type ContactInquiry = z.infer<typeof contactSchema>;
