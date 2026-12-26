import React from 'react';
import type {ReasoningStep, TemplateProps} from '@webdocs/domain-visuals/contracts';
import {
  defineVideoTemplate,
  FitFormula,
  HEADER_FRAMES,
  limitItems,
  risingStyle,
  TemplateText,
  type TemplateBodyProps,
} from '../../shared';
import {enlarge} from '../enlarge';
import {asItem} from '../asItem';
import {NumberDot} from '../NumberDot';
import {Remaining} from '../Remaining';
import {Verdict} from '../Verdict';
import {stepDerivationProfile} from './profile';

export type VideoStepDerivationSceneProps = TemplateProps<'video', 'step-derivation'>;

const FIRST_STEP = HEADER_FRAMES + 8;

function planBeats(data: VideoStepDerivationSceneProps, stagger: number) {
  const steps = limitItems(data.steps ?? [], data.maxItems);
  const conclusionStart = FIRST_STEP + steps.shown.length * stagger;
  return {steps, conclusionStart, end: conclusionStart + (data.conclusion ? 24 : 0)};
}

const Body: React.FC<TemplateBodyProps<'step-derivation'>> = ({data, scene: base, stagger}) => {
  const {steps, conclusionStart} = planBeats(data, stagger);
  const scene = enlarge(base, steps.shown.length <= 2 ? 1.4 : steps.shown.length === 3 ? 1.08 : 1);
  const {theme, stage, type, unit, space, progress} = scene;
  const {accent, textPrimary, textSecondary, border} = theme.colors;
  const isWide = stage.width / stage.height >= 1.4;
  const dot = Math.round(type.subtitle * 1.35);
  const done = data.conclusion ? progress(conclusionStart, 8) > 0 : false;
  const current = done
    ? -1
    : steps.shown.reduce((found, _, i) => (progress(FIRST_STEP + i * stagger, 8) > 0 ? i : found), -1);

  return (
    <div style={{display: 'grid', gap: space(24)}}>
      <ol style={{margin: 0, padding: 0, listStyle: 'none', display: 'grid'}}>
        {steps.shown.map((entry, index) => {
          const step = asItem<ReasoningStep>(entry);
          const shown = progress(FIRST_STEP + index * stagger, 18);
          const active = index === current || Boolean(step.emphasis && !data.conclusion);
          const words =
            step.title || step.detail ? (
              <div style={{minWidth: 0, textWrap: 'pretty'}}>
                {step.title ? (
                  <div style={{fontSize: type.subtitle, fontWeight: 600, lineHeight: theme.lineHeights.heading}}>
                    <TemplateText>{step.title}</TemplateText>
                  </div>
                ) : null}
                {step.detail ? (
                  <div style={{color: step.title ? textSecondary : textPrimary}}>
                    <TemplateText>{step.detail}</TemplateText>
                  </div>
                ) : null}
              </div>
            ) : null;
          const formula = step.latex ? (
            <FitFormula
              latex={step.latex}
              maxSize={Math.round(type.subtitle * 1.15)}
              minSize={Math.round(26 * unit)}
              color={active ? accent : textPrimary}
              progress={progress(FIRST_STEP + index * stagger + 6, 22)}
            />
          ) : null;
          return (
            <li
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: space(24),
                padding: `${space(12)}px 0`,
                borderTop: index > 0 ? `${Math.max(1, theme.stroke.axis)}px solid ${border}` : undefined,
                ...risingStyle(shown, space(16)),
              }}
            >
              <NumberDot scene={scene} size={dot} active={active}>
                {index + 1}
              </NumberDot>
              <div
                style={{
                  flex: 1,
                  minWidth: 0,
                  display: 'grid',
                  gridTemplateColumns: isWide && words && formula ? 'minmax(0, 0.8fr) minmax(0, 1.2fr)' : 'minmax(0, 1fr)',
                  columnGap: space(32),
                  rowGap: space(8),
                  alignItems: 'center',
                }}
              >
                {words}
                {formula}
              </div>
            </li>
          );
        })}
      </ol>
      <Remaining scene={scene} count={steps.hidden} />
      {data.conclusion ? (
        <Verdict scene={scene} label="Kết luận" text={data.conclusion} start={conclusionStart} />
      ) : null}
    </div>
  );
};

/** Biến đổi từng bước, mỗi bước một nhịp, chốt lại bằng kết luận. */
export const VideoStepDerivationScene: React.FC<VideoStepDerivationSceneProps> = defineVideoTemplate({
  profile: stepDerivationProfile,
  Body,
  stagger: 45,
  enterFrames: (data, stagger) => planBeats(data, stagger).end,
});
