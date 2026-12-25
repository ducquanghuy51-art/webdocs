import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { tokenizeCode } from '../shared/code-tokens.js';
import { CodeFrame } from '../shared/frame.js';
import { fitMonoBlock, monoColumns } from '../shared/layout.js';
import { SourceLine } from '../shared/source-line.js';
import { codeWindowProfile } from './catalog.js';
import { sourceLines } from './describe.js';
import type { CodeWindowData } from './types.js';

/**
 * Pure React/HTML code window with syntax highlighting, tabular line numbers, and highlighted lines.
 */
function DrawCodeWindow({
  code,
  language,
  highlightLines = [],
  theme: t,
  progress,
  width,
  title,
  className,
  description,
}: CodeWindowData & DomainVisualDrawProps) {
  const lines = sourceLines(code);
  const tokens = tokenizeCode(lines, language);
  const visibleCount = Math.max(1, Math.round(lines.length * progress));
  const highlightSet = new Set(highlightLines);
  const digits = String(lines.length).length;
  const gap = t.spacing[12];
  const fit = fitMonoBlock(
    t,
    t.textSizes.code,
    Math.max(...lines.map(monoColumns)),
    (size) => t.stroke.emphasis + digits * 0.6 * size + 3 * gap + t.spacing[16] + 3 * t.stroke.grid,
    width,
  );

  return (
    <CodeFrame
      kind="window"
      theme={t}
      width={fit.width}
      description={description}
      title={title ?? 'Code'}
      className={className}
      aside={
        language === undefined ? undefined : (
          <span
            style={{
              flexShrink: 0,
              padding: `1px ${t.spacing[8]}px`,
              borderRadius: t.radius.sm,
              border: `${t.stroke.grid}px solid ${t.colors.border}`,
              fontFamily: t.fonts.mono,
              fontSize: t.textSizes.figureLabel,
              fontWeight: 600,
              textTransform: 'uppercase',
              color: t.colors.textSecondary,
            }}
          >
            {language}
          </span>
        )
      }
    >
      <div data-code-body="" style={{ padding: `${t.spacing[8]}px 0`, fontFamily: t.fonts.mono, fontSize: fit.size, lineHeight: t.lineHeights.code }}>
        {tokens.slice(0, visibleCount).map((line, idx) => {
          const lineNo = idx + 1;
          const isHighlighted = highlightSet.has(lineNo);
          return (
            <div
              key={lineNo}
              data-part={isHighlighted ? 'highlight' : 'line'}
              data-highlighted={isHighlighted ? 'true' : undefined}
              style={{
                display: 'flex',
                alignItems: 'stretch',
                breakInside: 'avoid',
                paddingRight: t.spacing[16],
                background: isHighlighted ? t.colors.accentSoft : 'transparent',
                borderLeft: `${t.stroke.emphasis}px solid ${isHighlighted ? t.colors.accent : 'transparent'}`,
              }}
            >
              <span
                style={{
                  boxSizing: 'content-box',
                  width: `${digits}ch`,
                  flexShrink: 0,
                  padding: `0 ${gap}px`,
                  marginRight: gap,
                  textAlign: 'right',
                  color: isHighlighted ? t.colors.accent : t.colors.textSecondary,
                  fontWeight: isHighlighted ? 600 : 400,
                  borderRight: `${t.stroke.grid}px solid ${t.colors.borderSubtle}`,
                  userSelect: 'none',
                }}
              >
                {lineNo}
              </span>
              <SourceLine tokens={line} theme={t} />
            </div>
          );
        })}
      </div>
    </CodeFrame>
  );
}

export const CodeWindowView = defineDomainVisualView(codeWindowProfile, DrawCodeWindow);
