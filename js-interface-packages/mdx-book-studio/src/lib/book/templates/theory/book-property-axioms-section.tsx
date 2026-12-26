import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookTheoryStyles, TheoryItems } from "./book-theory-parts.tsx";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { bookPropertyAxiomsProfile } from "./book-property-axioms-profile.ts";

export type BookPropertyAxiomsSectionProps = TemplateProps<"book", "property-axioms">;

export function BookPropertyAxiomsSection(props: BookPropertyAxiomsSectionProps) {
  return (
    <BookTemplateSection
      profile={bookPropertyAxiomsProfile}
      props={{ ...props, style: { breakInside: "auto", ...props.style } }}
      eyebrow="Tiên đề và tính chất"
      body={() => (
        <>
          <BookTheoryStyles />
          <TheoryItems items={props.axioms} />
        </>
      )}
    />
  );
}
