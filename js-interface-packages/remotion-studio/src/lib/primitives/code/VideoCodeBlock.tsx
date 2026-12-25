import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {BlockFigure, useBlockProgress, useBlockType} from '../typography/blockFrame';

export type VideoCodeBlockProps = CorePrimitiveProps<'video', 'CodeBlock'>;

/** Đọc "1,3-5" hoặc danh sách số thành tập số dòng (đếm từ 1). */
export function parseHighlightLines(lines: VideoCodeBlockProps['highlightLines'] = []): Set<number> {
  if (typeof lines !== 'string') return new Set(lines);
  const result = new Set<number>();
  for (const part of lines.split(',')) {
    const match = /^\s*(\d+)\s*(?:-\s*(\d+))?\s*$/.exec(part);
    if (!match) continue;
    for (let line = Number(match[1]); line <= Number(match[2] ?? match[1]); line += 1) result.add(line);
  }
  return result;
}

/** Khối mã ngắn đứng yên; xem mã theo từng bước thì dùng `CodeWindow` của `@lib/code`. */
export const VideoCodeBlock: React.FC<VideoCodeBlockProps> = ({
  code,
  language,
  highlightLines,
  showLineNumbers = true,
  title,
  caption,
  textSize = 'code',
  staggerFrames = 0,
  animate = true,
  delayFrames = 0,
  durationFrames = 18,
  className,
  style,
}) => {
  const {theme, type, space} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});
  const highlighted = parseHighlightLines(highlightLines);

  return (
    <BlockFigure title={title} caption={caption} progress={progress} className={className} style={style}>
      <pre
        data-language={language}
        style={{
          margin: 0,
          padding: `${space(16)}px ${space(12)}px`,
          background: theme.colors.codeBackground,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: theme.radius.md,
          fontFamily: theme.fonts.mono,
          fontSize: type[textSize],
          lineHeight: theme.lineHeights.code,
          color: theme.colors.textPrimary,
        }}
      >
        {code.split(/\r?\n/).map((line, index) => (
          <CodeLine
            key={index}
            line={line}
            lineNumber={showLineNumbers ? index + 1 : null}
            highlighted={highlighted.has(index + 1)}
            delayFrames={delayFrames + index * staggerFrames}
            durationFrames={durationFrames}
            animate={animate && staggerFrames > 0}
          />
        ))}
      </pre>
    </BlockFigure>
  );
};

const CodeLine: React.FC<{
  line: string;
  lineNumber: number | null;
  highlighted: boolean;
  delayFrames: number;
  durationFrames: number;
  animate: boolean;
}> = ({line, lineNumber, highlighted, delayFrames, durationFrames, animate}) => {
  const {theme, space} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});
  return (
    <div
      data-highlighted={highlighted || undefined}
      style={{
        display: 'flex',
        gap: space(16),
        padding: `0 ${space(8)}px`,
        borderLeft: `${theme.stroke.emphasis}px solid ${highlighted ? theme.colors.accent : 'transparent'}`,
        background: highlighted ? theme.colors.accentSoft : undefined,
        opacity: progress,
      }}
    >
      {lineNumber !== null ? (
        <span style={{color: theme.colors.textSecondary, minWidth: '2ch', textAlign: 'right'}}>
          {lineNumber}
        </span>
      ) : null}
      <span style={{minWidth: 0, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere'}}>{line || ' '}</span>
    </div>
  );
};
