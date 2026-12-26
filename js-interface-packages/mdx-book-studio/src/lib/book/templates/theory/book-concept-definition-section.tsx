import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookDisplayFormula, BookText } from "../shared/book-template-text.tsx";
import { bookConceptDefinitionProfile } from "./book-concept-definition-profile.ts";
import { BookTheoryStyles } from "./book-theory-parts.tsx";

export type BookConceptDefinitionSectionProps = TemplateProps<"book", "concept-definition">;

export function BookConceptDefinitionSection(props: BookConceptDefinitionSectionProps) {
  return (
    <BookTemplateSection
      profile={bookConceptDefinitionProfile}
      props={props}
      eyebrow="Định nghĩa"
      body={() => (
        <>
          <BookTheoryStyles />
          <p data-part="concept-statement">
            <BookText text={props.statement} />
          </p>
          {props.formulaLatex ? <BookDisplayFormula latex={props.formulaLatex} /> : null}
        </>
      )}
    />
  );
}
