import { z } from "zod";

const singleLine = (max: number) =>
  z
    .string()
    .trim()
    .max(max)
    .regex(/^[^\r\n]*$/, "Must be a single line");

export const investorInquirySchema = z
  .object({
    name: singleLine(120).pipe(z.string().min(1)),
    email: singleLine(254).pipe(z.string().email()),
    organization: singleLine(160),
    role: singleLine(120),
    message: z.string().trim().min(1).max(5000),
  })
  .strict();

export type InvestorInquiry = z.infer<typeof investorInquirySchema>;
