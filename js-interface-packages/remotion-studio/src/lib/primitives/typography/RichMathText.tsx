import React, {useMemo} from 'react';
import {
  toRgba,
  useMotionProgress,
  useVideoTheme,
  type MotionTimingProps,
} from '@lib/core';
import {Latex} from './Latex';

export type RichMathTokenKind =
  | 'text'
  | 'inline-math'
  | 'display-math'
  | 'bold'
  | 'highlight';

export interface RichMathToken {
  kind: RichMathTokenKind;
  content: string;
}

export type RichMathAnimation = 'none' | 'fade' | 'mask-up';

export interface RichMathTextProps extends MotionTimingProps {
  /** Mixed prose with `$inline$`, `$$display$$`, `**bold**`, and `==highlight==` markers. */
  content: string;
  fontSize?: number;
  lineHeight?: number;
  color?: string;
  highlightColor?: string;
  mathColor?: string;
  animation?: RichMathAnimation;
  align?: React.CSSProperties['textAlign'];
  style?: React.CSSProperties;
}

const TOKEN_PATTERN =
  /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*\n]+?\*\*|==[^=\n]+?==)/g;

/**
 * Splits mixed scientific prose into safe inline tokens without HTML injection.
 */
export function parseRichMathTokens(input: string): RichMathToken[] {
  const normalized = input.normalize('NFC');
  const tokens: RichMathToken[] = [];
  let cursor = 0;

  for (const match of normalized.matchAll(TOKEN_PATTERN)) {
    const idx = match.index ?? 0;
    if (idx > cursor) {
      tokens.push({kind: 'text', content: normalized.slice(cursor, idx)});
    }
    const raw = match[0];
    if (raw.startsWith('$$') && raw.endsWith('$$')) {
      tokens.push({kind: 'display-math', content: raw.slice(2, -2).trim()});
    } else if (raw.startsWith('$') && raw.endsWith('$')) {
      tokens.push({kind: 'inline-math', content: raw.slice(1, -1).trim()});
    } else if (raw.startsWith('**') && raw.endsWith('**')) {
      tokens.push({kind: 'bold', content: raw.slice(2, -2)});
    } else if (raw.startsWith('==') && raw.endsWith('==')) {
      tokens.push({kind: 'highlight', content: raw.slice(2, -2)});
    }
    cursor = idx + raw.length;
  }

  if (cursor < normalized.length) {
    tokens.push({kind: 'text', content: normalized.slice(cursor)});
  }

  return tokens;
}

/**
 * Renders mixed scientific text containing inline LaTeX, display equations, bold, and highlighted spans.
 */
export const RichMathText: React.FC<RichMathTextProps> = ({
  content,
  fontSize = 30,
  lineHeight = 1.55,
  color,
  highlightColor,
  mathColor,
  animation = 'fade',
  align = 'left',
  delayFrames = 0,
  durationFrames = 22,
  style,
}) => {
  const theme = useVideoTheme();
  const tokens = useMemo(() => parseRichMathTokens(content), [content]);
  const {progress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
    disabled: animation === 'none',
  });

  const textColor = color ?? theme.colors.textPrimary;
  const accentColor = highlightColor ?? theme.colors.accent;
  const formulaColor = mathColor ?? textColor;

  const animStyle: React.CSSProperties =
    animation === 'none'
      ? {}
      : animation === 'mask-up'
        ? {
            opacity: progress,
            transform: `translateY(${((1 - progress) * 14).toFixed(2)}px)`,
          }
        : {opacity: progress};

  return (
    <div
      style={{
        fontFamily: theme.typography.fontFamily,
        fontSize,
        lineHeight: lineHeight ?? theme.typography.lineHeights.body,
        textWrap: 'pretty',
        color: textColor,
        textAlign: align,
        ...animStyle,
        ...style,
      }}
    >
      {tokens.map((tok, i) => {
        if (tok.kind === 'display-math') {
          return (
            <div key={i} style={{margin: '12px 0', textAlign: 'center'}}>
              <Latex
                latex={tok.content}
                displayMode
                fontSize={Math.round(fontSize * 1.12)}
                color={formulaColor}
              />
            </div>
          );
        }
        if (tok.kind === 'inline-math') {
          return (
            <span
              key={i}
              style={{
                display: 'inline-flex',
                alignItems: 'baseline',
                verticalAlign: 'baseline',
                margin: '0 2px',
              }}
            >
              <Latex latex={tok.content} fontSize={fontSize} color={formulaColor} />
            </span>
          );
        }
        if (tok.kind === 'bold') {
          return (
            <strong key={i} style={{fontWeight: 700, color: textColor}}>
              {tok.content}
            </strong>
          );
        }
        if (tok.kind === 'highlight') {
          return (
            <span
              key={i}
              style={{
                fontWeight: 600,
                color: accentColor,
                backgroundColor: toRgba(accentColor, 0.14),
                padding: '1px 7px',
                borderRadius: 6,
              }}
            >
              {tok.content}
            </span>
          );
        }
        return <React.Fragment key={i}>{tok.content}</React.Fragment>;
      })}
    </div>
  );
};
