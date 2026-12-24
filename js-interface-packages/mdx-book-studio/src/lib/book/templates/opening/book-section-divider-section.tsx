import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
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
    <BookSectionScaffold
      purpose="section-divider"
      groupTag="OPENING · 03"
      defaultEyebrow={`Phần ${num}`}
      defaultTitle="Bất biến Vòng lặp & Bảo toàn Trạng thái"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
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
            fontFamily: `var(--font-code, ${theme.fontMono})`,
            color: `var(--accent, ${theme.accent})`,
          }}
        >
          {num}
        </span>
        <p style={{ margin: 0, color: `var(--muted, ${theme.textSecondary})` }}>
          {props.lead ?? "Chuyển từ quan sát trực giác sang mô hình toán học chặt chẽ để chứng minh tính đúng đắn cho mọi đầu vào."}
        </p>
      </div>
      {children}
    </BookSectionScaffold>
  );
}
