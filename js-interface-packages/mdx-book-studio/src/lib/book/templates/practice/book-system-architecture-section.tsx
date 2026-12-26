import type { TemplateProps } from "@webdocs/domain-visuals/contracts";

import { BookText } from "../shared/book-template-text.tsx";
import { BookPracticeStyles } from "./book-practice-parts.tsx";
import { BookTemplateSection } from "../shared/book-template-section.tsx";
import { bookSystemArchitectureProfile } from "./book-system-architecture-profile.ts";

export type BookSystemArchitectureSectionProps = TemplateProps<"book", "system-architecture">;

// Mỗi tầng một dải, xếp chồng theo thứ tự; chỉ tầng được nhấn có nền nhấn.
const LAYERS = '[data-block="book-section"] [data-part="section-content"] [data-part="practice-layers"]';
const CSS = `
${LAYERS} { display: flex; flex-direction: column; gap: var(--theme-space-4); margin: 0; padding: 0; list-style: none; }
${LAYERS} > li { display: grid; grid-template-columns: 2.6em minmax(0, 1fr); column-gap: var(--theme-space-8); margin: 0; padding: var(--theme-space-12); border: 1px var(--theme-border-style) var(--theme-border-strong); border-radius: var(--theme-radius-md); overflow-wrap: anywhere; break-inside: avoid; }
${LAYERS} > li[data-emphasis] { background: var(--theme-accent-soft); border-color: var(--theme-accent); }
`;

export function BookSystemArchitectureSection(props: BookSystemArchitectureSectionProps) {
  return (
    <BookTemplateSection
      profile={bookSystemArchitectureProfile}
      props={props}
      eyebrow="Kiến trúc hệ thống"
      body={() => (
        <>
          <BookPracticeStyles />
          <style href="mdx-books-system-architecture" precedence="mdx-books">
            {CSS}
          </style>
          <ol data-part="practice-layers">
            {props.layers.map((entry, index) => {
              const layer = typeof entry === "string" ? { title: entry } : entry;
              return (
                <li key={index} data-part="practice-layer" data-emphasis={("emphasis" in layer && layer.emphasis) || undefined}>
                  <span data-part="practice-marker">{"badge" in layer && layer.badge ? layer.badge : `T${index + 1}`}</span>
                  <div data-part="practice-body">
                    {layer.title ? (
                      <div data-part="item-head">
                        <BookText text={layer.title} />
                      </div>
                    ) : null}
                    {"detail" in layer && layer.detail ? (
                      <div>
                        <BookText text={layer.detail} />
                      </div>
                    ) : null}
                    {"metric" in layer && layer.metric ? (
                      <div data-part="item-note">
                        <BookText text={layer.metric} />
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
