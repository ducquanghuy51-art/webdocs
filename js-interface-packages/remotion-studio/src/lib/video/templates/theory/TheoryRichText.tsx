import React, {useMemo} from 'react';
import katex from 'katex';
import {toRgba, useVideoTheme} from '@lib/core';

export interface TheoryRichTextProps {
  content: string;
  fontSize?: number;
  color?: string;
  accentColor?: string;
  displayAllAsMath?: boolean;
  style?: React.CSSProperties;
}

const TOKEN_RE = /(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$|\*\*[^*\n]+?\*\*)/g;

const renderKatexHtml = (latex: string, displayMode: boolean): string =>
  katex.renderToString(latex, {
    displayMode,
    throwOnError: false,
    trust: false,
    strict: 'ignore',
  });

/**
 * Lightweight KaTeX-capable rich text renderer for theory templates (zero @lib/primitives dependency).
 */
export const TheoryRichText: React.FC<TheoryRichTextProps> = ({
  content,
  fontSize,
  color,
  accentColor,
  displayAllAsMath = false,
  style,
}) => {
  const theme = useVideoTheme();
  const resolvedColor = color ?? theme.colors.textPrimary;
  const resolvedAccent = accentColor ?? theme.colors.accent;
  const resolvedSize = fontSize ?? theme.typography.bodySize;

  const nodes = useMemo(() => {
    const text = content.normalize('NFC');
    if (displayAllAsMath && !text.includes('$')) {
      return [{kind: 'display' as const, value: text}];
    }
    const out: Array<{kind: 'text' | 'inline' | 'display' | 'bold'; value: string}> = [];
    let cursor = 0;
    for (const m of text.matchAll(TOKEN_RE)) {
      const idx = m.index ?? 0;
      if (idx > cursor) {
        out.push({kind: 'text', value: text.slice(cursor, idx)});
      }
      const raw = m[0];
      if (raw.startsWith('$$')) {
        out.push({kind: 'display', value: raw.slice(2, -2).trim()});
      } else if (raw.startsWith('$')) {
        out.push({kind: 'inline', value: raw.slice(1, -1).trim()});
      } else if (raw.startsWith('**')) {
        out.push({kind: 'bold', value: raw.slice(2, -2)});
      }
      cursor = idx + raw.length;
    }
    if (cursor < text.length) {
      out.push({kind: 'text', value: text.slice(cursor)});
    }
    return out;
  }, [content, displayAllAsMath]);

  return (
    <span style={{fontSize: resolvedSize, color: resolvedColor, lineHeight: theme.typography.lineHeights.body, ...style}}>
      {nodes.map((n, idx) => {
        if (n.kind === 'display') {
          return (
            <span
              key={idx}
              style={{display: 'block', margin: '6px 0', textAlign: 'center'}}
              dangerouslySetInnerHTML={{__html: renderKatexHtml(n.value, true)}}
            />
          );
        }
        if (n.kind === 'inline') {
          return (
            <span
              key={idx}
              style={{display: 'inline-block', verticalAlign: 'baseline', margin: '0 2px'}}
              dangerouslySetInnerHTML={{__html: renderKatexHtml(n.value, false)}}
            />
          );
        }
        if (n.kind === 'bold') {
          return (
            <strong
              key={idx}
              style={{
                fontWeight: 700,
                color: resolvedAccent,
                backgroundColor: toRgba(resolvedAccent, 0.1),
                padding: '0 5px',
                borderRadius: 4,
              }}
            >
              {n.value}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{n.value}</React.Fragment>;
      })}
    </span>
  );
};
