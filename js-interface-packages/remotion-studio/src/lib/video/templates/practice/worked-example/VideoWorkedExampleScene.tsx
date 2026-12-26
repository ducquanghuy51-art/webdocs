import React from 'react';
import type {ContentItem, ReasoningStep, TemplateProps} from '@webdocs/domain-visuals/contracts';
import {VideoCallout} from '../../../../primitives/overlays/VideoCallout';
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
import {workedExampleProfile} from './profile';

export type VideoWorkedExampleSceneProps = TemplateProps<'video', 'worked-example'>;

const STRATEGY_START = HEADER_FRAMES + 24;

function planBeats(data: VideoWorkedExampleSceneProps, stagger: number) {
  const steps = limitItems(data.steps ?? [], data.maxItems);
  const stepStart = STRATEGY_START + (data.strategy ? 24 : 0);
  const answerStart = stepStart + steps.shown.length * stagger;
  return {steps, stepStart, answerStart, end: answerStart + (data.answer ? 24 : 0)};
}

const Body: React.FC<TemplateBodyProps<'worked-example'>> = ({data, scene: base, stagger}) => {
  const {steps, stepStart, answerStart} = planBeats(data, stagger);
  const scene = enlarge(base, steps.shown.length === 0 ? 1.7 : steps.shown.length < 3 ? 1.3 : 1);
  const {theme, stage, type, unit, space, progress, timing} = scene;
  const {textSecondary, textPrimary} = theme.colors;
  const isWide = stage.width / stage.height >= 1.4;
  const strategy = data.strategy ? asItem<ContentItem>(data.strategy) : undefined;
  const sideBySide = isWide && strategy !== undefined && steps.shown.length > 0;
  const dot = Math.round(type.body * 1.6);

  return (
    <div style={{display: 'grid', gap: space(24)}}>
      <p
        data-prose="true"
        style={{
          margin: 0,
          fontSize: Math.round(type.body * 1.1),
          lineHeight: theme.lineHeights.heading,
          textWrap: 'pretty',
          ...risingStyle(progress(HEADER_FRAMES - 4, 18), space(16)),
        }}
      >
        <TemplateText>{data.problem}</TemplateText>
      </p>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: sideBySide ? 'minmax(0, 0.62fr) minmax(0, 1fr)' : 'minmax(0, 1fr)',
          columnGap: space(48),
          rowGap: space(24),
          alignItems: 'start',
        }}
      >
        {strategy ? (
          <VideoCallout tone="info" title={strategy.title ?? 'Hướng giải'} {...timing(STRATEGY_START, 18)}>
            {strategy.detail ?? ''}
          </VideoCallout>
        ) : null}
        {steps.shown.length > 0 ? (
          <ol style={{margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: space(12)}}>
            {steps.shown.map((entry, index) => {
              const step = asItem<ReasoningStep>(entry);
              const start = stepStart + index * stagger;
              return (
                <li
                  key={index}
                  style={{display: 'flex', gap: space(16), ...risingStyle(progress(start, 18), space(16))}}
                >
                  <NumberDot scene={scene} size={dot} active={Boolean(step.emphasis)}>
                    {index + 1}
                  </NumberDot>
                  <div style={{flex: 1, minWidth: 0, textWrap: 'pretty'}}>
                    {step.title ? (
                      <div style={{fontWeight: 600}}>
                        <TemplateText>{step.title}</TemplateText>
                      </div>
                    ) : null}
                    {step.detail ? (
                      <div style={{color: step.title ? textSecondary : textPrimary}}>
                        <TemplateText>{step.detail}</TemplateText>
                      </div>
                    ) : null}
                    {step.latex ? (
                      <FitFormula
                        latex={step.latex}
                        maxSize={Math.round(type.body * 1.1)}
                        minSize={Math.round(26 * unit)}
                        progress={progress(start + 6, 20)}
                      />
                    ) : null}
                  </div>
                </li>
              );
            })}
          </ol>
        ) : null}
      </div>
      <Remaining scene={scene} count={steps.hidden} />
      {data.answer ? <Verdict scene={scene} label="Đáp số" text={data.answer} start={answerStart} /> : null}
    </div>
  );
};

/** Đề bài, hướng giải, lời giải từng bước rồi đáp số. */
export const VideoWorkedExampleScene: React.FC<VideoWorkedExampleSceneProps> = defineVideoTemplate({
  profile: workedExampleProfile,
  Body,
  stagger: 40,
  enterFrames: (data, stagger) => planBeats(data, stagger).end,
});
