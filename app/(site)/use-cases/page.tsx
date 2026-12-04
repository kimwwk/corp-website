import type { Metadata } from "next";

import { OverviewPage } from "@/components/templates/overview-page";
import { overviews } from "@/content/overviews";
import { services } from "@/content/services";
import { pathForUseCase, useCases } from "@/content/use-cases";
import { pageMetadata } from "@/lib/seo";

/* Use cases overview: the use-case pages as cards, grouped by their parent
   service (`UseCase.parent`). A service page may also list use cases it is
   not the parent of (AI Consulting), so the groups follow `parent`, not
   `Service.useCases`; each use case appears once. */
export const metadata: Metadata = pageMetadata({
  title: overviews.useCases.title,
  description: overviews.useCases.description,
  path: "/use-cases",
});

export default function UseCasesOverviewPage() {
  const groups = services
    .map((s) => ({ service: s, cases: useCases.filter((u) => u.parent === s.slug) }))
    .filter(({ cases }) => cases.length > 0)
    .map(({ service: s, cases }) => ({
      label: s.name,
      title: overviews.useCases.groupTitles?.[s.slug],
      cards: cases.map((u) => ({
        icon: u.icon,
        title: u.name,
        body: u.cardLine,
        href: pathForUseCase(u.slug),
        event: "use_case_card_clicked",
        eventProps: { source_page: "use-cases", use_case: u.slug },
      })),
    }));
  return (
    <OverviewPage
      overview={overviews.useCases}
      path="/use-cases"
      sourcePage="use-cases"
      groups={groups}
    />
  );
}
