import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { BookText } from "../shared/book-template-text.tsx";
import { BookOpeningStyles } from "./book-opening-parts.tsx";
import { bookSectionDividerProfile } from "./book-section-divider-profile.ts";

export type BookSectionDividerSectionProps = TemplateProps<"book", "section-divider">;

export function BookSectionDividerSection(props: BookSectionDividerSectionProps) {
  return (
    <BookTemplateSection
      profile={bookSectionDividerProfile}
      props={props}
      eyebrow="Chuyển phần"
      body={() => (
        <>
          <BookOpeningStyles />
          <div data-part="divider-row">
            <div data-part="opening-focus">
              <div data-part="divider-number">{props.sectionNumber}</div>
            </div>
            {props.lead ? (
              <p data-part="divider-lead">
                <BookText text={props.lead} />
              </p>
            ) : null}
          </div>
        </>
      )}
    />
  );
}
