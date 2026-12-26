import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookText } from "../shared/book-template-text.tsx";
import { BookPracticeStyles, BookReasoningList } from "./book-practice-parts.tsx";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { bookStepDerivationProfile } from "./book-step-derivation-profile.ts";

export type BookStepDerivationSectionProps = TemplateProps<"book", "step-derivation">;

// Kết luận là mảng màu nhấn duy nhất: nơi người đọc dừng lại sau chuỗi bước.
const CSS = `
[data-block="book-section"] [data-part="practice-conclusion"] { padding: var(--theme-space-12) var(--theme-space-16); background: var(--theme-accent-soft); border-left: 3px solid var(--theme-accent); border-radius: var(--theme-radius-md); font-weight: 700; break-inside: avoid; }
`;

export function BookStepDerivationSection(props: BookStepDerivationSectionProps) {
  return (
    <BookTemplateSection
      profile={bookStepDerivationProfile}
      props={props}
      eyebrow="Biến đổi từng bước"
      body={() => (
        <>
          <BookPracticeStyles />
          <style href="mdx-books-step-derivation" precedence="mdx-books">
            {CSS}
          </style>
          <BookReasoningList steps={props.steps} />
          {props.conclusion ? (
            <div data-part="practice-conclusion">
              <BookText text={props.conclusion} />
            </div>
          ) : null}
        </>
      )}
    />
  );
}
