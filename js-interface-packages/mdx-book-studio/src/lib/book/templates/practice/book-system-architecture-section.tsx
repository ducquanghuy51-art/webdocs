import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookSectionScaffold } from "../shared/book-section-scaffold.tsx";
import type { BookSectionTemplateBaseProps } from "../shared/book-template-helpers.ts";

export interface BookSystemArchitectureSectionProps extends BookSectionTemplateBaseProps {
  layers?: ReadonlyArray<string>;
}

export function BookSystemArchitectureSection(props: BookSystemArchitectureSectionProps) {
  const theme = useBookTheme();
  const { title, subtitle, eyebrow, highlights, caption, footer, style, children } = props;
  const layers = props.layers ?? [
    "Front-End: Lexer & Parser (Token → AST)",
    "Analysis: Type Checker & SSA IR Generation",
    "Optimizer: Loop & Dead-Code Elimination (−34% instr)",
    "Back-End: Graph-Coloring Register Allocator (98.4% hit)",
  ];
  return (
    <BookSectionScaffold
      purpose="system-architecture"
      groupTag="PRACTICE · 06"
      defaultEyebrow="Kiến trúc Hệ thống"
      defaultTitle="Luồng Biên dịch Đa tầng từ Mã nguồn đến Mã Máy"
      title={title}
      subtitle={subtitle}
      eyebrow={eyebrow}
      highlights={highlights}
      caption={caption}
      footer={footer}
      style={style}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {layers.map((layer, idx) => (
          <div
            key={idx}
            style={{
              padding: "10px 14px",
              borderRadius: 6,
              backgroundColor: idx % 2 === 1 ? theme.accentSoft : `var(--code-bg, ${theme.surfaceElevated})`,
              border: `1px solid var(--line, ${theme.border})`,
            }}
          >
            <strong style={{ color: `var(--accent, ${theme.accent})`, marginRight: 8 }}>L{idx + 1}</strong>
            {layer}
          </div>
        ))}
      </div>
      {children}
    </BookSectionScaffold>
  );
}
