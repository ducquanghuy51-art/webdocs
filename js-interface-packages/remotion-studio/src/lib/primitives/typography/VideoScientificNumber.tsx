import React from 'react';
import type {CorePrimitiveProps} from '@webdocs/domain-visuals/contracts';
import type {ScientificNumberMode} from '@webdocs/domain-visuals/typography';
import {useMotionProgress} from '@lib/core';
import {Latex} from './Latex';
import {BlockFigure, useBlockProgress, useBlockType} from './blockFrame';

export type {ScientificNumberMode};

export type VideoScientificNumberProps = CorePrimitiveProps<'video', 'ScientificNumber'>;

function splitScientific(value: number, fixedExp?: number): {mantissa: number; exp: number} {
  if (!Number.isFinite(value) || value === 0) {
    return {mantissa: 0, exp: fixedExp ?? 0};
  }
  const exp =
    fixedExp !== undefined ? fixedExp : Math.floor(Math.log10(Math.abs(value)));
  const mantissa = value / Math.pow(10, exp);
  return {mantissa, exp};
}

/**
 * Formats a number in scientific notation, measurement with `±` uncertainty, or interval `[a, b]` using LaTeX.
 */
export function buildScientificLatex(params: {
  value: number;
  mode: ScientificNumberMode;
  decimals: number;
  exponent?: number;
  uncertainty?: number;
  rangeEnd?: number;
  unit?: string;
}): string {
  const {value, mode, decimals, exponent, uncertainty, rangeEnd, unit} = params;
  const safeDec = Math.max(0, Math.min(6, Math.round(decimals)));
  const unitTex = unit ? `\\;\\mathrm{${unit}}` : '';

  if (mode === 'scientific') {
    const {mantissa, exp} = splitScientific(value, exponent);
    const mantStr = mantissa.toFixed(safeDec);
    if (exp === 0) {
      return `${mantStr}${unitTex}`;
    }
    return `${mantStr} \\times 10^{${exp}}${unitTex}`;
  }

  if (mode === 'uncertainty') {
    const valStr = value.toFixed(safeDec);
    const uncStr = (uncertainty ?? 0).toFixed(safeDec);
    if (unitTex) {
      return `(${valStr} \\pm ${uncStr})${unitTex}`;
    }
    return `${valStr} \\pm ${uncStr}`;
  }

  if (mode === 'range') {
    const lowStr = value.toFixed(safeDec);
    const highStr = (rangeEnd ?? value).toFixed(safeDec);
    return `[${lowStr},\\; ${highStr}]${unitTex}`;
  }

  return `${value.toFixed(safeDec)}${unitTex}`;
}

/** Số khoa học `a × 10^n`, sai số `±`, khoảng giá trị, đơn vị SI viết đứng; số chạy từ `from`. */
export const VideoScientificNumber: React.FC<VideoScientificNumberProps> = ({
  value,
  from = 0,
  mode = 'scientific',
  decimals = 2,
  exponent,
  uncertainty = 0,
  uncertaintyFrom = 0,
  rangeEnd,
  unit,
  title,
  caption,
  textSize = 'title',
  easing = 'editorialOut',
  animate = true,
  delayFrames = 0,
  durationFrames = 30,
  className,
  style,
}) => {
  const {type} = useBlockType();
  const {progress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing,
    disabled: !animate,
  });
  const appear = useBlockProgress({delayFrames, animate});
  const latex = buildScientificLatex({
    value: from + (value - from) * progress,
    mode,
    decimals,
    exponent,
    uncertainty: uncertaintyFrom + (uncertainty - uncertaintyFrom) * progress,
    rangeEnd,
    unit,
  });

  return (
    <BlockFigure
      title={title}
      caption={caption}
      progress={appear}
      className={className}
      style={{display: 'inline-flex', fontVariantNumeric: 'tabular-nums', ...style}}
    >
      <Latex latex={latex} fontSize={type[textSize]} inlineScale={1} />
    </BlockFigure>
  );
};
