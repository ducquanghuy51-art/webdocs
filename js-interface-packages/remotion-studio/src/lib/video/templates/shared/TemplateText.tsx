import React, {useMemo} from 'react';
import {parseRichMathTokens} from '@webdocs/domain-visuals/typography';
import {useVideoTheme} from '@lib/core';
import {Latex} from '../../../primitives/typography/Latex';

export interface TemplateTextProps {
  /** Chữ thường kèm `$công thức$`, `**đậm**` và `==điểm nhấn==`. */
  children: string;
}

/** Chữ có công thức trong dòng, theo cỡ và màu của khối chứa nó. */
export const TemplateText: React.FC<TemplateTextProps> = ({children}) => {
  const theme = useVideoTheme();
  const tokens = useMemo(() => parseRichMathTokens(children), [children]);
  return (
    <>
      {tokens.map((token, index) => {
        const previousIsMath = tokens[index - 1]?.kind.endsWith('math');
        switch (token.kind) {
          case 'inline-math':
          case 'display-math': {
            // Dấu câu đứng sát công thức phải cùng dòng với công thức.
            const next = tokens[index + 1];
            const mark = next?.kind === 'text' ? (/^[.,;:!?)]+/.exec(next.content)?.[0] ?? '') : '';
            return (
              <span key={index} style={{whiteSpace: 'nowrap'}}>
                <Latex latex={token.content} fontSize="inherit" inlineScale={0.94} color="inherit" />
                {mark}
              </span>
            );
          }
          case 'bold':
            return (
              <strong key={index} style={{fontWeight: 600}}>
                {token.content}
              </strong>
            );
          case 'highlight':
            return (
              <em key={index} style={{fontStyle: 'normal', fontWeight: 600, color: theme.colors.accent}}>
                {token.content}
              </em>
            );
          default:
            return (
              <React.Fragment key={index}>
                {previousIsMath ? token.content.replace(/^[.,;:!?)]+/, '') : token.content}
              </React.Fragment>
            );
        }
      })}
    </>
  );
};
