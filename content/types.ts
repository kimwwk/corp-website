/*
 * Content types for the service, use-case and resource pages. Copy lives in
 * the sibling files (`services.ts`, `use-cases.ts`, …) and the templates in
 * `components/templates/` render it, so copy changes never touch layout code.
 *
 * Any copy field not written yet holds the literal string "TODO(copy)".
 * `isTodo()` lets templates keep those placeholders out of structured data.
 */

export const TODO_MARKER = "TODO(copy)";

/** True while a copy field still holds the "TODO(copy)" placeholder. */
export function isTodo(value: string | undefined | null): boolean {
  return value == null || value.includes(TODO_MARKER);
}

export type ServiceSlug =
  | "ai-consulting"
  | "website-management"
  | "ai-automation"
  | "app-development";

export type UseCaseSlug =
  | "wordpress-support"
  | "law-firm-seo"
  | "invoice-automation"
  | "ai-receptionist"
  | "ai-follow-up-emails";

export type ResourceSlug =
  | "generative-engine-optimization"
  | "ai-automation"
  | "wordpress-seo";

export type ProofId =
  | "executive-assistant"
  | "file-and-document-management"
  | "law-firm-work"
  | "conversational-ai"
  | "sprinting-run"
  | "our-pot";

export type TestimonialId =
  | "yongling-zheng"
  | "alan-kong"
  | "michaelangelo-agbodike"
  | "joyce-yan"
  | "matthew-obrian"
  | "abdou-rakib-abente";

/** A link card's icon tile, by key (serializable): the components layer maps
    each key to its Lucide icon (components/sections/card-icon.tsx). */
export type CardIcon =
  | "compass"
  | "globe"
  | "workflow"
  | "smartphone"
  | "wrench"
  | "scale"
  | "receipt-text"
  | "phone-call"
  | "mail-check"
  | "book-open";

/** Every proof item carries exactly one of these labels. Never "Case Study". */
export type ProofLabel =
  | "Client build"
  | "Track record"
  | "Our product"
  | "Demo"
  | "Capability";

export type Proof = {
  id: ProofId;
  label: ProofLabel;
  title: string;
  body: string;
  /** Before → after delta row (the client-build recipe). */
  from?: string;
  to?: string;
  /** Rendered by StatRow; `note` is one short sentence under the label. */
  stats?: { n: string; label: string; note?: string }[];
  /** Small mono footnote under the stats, e.g. "A worked example …". */
  foot?: string;
  /** Closing pull-line under the item. */
  pullLine?: string;
  href?: string;
  /** "Our product" items only: status line and icon, rendered by ShowcaseProducts. */
  status?: string;
  icon?: string;
};

export type Faq = { question: string; answer: string };

/**
 * One price card (rendered by `PriceCard` in components/sections/). AI Starters
 * holds its three in the page; a service page's `howToStart.offer` holds one.
 *
 * `tone`, from quiet to premium: "quiet" (no fill, hairline ring), "highlight"
 * (the featured card: white, primary ring, soft shadow) or "deep" (a green
 * card, re-themed by `band-green`, deepest shadow).
 * A bullet's or guarantee's `text` follows its bold `lead`, with a space
 * unless it starts with punctuation (", so it keeps running…").
 */
export type OfferCard = {
  tone: "quiet" | "highlight" | "deep";
  eyebrow: string;
  name: string;
  /** Display price, e.g. "$1,250". */
  price: string;
  /** Struck-through earlier price, e.g. "$750". */
  was?: string;
  /** Mono unit after the price, e.g. "/ month", "CAD". None on a free offer. */
  unit?: string;
  /** The line under the hairline. */
  intro: string;
  bullets: { lead?: string; text: string }[];
  /** Follows a bold "Best for:". */
  bestFor?: string;
  guarantee?: { lead: string; text: string };
  /** Small caption lines, e.g. billing terms. */
  notes?: string[];
  cta: {
    label: string;
    href: string;
    event: string;
    eventProps?: Record<string, string>;
    /** "filled" is the primary pill: at most one filled card per surface. */
    style: "filled" | "outline";
    arrow?: boolean;
  };
};

export type Testimonial = {
  id: TestimonialId;
  name: string;
  /** Caption shown under the name: where it was published ("From LinkedIn"),
      or company and role when there is no public review source. */
  caption: string;
  /** A short verbatim excerpt that fits the pages it appears on, one string per paragraph. */
  quote: string[];
  /** Where the quote was published. Public sources only. */
  source: { channel: string; url?: string; date?: string };
  /** How the person knows Kim, per the site-structure decision. Not rendered. */
  relationship: string;
  /** Service pages it appears on. Every testimonial also appears on Home. Never About. */
  services: ServiceSlug[];
};

