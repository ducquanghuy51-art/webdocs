import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { tokenizeCode } from '../shared/code-tokens.js';
import { CodeFrame } from '../shared/frame.js';
import { fitMonoBlock, monoColumns } from '../shared/layout.js';
import { SourceLine } from '../shared/source-line.js';
import { codeDiffProfile } from './catalog.js';
import { countLines } from './describe.js';
import type { CodeDiffData, CodeDiffLine } from './types.js';

/** Dấu, tên phần và kiểu vạch của từng loại dòng: in xám vẫn phân biệt được nhờ dấu và vạch liền hoặc đứt. */
const LINE_STYLES = {
  context: { sign: ' ', part: 'context', rail: 'solid', tone: undefined },
  add: { sign: '+', part: 'added', rail: 'solid', tone: 'success' },
  remove: { sign: '−', part: 'removed', rail: 'dashed', tone: 'danger' },
} as const satisfies Readonly<Record<CodeDiffLine['type'], object>>;

/**
 * Pure React/HTML unified diff viewer with grayscale-safe + / − markers and syntax highlighting.
 */
function DrawCodeDiff({
  lines,
  language,
  theme: t,
  progress,
  width,
  title,
  className,
  description,
}: CodeDiffData & DomainVisualDrawProps) {
  // Bản cũ và bản mới tô riêng, để chú thích mở ở dòng bị xóa không nhuộm sang dòng được thêm.
  const tokensOf = (skip: CodeDiffLine['type']) => {
    const kept = lines.filter((line) => line.type !== skip);
    const tokens = tokenizeCode(kept.map((line) => line.text), language);
    return new Map(kept.map((line, index) => [line, tokens[index]]));
  };
  const before = tokensOf('add');
  const after = tokensOf('remove');
  const visibleCount = Math.max(1, Math.round(lines.length * progress));
  const gap = t.spacing[12];
  const fit = fitMonoBlock(
    t,
    t.textSizes.code,
    Math.max(...lines.map((line) => monoColumns(line.text))),
    (size) => t.stroke.emphasis + 0.6 * size + 2 * gap + t.spacing[16] + 2 * t.stroke.grid,
    width,
  );

  return (
    <CodeFrame
      kind="diff"
      theme={t}
      width={fit.width}
      description={description}
      title={title ?? 'Diff'}
      className={className}
      aside={
        <span style={{ display: 'flex', flexShrink: 0, gap, fontFamily: t.fonts.mono, fontWeight: 600 }}>
          <span style={{ color: t.colors.tones.success.ink }}>+{countLines(lines, 'add')}</span>
          <span style={{ color: t.colors.tones.danger.ink }}>−{countLines(lines, 'remove')}</span>
        </span>
      }
    >
      <div data-code-body="" style={{ padding: `${t.spacing[8]}px 0`, fontFamily: t.fonts.mono, fontSize: fit.size, lineHeight: t.lineHeights.code }}>
        {lines.slice(0, visibleCount).map((line, idx) => {
          const { sign, part, rail, tone } = LINE_STYLES[line.type];
          const colors = tone ? t.colors.tones[tone] : undefined;
          return (
            <div
              key={idx}
              data-part={part}
              data-diff-type={line.type}
              style={{
                display: 'flex',
                breakInside: 'avoid',
                paddingRight: t.spacing[16],
                background: colors?.soft ?? 'transparent',
                borderLeft: `${t.stroke.emphasis}px ${rail} ${colors?.ink ?? 'transparent'}`,
              }}
            >
              <span
                data-diff-sign={tone ? '' : undefined}
                style={{
                  width: '1ch',
                  flexShrink: 0,
                  padding: `0 ${gap}px`,
                  boxSizing: 'content-box',
                  color: colors?.ink,
                  fontWeight: 600,
                  whiteSpace: 'pre',
                  userSelect: 'none',
                }}
              >
                {sign}
              </span>
              <SourceLine tokens={(line.type === 'remove' ? before : after).get(line) ?? []} theme={t} />
            </div>
          );
        })}
      </div>
    </CodeFrame>
  );
}

export const CodeDiffView = defineDomainVisualView(codeDiffProfile, DrawCodeDiff);
