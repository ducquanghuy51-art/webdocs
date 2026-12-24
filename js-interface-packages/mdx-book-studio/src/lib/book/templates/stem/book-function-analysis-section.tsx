import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookVariationTable } from "../../../domains/index.ts";
import { BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookFunctionAnalysisSectionProps extends BookSectionTemplateBaseProps {
  expression?: string;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["function-analysis"];
const PAYLOAD = (SAMPLE.domainPayload ?? {}) as {
  xValues?: readonly string[];
  derivativeSigns?: readonly ("+" | "-" | "0" | "||")[];
  yValues?: readonly string[];
};

export function BookFunctionAnalysisSection(props: BookFunctionAnalysisSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const formula = props.expression ?? SAMPLE.formulaLatex ?? "";
  return (
    <BookSectionScaffold
      purpose="function-analysis"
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
          padding: "10px 14px",
          borderRadius: 8,
          backgroundColor: theme.accentSoft,
          border: `1px solid var(--line, ${theme.border})`,
        }}
      >
        <BookRichMathText content={`$$${formula}$$`} align="center" />
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <BookVariationTable
          xValues={PAYLOAD.xValues ?? ["-∞", "-1", "2", "+∞"]}
          derivativeSigns={PAYLOAD.derivativeSigns ?? ["+", "0", "-", "0", "+"]}
          yValues={PAYLOAD.yValues ?? ["-∞", "13/6", "-7/3", "+∞"]}
          width={560}
          height={210}
          title="Bảng biến thiên f(x)"
        />
      </div>
      {children}
    </BookSectionScaffold>
  );
}
