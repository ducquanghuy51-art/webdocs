import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookElectricCircuit } from "../../../domains/index.ts";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookDisplayFormula } from "../shared/book-template-text.tsx";
import { bookPhysicsExperimentLabProfile } from "./book-physics-experiment-lab-profile.ts";
import { BookStemFacts, BookStemFigure, BookStemStyles, BookStemTable } from "./book-stem-parts.tsx";

export type BookPhysicsExperimentLabSectionProps = TemplateProps<"book", "physics-experiment-lab">;

export function BookPhysicsExperimentLabSection(props: BookPhysicsExperimentLabSectionProps) {
  return (
    <BookTemplateSection
      profile={bookPhysicsExperimentLabProfile}
      props={props}
      eyebrow="Thí nghiệm"
      body={() => (
        <>
          <BookStemStyles />
          {props.formulaLatex ? <BookDisplayFormula latex={props.formulaLatex} /> : null}
          {props.circuit ? (
            <BookStemFigure max={520}>
              {(width) => <BookElectricCircuit {...props.circuit!} width={width} height={Math.max(230, Math.round(width * 0.5))} />}
            </BookStemFigure>
          ) : null}
          {props.visual ? <div data-part="stem-figure">{props.visual}</div> : null}
          {props.dataTable ? <BookStemTable data={props.dataTable} /> : null}
          <BookStemFacts items={props.measurements} />
        </>
      )}
    />
  );
}
