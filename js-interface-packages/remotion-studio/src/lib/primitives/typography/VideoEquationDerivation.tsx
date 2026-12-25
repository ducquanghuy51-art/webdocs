import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import {Latex} from './Latex';
import {VideoRichMathText} from './VideoRichMathText';
import {BlockFigure, revealStyle, useBlockProgress, useBlockType} from './blockFrame';

export type VideoEquationDerivationProps = CorePrimitiveProps<'video', 'EquationDerivation'>;
export type VideoDerivationStep = VideoEquationDerivationProps['steps'][number];

/** Tách tại `&` đầu tiên để các bước thẳng dấu bằng; `\&` và môi trường `\begin` giữ nguyên. */
export function splitAtAlignment(latex: string): [string, string] | null {
  const match = latex.includes('\\begin') ? null : /(?<!\\)&/.exec(latex);
  return match ? [latex.slice(0, match.index), `{}${latex.slice(match.index + 1)}`] : null;
}

const Row: React.FC<{
  step: VideoDerivationStep;
  index: number;
  fontSize: number;
  delayFrames: number;
  durationFrames: number;
  animate: boolean;
}> = ({step, index, fontSize, delayFrames, durationFrames, animate}) => {
  const {theme, type, space} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});
  const cell: React.CSSProperties = {
    display: 'flex',
    alignItems: 'center',
    padding: `${space(8)}px ${space(8)}px`,
    background: step.emphasis ? theme.colors.accentSoft : undefined,
    ...revealStyle(progress),
  };
  const sides = splitAtAlignment(step.latex);
  const formula = (latex: string) => <Latex latex={latex} fontSize={fontSize} inlineScale={1} />;

  return (
    <>
      <div style={{...cell, fontSize: type.caption, color: theme.colors.textSecondary}}>({index + 1})</div>
      {sides ? (
        <>
          <div style={{...cell, justifyContent: 'flex-end', paddingRight: 0}}>{formula(sides[0])}</div>
          <div style={{...cell, paddingLeft: 0}}>{formula(sides[1])}</div>
        </>
      ) : (
        <div style={{...cell, gridColumn: 'span 2'}}>{formula(step.latex)}</div>
      )}
      <div style={{...cell, paddingLeft: space(32), color: theme.colors.textSecondary}}>
        {step.detail ? (
          <VideoRichMathText
            content={step.detail}
            textSize="caption"
            animation="none"
            style={{color: theme.colors.textSecondary}}
          />
        ) : null}
      </div>
    </>
  );
};

/** Chuỗi bước biến đổi, hiện lần lượt; bước có `emphasis` được nhấn nền. */
export const VideoEquationDerivation: React.FC<VideoEquationDerivationProps> = ({
  steps,
  title,
  caption,
  textSize = 'subtitle',
  staggerFrames = 12,
  animate = true,
  delayFrames = 0,
  durationFrames = 18,
  className,
  style,
}) => {
  const {type} = useBlockType();
  const progress = useBlockProgress({delayFrames, durationFrames, animate});

  return (
    <BlockFigure title={title} caption={caption} progress={progress} className={className} style={style}>
      <div style={{display: 'grid', gridTemplateColumns: 'auto auto auto 1fr', rowGap: 4}}>
        {steps.map((step, index) => (
          <Row
            key={index}
            step={step}
            index={index}
            fontSize={type[textSize]}
            delayFrames={delayFrames + index * staggerFrames}
            durationFrames={durationFrames}
            animate={animate}
          />
        ))}
      </div>
    </BlockFigure>
  );
};
