import type { TemplateProps } from "@webdocs/domain-visuals/contracts";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { BookAnalysisStyles, BookAnalysisFigure } from "./book-analysis-shared.tsx";
import { bookVisualSpotlightProfile } from "./book-visual-spotlight-profile.ts";

export type BookVisualSpotlightSectionProps = TemplateProps<"book", "visual-spotlight">;

export function BookVisualSpotlightSection(props: BookVisualSpotlightSectionProps) {
  return (
    <>
      <BookAnalysisStyles />
      <BookTemplateSection
        profile={bookVisualSpotlightProfile}
        props={{ ...props, children: undefined }}
        eyebrow="Tiêu điểm trực quan"
        body={() => (
          <BookAnalysisFigure note={<BookText text={props.figureCaption} />}>{props.children}</BookAnalysisFigure>
        )}
      />
    </>
  );
}
