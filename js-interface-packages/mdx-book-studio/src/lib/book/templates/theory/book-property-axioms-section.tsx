import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookAnnotatedEquation, BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookTemplateFrame } from "../shared/book-template-frame.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookPropertyAxiomItem {
  name: string;
  formula: string;
  note?: string;
}

export interface BookPropertyAxiomsSectionProps extends BookSectionTemplateBaseProps {
  systemName?: string;
  items?: ReadonlyArray<BookPropertyAxiomItem>;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["property-axioms"];

export function BookPropertyAxiomsSection(props: BookPropertyAxiomsSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const items = props.items;
  return (
    <BookTemplateFrame
      id="property-axioms"
      anchorId={props.anchorId}
      eyebrow={eyebrow ?? SAMPLE.defaultEyebrow}
      title={title ?? props.systemName ?? SAMPLE.defaultTitle}
      subtitle={subtitle}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      {SAMPLE.statement ? <BookRichMathText content={SAMPLE.statement} /> : null}
      {items && items.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
          {items.map((item, idx) => (
            <div
              key={idx}
              style={{
                padding: 12,
                borderRadius: 8,
                border: `1px solid ${theme.border}`,
                backgroundColor: theme.codeBackground,
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 4 }}>{idx + 1}. {item.name}</div>
              <div style={{ color: theme.accent, marginBottom: 4 }}>
                <BookRichMathText content={`$${item.formula}$`} />
              </div>
              {item.note ? <div style={{ fontSize: "0.9em", opacity: 0.85 }}>{item.note}</div> : null}
            </div>
          ))}
        </div>
      ) : (
        <BookAnnotatedEquation
          latex={SAMPLE.formulaLatex ?? ""}
          annotations={(SAMPLE.notations ?? []).map(({ symbol, ...rest }) => ({ symbolLatex: symbol, ...rest }))}
          style={{
            background: theme.accentSoft,
            borderColor: theme.border,
          }}
        />
      )}
      {children}
    </BookTemplateFrame>
  );
}
