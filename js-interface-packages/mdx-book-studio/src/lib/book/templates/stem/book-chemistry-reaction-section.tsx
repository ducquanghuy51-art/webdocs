import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookEnergyProfile } from "../../../domains/index.ts";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookDisplayFormula } from "../shared/book-template-text.tsx";
import { bookChemistryReactionProfile } from "./book-chemistry-reaction-profile.ts";
import { BookStemFigure, BookStemStyles } from "./book-stem-parts.tsx";

export type BookChemistryReactionSectionProps = TemplateProps<"book", "chemistry-reaction">;

export function BookChemistryReactionSection(props: BookChemistryReactionSectionProps) {
  return (
    <BookTemplateSection
      profile={bookChemistryReactionProfile}
      props={props}
      eyebrow="Phản ứng hóa học"
      body={() => (
        <>
          <BookStemStyles />
          <BookDisplayFormula latex={props.formulaLatex} />
          <BookStemFigure max={560}>
            {(width) => <BookEnergyProfile {...props.energyProfile} width={width} height={Math.max(260, Math.round(width * 0.55))} />}
          </BookStemFigure>
        </>
      )}
    />
  );
}
