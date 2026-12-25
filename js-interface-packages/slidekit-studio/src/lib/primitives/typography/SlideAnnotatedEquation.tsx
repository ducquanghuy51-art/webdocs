'use client';

import 'katex/dist/katex.min.css';
import { useMemo } from 'react';
import type { CorePrimitiveProps, EquationAnnotationItem } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';
import { renderKatexToHtml } from '../shared/utils';
import { SlideBlockStep } from '../surfaces/slide-step';
import { colorizeSymbols } from './annotate-latex';

export type SlideAnnotatedEquationProps = CorePrimitiveProps<'slide', 'AnnotatedEquation'>;

/** Công thức lớn; mỗi ký hiệu được tô một màu chuỗi và giải nghĩa ngay bên dưới bằng cùng màu. */
export function SlideAnnotatedEquation({
  latex,
  annotations,
  title,
  caption,
  className,
  style,
  stepSync,
  activeStep,
  printMode,
  morphId,
}: SlideAnnotatedEquationProps) {
  const theme = useSlideTheme();
  // Quá sáu màu chuỗi thì dùng màu chữ chính, không lặp màu.
  const colorOf = (item: EquationAnnotationItem, index: number) =>
    theme.colors.series[(item.seriesIndex ?? index + 1) - 1] ?? theme.colors.textPrimary;
  const html = renderKatexToHtml(
    colorizeSymbols(latex, annotations.map((item, i) => ({ symbolLatex: item.symbolLatex, color: colorOf(item, i) }))),
    true,
  ).html;
  const symbols = useMemo(
    () => annotations.map((item) => renderKatexToHtml(item.symbolLatex, false).html),
    [annotations],
  );

  return (
    <SlideBlockStep stepSync={stepSync} activeStep={activeStep} printMode={printMode} morphId={morphId}>
      <figure
        className={className}
        data-primitive="slide-annotated-equation"
        style={{
          margin: 0,
          padding: `${theme.spacing[16]}px ${theme.spacing[24]}px`,
          borderRadius: theme.radius.md,
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.border}`,
          color: theme.colors.textPrimary,
          fontFamily: theme.fonts.body,
          fontSize: theme.textSizes.body,
          ...style,
        }}
      >
        {title ? (
          <div style={{ fontWeight: 700, color: theme.colors.textSecondary, fontSize: theme.textSizes.label }}>
            {title.normalize('NFC')}
          </div>
        ) : null}
        <div style={{ fontSize: '1.25em' }} dangerouslySetInnerHTML={{ __html: html }} />
        <dl
          style={{
            margin: 0,
            paddingTop: theme.spacing[12],
            borderTop: `1px solid ${theme.colors.border}`,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: `${theme.spacing[8]}px ${theme.spacing[32]}px`,
          }}
        >
          {annotations.map((item, index) => (
            <div key={item.symbolLatex} style={{ display: 'flex', alignItems: 'baseline', gap: theme.spacing[8] }}>
              <dt
                style={{ color: colorOf(item, index) }}
                dangerouslySetInnerHTML={{ __html: symbols[index] }}
              />
              <dd style={{ margin: 0, fontSize: theme.textSizes.label }}>
                {item.meaning.normalize('NFC')}
                {item.unit ? <span style={{ color: theme.colors.textSecondary }}> ({item.unit})</span> : null}
              </dd>
            </div>
          ))}
        </dl>
        {caption ? (
          <figcaption
            style={{ marginTop: theme.spacing[12], color: theme.colors.textSecondary, fontSize: theme.textSizes.caption }}
          >
            {caption}
          </figcaption>
        ) : null}
      </figure>
    </SlideBlockStep>
  );
}
