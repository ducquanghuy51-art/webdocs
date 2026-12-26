import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookMoleculeDiagram } from "../../../domains/index.ts";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookDisplayFormula } from "../shared/book-template-text.tsx";
import { bookChemistryMolecularProfile } from "./book-chemistry-molecular-profile.ts";
import { BookStemFigure, BookStemStyles } from "./book-stem-parts.tsx";

/** Phân tử thẳng không cần khung cao bằng phân tử phẳng: chặn chiều cao để bớt khoảng trống. */
function moleculeHeight(atoms: BookChemistryMolecularSectionProps["atoms"], width: number) {
  const flat = atoms.every((atom) => atom.y === atoms[0].y);
  return Math.round(Math.max(220, Math.min(width * 0.6, flat ? 260 : Infinity)));
}

export type BookChemistryMolecularSectionProps = TemplateProps<"book", "chemistry-molecular">;

export function BookChemistryMolecularSection(props: BookChemistryMolecularSectionProps) {
  return (
    <BookTemplateSection
      profile={bookChemistryMolecularProfile}
      props={props}
      eyebrow="Cấu trúc phân tử"
      body={() => (
        <>
          <BookStemStyles />
          <BookDisplayFormula latex={props.formulaLatex} />
          <BookStemFigure max={480}>
            {(width) => (
              <BookMoleculeDiagram atoms={props.atoms} bonds={props.bonds ?? []} width={width} height={moleculeHeight(props.atoms, width)} />
            )}
          </BookStemFigure>
        </>
      )}
    />
  );
}
