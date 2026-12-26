import React from 'react';
import type {ReasoningEntry, TemplateProps} from '@webdocs/domain-visuals/contracts';
import {Latex} from '../../../../primitives/typography/Latex';
import {VideoCallout} from '../../../../primitives/overlays/VideoCallout';
import {defineVideoTemplate, TemplateText, type TemplateBodyProps} from '../../shared';
import {NumberDot} from '../NumberDot';
import {SectionLabel} from '../SectionLabel';
import {enter, hairline, isSquarish, isTight, toItem} from '../parts';
import {theoremProofProfile} from './profile';

export type VideoTheoremProofSceneProps = TemplateProps<'video', 'theorem-proof'>;

const METHOD_LABEL = {
  direct: 'Chứng minh trực tiếp',
  induction: 'Chứng minh quy nạp',
  contradiction: 'Chứng minh phản chứng',
} as const;

const STATEMENT_START = 12;
const STEP_START = 54;

/** Bước viết bằng một chuỗi thì chuỗi đó là lời giải thích. */
const toStep = (entry: ReasoningEntry): {title?: string; detail?: string; latex?: string; emphasis?: boolean} =>
  typeof entry === 'string' ? {detail: entry} : entry;

function planBeats(data: VideoTheoremProofSceneProps, stagger: number) {
  const after = STEP_START + data.proofSteps.length * stagger + 12;
  const counterStart = after + (data.corollaries?.length ? stagger : 0);
  const end = counterStart + (data.counterexample ? stagger : 0) + 8;
  return {after, counterStart, end};
}

const Body: React.FC<TemplateBodyProps<'theorem-proof'>> = ({data, scene, stagger}) => {
  const {theme, stage, type, space} = scene;
  const {after, counterStart} = planBeats(data, stagger);
  const corollaries = data.corollaries ?? [];
  const hasAside = corollaries.length > 0 || Boolean(data.counterexample) || Boolean(data.visual);
  const isSplit = hasAside && stage.width / stage.height > 1.4;
  const active = data.activeIndex;
  // Ít nội dung thì chữ lớn hơn để khung không trống.
  const tight = isTight(scene, hasAside && data.proofSteps.length > 2);
  const textSize = tight ? type.body : Math.round(type.subtitle * (!hasAside && data.proofSteps.length < 3 ? 1.3 : 1));

  const statement = (
    <div
      style={{
        display: 'grid',
        gap: space(12),
        borderLeft: `${theme.stroke.emphasis * 2}px solid ${theme.colors.accent}`,
        paddingLeft: space(24),
        ...enter(scene, STATEMENT_START, 20),
      }}
    >
      <SectionLabel scene={scene} color={theme.colors.accent}>Định lý</SectionLabel>
      <div data-prose="true" style={{fontSize: Math.round(textSize * (tight ? 1.1 : 1.2)), lineHeight: 1.35, textWrap: 'pretty'}}>
        <TemplateText>{data.statement}</TemplateText>
      </div>
    </div>
  );

  const proof = (
    <div style={{display: 'grid', gap: space(tight ? 8 : 16), fontSize: textSize}}>
      <div style={{display: 'grid', gap: space(8), ...enter(scene, STEP_START - 12)}}>
        <SectionLabel scene={scene}>{METHOD_LABEL[data.proofMethod ?? 'direct']}</SectionLabel>
        {data.lead ? (
          <div style={{color: theme.colors.textSecondary}}>
            <TemplateText>{data.lead}</TemplateText>
          </div>
        ) : null}
      </div>
      <ol style={{margin: 0, padding: 0, listStyle: 'none', display: 'grid', gap: space(tight ? 8 : 16)}}>
        {data.proofSteps.map((entry, index) => {
          const step = toStep(entry);
          const isActive = active === index || (active === undefined && Boolean(step.emphasis));
          return (
            <li
              key={index}
              style={{display: 'flex', gap: space(16), alignItems: 'flex-start', ...enter(scene, STEP_START + index * stagger)}}
            >
              <NumberDot scene={scene} value={index + 1} size={type.body} active={isActive} />
              <div
                style={{
                  minWidth: 0,
                  textWrap: 'pretty',
                  color: active === undefined || isActive ? theme.colors.textPrimary : theme.colors.textSecondary,
                }}
              >
                {step.title ? (
                  <strong style={{fontWeight: 600, marginRight: '0.5em'}}>
                    <TemplateText>{step.title}</TemplateText>.
                  </strong>
                ) : null}
                {step.detail ? <TemplateText>{step.detail}</TemplateText> : null}
                {step.latex ? (
                  <div style={{marginTop: space(4)}}>
                    <Latex latex={step.latex} fontSize="inherit" inlineScale={1.15} color="inherit" />
                  </div>
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );

  const aside = hasAside ? (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: isSquarish(scene) && corollaries.length > 0 && data.counterexample ? '1fr 1fr' : 'minmax(0, 1fr)',
        gap: space(tight ? 16 : 32),
        alignContent: 'start',
        alignItems: 'start',
        fontSize: textSize,
      }}
    >
      {data.visual ? <div style={enter(scene, STATEMENT_START, 20)}>{data.visual}</div> : null}
      {corollaries.length > 0 ? (
        <div style={{display: 'grid', gap: space(12), borderTop: hairline(scene), paddingTop: space(16), ...enter(scene, after)}}>
          <SectionLabel scene={scene}>Hệ quả</SectionLabel>
          {corollaries.map((entry, index) => {
            const item = toItem(entry);
            return (
              <div key={index} style={{textWrap: 'pretty'}}>
                {item.title ? (
                  <strong style={{fontWeight: 600, marginRight: '0.4em'}}>
                    <TemplateText>{item.title}</TemplateText>.
                  </strong>
                ) : null}
                {item.detail ? <TemplateText>{item.detail}</TemplateText> : null}
              </div>
            );
          })}
        </div>
      ) : null}
      {data.counterexample ? (
        <VideoCallout tone="warning" title="Phản ví dụ" {...scene.timing(counterStart, 16)}>
          {data.counterexample}
        </VideoCallout>
      ) : null}
    </div>
  ) : null;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: isSplit ? 'minmax(0, 1.6fr) minmax(0, 1fr)' : 'minmax(0, 1fr)',
        gap: space(tight ? 24 : 48),
      }}
    >
      <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(tight ? 16 : 32), alignContent: 'start'}}>
        {statement}
        {proof}
      </div>
      {aside}
    </div>
  );
};

/** Phát biểu định lý, rồi từng bước chứng minh, rồi hệ quả và phản ví dụ. */
export const VideoTheoremProofScene: React.FC<VideoTheoremProofSceneProps> = defineVideoTemplate({
  profile: theoremProofProfile,
  Body,
  stagger: 36,
  enterFrames: (data, stagger) => planBeats(data, stagger).end,
});
