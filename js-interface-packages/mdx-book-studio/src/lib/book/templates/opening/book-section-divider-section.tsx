import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookTemplateFrame } from "../shared/book-template-frame.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookSectionDividerSectionProps extends BookSectionTemplateBaseProps {
  sectionNumber?: string;
  lead?: string;
}

export function BookSectionDividerSection(props: BookSectionDividerSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const num = props.sectionNumber ?? "02";
  return (
    <BookTemplateFrame
      id="section-divider"
      anchorId={props.anchorId}
      eyebrow={eyebrow ?? `Phần ${num}`}
      title={title ?? "Bất biến Vòng lặp & Bảo toàn Trạng thái"}
      subtitle={subtitle}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <span
          style={{
            fontSize: 36,
            fontWeight: 900,
            fontFamily: theme.fontMono,
            color: theme.accent,
          }}
        >
          {num}
        </span>
        <p style={{ margin: 0, color: theme.textSecondary }}>
          {props.lead ?? "Chuyển từ quan sát trực giác sang mô hình toán học chặt chẽ để chứng minh tính đúng đắn cho mọi đầu vào."}
        </p>
      </div>
      {children}
    </BookTemplateFrame>
  );
}
