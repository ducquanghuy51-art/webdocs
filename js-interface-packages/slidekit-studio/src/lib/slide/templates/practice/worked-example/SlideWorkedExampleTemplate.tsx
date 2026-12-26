'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { contentParts } from '../../opening/content';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { FitMath } from '../../shared/FitMath';
import { TemplateStep } from '../../shared/TemplateStep';
import { panelStyle } from '../../theory/parts';
import { BlockLabel, entryParts, FastCalcNote, Marker } from '../parts';
import { workedExampleProfile } from './profile';

export type SlideWorkedExampleTemplateProps = TemplateProps<'slide', 'worked-example'>;

/** Đề bài và hướng giải → từng bước → đáp số. */
function WorkedExampleBody({ problem, answer, steps = [], givenLatex, strategy, insight, fastCalcExpression, headings }: SlideWorkedExampleTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const dense = steps.length > 2 || problem.length > 130;
  const size = dense ? textSizes.label + 2 : textSizes.body - 1;
  const plan = strategy === undefined ? undefined : typeof strategy === 'string' ? { title: undefined, detail: strategy } : contentParts(strategy);

  const given = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 16 : 24] }}>
      <div>
        <BlockLabel>{headings?.problem ?? 'Đề bài'}</BlockLabel>
        <SlideRichMathText content={problem} lineHeight={1.5} style={{ marginTop: spacing[8], fontSize: steps.length ? (dense ? textSizes.label + 3 : textSizes.body) : textSizes.subtitle }} />
        {givenLatex ? (
          <div style={{ marginTop: spacing[8] }}>
            <FitMath latex={givenLatex} fontSize={size} />
          </div>
        ) : null}
      </div>
      {plan ? (
        <div style={{ borderTop: `${theme.stroke.grid}px solid ${colors.border}`, paddingTop: spacing[12] }}>
          <BlockLabel>{plan.title ?? headings?.strategy ?? 'Hướng giải'}</BlockLabel>
          {plan.detail ? <SlideRichMathText content={plan.detail} lineHeight={1.45} style={{ marginTop: spacing[4], fontSize: textSizes.label + 2 }} /> : null}
        </div>
      ) : null}
    </div>
  );

  const solution = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 8 : 24] }}>
      {steps.length > 0 ? (
        <ol aria-label={headings?.steps ?? 'Lời giải'} style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: spacing[dense ? 8 : 16] }}>
          {steps.map((entry, index) => {
            const step = entryParts(entry);
            return (
              <li key={index}>
                <TemplateStep order={index + 1}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'max-content minmax(0, 1fr)', columnGap: spacing[12], alignItems: dense && step.latex && !step.detail ? 'center' : 'start' }}>
                    <Marker size={textSizes.label}>{index + 1}</Marker>
                    <div style={{ fontWeight: step.emphasis ? 600 : 400, ...(dense && step.latex && !step.detail ? { display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 3fr)', alignItems: 'center', columnGap: spacing[12] } : {}) }}>
                      {step.title ? <SlideRichMathText content={step.title} lineHeight={1.4} style={{ fontSize: size, fontWeight: 600 }} /> : null}
                      {step.detail ? <SlideRichMathText content={step.detail} lineHeight={1.4} style={{ fontSize: step.title ? textSizes.label : size }} /> : null}
                      {step.latex ? <FitMath latex={step.latex} fontSize={size} /> : null}
                    </div>
                  </div>
                </TemplateStep>
              </li>
            );
          })}
        </ol>
      ) : null}
      <TemplateStep order={steps.length + 1}>
        <div style={panelStyle(theme, true, dense)}>
          <BlockLabel accent>{headings?.answer ?? 'Đáp số'}</BlockLabel>
          <SlideRichMathText content={answer} lineHeight={1.55} style={{ marginTop: spacing[4], fontSize: dense ? textSizes.label + 4 : textSizes.subtitle }} />
          {insight ? <SlideRichMathText content={insight} lineHeight={1.45} style={{ marginTop: spacing[8], fontSize: textSizes.label, color: colors.textSecondary }} /> : null}
        </div>
      </TemplateStep>
      <FastCalcNote expression={fastCalcExpression} />
    </div>
  );

  /* Không có bước giải thì đề và đáp số xếp dọc một cột. */
  if (steps.length === 0) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[32] }}>
        {given}
        {solution}
      </div>
    );
  }
  return <SplitSlideLayout primary={given} secondary={solution} ratio={[5, 7]} gap={48} align="start" style={{ height: 'auto' }} />;
}

export const SlideWorkedExampleTemplate = defineSlideTemplate(workedExampleProfile, WorkedExampleBody);
