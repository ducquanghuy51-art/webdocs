import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookPillarGridSectionProps extends BookSectionTemplateBaseProps {
  pillars?: ReadonlyArray<string>;
}

export function BookPillarGridSection(props: BookPillarGridSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const pillars = props.pillars ?? [
    "01 · Khởi tạo: Bất biến P(s₀) đúng ngay trước lần lặp đầu tiên.",
    "02 · Bảo toàn: P(k) ∧ B(k) ⇒ P(k + 1) sau mỗi thân vòng lặp.",
    "03 · Kết thúc: P ∧ ¬B suy ra đúng kết quả bài toán yêu cầu.",
  ];
  return (
    <BookSectionScaffold
      purpose="pillar-grid"
      groupTag="ANALYSIS · 02"
      defaultEyebrow="Hệ thống Trụ cột"
      defaultTitle="Ba Điều kiện Chứng minh Tính đúng đắn Vòng lặp"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: 12 }}>
        {pillars.map((item, idx) => (
          <div
            key={idx}
            style={{
              padding: 14,
              borderRadius: 8,
              backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`,
              border: `1px solid var(--line, ${theme.border})`,
            }}
          >
            <div style={{ fontWeight: 800, color: `var(--accent, ${theme.accent})`, marginBottom: 6 }}>
              Trụ cột {String(idx + 1).padStart(2, "0")}
            </div>
            <div>{item}</div>
          </div>
        ))}
      </div>
      {children}
    </BookSectionScaffold>
  );
}
