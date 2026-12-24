import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookStepDerivationSectionProps extends BookSectionTemplateBaseProps {
  steps?: ReadonlyArray<string>;
  conclusion?: string;
}

export function BookStepDerivationSection(props: BookStepDerivationSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const steps = props.steps ?? [
    "Đặt gia số trung gian Δu = g(x + h) − g(x) ⇒ g(x + h) = u + Δu",
    "Nhân và chia cho Δu: [f(u + Δu) − f(u)] / Δu · [g(x + h) − g(x)] / h",
    "Chuyển qua giới hạn khi h → 0 (Δu → 0): f'(g(x)) · g'(x)",
  ];
  return (
    <BookSectionScaffold
      purpose="step-derivation"
      groupTag="PRACTICE · 01"
      defaultEyebrow="Biến đổi Từng bước"
      defaultTitle="Đạo hàm của Hàm hợp qua Giới hạn Sai phân"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 8 }}>
        {steps.map((s, idx) => (
          <li key={idx} style={{ padding: "6px 10px", borderRadius: 6, backgroundColor: `var(--code-bg, ${theme.surfaceElevated})` }}>
            {s}
          </li>
        ))}
      </ol>
      <div style={{ padding: "8px 12px", borderLeft: `4px solid var(--accent, ${theme.accent})`, fontWeight: 700, color: `var(--accent, ${theme.accent})` }}>
        Kết luận ∎ {props.conclusion ?? "(f ∘ g)'(x) = f'(g(x)) · g'(x)"}
      </div>
      {children}
    </BookSectionScaffold>
  );
}
