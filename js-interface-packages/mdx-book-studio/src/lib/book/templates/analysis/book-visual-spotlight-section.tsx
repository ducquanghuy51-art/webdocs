import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookVisualSpotlightSectionProps extends BookSectionTemplateBaseProps {
  focusNote?: string;
}

export function BookVisualSpotlightSection(props: BookVisualSpotlightSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  return (
    <BookSectionScaffold
      purpose="visual-spotlight"
      groupTag="ANALYSIS · 03"
      defaultEyebrow="Tiêu điểm Trực quan"
      defaultTitle="Phân rã Trực giao & Sai số Bình phương Tối thiểu"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 16, alignItems: "center" }}>
        <svg viewBox="0 0 320 155" style={{ width: "100%", height: "auto", backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`, borderRadius: 8, padding: 8 }}>
          <line x1="25" y1="125" x2="295" y2="125" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
          <line x1="40" y1="125" x2="235" y2="125" stroke={theme.accent} strokeWidth="3.5" />
          <line x1="40" y1="125" x2="235" y2="35" stroke="currentColor" strokeWidth="2.5" />
          <line x1="235" y1="35" x2="235" y2="125" stroke="currentColor" strokeOpacity="0.6" strokeWidth="1.5" strokeDasharray="4 4" />
          <text x="135" y="142" fill={theme.accent} fontSize="11" fontFamily="monospace">proj_v(u)</text>
          <text x="125" y="68" fill="currentColor" fontSize="11" fontFamily="monospace">u</text>
          <text x="242" y="85" fill="currentColor" fontSize="11" fontFamily="monospace">e ⊥ v</text>
        </svg>
        <p style={{ margin: 0, color: `var(--muted, ${theme.textSecondary})` }}>
          {props.focusNote ?? "Hình chiếu vuông góc của vector u xuống không gian con sinh bởi v tối thiểu hóa chuẩn Euclid của sai số e = u − proj_v(u)."}
        </p>
      </div>
      {children}
    </BookSectionScaffold>
  );
}
