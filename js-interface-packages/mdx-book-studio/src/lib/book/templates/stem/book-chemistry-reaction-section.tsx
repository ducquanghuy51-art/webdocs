import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookEnergyProfile } from "../../../domains/index.ts";
import { BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookChemistryReactionSectionProps extends BookSectionTemplateBaseProps {
  equation?: string;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["chemistry-reaction"];
const PAYLOAD = (SAMPLE.domainPayload ?? {}) as {
  reactantsEnergy?: number;
  activationEnergy?: number;
  productsEnergy?: number;
};

export function BookChemistryReactionSection(props: BookChemistryReactionSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const formula = props.equation ?? SAMPLE.formulaLatex ?? "";
  return (
    <BookSectionScaffold
      purpose="chemistry-reaction"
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
        <BookEnergyProfile
          reactantsEnergy={PAYLOAD.reactantsEnergy ?? 60}
          activationEnergy={PAYLOAD.activationEnergy ?? 45}
          productsEnergy={PAYLOAD.productsEnergy ?? 22}
          reactantsLabel="Chất đầu"
          productsLabel="Sản phẩm"
          deltaHLabel="ΔH < 0"
          width={520}
          height={230}
        />
      </div>
      {children}
    </BookSectionScaffold>
  );
}
