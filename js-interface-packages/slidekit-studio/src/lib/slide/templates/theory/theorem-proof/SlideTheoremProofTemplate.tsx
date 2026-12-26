'use client';

import type { TemplateProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../../../core/tokens';
import { useSlideStep } from '../../../../core/state/StepContext';
import { computeFastGeoFigure, FastSceneView } from '../../../../compute';
import { SplitSlideLayout } from '../../../../layouts/split';
import { SlideMathBlock } from '../../../../primitives/typography/SlideMathBlock';
import { SlideRichMathText } from '../../../../primitives/typography/SlideRichMathText';
import { isSparse, SparseStage } from '../../shared/SparseStage';
import { defineSlideTemplate } from '../../shared/define-slide-template';
import { FitMath } from '../../shared/FitMath';
import { TemplateStep } from '../../shared/TemplateStep';
import { panelStyle } from '../parts';
import { theoremProofProfile } from './profile';

export type SlideTheoremProofTemplateProps = TemplateProps<'slide', 'theorem-proof'>;

/** Phát biểu → từng bước chứng minh; ghi chú và hình nằm ở lề. */
function TheoremProofBody({
  statement,
  theoremLabel,
  formulaLatex,
  proofSteps,
  marginNotes = [],
  fastGeoPreset,
  fastGeoStepIndex,
  headings,
}: SlideTheoremProofTemplateProps) {
  const theme = useSlideTheme();
  const { colors, spacing, textSizes } = theme;
  const { printMode } = useSlideStep();
  const aside = marginNotes.length > 0 || Boolean(fastGeoPreset);
  const dense = proofSteps.length > 3 || statement.length > 130;
  const size = dense ? textSizes.label + 1 : textSizes.label + 4;

  const proof = proofSteps.map((entry) => (typeof entry === 'string' ? { detail: entry, title: undefined, latex: undefined } : entry));
  if (!aside && !formulaLatex && isSparse(proof.length, [statement, ...proof.flatMap((step) => [step.title, step.detail])])) {
    return (
      <SparseStage
        label={headings?.proofSteps ?? 'Chứng minh'}
        lead={
          <div style={{ ...panelStyle(theme, true), textAlign: 'center' }}>
            {theoremLabel ? <div style={{ fontSize: textSizes.label, fontWeight: 600, color: colors.accent }}>{theoremLabel}</div> : null}
            <SlideRichMathText content={statement} lineHeight={1.4} align="center" style={{ fontFamily: theme.fonts.display, fontSize: textSizes.title }} />
          </div>
        }
        items={proof.map((step, index) => ({
          title: step.title,
          detail: step.detail,
          extra: (
            <>
              {step.latex ? <SlideMathBlock latex={step.latex} displayMode={false} /> : null}
              {index === proof.length - 1 ? <span aria-label="Hết chứng minh" style={{ fontSize: textSizes.title, color: colors.accent }}>□</span> : null}
            </>
          ),
          accent: false,
        }))}
      />
    );
  }

  const main = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 12 : 24] }}>
      <div style={panelStyle(theme, true, dense)}>
        {theoremLabel ? <div style={{ fontSize: textSizes.label, fontWeight: 600, color: colors.accent }}>{theoremLabel}</div> : null}
        <SlideRichMathText content={statement} lineHeight={1.4} style={{ fontSize: dense ? textSizes.label + 3 : textSizes.body }} />
        {formulaLatex ? (
          <div style={{ marginTop: spacing[dense ? 4 : 12] }}>
            <FitMath latex={formulaLatex} fontSize={Math.round(textSizes.subtitle * (dense ? 0.9 : 1.1))} />
          </div>
        ) : null}
      </div>
      <ol aria-label={headings?.proofSteps ?? 'Chứng minh'} style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: spacing[dense ? 4 : 16] }}>
        {proofSteps.map((entry, index) => {
          const step = typeof entry === 'string' ? { detail: entry, title: undefined, latex: undefined, emphasis: false } : entry;
          const last = index === proofSteps.length - 1;
          return (
            <li key={index}>
              <TemplateStep order={index + 1}>
                <div style={{ display: 'grid', gridTemplateColumns: 'max-content minmax(0, 1fr) max-content', alignItems: 'baseline', columnGap: spacing[12], fontSize: size }}>
                  <span style={{ color: colors.accent, fontWeight: 600 }}>({index + 1})</span>
                  <div style={{ lineHeight: 1.45, fontWeight: step.emphasis ? 600 : 400 }}>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', columnGap: spacing[12] }}>
                      {step.title ? <SlideRichMathText content={`${step.title}.`} lineHeight={1.45} style={{ fontSize: size, fontWeight: 600 }} /> : null}
                      {step.detail ? <SlideRichMathText content={step.detail} lineHeight={1.45} style={{ fontSize: size }} /> : null}
                      {step.latex ? <SlideMathBlock latex={step.latex} displayMode={false} /> : null}
                    </div>
                  </div>
                  <span aria-label={last ? 'Hết chứng minh' : undefined} style={{ color: colors.accent }}>{last ? '□' : ''}</span>
                </div>
              </TemplateStep>
            </li>
          );
        })}
      </ol>
    </div>
  );

  if (!aside) return main;

  const notes = (
    <aside aria-label={headings?.marginNotes ?? 'Ghi chú bên lề'} style={{ display: 'flex', flexDirection: 'column', gap: spacing[dense ? 16 : 24] }}>
      {fastGeoPreset === 'cube-3d' ? (
        <div role="note" style={{ fontSize: textSizes.label, color: colors.textSecondary }}>Slide chưa vẽ được hình lập phương.</div>
      ) : fastGeoPreset ? (
        <div style={{ ...panelStyle(theme, false, true), height: 200, boxSizing: 'border-box' }}>
          <FastSceneView
            ariaLabel={`Hình minh họa: ${theoremLabel ?? 'định lý'}`}
            render={() =>
              computeFastGeoFigure({
                preset: fastGeoPreset,
                stepIndex: printMode ? 3 : (fastGeoStepIndex ?? 3),
                width: 340,
                height: 176,
                theme: theme.id,
              }).svg
            }
          />
        </div>
      ) : null}
      {marginNotes.map((note, index) => (
        <div key={index} style={{ borderLeft: `${theme.stroke.grid}px solid ${colors.borderStrong}`, paddingLeft: spacing[16] }}>
          {note.title ? <SlideRichMathText content={note.title} lineHeight={1.35} style={{ fontSize: textSizes.label + 2, fontWeight: 600 }} /> : null}
          {note.detail ? <SlideRichMathText content={note.detail} lineHeight={1.45} style={{ fontSize: textSizes.label, color: colors.textSecondary }} /> : null}
          {note.latex ? (
            <div style={{ fontSize: textSizes.label, marginTop: spacing[4] }}>
              <SlideMathBlock latex={note.latex} displayMode={false} />
            </div>
          ) : null}
        </div>
      ))}
    </aside>
  );

  return <SplitSlideLayout primary={main} secondary={notes} ratio={[5, 2]} gap={32} align="start" style={{ height: 'auto' }} />;
}

export const SlideTheoremProofTemplate = defineSlideTemplate(theoremProofProfile, TheoremProofBody);
