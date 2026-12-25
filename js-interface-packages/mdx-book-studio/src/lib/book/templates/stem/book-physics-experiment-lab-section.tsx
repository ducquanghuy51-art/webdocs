import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookSpringOscillator } from "../../../domains/index.ts";
import { BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookTemplateFrame } from "../shared/book-template-frame.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookPhysicsExperimentLabSectionProps extends BookSectionTemplateBaseProps {
  measurement?: string;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["physics-experiment-lab"];
const PAYLOAD = (SAMPLE.domainPayload ?? {}) as {
  amplitude?: number;
  unit?: string;
  period?: number;
  massLabel?: string;
  springConstantLabel?: string;
};

export function BookPhysicsExperimentLabSection(props: BookPhysicsExperimentLabSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  return (
    <BookTemplateFrame
      id="physics-experiment-lab"
      anchorId={props.anchorId}
      eyebrow={eyebrow ?? SAMPLE.defaultEyebrow}
      title={title ?? SAMPLE.defaultTitle}
      subtitle={subtitle}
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
          border: `1px solid ${theme.border}`,
        }}
      >
        <BookRichMathText content={`$$${SAMPLE.formulaLatex ?? ""}$$`} align="center" />
      </div>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <BookSpringOscillator
          amplitude={PAYLOAD.amplitude ?? 0.12}
          unit={PAYLOAD.unit ?? "m"}
          period={PAYLOAD.period ?? 2}
          massLabel={PAYLOAD.massLabel ?? "m = 0.5 kg"}
          springConstantLabel={PAYLOAD.springConstantLabel ?? "k = 5 N/m"}
          width={500}
          height={230}
        />
      </div>
      {props.measurement ? (
        <div style={{ fontSize: 13, fontWeight: 600, color: theme.accent }}>
          {props.measurement}
        </div>
      ) : null}
      {children}
    </BookTemplateFrame>
  );
}
