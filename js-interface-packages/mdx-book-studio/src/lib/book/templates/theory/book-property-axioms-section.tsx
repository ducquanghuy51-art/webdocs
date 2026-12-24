import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookAnnotatedEquation, BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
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
    <BookSectionScaffold
      purpose="property-axioms"
      groupTag={SAMPLE.groupTag}
      archetype="theorem"
      defaultEyebrow={SAMPLE.defaultEyebrow}
      defaultTitle={props.systemName ?? SAMPLE.defaultTitle}
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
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
                border: `1px solid var(--line, ${theme.border})`,
                backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`,
              }}
            >
              <div style={{ fontWeight: 700, marginBottom: 4 }}>{idx + 1}. {item.name}</div>
              <div style={{ color: `var(--accent, ${theme.accent})`, marginBottom: 4 }}>
                <BookRichMathText content={`$${item.formula}$`} />
              </div>
              {item.note ? <div style={{ fontSize: "0.9em", opacity: 0.85 }}>{item.note}</div> : null}
            </div>
          ))}
        </div>
      ) : (
        <BookAnnotatedEquation
          latex={SAMPLE.formulaLatex ?? ""}
          annotations={SAMPLE.notations ?? []}
          style={{
            background: theme.accentSoft,
            borderColor: `var(--line, ${theme.border})`,
          }}
        />
      )}
      {children}
    </BookSectionScaffold>
  );
}
