import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookVariationTable } from "../../../domains/index.ts";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookDisplayFormula } from "../shared/book-template-text.tsx";
import { bookFunctionAnalysisProfile } from "./book-function-analysis-profile.ts";
import { BookStemFigure, BookStemStyles } from "./book-stem-parts.tsx";

export type BookFunctionAnalysisSectionProps = TemplateProps<"book", "function-analysis">;

export function BookFunctionAnalysisSection(props: BookFunctionAnalysisSectionProps) {
  return (
    <BookTemplateSection
      profile={bookFunctionAnalysisProfile}
      props={props}
      eyebrow="Khảo sát hàm số"
      body={() => (
        <>
          <BookStemStyles />
          <BookDisplayFormula latex={props.formulaLatex} />
          {props.variationTable ? (
            <BookStemFigure max={640}>{(width) => <BookVariationTable {...props.variationTable!} width={width} />}</BookStemFigure>
          ) : null}
        </>
      )}
    />
  );
}
