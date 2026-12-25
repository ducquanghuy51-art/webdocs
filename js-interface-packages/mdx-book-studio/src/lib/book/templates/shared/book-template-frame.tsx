// Khung chung của mọi Book*Section: phần đầu, nội dung, chú thích lề và phần chân.
import type { TemplateId } from "@webdocs/domain-visuals/contracts";

import { BookSectionShell } from "../../../layouts/shell/index.ts";
import { FocusBlockLayout } from "../../../layouts/focus/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import type { BookSectionTemplateBaseProps } from "./book-template-helpers.ts";
import { BookTemplateStyles } from "./book-template-styles.tsx";
import { BookText } from "./book-template-text.tsx";

export interface BookTemplateFrameProps extends BookSectionTemplateBaseProps {
  id: TemplateId;
}

export function BookTemplateFrame({
  id,
  anchorId,
  eyebrow,
  title,
  subtitle,
  highlights,
  caption,
  footer,
  style,
  children,
}: BookTemplateFrameProps) {
  const hasHighlights = Boolean(highlights?.length);
  const theme = useBookTheme();
  return (
    <>
      <BookTemplateStyles />
      <section
        id={anchorId}
        data-block="book-section"
        data-book-section-purpose={id}
        data-book-theme={theme.id}
        data-has-aside={caption ? "" : undefined}
        style={{ backgroundColor: "var(--theme-surface)", breakInside: "avoid", ...style }}
      >
        <div data-part="section-inner">
          <BookSectionShell
            gap={24}
            header={
              <>
                {eyebrow ? (
                  <div data-part="section-eyebrow">
                    <BookText text={eyebrow} />
                  </div>
                ) : null}
                {title ? (
                  <h3 data-part="section-title">
                    <BookText text={title} />
                  </h3>
                ) : null}
                {subtitle ? (
                  <div data-part="section-subtitle">
                    <BookText text={subtitle} />
                  </div>
                ) : null}
              </>
            }
            footer={
              hasHighlights || footer ? (
                <>
                  {hasHighlights ? (
                    <ul data-part="section-highlights">
                      {highlights!.map((item, index) => (
                        <li key={index}>
                          <span>
                            <BookText text={item} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {typeof footer === "string" ? <div><BookText text={footer} /></div> : footer}
                </>
              ) : undefined
            }
          >
            <FocusBlockLayout
              focus={<div data-part="section-content">{children}</div>}
              aside={
                caption ? (
                  <div data-part="section-note">
                    <BookText text={caption} />
                  </div>
                ) : undefined
              }
            />
          </BookSectionShell>
        </div>
      </section>
    </>
  );
}
