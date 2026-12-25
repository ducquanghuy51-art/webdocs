import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookEquationDerivation, BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookTheoremProofSectionProps extends BookSectionTemplateBaseProps {
  statement?: string;
  proofSummary?: string;
  proofSteps?: ReadonlyArray<string>;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["theorem-proof"];

export function BookTheoremProofSection(props: BookTheoremProofSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const customSteps = props.proofSteps;
  return (
    <BookSectionScaffold
      purpose="theorem-proof"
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
      <div style={{ padding: 14, borderRadius: 8, backgroundColor: theme.accentSoft, fontWeight: 600 }}>
        <BookRichMathText content={props.statement ?? SAMPLE.statement ?? ""} />
        {SAMPLE.formulaLatex ? (
          <BookRichMathText content={`$$${SAMPLE.formulaLatex}$$`} align="center" />
        ) : null}
      </div>
      <details open>
        <summary style={{ cursor: "pointer", fontWeight: 700, color: `var(--accent, ${theme.accent})`, marginBottom: 8 }}>
          {props.proofSummary ?? "Chứng minh chi tiết"}
        </summary>
        {customSteps && customSteps.length > 0 ? (
          <ol style={{ margin: "4px 0 0", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
            {customSteps.map((s, idx) => (
              <li key={idx}>
                <BookRichMathText content={s} />
              </li>
            ))}
          </ol>
        ) : (
          <BookEquationDerivation
            steps={SAMPLE.steps ?? []}
            style={{
              background: `var(--code-bg, ${theme.surfaceElevated})`,
              borderColor: `var(--line, ${theme.border})`,
            }}
          />
        )}
      </details>
      {SAMPLE.conditions && SAMPLE.conditions.length > 0 ? (
        <div style={{ fontSize: 13, color: `var(--muted, ${theme.textMuted})` }}>
          <BookRichMathText content={SAMPLE.conditions[0]} />
        </div>
      ) : null}
      {children}
    </BookSectionScaffold>
  );
}
