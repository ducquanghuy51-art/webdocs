import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookTemplateFrame } from "../shared/book-template-frame.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookSplitComparisonSectionProps extends BookSectionTemplateBaseProps {
  leftLabel?: string;
  rightLabel?: string;
  rows?: ReadonlyArray<{ criterion: string; left: string; right: string }>;
}

export function BookSplitComparisonSection(props: BookSplitComparisonSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const leftLabel = props.leftLabel ?? "Breadth-First Search (BFS)";
  const rightLabel = props.rightLabel ?? "Depth-First Search (DFS)";
  const rows = props.rows ?? [
    { criterion: "Cấu trúc lõi", left: "Hàng đợi FIFO (Queue)", right: "Ngăn xếp LIFO (Stack / Đệ quy)" },
    { criterion: "Đường đi ngắn nhất", left: "Đảm bảo trên đồ thị không trọng số", right: "Không đảm bảo" },
    { criterion: "Chi phí bộ nhớ", left: "O(b^d)", right: "O(h)" },
  ];
  return (
    <BookTemplateFrame
      id="split-comparison"
      anchorId={props.anchorId}
      eyebrow={eyebrow ?? "Đối chiếu Phương pháp"}
      title={title ?? "So sánh BFS và DFS trên Đồ thị"}
      subtitle={subtitle}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
        <thead>
          <tr style={{ borderBottom: `2px solid ${theme.border}` }}>
            <th style={{ textAlign: "left", padding: "8px 10px" }}>Tiêu chí</th>
            <th style={{ textAlign: "left", padding: "8px 10px", color: theme.accent }}>{leftLabel}</th>
            <th style={{ textAlign: "left", padding: "8px 10px" }}>{rightLabel}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, idx) => (
            <tr key={idx} style={{ borderBottom: `1px solid ${theme.border}` }}>
              <td style={{ padding: "8px 10px", fontWeight: 600 }}>{r.criterion}</td>
              <td style={{ padding: "8px 10px" }}>{r.left}</td>
              <td style={{ padding: "8px 10px" }}>{r.right}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {children}
    </BookTemplateFrame>
  );
}
