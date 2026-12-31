import "server-only";

import { readBody } from "@/lib/server/read-body";
import { SmtpConfigurationError } from "@/lib/server/smtp";
import { contactSchema, type ContactInquiry } from "./contact";

type ContactDependencies = {
  checkRateLimit: (
    request: Request,
  ) => Promise<{ allowed: boolean; reset: number }>;
  sendContact: (contact: ContactInquiry) => Promise<void>;
};

export async function handleContact(
  request: Request,
  dependencies: ContactDependencies,
) {
  if (
    request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  ) {
    return Response.json(
      { error: "Please submit the form from this page." },
      { status: 415 },
    );
  }

  let rate;
  try {
    rate = await dependencies.checkRateLimit(request);
  } catch {
    console.error("Corporate contact rate limiter is unavailable.");
    return Response.json(
      {
        error: "The form is temporarily unavailable. Please email us directly.",
      },
      { status: 503 },
    );
  }
  if (!rate.allowed) {
    const retryAfter = Math.max(1, Math.ceil((rate.reset - Date.now()) / 1000));
    return Response.json(
      { error: "Too many submissions. Please wait before trying again." },
      { status: 429, headers: { "Retry-After": String(retryAfter) } },
    );
  }

  let body: string | null;
  try {
    body = await readBody(request);
  } catch {
    return Response.json(
      { error: "The message could not be read." },
      { status: 400 },
    );
  }
  if (body === null) {
    return Response.json(
      { error: "The message is too large." },
      { status: 413 },
    );
  }

  let input: unknown;
  try {
    input = JSON.parse(body);
  } catch {
    return Response.json(
      { error: "Please provide a valid message." },
      { status: 400 },
    );
  }
  const inquiry = contactSchema.safeParse(input);
  if (!inquiry.success) {
    return Response.json(
      {
        error:
          "Please review your details and try again. FuelIQ NG product support must use its support channels.",
      },
      { status: 400 },
    );
  }
  try {
    await dependencies.sendContact(inquiry.data);
  } catch (error) {
    if (error instanceof SmtpConfigurationError) {
      console.error("Corporate contact delivery is not configured.");
      return Response.json(
        {
          error:
            "Contact delivery is temporarily unavailable. Please email us directly.",
        },
        { status: 503 },
      );
    }
    console.error(
      "Corporate contact delivery failed.",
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
