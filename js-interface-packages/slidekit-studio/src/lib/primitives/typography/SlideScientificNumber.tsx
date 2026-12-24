'use client';

import 'katex/dist/katex.min.css';
import React, { useMemo } from 'react';
import {
  buildScientificLatex,
  type ScientificNumberMode,
} from '@webdocs/domain-visuals/typography';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import { renderKatexToHtml } from '../shared/utils';

export type SlideScientificNumberProps = {
  value: number;
  mode?: ScientificNumberMode;
  decimals?: number;
  exponent?: number;
  uncertainty?: number;
  rangeEnd?: number;
  unit?: string;
  label?: string;
  surface?: PrimitiveSurface;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Renders a scientific quantity (`a × 10^n`, `±` uncertainty, range, or SI unit) via KaTeX for SlideKit.
 */
export const SlideScientificNumber: React.FC<SlideScientificNumberProps> = ({
  value,
  mode = 'scientific',
  decimals = 2,
  exponent,
  uncertainty,
  rangeEnd,
  unit,
  label,
  surface = 'inherit',
  className,
  style,
}) => {
  const tokensCss = getEffectivePrimitiveTokens(surface);
  const latex = useMemo(
    () =>
      buildScientificLatex({
        value,
        mode,
        decimals,
        exponent,
        uncertainty,
        rangeEnd,
        unit,
      }),
    [value, mode, decimals, exponent, uncertainty, rangeEnd, unit],
  );

  return (
    <span
      className={className}
      data-primitive="slide-scientific-number"
      style={{
        display: 'inline-flex',
        alignItems: 'baseline',
        gap: '0.4em',
        fontVariantNumeric: 'tabular-nums',
        color: tokensCss.inkPrimary,
        ...style,
      }}
    >
      {label ? (
        <span style={{ color: tokensCss.inkMuted, fontWeight: 500 }}>
          {label.normalize('NFC')}:
        </span>
      ) : null}
      <span
        dangerouslySetInnerHTML={{ __html: renderKatexToHtml(latex, false) }}
      />
    </span>
  );
};
