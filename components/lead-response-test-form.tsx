"use client";

import * as React from "react";
import { ArrowRight, Check } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { TrackedExternalLink } from "@/components/tracked-link";
import { contact } from "@/content/contact";
import { capture, trackLead } from "@/lib/analytics";
import { WEBHOOK_URL } from "@/lib/webhook";
import { cn } from "@/lib/utils";

/*
 * The Lead Response Test request (/lead-response-test). Same hand-off as the
 * contact form: one POST to the n8n webhook in the contact form's field
 * shape, so it arrives as a normal lead email. The website rides in
 * `company`; everything else is one item per line in `message`, so Kim sees
 * it even if the n8n email ignores new keys. Kim runs the test by hand.
 */
const TEST_OPTIONS = [
  { key: "form", label: "The contact form on my website" },
  { key: "email", label: "An email address" },
] as const;
type TestKey = (typeof TEST_OPTIONS)[number]["key"];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Status = "idle" | "sending" | "success" | "error";
type Field = "name" | "email" | "website" | "address" | "consent";
type Errors = Partial<Record<Field, string>>;

const FIELD_IDS: Record<Field, string> = {
  name: "lrt-name",
  email: "lrt-email",
  website: "lrt-website",
  address: "lrt-address",
  consent: "lrt-consent",
};
const FIELD_ORDER: Field[] = ["name", "email", "website", "address", "consent"];

const labelClass =
  "mb-2 block font-mono text-sm font-normal text-muted-foreground";
const errorClass = "mt-2 text-sm text-destructive";

/* "yourbusiness.com" and "https://yourbusiness.com" both count: add https://
   when there's no scheme, then it must parse as a URL with a dotted host. */
function normalizeWebsite(value: string): string | null {
  const trimmed = value.trim();
  if (!trimmed) return null;
  const withScheme = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const url = new URL(withScheme);
    if (!/^[^.\s]+(\.[^.\s]+)+$/.test(url.hostname)) return null;
    return withScheme;
  } catch {
    return null;
  }
}

/* The Fit Check's selected state: hairline ring at rest, green ring and a
   filled indicator when picked. The real input stays inside the label (sr-only),
   so the label is the whole tap target and focusing it never scrolls. */
function choiceRing(checked: boolean) {
  return checked
    ? "font-medium text-foreground ring-2 ring-primary"
    : "text-muted-foreground ring-border hover:text-foreground hover:ring-primary/50";
}

function Indicator({ checked, shape }: { checked: boolean; shape: "round" | "square" }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex size-5 shrink-0 items-center justify-center border-2 transition-colors",
        shape === "round" ? "rounded-full" : "rounded-[0.3rem]",
        checked ? "border-primary bg-primary text-primary-foreground" : "border-border",
      )}
    >
      {checked ? <Check className="size-3" strokeWidth={3} /> : null}
    </span>
  );
}

