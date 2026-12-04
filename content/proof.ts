import type { Proof, ProofId } from "@/content/types";

/*
 * Proof items, transcribed verbatim from the former /showcase page (and its
 * products from components/showcase-products.tsx). Placement is in
 * SITE-STRUCTURE-DECISION.md "Proof on each page": each page lists the ids it
 * shows. The "Coaching cards" track-record item was dropped. The law firm
 * item is new and never names the client.
 */
/* The law firm's results: the `law-firm-work` item and Website Management's
   Results section show the same three stats and footnote. */
export const lawFirmStats: NonNullable<Proof["stats"]> = [
  {
    n: "+26%",
    label: "Times shown in Google legal searches",
    note: "More people looking for a lawyer see the firm.",
  },
  {
    n: "+84%",
    label: "Times shown in Google's AI answers",
    note: "More people see the firm when Google answers with AI.",
  },
  {
    n: "+88%",
    label: "Google clicks from legal searches",
    note: "More people visit the website: more potential clients coming in.",
  },
  {
    n: "+41%",
    label: "Visits from AI assistants like ChatGPT",
    note: "More people reach the website from ChatGPT.",
  },
];

export const lawFirmFoot =
  'Google Search Console and Google Analytics, Canada, the month to late November 2026 vs the month before. Legal searches are searches for legal services, such as "real estate lawyer".';

export const proof: Proof[] = [
  {
    id: "executive-assistant",
    label: "Client build",
    title: "Executive-assistant work",
    body: "After every call, AI drafts the follow-up email in your voice, ready to review and send. It never sends on its own.",
    from: "15 to 30 minutes per follow-up",
    to: "a 2-minute review",
    stats: [
      { n: "89%", label: "Less time on follow-up" },
      { n: "208 hrs", label: "Back per year" },
      { n: "$6,240", label: "Back per year" },
    ],
    foot: "A worked example. Live build with a Toronto mortgage team.",
    pullLine: "The follow-up email is just the first thing we taught it.",
  },
  {
    id: "file-and-document-management",
    label: "Client build",
    title: "File and document management",
    body: "Built for a $10M+ revenue company. Vendor invoices arrive as PDFs, every layout different. AI reads them, checks its own totals, and clean data goes into the ERP.",
    from: "1 hour a day, typed by hand",
    to: "5 minutes of review",
    stats: [
      { n: "92%", label: "Less time on entry" },
      { n: "238 hrs", label: "Back per year" },
      { n: "$7,150", label: "Back per year" },
    ],
    foot: "A worked example at $30/hr. Not a quote.",
  },
  {
    id: "law-firm-work",
    label: "Client build",
    title: "Results for a Canadian real estate and family law firm.",
    body: "We set up tracking, so the firm knows where each enquiry comes from. We also fix technical issues, check that every call and form reaches the firm, and manage its Google Business Profile, content and website.",
    stats: lawFirmStats,
    foot: lawFirmFoot,
    pullLine: "The firm now gets more enquiries than before.",
  },
  {
    id: "conversational-ai",
    // Open item 2 in the decision file: "Capability" or "Demo" is Kim's call.
    label: "Capability",
    title: "Conversational AI",
    body: "Agents that talk with your customers naturally, by text or voice: qualify, answer, book.",
  },
  {
    id: "sprinting-run",
    label: "Our product",
    title: "sprinting.run",
    body: "Periodization software for sprint coaches, with AI session planning built in.",
    status: "Live on Web",
    href: "https://sprinting.run",
    icon: "/sprinting-run-icon.png",
  },
  {
    id: "our-pot",
    label: "Our product",
    title: "our-pot",
    body: "Household expense tracking. Say what you spent, review the entry, approve.",
    status: "Available on Android",
    href: "https://our-pot-site.kivov-digital.workers.dev/",
    icon: "/our-pot-icon.png",
  },
];

/** Resolve a page's proof ids, in the order the page lists them. */
export function proofItems(ids: ProofId[]): Proof[] {
  return ids.map((id) => {
    const item = proof.find((p) => p.id === id);
    if (!item) throw new Error(`Unknown proof id: ${id}`);
    return item;
  });
}
