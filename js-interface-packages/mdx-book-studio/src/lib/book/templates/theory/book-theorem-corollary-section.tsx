import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookTheoremCorollarySectionProps extends BookSectionTemplateBaseProps {
  theoremStatement?: string;
  conditions?: ReadonlyArray<string>;
  corollaries?: ReadonlyArray<{ title: string; statement: string }>;
  counterexample?: string;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["theorem-corollary-edge"];

export function BookTheoremCorollarySection(props: BookTheoremCorollarySectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const conditions = props.conditions ?? SAMPLE.conditions ?? [];
  return (
    <BookSectionScaffold
      purpose="theorem-corollary-edge"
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
        <BookRichMathText content={props.theoremStatement ?? SAMPLE.statement ?? ""} />
        {SAMPLE.formulaLatex ? (
          <BookRichMathText content={`$$${SAMPLE.formulaLatex}$$`} align="center" />
        ) : null}
      </div>
      {conditions.length > 0 ? (
        <ul style={{ margin: "4px 0 0", paddingLeft: 20, display: "flex", flexDirection: "column", gap: 4 }}>
          {conditions.map((c, idx) => (
            <li key={idx}>
              <BookRichMathText content={c} />
            </li>
          ))}
        </ul>
      ) : null}
      {props.corollaries && props.corollaries.length > 0 ? (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 12 }}>
          {props.corollaries.map((c, idx) => (
            <div key={idx} style={{ padding: 12, borderRadius: 8, border: `1px solid ${theme.border}` }}>
              <div style={{ fontWeight: 700, color: `var(--accent, ${theme.accent})`, marginBottom: 4 }}>{c.title}</div>
              <BookRichMathText content={c.statement} />
            </div>
          ))}
        </div>
      ) : null}
      {props.counterexample ? (
        <div style={{ padding: 12, borderRadius: 8, borderLeft: "4px solid #d97706", backgroundColor: "rgba(217, 119, 6, 0.08)" }}>
          <strong>Phản ví dụ khi vi phạm giả thiết: </strong>
          <BookRichMathText content={props.counterexample} />
        </div>
      ) : null}
      {children}
    </BookSectionScaffold>
  );
}
