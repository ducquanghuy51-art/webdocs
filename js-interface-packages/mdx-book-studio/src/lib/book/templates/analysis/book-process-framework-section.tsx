import type { TemplateProps } from "@webdocs/domain-visuals/contracts";
import { BookProcessChevronFlow } from "../../../primitives/diagrams/book-process-chevron-flow.tsx";

import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { BookAnalysisStyles, toPrimitiveItem } from "./book-analysis-shared.tsx";
import { bookProcessFrameworkProfile } from "./book-process-framework-profile.ts";

export type BookProcessFrameworkSectionProps = TemplateProps<"book", "process-framework">;

export function BookProcessFrameworkSection(props: BookProcessFrameworkSectionProps) {
  return (
    <>
      <BookAnalysisStyles />
      <BookTemplateSection
        profile={bookProcessFrameworkProfile}
        props={props}
        eyebrow="Quy trình"
        body={() => (
          <BookProcessChevronFlow orientation="vertical" steps={props.stages.map(toPrimitiveItem)} />
        )}
      />
    </>
  );
}
