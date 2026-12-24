import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookAnnotatedEquation, BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookIntuitionAnalogySectionProps extends BookSectionTemplateBaseProps {
  analogy?: string;
  formalModel?: string;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["intuition-analogy"];

export function BookIntuitionAnalogySection(props: BookIntuitionAnalogySectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  return (
    <BookSectionScaffold
      purpose="intuition-analogy"
      groupTag={SAMPLE.groupTag}
      archetype="split"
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
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, alignItems: "stretch" }}>
        <div
          style={{
            padding: 14,
            borderRadius: 8,
            backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`,
            border: `1px solid var(--line, ${theme.border})`,
          }}
        >
          <strong style={{ color: `var(--accent, ${theme.accent})`, display: "block", marginBottom: 6 }}>
            01 · Trực giác
          </strong>
          <BookRichMathText content={props.analogy ?? SAMPLE.statement ?? ""} />
        </div>
        <BookAnnotatedEquation
          title="02 · Mô hình Hình thức"
          latex={props.formalModel ?? SAMPLE.formulaLatex ?? ""}
          annotations={SAMPLE.notations ?? []}
          style={{
            background: theme.accentSoft,
            borderColor: `var(--line, ${theme.border})`,
          }}
        />
      </div>
      {children}
    </BookSectionScaffold>
  );
}