export function LeadResponseTestForm({
  sourcePage = "lead-response-test",
}: {
  sourcePage?: string;
}) {
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [website, setWebsite] = React.useState("");
  const [test, setTest] = React.useState<TestKey>("form");
  const [address, setAddress] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [consent, setConsent] = React.useState(false);
  const [errors, setErrors] = React.useState<Errors>({});
  const [status, setStatus] = React.useState<Status>("idle");
  const successRef = React.useRef<HTMLDivElement>(null);

  // The success panel is much shorter than the form: move focus (and the
  // view) to it so the confirmation is never left above the screen.
  React.useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  function clearError(field: Field) {
    if (!errors[field]) return;
    setErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "sending") return;
    const found: Errors = {};
    if (!name.trim()) found.name = "Please add your name.";
    if (!email.trim()) found.email = "Please add your email.";
    else if (!EMAIL_PATTERN.test(email.trim()))
      found.email = "That email doesn't look right.";
    const site = normalizeWebsite(website);
    if (!website.trim()) found.website = "Please add your website.";
    else if (!site) found.website = "That website doesn't look right.";
    if (test === "email") {
      if (!address.trim()) found.address = "Please add the address to test.";
      else if (!EMAIL_PATTERN.test(address.trim()))
        found.address = "That email doesn't look right.";
    }
    if (!consent) found.consent = "Please confirm you own or manage this business.";
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((f) => found[f]);
    if (firstInvalid || !site) {
      if (firstInvalid) document.getElementById(FIELD_IDS[firstInvalid])?.focus();
      return;
    }

    const testLine =
      test === "email" ? `Test: email to ${address.trim()}` : "Test: contact form";
    setStatus("sending");
    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: "",
          company: site,
          companySize: "",
          interest: "Lead Response Test",
          message: [
            `Website: ${site}`,
            testLine,
            `Notes: ${notes.trim() || "(none)"}`,
            "Owner consent: yes",
          ].join("\n"),
          source: "kivov-website-lead-response-test",
          submittedAt: new Date().toISOString(),
        }),
      });
      if (!res.ok) throw new Error(`status-${res.status}`);
      setStatus("success");
      trackLead("lead_response_test", sourcePage);
      capture("lead_response_test_submitted", {
        test_channel: test === "email" ? "email" : "contact_form",
        has_notes: Boolean(notes.trim()),
        source_page: sourcePage,
      });
    } catch (err) {
      console.error("Lead response test request failed:", err);
      setStatus("error");
      capture("lead_response_test_failed");
    }
  }

  if (status === "success") {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex scroll-mt-24 items-start gap-4 py-2 outline-none"
      >
        <div
          className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary"
          aria-hidden="true"
        >
          <Check className="size-5 text-primary" />
        </div>
        <div>
          <h2 className="mb-2 font-semibold text-foreground">Request received.</h2>
          <p className="leading-relaxed text-muted-foreground">
            We&apos;ll check the details, send the enquiry within 2 business
            days and email your
            report to <span className="font-medium text-foreground">{email.trim()}</span>{" "}
            from kimwong@kivov.ca. Keep the test to yourself, so your team
            answers the way they usually do.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-6">
      <div className="grid gap-6 sm:grid-cols-2 sm:gap-4">
        <div>
          <Label htmlFor={FIELD_IDS.name} className={labelClass}>
            Your name <span className="text-primary">*</span>
          </Label>
          <Input
            id={FIELD_IDS.name}
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              clearError("name");
            }}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "lrt-name-error" : undefined}
            className="h-11 bg-card"
          />
          {errors.name ? (
            <p id="lrt-name-error" className={errorClass}>
              {errors.name}
            </p>
          ) : null}
        </div>
        <div>
          <Label htmlFor={FIELD_IDS.email} className={labelClass}>
            Work email <span className="text-primary">*</span>
          </Label>
          <Input
            id={FIELD_IDS.email}
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError("email");
            }}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={errors.email ? "lrt-email-help lrt-email-error" : "lrt-email-help"}
            className="h-11 bg-card"
          />
          <p id="lrt-email-help" className="mt-2 text-sm text-caption">
            The report goes here.
          </p>
          {errors.email ? (
            <p id="lrt-email-error" className={errorClass}>
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor={FIELD_IDS.website} className={labelClass}>
          Business website <span className="text-primary">*</span>
        </Label>
        <Input
          id={FIELD_IDS.website}
          name="website"
          type="text"
          inputMode="url"
          required
          autoComplete="url"
          placeholder="https://yourbusiness.com"
          value={website}
          onChange={(e) => {
            setWebsite(e.target.value);
            clearError("website");
          }}
          aria-invalid={errors.website ? true : undefined}
          aria-describedby={errors.website ? "lrt-website-error" : undefined}
          className="h-11 bg-card"
        />
        {errors.website ? (
          <p id="lrt-website-error" className={errorClass}>
            {errors.website}
          </p>
        ) : null}
      </div>

      <fieldset>
        <legend className={labelClass}>
          What should we test? <span className="text-primary">*</span>
        </legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {TEST_OPTIONS.map((option) => {
            const checked = test === option.key;
            return (
              <label
                key={option.key}
                className={cn(
                  "relative flex min-h-11 cursor-pointer items-center gap-3 rounded-xl bg-card px-4 py-3.5 text-left text-sm ring-1 transition-all duration-200 has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
                  choiceRing(checked),
                )}
              >
                <input
                  type="radio"
                  name="test"
                  value={option.key}
                  checked={checked}
                  onChange={() => {
                    setTest(option.key);
                    clearError("address");
                  }}
                  className="sr-only"
                />
                <Indicator checked={checked} shape="round" />
                {option.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      {test === "email" ? (
        <div>
          <Label htmlFor={FIELD_IDS.address} className={labelClass}>
            Which address? <span className="text-primary">*</span>
          </Label>
          <Input
            id={FIELD_IDS.address}
            name="address"
            type="email"
            required
            autoComplete="off"
            placeholder="info@yourbusiness.com"
            value={address}
            onChange={(e) => {
              setAddress(e.target.value);
              clearError("address");
            }}
            aria-invalid={errors.address ? true : undefined}
            aria-describedby={errors.address ? "lrt-address-error" : undefined}
            className="h-11 bg-card"
          />
          {errors.address ? (
            <p id="lrt-address-error" className={errorClass}>
              {errors.address}
            </p>
          ) : null}
        </div>
      ) : null}

      <div>
        <Label htmlFor="lrt-notes" className={labelClass}>
          Anything we should know? <span className="text-caption">(optional)</span>
        </Label>
        <Textarea
          id="lrt-notes"
          name="notes"
          rows={3}
          placeholder="For example: we answer new enquiries on weekdays only."
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="min-h-24 resize-y bg-card"
        />
      </div>

      <div>
        <label
          className={cn(
            "relative flex min-h-11 cursor-pointer items-start gap-3 rounded-xl bg-card px-4 py-3.5 text-left text-sm leading-relaxed ring-1 transition-all duration-200 has-focus-visible:ring-3 has-focus-visible:ring-ring/50",
            errors.consent && !consent ? "ring-2 ring-destructive" : choiceRing(consent),
          )}
        >
          <input
            id={FIELD_IDS.consent}
            type="checkbox"
            name="consent"
            required
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              clearError("consent");
            }}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "lrt-consent-error" : undefined}
            className="sr-only"
          />
          <span className="mt-0.5">
            <Indicator checked={consent} shape="square" />
          </span>
          <span>
            I own or manage this business and agree to Kivov sending it one
            test enquiry.
          </span>
        </label>
        {errors.consent ? (
          <p id="lrt-consent-error" className={errorClass}>
            {errors.consent}
          </p>
        ) : null}
      </div>

      {status === "error" && (
        <Card
          className="bg-destructive/5 ring-destructive/30 [--card-spacing:--spacing(5)]"
          role="alert"
        >
          <CardContent>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Something went wrong sending your request. Please email{" "}
              <TrackedExternalLink
                href={`mailto:${contact.email}?subject=Lead%20Response%20Test`}
                event="contact_channel_clicked"
                eventProps={{ source_page: sourcePage, channel: "email", cta_location: "form_error" }}
                ga={{
                  event: "contact_click",
                  params: { method: "email", source_page: sourcePage, cta_location: "form_error" },
                }}
                className="rounded-sm font-medium text-primary hover:text-primary-hover"
              >
                {contact.email}
              </TrackedExternalLink>{" "}
              or WhatsApp {contact.phoneDisplay}.
            </p>
          </CardContent>
        </Card>
      )}

      <div className="pt-2">
        <Button
          type="submit"
          size="xl"
          disabled={status === "sending"}
          className={cn("rounded-full", status === "sending" && "cursor-wait")}
        >
          {status === "sending" ? (
            "Sending…"
          ) : (
            <>
              Request my free test
              <ArrowRight data-icon="inline-end" aria-hidden="true" />
            </>
          )}
        </Button>
      </div>
    </form>
  );
}
