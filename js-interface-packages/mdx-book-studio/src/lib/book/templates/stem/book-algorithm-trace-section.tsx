import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookTraceTable } from "../../../domains/index.ts";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { bookAlgorithmTraceProfile } from "./book-algorithm-trace-profile.ts";
import { BookStemFigure, BookStemStyles } from "./book-stem-parts.tsx";

export type BookAlgorithmTraceSectionProps = TemplateProps<"book", "algorithm-trace">;

export function BookAlgorithmTraceSection(props: BookAlgorithmTraceSectionProps) {
  return (
    <BookTemplateSection
      profile={bookAlgorithmTraceProfile}
      props={props}
      eyebrow="Bảng vết thuật toán"
      body={() => (
        <>
          <BookStemStyles />
          {props.lead ? (
            <p data-part="stem-note">
              <BookText text={props.lead} />
            </p>
          ) : null}
          <BookStemFigure max={640}>{(width) => <BookTraceTable {...props.traceTable} width={width} />}</BookStemFigure>
        </>
      )}
    />
  );
}
