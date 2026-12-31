"use client";

import { useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import {
  contactCategories,
  contactCategoryLabels,
} from "@/features/contact/lib/categories";

const fieldClass =
  "mt-2 min-h-12 w-full border border-border bg-background px-4 py-3 text-foreground placeholder:text-muted-foreground/70";
const labelClass = "block text-sm font-medium";

export function ContactForm({ email }: { email: string }) {
  const [category, setCategory] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">(
    "idle",
  );
  const [errorMessage, setErrorMessage] = useState("");
  const productSupport = category === "fueliq-support";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (productSupport) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    setState("sending");
    setErrorMessage("");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fields.get("name"),
          email: fields.get("email"),
          company: fields.get("company"),
          category: fields.get("category"),
          message: fields.get("message"),
          website: fields.get("website"),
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
        throw new Error("Unexpected contact response");
      }
      form.reset();
      setCategory("");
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
      action="/api/contact"
      method="post"
      onSubmit={handleSubmit}
      className="space-y-6"
    >
      <p className="text-sm leading-7 text-muted-foreground">
        Use this form for corporate matters only. Fields marked required must be
        completed.
      </p>
      <noscript>
        <p className="text-sm text-muted-foreground">
          JavaScript is required to send this form. Please email{" "}
          <a className="text-primary underline" href={`mailto:${email}`}>
            {email}
          </a>{" "}
          instead.
        </p>
      </noscript>
      <fieldset
        disabled={state === "sending"}
        className="space-y-6 disabled:opacity-70"
      >
        <div className="grid gap-6 sm:grid-cols-2">
          <label className={labelClass} htmlFor="contact-name">
            Name (required)
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              required
              maxLength={120}
              className={fieldClass}
            />
          </label>
          <label className={labelClass} htmlFor="contact-email">
            Email (required)
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={254}
              className={fieldClass}
            />
          </label>
          <label className={labelClass} htmlFor="contact-company">
            Company
            <input
              id="contact-company"
              name="company"
              autoComplete="organization"
              maxLength={160}
              className={fieldClass}
            />
          </label>
          <label className={labelClass} htmlFor="contact-category">
            Subject category (required)
            <select
              id="contact-category"
              name="category"
              required
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className={fieldClass}
            >
              <option value="">Select a category</option>
              {contactCategories.map((value) => (
                <option key={value} value={value}>
                  {contactCategoryLabels[value]}
                </option>
              ))}
              <option value="fueliq-support">FuelIQ NG product support</option>
            </select>
          </label>
        </div>
        {productSupport && (
          <p
            role="status"
            className="border border-primary/40 bg-primary/10 p-4 text-sm leading-7 text-foreground"
          >
            FuelIQ NG product inquiries cannot be sent through this corporate
            form.{" "}
            <a href="#fueliq-support" className="text-primary underline">
              Use the FuelIQ NG channels below.
            </a>
          </p>
        )}
        <label className={labelClass} htmlFor="contact-message">
          Message (required)
          <textarea
            id="contact-message"
            name="message"
            rows={6}
            required
            maxLength={5000}
            className={fieldClass}
          />
        </label>
        <div aria-hidden="true" className="absolute left-[-10000px]">
          <label htmlFor="contact-website">Leave this field empty</label>
          <input
            id="contact-website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
          />
        </div>
        <Button type="submit" disabled={state === "sending" || productSupport}>
          {state === "sending"
            ? "Sending message..."
            : "Send corporate inquiry"}
        </Button>
      </fieldset>
      {state === "sent" && (
        <p role="status" className="text-sm leading-7 text-primary">
          Your message was accepted for delivery. Thank you for getting in
          touch.
        </p>
      )}
      {state === "error" && (
        <p role="alert" className="text-sm leading-7 text-foreground">
          {errorMessage}{" "}
          <a className="text-primary underline" href={`mailto:${email}`}>
            {email}
          </a>
        </p>
      )}
    </form>
  );
}
