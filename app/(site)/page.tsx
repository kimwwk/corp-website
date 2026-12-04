import type { Metadata } from "next";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Marker } from "@/components/marker";
import { Reveal } from "@/components/reveal";
import {
  Band,
  CardGrid,
  CtaRow,
  LedgerList,
  LinkCueArrow,
  linkCueLabel,
  LinkList,
  MonoLabel,
  Section,
  StatRow,
  StepRows,
  Support,
  TestimonialGrid,
} from "@/components/sections";
import { leadCtas } from "@/components/templates/ctas";
import { TrackedLink } from "@/components/tracked-link";
import { homeSections } from "@/content/home";
import { sectionHeadings } from "@/content/section-headings";
import { servicePath, services as servicePages } from "@/content/services";
import { testimonials } from "@/content/testimonials";
import { pathForUseCase, useCases } from "@/content/use-cases";
import { pageMetadata } from "@/lib/seo";

/*
 * Home — Green Ledger (Direction C). Conversion spine per the 002 split plan:
 * identity lives on /about, service depth on /services/*, prices on
 * /ai-starters, offer detail on /audit. Copy: Lindsay report 2026-07-26 with
 * Kim's hero + CTA revisions.
 *
 * Order (shortened 2026-12-04 so results and specific problems come early;
 * phone visitors left around the old Introduction / Core philosophy): hero ·
 * Pain points · Use Cases · Results · About Kim · How it works · Fit Check
 * band · Services · AI Workflow Audit · Two ways to work together ·
 * Testimonials · closing band. Hero and closing band show "Contact us" plus
 * "See all use cases" (components/templates/ctas.ts); the Fit Check band and
 * the audit section keep their own offer's CTA.
 *
 * The Services cards, Use Cases strip and Testimonials render from content/.
 * Composed from the section kit (components/sections/).
 */

export const metadata: Metadata = pageMetadata({
  title: "Workflow-First AI Consulting in Toronto | Kivov Digital",
  description:
    "Workflow-first AI consulting in Toronto. We help growing businesses understand how their work actually happens, find where time is lost, and build what fits.",
  path: "/",
});

const heroCtas = leadCtas("home", "hero", true);
const finalCtas = leadCtas("home", "final_cta");

const painPoints = [
  "You are copying the same information between multiple platforms.",
  "Follow-ups get delayed when the business gets busy.",
  "Important processes live inside one person’s head.",
  "The owner has become the approval point for everything.",
];

const resultStats = [
  { n: "89%", label: "Less time on follow-up emails" },
  { n: "92%", label: "Less time typing in invoices" },
  { n: "+88%", label: "More Google clicks for a law firm" },
];

const resultsFoot =
  "Worked examples from client builds for a Toronto mortgage team and a $10M+ revenue company, and Google Search Console data for a law firm client.";

const steps = [
  {
    title: "Show us how the work happens",
    body: "You walk Kim through one process as it runs today. The real process is more useful than the perfect version.",
  },
  {
    title: "We find the friction",
    body: "Where time, information or decisions get stuck.",
  },
  {
    title: "We determine what fits",
    body: "Sometimes it is a tool you already pay for. Sometimes it is an automation or an AI agent.",
  },
  {
    title: "You receive a practical plan",
    body: "Clear next steps, in order, so you know what to do first.",
  },
];

