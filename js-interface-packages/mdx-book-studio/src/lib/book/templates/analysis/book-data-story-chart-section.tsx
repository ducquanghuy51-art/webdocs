import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookDataStoryChartSectionProps extends BookSectionTemplateBaseProps {
  metricSummary?: string;
}

export function BookDataStoryChartSection(props: BookDataStoryChartSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const bars = [
    { label: "κ=10", h: 36, val: "24" },
    { label: "κ=50", h: 58, val: "61" },
    { label: "κ=200", h: 86, val: "142" },
    { label: "κ=1000", h: 112, val: "285" },
  ];
  return (
    <BookSectionScaffold
      purpose="data-story-chart"
      groupTag="ANALYSIS · 05"
      defaultEyebrow="Phân tích Số liệu"
      defaultTitle="Hội tụ Nhanh gấp 3.4× với Momentum Nesterov"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 16, alignItems: "center" }}>
        <svg viewBox="0 0 320 145" style={{ width: "100%", height: "auto", backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`, borderRadius: 8, padding: 8 }}>
          <line x1="20" y1="122" x2="300" y2="122" stroke="currentColor" strokeOpacity="0.25" strokeWidth="1.5" />
          {bars.map((b, i) => (
            <g key={i}>
              <rect x={38 + i * 66} y={122 - b.h} width="32" height={b.h} rx="4" fill={theme.accent} />
              <text x={54 + i * 66} y={116 - b.h} textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">{b.val}</text>
              <text x={54 + i * 66} y="138" textAnchor="middle" fill="currentColor" fontSize="10" fontFamily="monospace">{b.label}</text>
            </g>
          ))}
        </svg>
        <div style={{ fontSize: 15, color: `var(--muted, ${theme.textSecondary})` }}>
          {props.metricSummary ?? "Bước nhìn trước (look-ahead gradient) của Nesterov đạt ngưỡng sai số ε = 10⁻⁴ nhanh hơn 3.4× so với Gradient Descent truyền thống."}
        </div>
      </div>
      {children}
    </BookSectionScaffold>
  );
}
