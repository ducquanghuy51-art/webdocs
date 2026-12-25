import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookTraceTable } from "../../../domains/index.ts";
import { BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookAlgorithmTraceSectionProps extends BookSectionTemplateBaseProps {
  algorithm?: string;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["algorithm-trace"];
const PAYLOAD = (SAMPLE.domainPayload ?? {}) as {
  columns?: readonly string[];
  steps?: readonly { step: number | string; values: Readonly<Record<string, string | number>> }[];
};

export function BookAlgorithmTraceSection(props: BookAlgorithmTraceSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  return (
    <BookSectionScaffold
      purpose="algorithm-trace"
      groupTag={SAMPLE.groupTag}
      archetype="standard"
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
        <BookRichMathText content={props.algorithm ?? `$$${SAMPLE.formulaLatex ?? ""}$$`} align="center" />
      </div>
      <div style={{ overflowX: "auto" }}>
        <BookTraceTable
          columns={PAYLOAD.columns ?? ["step", "lo", "mid", "hi", "arr[mid]"]}
          steps={
            PAYLOAD.steps ?? [
              { step: 1, values: { step: 1, lo: 0, mid: 3, hi: 7, "arr[mid]": 12 } },
              { step: 2, values: { step: 2, lo: 4, mid: 5, hi: 7, "arr[mid]": 24 } },
              { step: 3, values: { step: 3, lo: 5, mid: 5, hi: 5, "arr[mid]": 24 } },
            ]
          }
          width={580}
        />
      </div>
      {children}
    </BookSectionScaffold>
  );
}
