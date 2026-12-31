"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";

const fieldClass =
  "mt-2 min-h-12 w-full border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/70";
const labelClass = "block text-sm font-medium";

export function InvestorInquiryForm({
  contactEmail,
}: {
  contactEmail: string;
}) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fields = new FormData(form);
    setState("sending");
    setErrorMessage("");

    try {
      const response = await fetch("/api/investor-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"),
          email: fields.get("email"),
          organization: fields.get("organization"),
          role: fields.get("role"),
          message: fields.get("message"),
        }),
      });
      const payload: unknown = await response.json();
      if (!response.ok) {
        const message =
          typeof payload === "object" &&
          payload !== null &&
          "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : "We could not confirm delivery. Please email us directly before retrying.";
        setErrorMessage(message);
        setState("error");
        return;
      }
      if (
        typeof payload !== "object" ||
        payload === null ||
        !("ok" in payload) ||
        payload.ok !== true
      ) {
        throw new Error("Unexpected inquiry response");
      }
      form.reset();
      setState("sent");
    } catch {
      setErrorMessage(
        "We could not confirm delivery. Please email us directly before retrying.",
      );
      setState("error");
    }
  }

  return (
    <form
      action="/api/investor-inquiries"
      method="post"
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <p className="text-sm leading-7 text-muted-foreground">
        Fields marked required must be completed. Please do not include
        confidential financial information in your initial inquiry.
      </p>
      <noscript>
        <p className="text-sm text-muted-foreground">
          JavaScript is required to send this form. Please email{" "}
          <a
            className="text-primary underline"
            href={`mailto:${contactEmail}?subject=Investor%20Inquiry`}
          >
            {contactEmail}
          </a>{" "}
          instead.
        </p>
      </noscript>
      <fieldset
        disabled={state === "sending"}
        className="space-y-6 disabled:opacity-70"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <label className={labelClass} htmlFor="investor-name">
            Name (required)
            <input
              id="investor-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={120}
              className={fieldClass}
            />
          </label>
          <label className={labelClass} htmlFor="investor-email">
            Email (required)
            <input
              id="investor-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              className={fieldClass}
            />
          </label>
          <label className={labelClass} htmlFor="investor-organization">
            Organization
            <input
              id="investor-organization"
              name="organization"
              type="text"
              autoComplete="organization"
              maxLength={160}
              className={fieldClass}
            />
          </label>
          <label className={labelClass} htmlFor="investor-role">
            Role
            <input
              id="investor-role"
              name="role"
              type="text"
              autoComplete="organization-title"
              maxLength={120}
              className={fieldClass}
            />
          </label>
        </div>
        <label className={labelClass} htmlFor="investor-message">
          Inquiry (required)
          <textarea
            id="investor-message"
            name="message"
            rows={6}
            required
            maxLength={5000}
            className={fieldClass}
          />
        </label>
        <Button type="submit" disabled={state === "sending"}>
          {state === "sending" ? "Sending inquiry..." : "Send investor inquiry"}
        </Button>
      </fieldset>
      {state === "sent" && (
        <p role="status" className="text-sm leading-7 text-primary">
          Your inquiry was accepted for delivery. Thank you for getting in
          touch.
        </p>
      )}
      {state === "error" && (
        <p role="alert" className="text-sm leading-7 text-foreground">
          {errorMessage}{" "}
          <a
            className="text-primary underline"
            href={`mailto:${contactEmail}?subject=Investor%20Inquiry`}
          >
            {contactEmail}
          </a>
        </p>
      )}
    </form>
  );
}
