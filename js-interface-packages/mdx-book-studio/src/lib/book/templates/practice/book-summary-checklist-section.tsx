import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookText } from "../shared/book-template-text.tsx";
import { BookPracticeStyles } from "./book-practice-parts.tsx";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { bookSummaryChecklistProfile } from "./book-summary-checklist-profile.ts";

export type BookSummaryChecklistSectionProps = TemplateProps<"book", "summary-checklist">;

export function BookSummaryChecklistSection(props: BookSummaryChecklistSectionProps) {
  return (
    <BookTemplateSection
      profile={bookSummaryChecklistProfile}
      props={props}
      eyebrow="Tổng kết"
      body={() => (
        <>
          <BookPracticeStyles />
          <ul data-part="practice-list">
            {props.checklist.map((entry, index) => {
              const item = typeof entry === "string" ? { detail: entry } : entry;
              return (
                <li key={index} data-part="practice-item" data-emphasis={("emphasis" in item && item.emphasis) || undefined}>
                  <span data-part="practice-marker" aria-hidden="true">
                    ✓
                  </span>
                  <div data-part="practice-body">
                    {"title" in item && item.title ? (
                      <div data-part="item-head">
                        <BookText text={item.title} />
                      </div>
                    ) : null}
                    {item.detail ? (
                      <div>
                        <BookText text={item.detail} />
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    />
  );
}
