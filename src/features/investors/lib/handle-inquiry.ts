import "server-only";

import { readBody } from "@/lib/server/read-body";
import { investorInquirySchema, type InvestorInquiry } from "./inquiry";
import { SmtpConfigurationError } from "./smtp";

type SendInquiry = (inquiry: InvestorInquiry) => Promise<void>;

export async function handleInvestorInquiry(
  request: Request,
  sendInquiry: SendInquiry,
): Promise<Response> {
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  ) {
    return Response.json(
      { error: "Please submit the form from this page." },
      { status: 415 },
    );
  }

  let body: string | null;
  try {
    body = await readBody(request);
  } catch {
    return Response.json(
      { error: "The inquiry could not be read." },
      { status: 400 },
    );
  }
  if (body === null) {
    return Response.json(
      { error: "The inquiry is too large." },
      { status: 413 },
    );
  }

  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return Response.json(
      { error: "Please provide a valid inquiry." },
      { status: 400 },
    );
  }
  const inquiry = investorInquirySchema.safeParse(input);
  if (!inquiry.success) {
    return Response.json(
      { error: "Please review your details and try again." },
      { status: 400 },
    );
  }

  try {
    await sendInquiry(inquiry.data);
  } catch (error) {
    if (error instanceof SmtpConfigurationError) {
      console.error("Investor inquiry delivery is not configured.");
      return Response.json(
        {
          error:
            "Inquiry delivery is temporarily unavailable. Please email us directly.",
        },
        { status: 503 },
      );
    }
    console.error(
      "Investor inquiry delivery failed.",
      error instanceof Error ? error.name : "Unknown error",
    );
    return Response.json(
      {
        error:
          "We could not confirm delivery. Please email us directly before retrying.",
      },
      { status: 502 },
    );
  }
  return Response.json({ ok: true });
}
