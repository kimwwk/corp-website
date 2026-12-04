import type { Cta } from "@/components/sections";

/*
 * The CTAs the page templates repeat. `source_page` is the page slug (resource
 * posts prefix theirs with `resource_`) so analytics can tell the new pages
 * apart.
 *
 * At most 2 CTAs per section, the second only when it is relevant to this
 * page's reader. Hero and closing bands (Kim, 2026-12-04): every page leads
 * with "Contact us" and offers "See all use cases" as a text link
 * (`leadCtas`). The /use-cases overview shows "Contact us" alone, since the
 * link would point at the page itself.
 *
 * Sections about one offer keep their own CTA: service "How to start" shows
 * "Book a free call" (Website Management, App Development) or "See packages
 * and prices" (AI Consulting).
 */

/** The hero or closing-band CTAs: "Contact us" as the pill, "See all use
    cases" as the text link. */
export function leadCtas(
  sourcePage: string,
  ctaLocation: string,
  arrow = false,
): { primary: Cta; secondary: Cta[] } {
  return {
    primary: {
      label: "Contact us",
      arrow,
      href: "/contact",
      event: "contact_cta_clicked",
      eventProps: { source_page: sourcePage, cta_location: ctaLocation },
    },
    secondary: [
      {
        label: "See all use cases",
        href: "/use-cases",
        event: "use_cases_cta_clicked",
        eventProps: { source_page: sourcePage, cta_location: ctaLocation },
      },
    ],
  };
}

/* "See packages and prices" (/ai-starters): AI Consulting's one "How to start" CTA. */
export function aiStartersCta(sourcePage: string, ctaLocation: string): Cta {
  return {
    label: "See packages and prices",
    href: "/ai-starters",
    event: "ai_starters_cta_clicked",
    eventProps: { source_page: sourcePage, cta_location: ctaLocation },
  };
}

/*
 * "Book a free call": the one "How to start" CTA on services where work
 * starts with a call and a quote (`howToStart.kind` "quote": Website
 * Management, App Development). Same event as every other /book link on the
 * site.
 */
export function bookCallCta(sourcePage: string, ctaLocation: string): Cta {
  return {
    label: "Book a free call",
    href: "/book",
    event: "booking_cta_clicked",
    eventProps: { source_page: sourcePage, cta_location: ctaLocation },
  };
}
