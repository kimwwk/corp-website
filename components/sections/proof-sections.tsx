import { ArrowRight } from "lucide-react";

import { CtaRow } from "@/components/sections/cta-row";
import { Section } from "@/components/sections/section";
import { StatRow } from "@/components/sections/stat-row";
import { ShowcaseProducts } from "@/components/showcase-products";
import { sectionHeadings } from "@/content/section-headings";
import type { Proof } from "@/content/types";

/*
 * Proof — the labelled items from content/proof.ts (the former /showcase case
 * recipe). Each item is a cream Section: its label as the eyebrow (Client
 * build, Track record, Our product, Demo, Capability; never "Case Study"),
 * the title as h2, the body as a lead, then the optional before → after
 * delta, the stat row and mono footnote (`StatRow`, the same row the Results
 * sections use) and pull-line. "Our product" items render together as one
 * Section of ShowcaseProducts cards, under the shared h2
 * `sectionHeadings.ourProducts`.
 */
const rowHeading =
  "font-display text-xl font-extrabold tracking-tight text-foreground md:text-2xl";

function ProofSection({
  item,
  flush,
  sourcePage,
}: {
  item: Proof;
  flush: boolean;
  sourcePage: string;
}) {
  const hasDelta = Boolean(item.from && item.to);
  return (
    <Section flush={flush} eyebrow={item.label} title={item.title} lead={item.body}>
      {hasDelta ? (
        <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 border-y border-border py-5">
          <span className="font-medium text-caption">{item.from}</span>
          {/* The arrow travels with the "after" pill, so a narrow screen wraps
              the pair together instead of leaving the arrow pointing at space. */}
          <span className="flex items-center gap-x-5">
            <ArrowRight className="size-5 shrink-0 text-primary" aria-hidden="true" />
            <span className="rounded-lg bg-secondary px-4 py-1.5 font-semibold text-foreground">
              {item.to}
            </span>
          </span>
        </div>
      ) : null}
      {item.stats?.length || item.foot ? (
        <StatRow stats={item.stats ?? []} foot={item.foot} topRule={!hasDelta} />
      ) : null}
      {item.pullLine ? (
        <p className={`${rowHeading} mt-10 max-w-[30em]`}>{item.pullLine}</p>
      ) : null}
      {item.href ? (
        <CtaRow
          secondary={{
            label: item.title,
            href: item.href,
            external: /^https?:/.test(item.href),
            event: "proof_link_clicked",
            eventProps: { source_page: sourcePage, proof_id: item.id },
          }}
        />
      ) : null}
    </Section>
  );
}

export function ProofSections({
  items,
  sourcePage,
  flushFirst = false,
}: {
  items: Proof[];
  /** The page slug, for analytics. */
  sourcePage: string;
  /** Drop the first section's border-t (when it follows a band). */
  flushFirst?: boolean;
}) {
  const products = items.filter((p) => p.label === "Our product");
  const others = items.filter((p) => p.label !== "Our product");
  return (
    <>
      {others.map((item, i) => (
        <ProofSection
          key={item.id}
          item={item}
          flush={flushFirst && i === 0}
          sourcePage={sourcePage}
        />
      ))}
      {products.length ? (
        <Section
          flush={flushFirst && others.length === 0}
          eyebrow="Our product"
          title={sectionHeadings.ourProducts}
        >
          <div className="mt-8">
            <ShowcaseProducts products={products} />
          </div>
        </Section>
      ) : null}
    </>
  );
}
