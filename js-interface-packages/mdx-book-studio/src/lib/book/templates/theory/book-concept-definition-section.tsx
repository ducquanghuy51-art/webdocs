import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookAnnotatedEquation, BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookConceptDefinitionSectionProps extends BookSectionTemplateBaseProps {
  term?: string;
  definition?: string;
  formulaText?: string;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["concept-definition"];

export function BookConceptDefinitionSection(props: BookConceptDefinitionSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const term = props.term ?? SAMPLE.defaultTitle;
  const latex = props.formulaText ?? SAMPLE.formulaLatex ?? "";
  return (
    <BookSectionScaffold
      purpose="concept-definition"
      groupTag={SAMPLE.groupTag}
      archetype="theorem"
      defaultEyebrow={SAMPLE.defaultEyebrow}
      defaultTitle={term}
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <div
        style={{
          padding: 14,
          borderLeft: `4px solid var(--accent, ${theme.accent})`,
          backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`,
          borderRadius: 6,
        }}
      >
        <BookRichMathText content={props.definition ?? SAMPLE.statement ?? ""} />
      </div>
      <BookAnnotatedEquation
        latex={latex}
        annotations={SAMPLE.notations ?? []}
        style={{
          background: theme.accentSoft,
          borderColor: `var(--line, ${theme.border})`,
        }}
      />
      {SAMPLE.conditions && SAMPLE.conditions.length > 0 ? (
        <ul style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 4, fontSize: 14 }}>
          {SAMPLE.conditions.map((cond, idx) => (
            <li key={idx}>
              <BookRichMathText content={cond} />
            </li>
          ))}
        </ul>
      ) : null}
      {children}
    </BookSectionScaffold>
  );
}
