import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookText } from "../shared/book-template-text.tsx";
import { BookPracticeStyles, BookReasoningList } from "./book-practice-parts.tsx";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { bookWorkedExampleProfile } from "./book-worked-example-profile.ts";

export type BookWorkedExampleSectionProps = TemplateProps<"book", "worked-example">;

// Đề bài là mảng màu nhấn duy nhất; lời giải mở sẵn và gập lại được để tự làm trước.
const CSS = `
[data-block="book-section"] [data-part="section-inner"] [data-part="practice-problem"] { padding: var(--theme-space-16); background: var(--theme-accent-soft); border-radius: var(--theme-radius-md); break-inside: avoid; }
[data-block="book-section"] [data-part="practice-solution"] > summary { cursor: pointer; font-weight: 700; break-after: avoid; }
`;

export function BookWorkedExampleSection(props: BookWorkedExampleSectionProps) {
  return (
    <BookTemplateSection
      profile={bookWorkedExampleProfile}
      props={props}
      eyebrow="Ví dụ có lời giải"
      body={() => (
        <>
          <BookPracticeStyles />
          <style href="mdx-books-worked-example" precedence="mdx-books">
            {CSS}
          </style>
          <p data-part="practice-problem">
            <BookText text={props.problem} />
          </p>
          <details open data-part="practice-solution">
            <summary>Lời giải</summary>
            <BookReasoningList steps={props.steps} />
          </details>
        </>
      )}
    />
  );
}
