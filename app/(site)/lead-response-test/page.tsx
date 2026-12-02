import type { Metadata } from "next";

import { JsonLd } from "@/components/json-ld";
import { LeadResponseTestForm } from "@/components/lead-response-test-form";
import {
  Band,
  cardSurface,
  CtaRow,
  FaqList,
  LedgerList,
  Section,
  StepRows,
} from "@/components/sections";
import { TrackedLink } from "@/components/tracked-link";
import { servicePath } from "@/content/services";
import { pathForUseCase } from "@/content/use-cases";
import type { UseCaseSlug } from "@/content/types";
import { breadcrumbs, faqPage, pageMetadata, service } from "@/lib/seo";
import { cn } from "@/lib/utils";

/*
 * Free Lead Response Test (2026-12-02). A business owner gives us their
 * website; Kivov sends one realistic enquiry, watches the replies for 3
 * business days and Kim emails a report. The page only collects the request: the
 * form posts to the same n8n webhook as the contact form (see
 * components/lead-response-test-form.tsx).
 *
 * Sections: hero band · What you get back · How it works · Why it matters ·
 * the request form (#request, the hero CTA's target) · FAQ (split).
 *
 * SEO pass (2026-12-02): "lead response test" has no measurable search
 * volume; "speed to lead" (17 a month in Toronto, 83 in Canada) is the
 * closest measured phrase. Its page 1 is mostly guides, so it goes in the
 * title as a second phrase and the h1 and slug stay. The AI Receptionist
 * use case links here.
 */
const SOURCE_PAGE = "lead-response-test";
const PATH = "/lead-response-test";

export const metadata: Metadata = pageMetadata({
  title: "Free Lead Response Test: Check Your Speed to Lead | Kivov Digital",
  description:
    "How fast does your business answer a new enquiry? We send one realistic enquiry through your website and email you the reply times and one thing to fix first.",
  path: PATH,
});

const linkInline =
  "rounded-sm font-medium text-primary underline decoration-2 decoration-primary/30 underline-offset-4 transition-colors hover:decoration-primary";

/* A bold lead and its text in a check row (the PriceBullets idiom). */
function Measure({ lead, text }: { lead: string; text: string }) {
  return (
    <>
      <span className="font-medium text-foreground">{lead}</span>: {text}
    </>
  );
}

const measures = [
  <Measure
    key="first-reply"
    lead="Time to first reply"
    text="minutes or hours until any reply arrives, automatic or from a person."
  />,
  <Measure
    key="person"
    lead="Time to a person"
    text="when someone on your team first answers."
  />,
  <Measure
    key="follow-up"
    lead="Follow-up"
    text="whether a second message arrives when the enquiry goes quiet."
  />,
  <Measure
    key="quality"
    lead="Reply quality"
    text="whether the reply answers the question and offers a clear next step, like a booking link."
  />,
];

const steps = [
  {
    title: "Tell us where to send it.",
    body: "Your website, and whether to use the contact form or an email address.",
  },
  {
    title: "We send one enquiry.",
    body: "On a weekday morning within 2 business days, written the way a real customer of your kind of business would write.",
  },
  {
    title: "We watch for 3 business days.",
    body: "Every reply, automatic or from a person, with the time it arrived.",
  },
  {
    title: "You get the report.",
    body: "By email, with the timings, the replies and the one thing to fix first.",
  },
];

/* An inline link to a use-case page inside an FAQ answer. */
function UseCaseLink({ slug, children }: { slug: UseCaseSlug; children: React.ReactNode }) {
  return (
    <TrackedLink
      href={pathForUseCase(slug)}
      event="use_case_link_clicked"
      eventProps={{ source_page: SOURCE_PAGE, use_case: slug, cta_location: "faq" }}
      className={linkInline}
    >
      {children}
    </TrackedLink>
  );
}

/* `answer` is the plain text (what a FAQPage JSON-LD would read); `body`
   renders instead when the answer carries links. */
