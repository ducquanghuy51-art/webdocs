import type { TemplateProps } from "@webdocs/domain-visuals/contracts";
import { BookTimelineRail } from "../../../primitives/diagrams/book-timeline-rail.tsx";

import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { BookAnalysisStyles, toPrimitiveItem } from "./book-analysis-shared.tsx";
import { bookTimelineEvolutionProfile } from "./book-timeline-evolution-profile.ts";

export type BookTimelineEvolutionSectionProps = TemplateProps<"book", "timeline-evolution">;

export function BookTimelineEvolutionSection(props: BookTimelineEvolutionSectionProps) {
  return (
    <>
      <BookAnalysisStyles />
      <BookTemplateSection
        profile={bookTimelineEvolutionProfile}
        props={props}
        eyebrow="Dòng thời gian"
        body={() => (
          <BookTimelineRail
            orientation="vertical"
            items={props.milestones.map((milestone) => ({
              ...toPrimitiveItem(milestone),
              time: typeof milestone === "string" ? "" : milestone.time,
            }))}
          />
        )}
      />
    </>
  );
}
