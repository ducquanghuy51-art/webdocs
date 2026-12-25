import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookMoleculeDiagram } from "../../../domains/index.ts";
import { BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookChemistryMolecularSectionProps extends BookSectionTemplateBaseProps {
  formula?: string;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["chemistry-molecular"];

export function BookChemistryMolecularSection(props: BookChemistryMolecularSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const formula = props.formula ?? SAMPLE.formulaLatex ?? "";
  return (
    <BookSectionScaffold
      purpose="chemistry-molecular"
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
      <div
        style={{
          padding: "8px 14px",
          borderRadius: 8,
          backgroundColor: theme.accentSoft,
          border: `1px solid var(--line, ${theme.border})`,
        }}
      >
        <BookRichMathText content={`$$${formula}$$`} align="center" />
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <BookMoleculeDiagram
          atoms={[
            { id: "o1", element: "O", x: 140, y: 120 },
            { id: "c1", element: "C", x: 240, y: 120, highlight: true },
            { id: "o2", element: "O", x: 340, y: 120 },
          ]}
          bonds={[
            { from: "o1", to: "c1", order: 2 },
            { from: "c1", to: "o2", order: 2 },
          ]}
          width={480}
          height={220}
          title="CO₂ (Cấu trúc thẳng)"
        />
      </div>
      {children}
    </BookSectionScaffold>
  );
}