const faqs = [
  {
    question: "Is the test free?",
    answer: "Yes. It's free, one test per business.",
  },
  {
    question: "Will my team know it's a test?",
    answer:
      "Only you will. The enquiry reads like one from a real customer, so the report shows how your team usually answers. The report tells you which message was ours.",
  },
  {
    question: "What's in the report?",
    answer:
      "The time to the first reply and to the first reply from a person, whether anyone followed up, what the replies said, and one change to make first.",
  },
  {
    question: "What will the enquiry ask?",
    answer:
      "A question a new customer of your kind of business would ask, such as availability or price. It stops before booking anything, so your calendar stays as it is.",
  },
  {
    question: "What kinds of businesses is it for?",
    answer:
      "Any business that takes enquiries through a website form or an email address: clinics, law firms, trades, agencies and more.",
  },
  {
    question: "What happens after the report?",
    answer:
      "That's up to you. If replies are slow, we can talk through ways to answer faster, such as AI automation that drafts your replies for review, or an AI receptionist for calls.",
    body: (
      <>
        That&apos;s up to you. If replies are slow, we can talk through ways to
        answer faster, such as{" "}
        <TrackedLink
          href={servicePath("ai-automation")}
          event="service_link_clicked"
          eventProps={{ source_page: SOURCE_PAGE, service: "ai-automation", cta_location: "faq" }}
          className={linkInline}
        >
          AI automation
        </TrackedLink>{" "}
        that drafts your replies for review, or an{" "}
        <UseCaseLink slug="ai-receptionist">AI receptionist</UseCaseLink> for calls.
      </>
    ),
  },
];

/* Structured data: breadcrumbs, the test as a free Service (as the Fit Check
   is on /ai-starters), and the FAQ from the plain-text answers. */
const pageJsonLd = [
  breadcrumbs(PATH, "Lead Response Test"),
  service({
    name: "Lead Response Test",
    description:
      "We send one realistic enquiry through a business's contact form or email, record every reply for 3 business days, and email a report with the reply times and the one thing to fix first.",
    path: PATH,
    price: 0,
    serviceType: "Lead response testing",
  }),
  faqPage(
    PATH,
    faqs.map((f) => ({ question: f.question, text: f.answer })),
  ),
];

export default function LeadResponseTestPage() {
  return (
    <>
      <JsonLd graph={pageJsonLd} />
      {/* 1 — Hero band */}
      <Band
        hero="page"
        eyebrow="Free lead response test"
        title="How fast does your business answer a new enquiry?"
        depth="bottom-right"
      >
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          Give us your website. We send one realistic enquiry through your
          contact form or email, then record when replies arrive, what they
          say, and whether anyone follows up. You get a short report with the
          times and one thing to fix first.
        </p>
        <CtaRow
          tone="band"
          primary={{
            label: "Request my free test",
            arrow: true,
            href: "#request",
            event: "lead_response_test_cta_clicked",
            eventProps: { source_page: SOURCE_PAGE, cta_location: "hero" },
          }}
        />
      </Band>

      {/* 2 — What you get back */}
      <Section
        flush
        eyebrow="What you get back"
        title="4 things we measure from one test enquiry"
      >
        <LedgerList items={measures} columns={2} className="mt-8" />
      </Section>

      {/* 3 — How it works */}
      <Section
        staggered
        eyebrow="How it works"
        title="4 steps, about a week from request to report"
      >
        <StepRows steps={steps} />
      </Section>

      {/* 4 — Why it matters */}
      <Section
        eyebrow="Why it matters"
        title="Many enquiries wait a day or more"
        lead={
          <>
            In a 2011{" "}
            <a
              href="https://hbr.org/2011/03/the-short-life-of-online-sales-leads"
              target="_blank"
              rel="noopener noreferrer"
              className={linkInline}
            >
              Harvard Business Review audit
            </a>{" "}
            of 2,241 US companies, 24% took more than 24 hours to answer an
            online enquiry, and 23% never answered at all.
          </>
        }
      />

      {/* 5 — The request form (the hero CTA scrolls here) */}
      <Section
        id="request"
        eyebrow="Request your test"
        title="Where should we send the enquiry?"
        lead="It takes a minute. Only you will know a test is coming, and the report comes from kimwong@kivov.ca."
      >
        <div className={cn(cardSurface, "mt-10 max-w-3xl p-6 sm:p-8")}>
          <LeadResponseTestForm sourcePage={SOURCE_PAGE} />
        </div>
      </Section>

      {/* 6 — Questions */}
      <Section
        staggered
        layout="split"
        eyebrow="FAQ"
        title="Common questions about the test"
      >
        <FaqList split faqs={faqs} />
      </Section>
    </>
  );
}
