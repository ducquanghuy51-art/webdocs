import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookTheoryStyles, TheoryEntry, TheoryLabel } from "./book-theory-parts.tsx";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { bookIntuitionAnalogyProfile } from "./book-intuition-analogy-profile.ts";

export type BookIntuitionAnalogySectionProps = TemplateProps<"book", "intuition-analogy">;

export function BookIntuitionAnalogySection(props: BookIntuitionAnalogySectionProps) {
  return (
    <BookTemplateSection
      profile={bookIntuitionAnalogyProfile}
      props={props}
      eyebrow="Trực giác"
      body={() => (
        <>
          <BookTheoryStyles />
          <div data-part="theory-aside">
            <TheoryLabel>Hình dung</TheoryLabel>
            <TheoryEntry entry={props.analogy} />
          </div>
          <div data-part="theory-band">
            <TheoryLabel>Khái niệm</TheoryLabel>
            <TheoryEntry entry={props.concept} />
          </div>
        </>
      )}
    />
  );
}
