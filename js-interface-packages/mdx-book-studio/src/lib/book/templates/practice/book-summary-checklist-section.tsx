import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookSummaryChecklistSectionProps extends BookSectionTemplateBaseProps {
  items?: ReadonlyArray<string>;
}

export function BookSummaryChecklistSection(props: BookSummaryChecklistSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const items = props.items ?? [
    "Xác định đại lượng bảo toàn trước khi viết mã",
    "Kiểm chứng đủ ba bước Khởi tạo — Bảo toàn — Kết thúc",
    "Tách riêng chứng minh dừng bằng đơn biến giảm ngặt",
    "Ưu tiên quy ước nửa khoảng [left, right) để tránh lỗi biên ±1",
  ];
  return (
    <BookSectionScaffold
      purpose="summary-checklist"
      groupTag="PRACTICE · 04"
      defaultEyebrow="Tổng kết Chương"
      defaultTitle="Những Điểm Cốt lõi Cần Ghi nhớ"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <ul style={{ margin: 0, paddingLeft: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
        {items.map((item, idx) => (
          <li
            key={idx}
            style={{
              padding: "8px 12px",
              borderRadius: 6,
              backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`,
              display: "flex",
              gap: 10,
            }}
          >
            <strong style={{ color: `var(--accent, ${theme.accent})` }}>✓</strong>
            <span>{item}</span>
          </li>
        ))}
      </ul>
      {children}
    </BookSectionScaffold>
  );
}
