import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { BookForceVector } from "../../../domains/index.ts";
import { BookRichMathText } from "../../../primitives/typography/index.ts";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookPhysicsForceDiagramSectionProps extends BookSectionTemplateBaseProps {
  forces?: ReadonlyArray<string>;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["physics-force-diagram"];
const PAYLOAD = (SAMPLE.domainPayload ?? {}) as {
  objectLabel?: string;
  vectors?: readonly { label: string; angleDeg: number; magnitude: number; color?: string }[];
};

export function BookPhysicsForceDiagramSection(props: BookPhysicsForceDiagramSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const forces = props.forces ?? [
    "Trọng lực $\\vec{P}$ hướng thẳng đứng xuống dưới",
    "Phản lực $\\vec{N}$ vuông góc với bề mặt tiếp xúc",
    "Ma sát trượt $\\vec{F}_{ms}$ ngược chiều chuyển động",
  ];
  return (
    <BookSectionScaffold
      purpose="physics-force-diagram"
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
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1.2fr) minmax(0, 1fr)", gap: 16, alignItems: "center" }}>
        <div style={{ display: "flex", justifyContent: "center" }}>
          <BookForceVector
            bodyLabel={PAYLOAD.objectLabel ?? "m = 2kg"}
            vectors={
              PAYLOAD.vectors ?? [
                { label: "P", angleDeg: -90, magnitude: 100 },
                { label: "N", angleDeg: 90, magnitude: 86 },
                { label: "F_ms", angleDeg: 180, magnitude: 35 },
                { label: "F_k", angleDeg: 0, magnitude: 75 },
              ]
            }
            width={360}
            height={250}
            showResultant
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {SAMPLE.formulaLatex ? (
            <div style={{ padding: "8px 12px", borderRadius: 8, backgroundColor: theme.accentSoft }}>
              <BookRichMathText content={`$$${SAMPLE.formulaLatex}$$`} align="center" />
            </div>
          ) : null}
          <ul style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6, fontSize: 14 }}>
            {forces.map((f, idx) => (
              <li key={idx}>
                <BookRichMathText content={f} />
              </li>
            ))}
          </ul>
        </div>
      </div>
      {children}
    </BookSectionScaffold>
  );
}
