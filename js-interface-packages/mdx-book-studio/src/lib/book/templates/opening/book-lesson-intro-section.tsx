import { CANONICAL_TEMPLATE_SAMPLES } from "@webdocs/domain-visuals/templates";
import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookLessonIntroSectionProps extends BookSectionTemplateBaseProps {
  courseLabel?: string;
  summary?: string;
  instructor?: string;
  durationLabel?: string;
  objectives?: ReadonlyArray<string>;
}

const SAMPLE = CANONICAL_TEMPLATE_SAMPLES["lesson-intro"];

export function BookLessonIntroSection(props: BookLessonIntroSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const objectives = props.objectives ?? SAMPLE.objectives ?? [];
  return (
    <BookSectionScaffold
      purpose="lesson-intro"
      groupTag={SAMPLE.groupTag}
      archetype="hero"
      defaultEyebrow={SAMPLE.defaultEyebrow}
      defaultTitle={SAMPLE.defaultTitle}
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.35fr) minmax(0, 1fr)",
          gap: 18,
          alignItems: "start",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontWeight: 700, color: `var(--accent, ${theme.accent})` }}>
            {props.courseLabel ?? SAMPLE.courseLabel}
          </div>
          <p style={{ margin: 0, lineHeight: 1.6, color: `var(--muted, ${theme.textSecondary})` }}>
            {props.summary ?? SAMPLE.subtitle}
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10, fontSize: 13, color: `var(--muted, ${theme.textMuted})` }}>
            <span>{props.instructor ?? SAMPLE.instructor}</span>
            <span>·</span>
            <span>{props.durationLabel ?? SAMPLE.durationLabel}</span>
          </div>
        </div>
        <div
          style={{
            padding: "12px 14px",
            borderRadius: 10,
            border: `1px solid var(--line, ${theme.border})`,
            backgroundColor: `var(--code-bg, ${theme.surfaceElevated})`,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em", color: `var(--accent, ${theme.accent})`, marginBottom: 8 }}>
            Mục tiêu bài học
          </div>
          <ol style={{ margin: 0, paddingLeft: 18, display: "flex", flexDirection: "column", gap: 6, fontSize: 14 }}>
            {objectives.map((item, idx) => (
              <li key={idx}>{item}</li>
            ))}
          </ol>
        </div>
      </div>
      {children}
    </BookSectionScaffold>
  );
}
