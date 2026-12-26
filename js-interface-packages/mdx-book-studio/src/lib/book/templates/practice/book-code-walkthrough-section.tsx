import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookCodeBlock } from "../../../primitives/code/book-code-block.tsx";
import { BookPracticeStyles } from "./book-practice-parts.tsx";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { bookCodeWalkthroughProfile } from "./book-code-walkthrough-profile.ts";

export type BookCodeWalkthroughSectionProps = TemplateProps<"book", "code-walkthrough">;

// Trang sách không nên cuộn ngang: dòng dài xuống dòng trong cột mã, số dòng giữ nguyên chỗ.
const CSS = `
[data-block="book-section"] [data-part="section-content"] [data-block="code"] > [data-part="body"] { white-space: pre-wrap; overflow-wrap: anywhere; font-size: max(0.74em, 12px); }
@container bk-section (max-width: 26em) {
  [data-block="book-section"] [data-part="section-content"] [data-block="code"] > [data-part="body"] { padding-inline: var(--theme-space-4); }
  [data-block="book-section"] [data-part="section-content"] [data-block="code"] [data-part="code-line"] { padding-left: 0 !important; }
}
`;

export function BookCodeWalkthroughSection(props: BookCodeWalkthroughSectionProps) {
  return (
    <BookTemplateSection
      profile={bookCodeWalkthroughProfile}
      props={props}
      eyebrow="Giải thích mã nguồn"
      body={() => (
        <>
          <BookPracticeStyles />
          <style href="mdx-books-code-walkthrough" precedence="mdx-books">
            {CSS}
          </style>
          <BookCodeBlock code={props.code} showLineNumbers />
        </>
      )}
    />
  );
}
