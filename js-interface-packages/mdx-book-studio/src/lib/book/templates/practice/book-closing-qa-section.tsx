import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookText } from "../shared/book-template-text.tsx";
import { BookPracticeStyles } from "./book-practice-parts.tsx";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { bookClosingQaProfile } from "./book-closing-qa-profile.ts";

export type BookClosingQaSectionProps = TemplateProps<"book", "closing-qa">;

const CSS = `
[data-block="book-section"] [data-part="section-inner"] [data-part="practice-lead"] { padding: var(--theme-space-12) var(--theme-space-16); background: var(--theme-accent-soft); border-radius: var(--theme-radius-md); break-inside: avoid; }
`;

export function BookClosingQaSection(props: BookClosingQaSectionProps) {
  return (
    <BookTemplateSection
      profile={bookClosingQaProfile}
      props={props}
      eyebrow="Hỏi đáp cuối bài"
      body={() => (
        <>
          <BookPracticeStyles />
          <style href="mdx-books-closing-qa" precedence="mdx-books">
            {CSS}
          </style>
          {props.lead ? (
            <p data-part="practice-lead">
              <BookText text={props.lead} />
            </p>
          ) : null}
          <ol data-part="practice-list">
            {props.questions.map((entry, index) => {
              const item = typeof entry === "string" ? { question: entry } : entry;
              return (
                <li key={index} data-part="practice-item">
                  <span data-part="practice-marker">{"badge" in item && item.badge ? item.badge : `${index + 1}.`}</span>
                  <div data-part="practice-body">
                    <div>
                      <BookText text={item.question} />
                    </div>
                    {"hint" in item && item.hint ? (
                      <div data-part="item-note">
                        Gợi ý: <BookText text={item.hint} />
                      </div>
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        </>
      )}
    />
  );
}
