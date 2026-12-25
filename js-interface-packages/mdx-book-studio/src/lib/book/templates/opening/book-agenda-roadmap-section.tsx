import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookTemplateFrame } from "../shared/book-template-frame.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookAgendaRoadmapSectionProps extends BookSectionTemplateBaseProps {
  steps?: ReadonlyArray<string>;
}

export function BookAgendaRoadmapSection(props: BookAgendaRoadmapSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const steps = props.steps ?? [
    "Trực giác về Đại lượng Bất biến (15 phút)",
    "Phát biểu Loop Invariant & Quy nạp (25 phút)",
    "Phân tích Binary Search & Insertion Sort (30 phút)",
    "Bài tập vận dụng & Tổng kết (20 phút)",
  ];
  return (
    <BookTemplateFrame
      id="agenda-roadmap"
      anchorId={props.anchorId}
      eyebrow={eyebrow ?? "Lộ trình Chương"}
      title={title ?? "Nội dung Trọng tâm Bài giảng"}
      subtitle={subtitle}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <ol style={{ margin: 0, paddingLeft: 20, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 10 }}>
        {steps.map((step, idx) => (
          <li
            key={idx}
            style={{
              padding: "8px 12px",
              borderRadius: 8,
              backgroundColor: theme.codeBackground,
              border: `1px solid ${theme.border}`,
            }}
          >
            {step}
          </li>
        ))}
      </ol>
      {children}
    </BookTemplateFrame>
  );
}