const services = [
  {
    title: "Build With You",
    href: "/ai-starters",
    lead: "For teams that want to remain actively involved in the work.",
    note: "This is not traditional coaching. We build things with you.",
  },
  {
    title: "Build For You",
    href: servicePath("ai-automation"),
    lead: "For businesses that want Kivov to design and implement the solution.",
    note: "Every project begins with understanding how the work happens. We do not build technology first and ask questions later.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero — deep green band */}
      <Band
        hero
        eyebrow="Workflow-First AI for Small Business · Toronto"
        title={
          <>
            Build the system that <Marker tone="leaf">fits your business</Marker>.
          </>
        }
        depth="bottom-right"
      >
        <p className="mt-6 max-w-2xl text-lg leading-relaxed">
          Kivov Digital helps growing businesses understand how their work
          actually happens, identify where time and information are being
          lost, and build practical AI systems around the way their people
          already work.
        </p>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed font-medium text-foreground">
          We use what fits. We connect what already works. We build what is
          missing.
        </p>
        <CtaRow tone="band" primary={heroCtas.primary} secondary={heroCtas.secondary} />
        <Support>
          Understand your workflow first. Choose the technology second.
        </Support>
      </Band>

      {/* Pain points */}
      <Section
        flush
        eyebrow="Pain points"
        title="Your team may not need another tool. You may need a better flow."
        lead={sectionHeadings.painPointsLead}
      >
        <LedgerList items={painPoints} columns={2} className="mt-8" />
        <p className="mt-10 max-w-3xl leading-relaxed">
          Before we automate anything, we help you understand your way.
        </p>
      </Section>

      {/* Use Cases strip — every use-case page with its card line
          (content/use-cases.ts) */}
      <Section
        eyebrow={homeSections.useCases.eyebrow}
        title={homeSections.useCases.title}
      >
        <LinkList
          links={useCases.map((u) => ({
            label: u.name,
            description: u.cardLine,
            href: pathForUseCase(u.slug),
            event: "use_case_link_clicked",
            eventProps: { source_page: "home", use_case: u.slug },
          }))}
        />
      </Section>

      {/* Results — one stat row from client work */}
      <Section eyebrow="Results" title={sectionHeadings.results}>
        <StatRow stats={resultStats} foot={resultsFoot} />
      </Section>

      {/* About Kim — short founder block with the original portrait */}
      <section className="border-t border-border px-6 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <Reveal>
            <MonoLabel>About Kim</MonoLabel>
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(1.9rem,4.2vw,3rem)] leading-[1.06] font-extrabold tracking-tight text-balance text-foreground">
              Meet Kim Wong
            </h2>
            <MonoLabel className="mt-4">
              AI Systems Architect. Software Engineer. Practical Builder.
            </MonoLabel>
            <p className="mt-5 max-w-3xl leading-relaxed">
              Kim Wong is the founder of Kivov Digital and a former Deloitte and
              EY consultant with more than seven years of experience across
              software development, enterprise integrations, cloud architecture,
              AI, websites, portals, and custom systems.
            </p>
            <div className="mt-8">
              <Button
                size="xl"
                className="rounded-full"
                render={
                  <TrackedLink
                    href="/about"
                    event="founder_block_clicked"
                    eventProps={{ destination: "about" }}
                  />
                }
              >
                Learn More About Kim
              </Button>
            </div>
          </Reveal>
          <Reveal delay={120}>
            <div className="relative mx-auto w-full max-w-sm">
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-3 h-full w-full rounded-2xl bg-brand-soft"
              />
              <Image
                src="/kim-headshot.jpg"
                alt="Kim Wong, founder of Kivov Digital"
                width={614}
                height={1024}
                className="relative aspect-[4/5] w-full rounded-2xl object-cover object-[center_15%] ring-1 ring-border"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* How it works — full-width hairline rows, huge numerals */}
      <Section
        staggered
        eyebrow="How it works"
        title="From one process to a practical plan."
      >
        <StepRows steps={steps} />
      </Section>

      {/* Fit Check — featured green band */}
      <Band
        id="fit-check"
        eyebrow="Free Workflow Fit Check"
        title={
          <>
            Where is work getting <Marker tone="leaf">stuck</Marker>?
          </>
        }
        depth="top-right"
      >
        <div className="mt-8 max-w-2xl space-y-4 leading-relaxed">
          <p>
            Take the free Workflow Fit Check to identify where repetitive
            work, disconnected tools, or unclear processes may be costing
            your business time.
          </p>
          <p className="font-medium text-foreground">
            You do not need to understand AI. You only need to tell us how
            the work happens today.
          </p>
        </div>
        <CtaRow
          tone="band"
          className="mt-10"
          primary={{
            label: "Take the Free Workflow Fit Check",
            href: "/fit-check",
            event: "fit_check_cta_clicked",
            eventProps: { source_page: "home", cta_location: "fit_check_band" },
          }}
        />
        <Support className="mt-6">
          Three minutes. No technical preparation. One practical place to
          begin.
        </Support>
      </Band>

      {/* Services — the four service pages as cards (content/services.ts) */}
      <Section
        flush
        staggered
        eyebrow={homeSections.services.eyebrow}
        title={homeSections.services.title}
        lead={homeSections.services.lead}
      >
        <CardGrid
          columns={4}
          cards={servicePages.map((s) => ({
            icon: s.icon,
            title: s.name,
            body: s.cardLine,
            href: servicePath(s.slug),
            event: "service_card_clicked",
            eventProps: { source_page: "home", service: s.slug },
          }))}
        />
      </Section>

      {/* Audit — condensed, links out */}
      <Section
        eyebrow="AI Workflow Audit"
        title="Before you invest in technology, understand the work."
      >
        <p className="mt-6 max-w-3xl leading-relaxed">
          The AI Workflow Audit is a focused review of one important business
          process. Kim studies how the work moves today, identifies where
          time and information are being lost, and gives you a practical plan
          for improving it.
        </p>
        <CtaRow
          primary={{
            label: "Book the AI Workflow Audit",
            href: "/book",
            event: "audit_cta_clicked",
            eventProps: { source_page: "home", cta_location: "audit_teaser" },
          }}
          secondary={{
            label: "See what the audit includes",
            href: "/audit",
            event: "audit_cta_clicked",
            eventProps: {
              source_page: "home",
              cta_location: "audit_teaser_secondary",
            },
          }}
        />
      </Section>

      {/* Services teaser rows — each row is one link to where its offer is
          priced: Build With You on /ai-starters, Build For You on the AI
          Automation page. Its heading carries the link cue at rest
          (underline + arrow scaled to the heading), since touch has no hover */}
      <Section staggered eyebrow="Building with AI" title="Two ways to work together">
        <div className="mt-8 border-b border-border">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 40}>
              <TrackedLink
                href={s.href}
                event="services_teaser_clicked"
                eventProps={{ service: s.title }}
                className="group grid gap-4 border-t border-border py-10 transition-colors hover:bg-card md:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] md:gap-12 md:py-12"
              >
                <h3 className="font-display text-[clamp(1.8rem,4vw,2.8rem)] leading-[1.06] font-extrabold tracking-tight text-foreground">
                  <span className={linkCueLabel}>{s.title}</span>
                  <LinkCueArrow className="ml-3 inline-block size-[0.75em] align-baseline" />
                </h3>
                <div>
                  <p className="max-w-[30ch] font-mono text-xs font-medium tracking-[0.14em] text-caption uppercase">
                    {s.lead}
                  </p>
                  <p className="mt-4 max-w-[56ch] font-medium text-foreground">
                    {s.note}
                  </p>
                </div>
              </TrackedLink>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Testimonials — every public testimonial (content/testimonials.ts) */}
      <Section
        staggered
        eyebrow={homeSections.testimonials.eyebrow}
        title={homeSections.testimonials.title}
      >
        <TestimonialGrid quotes={testimonials} />
      </Section>

      {/* Final CTA — green band, left-aligned like every closing band */}
      <Band breathe eyebrow="Next step" title="Start with one thing." depth="top-left">
        <p className="mt-7 max-w-2xl text-lg leading-relaxed">
          Start with one process that takes too much time, creates too much
          confusion, or depends too heavily on one person. We will help you
          understand the way it works today and determine what fits next.
        </p>
        <CtaRow
          tone="band"
          className="mt-10"
          primary={finalCtas.primary}
          secondary={finalCtas.secondary}
        />
        <Support>
          Understand the work. Use what fits. Build what is missing.
        </Support>
      </Band>
    </>
  );
}
