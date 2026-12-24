import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookProcessFrameworkSectionProps extends BookSectionTemplateBaseProps {
  stages?: ReadonlyArray<string>;
}

export function BookProcessFrameworkSection(props: BookProcessFrameworkSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const stages = props.stages ?? [
    "Phát biểu Giả thuyết",
    "Mô hình hóa Toán học",
    "Thực nghiệm Đối chứng",
    "Kiểm định & Tổng quát",
  ];
  return (
    <BookSectionScaffold
      purpose="process-framework"
      groupTag="ANALYSIS · 06"
      defaultEyebrow="Khung Phương pháp"
      defaultTitle="Chu trình Khảo sát Khoa học 4 Giai đoạn"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10 }}>
        {stages.map((st, idx) => (
          <div
            key={idx}
            style={{
              padding: "10px 12px",
              borderRadius: 8,
              backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`,
              borderTop: `3px solid var(--accent, ${theme.accent})`,
            }}
          >
            <div style={{ fontSize: 11, fontFamily: `var(--font-code, ${theme.fontMono})`, color: `var(--accent, ${theme.accent})` }}>
              GĐ 0{idx + 1}
            </div>
            <div style={{ fontWeight: 600, marginTop: 4 }}>{st}</div>
          </div>
        ))}
      </div>
      {children}
    </BookSectionScaffold>
  );
}
