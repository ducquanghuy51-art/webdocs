import { useBookTheme } from "../../themes/book-theme.tsx";
import { BookTemplateFrame } from "../shared/book-template-frame.tsx";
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
    <BookTemplateFrame
      id="system-architecture"
      anchorId={props.anchorId}
      eyebrow={eyebrow ?? "Kiến trúc Hệ thống"}
      title={title ?? "Luồng Biên dịch Đa tầng từ Mã nguồn đến Mã Máy"}
      subtitle={subtitle}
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
              backgroundColor: idx % 2 === 1 ? theme.accentSoft : theme.codeBackground,
              border: `1px solid ${theme.border}`,
            }}
          >
            <strong style={{ color: theme.accent, marginRight: 8 }}>L{idx + 1}</strong>
            {layer}
          </div>
        ))}
      </div>
      {children}
    </BookTemplateFrame>
  );
}
