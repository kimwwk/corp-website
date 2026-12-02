import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

/*
 * FAQ — hairline accordion rows (the /ai-starters recipe): question in ink,
 * answer in body copy, capped at the prose measure. Plain-text answers, so
 * the same strings feed the FAQPage JSON-LD. Use inside a `staggered`
 * `layout="split"` Section (eyebrow "FAQ"), with `split` set: on `lg` the list
 * then starts level with the section's eyebrow (no top margin).
 *
 * `hiddenUntilFound` keeps closed answers in the DOM (server HTML ships them
 * `hidden`; after hydration they become `hidden="until-found"`), so crawlers
 * read every answer and find-in-page opens the matching one. They still look
 * closed: the hidden panel takes no space.
 *
 * `body` (optional) renders in place of `answer` when an answer carries
 * inline links (linkInline). `answer` stays the plain-text version, so the
 * FAQPage JSON-LD keeps reading the same strings.
 */
export function FaqList({
  faqs,
  split = false,
  className,
}: {
  faqs: { question: string; answer: string; body?: React.ReactNode }[];
  /** In a split Section: drops the top margin on `lg`. */
  split?: boolean;
  className?: string;
}) {
  return (
    <Reveal delay={80}>
      <Accordion
        hiddenUntilFound
        className={cn(
          "mt-8 max-w-3xl border-y border-border",
          split && "lg:mt-0",
          className,
        )}
      >
        {faqs.map((faq, i) => (
          <AccordionItem key={i} value={`faq-${i}`}>
            <AccordionTrigger className="gap-4 py-5 text-base font-medium text-foreground hover:no-underline md:text-lg">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">
              <p>{faq.body ?? faq.answer}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Reveal>
  );
}