export type Service = {
  slug: ServiceSlug;
  name: string;
  /** Its cards' icon tile (Home, /services, a post's Related card). */
  icon: CardIcon;
  /** Primary keyword. The title tag must contain it. */
  keyword: string;
  secondaryKeywords: string[];
  title: string;
  description: string;
  /** One sentence for the cards on Home and /services. */
  cardLine: string;
  h1: string;
  lead: string;
  /** Each section's h2, under its eyebrow (Pain points, What's included, …).
      `useCases` is required when the service lists use cases. */
  headings: {
    painPoints: string;
    included: string;
    useCases?: string;
    howToStart: string;
    questions: string;
  };
  /** "Results": a stat row (1–3 stats, each with an optional one-sentence
      `note`) and an optional source footnote, rendered right after Pain
      points. None: no Results section. */
  results?: { stats: { n: string; label: string; note?: string }[]; foot?: string };
  /** "Pain points": 4–6 problems this service fixes. */
  problems: string[];
  /** "What's included": one row each. */
  included: { title: string; body: string }[];
  /** "Use cases": the cards, in order. A use case belongs to one service
      (`UseCase.parent`, which groups it on /use-cases) but may be listed on
      other service pages too (AI Consulting lists AI Automation's). */
  useCases: UseCaseSlug[];
  proof: ProofId[];
  /** "How to start": packages (one line each, the package name a plain row heading) or a
      quote after a free call. An `offer` is a price card under the lines (AI Automation:
      Build For You) whose button is the section's one CTA; without one, the section's CTA is
      "See packages and prices" (AI Consulting). */
  howToStart:
    | {
        kind: "packages";
        lines: { package: string; line: string }[];
        offer?: OfferCard;
      }
    | { kind: "quote"; line: string };
  /** Up to 5. */
  faqs: Faq[];
  closing: { title: string; lead?: string };
};

export type UseCase = {
  slug: UseCaseSlug;
  name: string;
  /** Its cards' icon tile (/use-cases, its service page, a post's Related card). */
  icon: CardIcon;
  parent: ServiceSlug;
  /** Primary keyword, or null when none was measured (AI Follow-Up Emails). */
  keyword: string | null;
  secondaryKeywords: string[];
  title: string;
  description: string;
  cardLine: string;
  h1: string;
  /** The problem in one line, under the H1. */
  problemLine: string;
  /** Each page-specific section's h2, under its eyebrow. */
  headings: { problem: string; setup: string; questions: string };
  /** "The problem": paragraphs. */
  problem: string[];
  /** "How we set it up": steps, using the tools the business already has. */
  setup: { title: string; body: string }[];
  /** "Tool or done for you?": research pages only. */
  toolOrDone?: { tool: string; doneForYou: string };
  /** One extra section after "How we set it up", e.g. WordPress website design. */
  extraSection?: { eyebrow: string; title: string; body: string[] };
  proof: ProofId[];
  /** Render the proof right after the hero band (results first) instead of
      after "Tool or done for you?". */
  proofFirst?: boolean;
  /** "Works with": the tools it connects to. */
  worksWith: string[];
  /** Up to 5. */
  faqs: Faq[];
  closing: { title: string; lead?: string };
  /** Inline links in the page's prose. Each `text` appears exactly once in
      the problem paragraphs and FAQ answers, and renders there as a tracked
      inline link (linkInline) to `href`. The FAQ JSON-LD keeps the plain text. */
  links?: { text: string; href: string; event: string }[];
};

export type Block =
  | { type: "h2" | "p"; text: string }
  | { type: "ul"; items: string[] };

export type ResourcePost = {
  slug: ResourceSlug;
  /** The post's name in the site outline. */
  name: string;
  /** Short label for the footer and nav lists. */
  shortName: string;
  /** Primary keyword. The title tag must contain it. */
  keyword: string;
  secondaryKeywords: string[];
  title: string;
  h1: string;
  description: string;
  /** Publication date, ISO format (YYYY-MM-DD). */
  date: string;
  cardLine: string;
  /** The answer in 2–3 sentences, before the full post. */
  shortAnswer: string;
  body: Block[];
  related: { kind: "service"; slug: ServiceSlug } | { kind: "use-case"; slug: UseCaseSlug };
  linkedinUrl?: string;
  closing: { title: string; lead?: string };
};

/** Copy for an overview page (/services, /use-cases, /resources). */
export type Overview = {
  title: string;
  description: string;
  eyebrow: string;
  h1: string;
  lead: string;
  /** The sr-only h2 of a single, ungrouped card section (/services,
      /resources): the cards follow the header directly. */
  cardsLabel?: string;
  /** /use-cases: the h2 under each group's service-name eyebrow. */
  groupTitles?: Partial<Record<ServiceSlug, string>>;
  closing: { title: string; lead?: string };
};
