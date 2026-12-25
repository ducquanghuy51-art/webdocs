import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookWorkedExampleSectionProps extends BookSectionTemplateBaseProps {
  problem?: string;
  solution?: string;
}

export function BookWorkedExampleSection(props: BookWorkedExampleSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  return (
    <BookSectionScaffold
      purpose="worked-example"
      groupTag="PRACTICE · 03"
      defaultEyebrow="Ví dụ Minh họa"
      defaultTitle="Đánh giá Độ tin cậy Xét nghiệm bằng Định lý Bayes"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <div style={{ padding: 12, borderRadius: 8, backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`, fontWeight: 600 }}>
        Đề bài: {props.problem ?? "Tỷ lệ mắc bệnh P(D) = 0.01, độ nhạy 99%, dương tính giả 2%. Tính P(D | +)."}
      </div>
      <details open>
        <summary style={{ cursor: "pointer", fontWeight: 700, color: `var(--accent, ${theme.accent})` }}>
          Lời giải chi tiết
        </summary>
        <p style={{ margin: "8px 0 0" }}>
          {props.solution ?? "Tính P(+) = 0.01(0.99) + 0.99(0.02) = 0.0297, sau đó P(D | +) = 0.0099 / 0.0297 = 1/3 ≈ 33.3%."}
        </p>
      </details>
      {children}
    </BookSectionScaffold>
  );
}
