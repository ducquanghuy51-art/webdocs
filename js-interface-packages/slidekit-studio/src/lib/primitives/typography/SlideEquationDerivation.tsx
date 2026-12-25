'use client';

import 'katex/dist/katex.min.css';
import { useMemo } from 'react';
import { motion } from 'motion/react';
import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';
import { renderKatexToHtml } from '../shared/utils';
import { SlideMorph, useSlideReveal } from '../surfaces/slide-step';

export type SlideEquationDerivationProps = CorePrimitiveProps<'slide', 'EquationDerivation'>;

/** Tách một bước tại dấu `&` ngoài mọi ngoặc nhọn: phần trước căn phải, phần sau căn trái. */
function splitAtAlignment(latex: string): [lhs: string, rhs: string] {
  let depth = 0;
  for (let at = 0; at < latex.length; at += 1) {
    if (latex[at] === '\\') at += 1;
    else if (latex[at] === '{') depth += 1;
    else if (latex[at] === '}') depth -= 1;
    else if (latex[at] === '&' && depth === 0) return [latex.slice(0, at), `{}${latex.slice(at + 1)}`];
  }
  return ['', latex];
}

/**
 * Chuỗi biến đổi thẳng dấu bằng, mỗi bước một dòng lý do, hiện dần theo bước của slide.
 * `revealMode="dim"` giữ chỗ và làm mờ bước chưa tới; `"reveal"` ẩn hẳn.
 */
export function SlideEquationDerivation({
  steps,
  title,
  caption,
  stepSync = true,
  activeStep,
  printMode,
  revealMode = 'dim',
  showStepIndex = true,
  morphId,
  className,
  style,
}: SlideEquationDerivationProps) {
  const theme = useSlideTheme();
  const reveal = useSlideReveal(steps.length, { stepSync, activeStep, printMode });
  const rows = useMemo(
    () =>
      steps.map((row) => {
        const [lhs, rhs] = splitAtAlignment(row.latex);
        return {
          ...row,
          lhsHtml: renderKatexToHtml(lhs, false).html,
          rhsHtml: renderKatexToHtml(rhs, false).html,
        };
      }),
    [steps],
  );
  const hasLhs = rows.some((row) => row.lhsHtml);
  const hasDetail = rows.some((row) => row.detail);
  // Một lưới chung cho mọi bước (subgrid) để dấu bằng của các dòng thẳng hàng.
  const columns = [
    showStepIndex ? 'auto' : null,
    hasLhs ? 'auto' : null,
    hasDetail ? 'auto' : '1fr',
    hasDetail ? 'minmax(0, 1fr)' : null,
  ]
    .filter(Boolean)
    .join(' ');
  const padX = theme.spacing[16];

  return (
    <SlideMorph morphId={morphId}>
      <div
        data-testid="equation-derivation"
        data-primitive="slide-equation-derivation"
        data-active-step={reveal.step}
        className={className}
        style={{
          width: '100%',
          overflow: 'hidden',
          backgroundColor: theme.colors.surface,
          border: `1px solid ${theme.colors.border}`,
          borderRadius: theme.radius.md,
          color: theme.colors.textPrimary,
          fontFamily: theme.fonts.body,
          fontSize: theme.textSizes.body,
          ...style,
        }}
      >
        {(title || caption) && (
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              justifyContent: 'space-between',
              gap: padX,
              padding: `${theme.spacing[8]}px ${padX}px`,
              backgroundColor: theme.colors.surfaceElevated,
              borderBottom: `1px solid ${theme.colors.border}`,
              fontSize: theme.textSizes.label,
            }}
          >
            <span style={{ fontWeight: 600 }}>{title}</span>
            <span style={{ color: theme.colors.textSecondary, fontSize: theme.textSizes.figureLabel }}>
              {caption}
              {caption ? ' · ' : ''}
              {reveal.controlled ? `${reveal.step}/${steps.length}` : `${steps.length} bước`}
            </span>
          </div>
        )}

        <div style={{ display: 'grid', gridTemplateColumns: columns, columnGap: theme.spacing[8] }}>
          {rows.map((row, idx) => {
            const stepNumber = idx + 1;
            const reached = reveal.step >= stepNumber;
            const current = reveal.controlled && reveal.step === stepNumber;
            const emphasized = current || (!reveal.controlled && Boolean(row.emphasis));
            return (
              <motion.div
                key={stepNumber}
                data-derivation-step={stepNumber}
                data-step-reached={String(reached)}
                data-step-current={String(current)}
                initial={false}
                animate={{ opacity: reached ? 1 : revealMode === 'reveal' ? 0 : 0.2 }}
                transition={{ duration: reveal.still ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  display: 'grid',
                  gridColumn: '1 / -1',
                  gridTemplateColumns: 'subgrid',
                  alignItems: 'center',
                  padding: `${theme.spacing[8]}px ${padX}px`,
                  borderTop: idx > 0 ? `1px solid ${theme.colors.border}` : undefined,
                  backgroundColor: emphasized ? theme.colors.accentSoft : 'transparent',
                  fontWeight: row.emphasis ? 600 : 400,
                }}
              >
                {showStepIndex && (
                  <span
                    style={{
                      color: emphasized ? theme.colors.accent : theme.colors.textSecondary,
                      fontFamily: theme.fonts.mono,
                      fontSize: theme.textSizes.figureLabel,
                    }}
                  >
                    {String(stepNumber).padStart(2, '0')}
                  </span>
                )}
                {hasLhs && (
                  <div data-part="lhs" style={{ textAlign: 'right' }} dangerouslySetInnerHTML={{ __html: row.lhsHtml }} />
                )}
                <div
                  data-part="rhs"
                  style={{ whiteSpace: 'nowrap' }}
                  dangerouslySetInnerHTML={{ __html: row.rhsHtml }}
                />
                {hasDetail && (
                  <div
                    style={{
                      paddingLeft: theme.spacing[12],
                      textAlign: 'right',
                      color: emphasized ? theme.colors.textPrimary : theme.colors.textSecondary,
                      fontSize: theme.textSizes.figureLabel,
                      fontWeight: 400,
                      lineHeight: 1.4,
                    }}
                  >
                    {row.detail}
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </SlideMorph>
  );
}
