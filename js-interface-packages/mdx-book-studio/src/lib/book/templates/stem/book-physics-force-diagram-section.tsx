import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookForceVector } from "../../../domains/index.ts";
import { SplitBlockLayout } from "../../../layouts/split/index.ts";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookDisplayFormula } from "../shared/book-template-text.tsx";
import { bookPhysicsForceDiagramProfile } from "./book-physics-force-diagram-profile.ts";
import { BookStemFacts, BookStemFigure, BookStemStyles } from "./book-stem-parts.tsx";

export type BookPhysicsForceDiagramSectionProps = TemplateProps<"book", "physics-force-diagram">;

export function BookPhysicsForceDiagramSection(props: BookPhysicsForceDiagramSectionProps) {
  return (
    <BookTemplateSection
      profile={bookPhysicsForceDiagramProfile}
      props={props}
      eyebrow="Sơ đồ lực"
      body={() => (
        <>
          <BookStemStyles />
          <SplitBlockLayout
            ratio={[3, 2]}
            align="center"
            primary={
              <BookStemFigure max={460}>
                {(width) => <BookForceVector {...props.forceDiagram} width={width} height={Math.max(260, Math.round(width * 0.72))} />}
              </BookStemFigure>
            }
            secondary={
              <BookStemFacts
                items={props.quantities.map((item) =>
                  typeof item === "string"
                    ? item
                    : {
                        label: `$${item.symbolLatex}$ · ${item.meaning}`,
                        value: item.value ?? "",
                        unit: item.unit,
                        detail: item.detail,
                      },
                )}
              />
            }
          />
          {props.formulaLatex ? <BookDisplayFormula latex={props.formulaLatex} /> : null}
        </>
      )}
    />
  );
}
