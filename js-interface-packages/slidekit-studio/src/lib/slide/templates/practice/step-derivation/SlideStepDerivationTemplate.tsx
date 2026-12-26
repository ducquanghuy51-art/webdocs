'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { isSparse, SparseStage } from '../../shared/SparseStage';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { FitMath } from '../../shared/FitMath';
import { TemplateStep } from '../../shared/TemplateStep';
import { panelStyle } from '../../theory/parts';
import { BlockLabel, entryParts, FastCalcNote, Marker } from '../parts';
import { stepDerivationProfile } from './profile';

export type SlideStepDerivationTemplateProps = TemplateProps<'slide', 'step-derivation'>;

/** Đề bài → từng bước (lời giải thích cạnh công thức) → kết luận. */
function StepDerivationBody({ problem, givenLatex, steps, conclusion, fastCalcExpression, headings }: SlideStepDerivationTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const dense = steps.length > 2;
  const size = dense ? textSizes.label + 1 : textSizes.body - 2;

  const parts = steps.map((entry) => entryParts(entry));
  const texts = [problem, conclusion, ...parts.flatMap((step) => [step.title, step.detail])];
  if (!givenLatex && !fastCalcExpression && isSparse(steps.length + (problem ? 1 : 0) + (conclusion ? 1 : 0), texts)) {
    const big = (text: string) => <SlideRichMathText content={text} lineHeight={1.4} align="center" style={{ fontSize: textSizes.subtitle }} />;
    return (
      <SparseStage
        label={headings?.steps ?? 'Các bước biến đổi'}
        items={parts.map((step, index) => ({
          mark: parts.length > 1 ? index + 1 : undefined,
          title: step.title,
          detail: step.detail,
          extra: step.latex ? <FitMath latex={step.latex} fontSize={textSizes.subtitle} /> : undefined,
        }))}
        lead={problem ? big(problem) : undefined}
        closing={conclusion ? <TemplateStep order={steps.length}>{big(conclusion)}</TemplateStep> : undefined}
      />
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 8 : 12] }}>
      {problem || givenLatex ? (
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: spacing[24] }}>
          {problem ? <SlideRichMathText content={problem} lineHeight={1.45} style={{ fontSize: dense ? textSizes.label + 4 : textSizes.body }} /> : null}
          {givenLatex ? (
            <div style={{ flex: '1 1 220px', minWidth: 0, color: colors.textSecondary }}>
              <FitMath latex={givenLatex} fontSize={size} />
            </div>
          ) : null}
        </div>
      ) : null}
      <ol aria-label={headings?.steps ?? 'Các bước biến đổi'} style={{ margin: 0, padding: 0, listStyle: 'none' }}>
        {steps.map((entry, index) => {
          const step = entryParts(entry);
          return (
            <li key={index} style={{ borderTop: `${theme.stroke.grid}px solid ${colors.border}`, padding: `${spacing[dense ? 4 : 8]}px 0` }}>
              <TemplateStep order={index + 1}>
                <div style={{ display: 'grid', gridTemplateColumns: step.latex ? 'max-content minmax(0, 6fr) minmax(0, 7fr)' : 'max-content minmax(0, 1fr)', alignItems: 'center', columnGap: spacing[16] }}>
                  <Marker size={textSizes.label}>{index + 1}</Marker>
                  <div style={{ fontWeight: step.emphasis ? 600 : 400 }}>
                    {step.title ? <SlideRichMathText content={step.title} lineHeight={1.35} style={{ fontSize: size, fontWeight: 600 }} /> : null}
                    {step.detail ? <SlideRichMathText content={step.detail} lineHeight={1.4} style={{ fontSize: step.title ? textSizes.label : size, color: step.title ? colors.textSecondary : undefined }} /> : null}
                  </div>
                  {step.latex ? <FitMath latex={step.latex} fontSize={size} /> : null}
                </div>
              </TemplateStep>
            </li>
          );
        })}
      </ol>
      {conclusion ? (
        <TemplateStep order={steps.length}>
          <div style={{ ...panelStyle(theme, true, true), display: 'flex', alignItems: 'center', gap: spacing[24] }}>
            <BlockLabel accent>{headings?.conclusion ?? 'Kết luận'}</BlockLabel>
            <SlideRichMathText content={conclusion} lineHeight={1.4} style={{ flex: 1, fontSize: dense ? textSizes.label + 4 : textSizes.body }} />
          </div>
        </TemplateStep>
      ) : null}
      <FastCalcNote expression={fastCalcExpression} />
    </div>
  );
}

export const SlideStepDerivationTemplate = defineSlideTemplate(stepDerivationProfile, StepDerivationBody);
