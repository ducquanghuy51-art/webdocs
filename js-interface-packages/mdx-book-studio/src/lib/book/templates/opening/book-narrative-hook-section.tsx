import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookNarrativeHookSectionProps extends BookSectionTemplateBaseProps {
  hookQuestion?: string;
  statValue?: string;
  statNote?: string;
}

export function BookNarrativeHookSection(props: BookNarrativeHookSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  return (
    <BookSectionScaffold
      purpose="narrative-hook"
      groupTag="OPENING · 04"
      defaultEyebrow="Nghịch lý Mở đầu"
      defaultTitle="Câu hỏi Dẫn dắt Phản trực giác"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 16, alignItems: "center" }}>
        <p style={{ margin: 0, fontWeight: 600, fontSize: 17 }}>
          {props.hookQuestion ?? "Vì sao tăng thêm đường cao tốc lại có thể khiến giao thông tắc nghẽn nặng hơn ở trạng thái cân bằng?"}
        </p>
        <div
          style={{
            padding: 14,
            borderRadius: 8,
            backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`,
            border: `1px solid var(--line, ${theme.border})`,
          }}
        >
          <div style={{ fontSize: 26, fontWeight: 800, color: `var(--accent, ${theme.accent})` }}>
            {props.statValue ?? "+33%"}
          </div>
          <div style={{ fontSize: 13, color: `var(--muted, ${theme.textMuted})` }}>
            {props.statNote ?? "Độ trễ cân bằng Nash trong Nghịch lý Braess"}
          </div>
        </div>
      </div>
      {children}
    </BookSectionScaffold>
  );
}
