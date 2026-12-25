'use client';

import 'katex/dist/katex.min.css';
import { useMemo } from 'react';
import { buildScientificLatex } from '@webdocs/domain-visuals/typography';
import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';
import { renderKatexToHtml } from '../shared/utils';
import { SlideBlockStep } from '../surfaces/slide-step';

export type SlideScientificNumberProps = CorePrimitiveProps<'slide', 'ScientificNumber'>;

/** Một đại lượng khoa học (`a × 10^n`, sai số `±`, khoảng, đơn vị SI) dựng bằng KaTeX. */
export function SlideScientificNumber({
  value,
  mode = 'scientific',
  decimals = 2,
  exponent,
  uncertainty,
  rangeEnd,
  unit,
  title,
  caption,
  className,
  style,
  stepSync,
  activeStep,
  printMode,
  morphId,
}: SlideScientificNumberProps) {
  const theme = useSlideTheme();
  const latex = useMemo(
    () => buildScientificLatex({ value, mode, decimals, exponent, uncertainty, rangeEnd, unit }),
    [value, mode, decimals, exponent, uncertainty, rangeEnd, unit],
  );

  return (
    <SlideBlockStep stepSync={stepSync} activeStep={activeStep} printMode={printMode} morphId={morphId}>
      <span
        className={className}
        data-primitive="slide-scientific-number"
        style={{
          display: 'inline-flex',
          flexDirection: 'column',
          gap: theme.spacing[4],
          fontSize: theme.textSizes.subtitle,
          fontVariantNumeric: 'tabular-nums',
          fontFamily: theme.fonts.body,
          color: theme.colors.textPrimary,
          ...style,
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: '0.4em' }}>
          {title ? (
            <span style={{ color: theme.colors.textSecondary, fontWeight: 500 }}>{title.normalize('NFC')}:</span>
          ) : null}
          <span dangerouslySetInnerHTML={{ __html: renderKatexToHtml(latex, false).html }} />
        </span>
        {caption ? (
          <span style={{ color: theme.colors.textSecondary, fontSize: theme.textSizes.caption }}>{caption}</span>
        ) : null}
      </span>
    </SlideBlockStep>
  );
}
