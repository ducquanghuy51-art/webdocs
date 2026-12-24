import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookClosingQaSectionProps extends BookSectionTemplateBaseProps {
  promptText?: string;
  questions?: ReadonlyArray<string>;
}

export function BookClosingQaSection(props: BookClosingQaSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const questions = props.questions ?? [
    "Điều kiện lồi có thể nới lỏng sang hàm bán-lồi (quasiconvex) hay không?",
    "Ngưỡng dừng ε trong thực nghiệm nên chọn theo sai số phần cứng hay giới hạn số học FP64?",
    "Bài toán nào trong lĩnh vực của bạn có thể chuẩn hóa về tối ưu lồi?",
  ];
  return (
    <BookSectionScaffold
      purpose="closing-qa"
      groupTag="PRACTICE · 05"
      defaultEyebrow="Thảo luận Mở"
      defaultTitle="Câu hỏi Gợi mở & Bài đọc thêm"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <p style={{ margin: 0, fontWeight: 600, color: `var(--accent, ${theme.accent})` }}>
        {props.promptText ?? "Một mô hình toán học tốt giúp ta nhìn xuyên qua chi tiết để thấy đại lượng bất biến."}
      </p>
      <ol style={{ margin: 0, paddingLeft: 20, display: "flex", flexDirection: "column", gap: 6 }}>
        {questions.map((q, idx) => (
          <li key={idx}>{q}</li>
        ))}
      </ol>
      {children}
    </BookSectionScaffold>
  );
}
