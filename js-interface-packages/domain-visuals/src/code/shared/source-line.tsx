import type { FC } from 'react';
import type { ResolvedTheme } from '../../theme.js';
import { tokenStyle, type CodeToken } from './code-tokens.js';
import { TAB_SIZE, monoColumns } from './layout.js';

/**
 * Một dòng mã, giữ nguyên từng ký tự. Dòng dài xuống dòng và thụt sâu hơn dòng gốc; độ thụt cộng phần
 * đầu dòng luôn là bội của `TAB_SIZE` để mốc tab không lệch.
 */
export const SourceLine: FC<{ readonly tokens: readonly CodeToken[]; readonly theme: ResolvedTheme }> = ({ tokens, theme }) => {
  const text = tokens.map((token) => token.text).join('');
  const indent = monoColumns(/^\s*/.exec(text)?.[0] ?? '');
  const hang = indent + TAB_SIZE - (indent % TAB_SIZE);
  return (
    <code
      data-source=""
      style={{
        display: 'block',
        flex: 1,
        minWidth: 0,
        fontFamily: theme.fonts.mono,
        fontSize: 'inherit',
        whiteSpace: 'pre-wrap',
        overflowWrap: 'anywhere',
        tabSize: TAB_SIZE,
        paddingLeft: `${hang}ch`,
        textIndent: `-${hang}ch`,
      }}
    >
      {tokens.map((token, index) => (
        <span key={index} data-token={token.kind} style={tokenStyle(token.kind, theme)}>
          {token.text}
        </span>
      ))}
    </code>
  );
};
