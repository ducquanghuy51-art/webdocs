import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookTimelineEvolutionSectionProps extends BookSectionTemplateBaseProps {
  milestones?: ReadonlyArray<string>;
}

export function BookTimelineEvolutionSection(props: BookTimelineEvolutionSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const milestones = props.milestones ?? [
    "1936 · Máy Turing & Bài toán Dừng",
    "1948 · Lý thuyết Thông tin Shannon",
    "1971 · Định lý Cook–Levin & Lớp NP",
    "1994 · Thuật toán Lượng tử Shor",
  ];
  return (
    <BookSectionScaffold
      purpose="timeline-evolution"
      groupTag="ANALYSIS · 04"
      defaultEyebrow="Dòng thời gian"
      defaultTitle="Bốn Cột mốc Định hình Khoa học Tính toán"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <ul style={{ margin: 0, paddingLeft: 18, borderLeft: `2px solid var(--accent, ${theme.accent})`, listStyle: "none", display: "flex", flexDirection: "column", gap: 10 }}>
        {milestones.map((m, idx) => (
          <li key={idx} style={{ paddingLeft: 8 }}>
            <strong style={{ color: `var(--accent, ${theme.accent})` }}>● </strong>
            {m}
          </li>
        ))}
      </ul>
      {children}
    </BookSectionScaffold>
  );
}
