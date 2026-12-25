import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookKeyTakeawayQuoteSectionProps extends BookSectionTemplateBaseProps {
  quote?: string;
  author?: string;
  source?: string;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["key-takeaway-quote"];

export function BookKeyTakeawayQuoteSection(props: BookKeyTakeawayQuoteSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  return (
    <BookSectionScaffold
      purpose="key-takeaway-quote"
      groupTag={SAMPLE.groupTag}
      archetype="theorem"
      defaultEyebrow={SAMPLE.defaultEyebrow}
      defaultTitle={SAMPLE.defaultTitle}
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <blockquote
        style={{
          margin: 0,
          paddingLeft: 16,
          borderLeft: `4px solid var(--accent, ${theme.accent})`,
          fontStyle: "italic",
          fontSize: 18,
        }}
      >
        <BookRichMathText content={props.quote ?? SAMPLE.quote ?? ""} />
      </blockquote>
      {SAMPLE.formulaLatex ? (
        <div
          style={{
            padding: "8px 14px",
            borderRadius: 8,
            backgroundColor: theme.accentSoft,
            border: `1px solid var(--line, ${theme.border})`,
          }}
        >
          <BookRichMathText content={`$$${SAMPLE.formulaLatex}$$`} align="center" />
        </div>
      ) : null}
      <div style={{ fontSize: 14, color: `var(--muted, ${theme.textMuted})` }}>
        — <strong>{props.author ?? SAMPLE.author}</strong>
        {props.source ? ` (${props.source})` : null}
      </div>
      {children}
    </BookSectionScaffold>
  );
}
