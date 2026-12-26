import type { TemplateProps } from "@webdocs/domain-visuals/contracts";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { BookAnalysisStyles, BookAnalysisFigure } from "./book-analysis-shared.tsx";
import { bookDataStoryChartProfile } from "./book-data-story-chart-profile.ts";

export type BookDataStoryChartSectionProps = TemplateProps<"book", "data-story-chart">;

export function BookDataStoryChartSection(props: BookDataStoryChartSectionProps) {
  return (
    <>
      <BookAnalysisStyles />
      <BookTemplateSection
        profile={bookDataStoryChartProfile}
        props={{ ...props, children: undefined }}
        eyebrow="Đọc số liệu"
        body={() => (
          <>
            {props.children ? <BookAnalysisFigure>{props.children}</BookAnalysisFigure> : null}
            <div data-part="insight-band">
              <BookText text={props.insight} />
            </div>
          </>
        )}
      />
    </>
  );
}
