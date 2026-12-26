import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {VideoCallout} from '../../../../primitives/overlays/VideoCallout';
import {defineVideoTemplate, TemplateText, type TemplateBodyProps} from '../../shared';
import {ItemText} from '../ItemText';
import {SectionLabel} from '../SectionLabel';
import {enter, isSquarish, isTight, toItem} from '../parts';
import {theoremCorollaryProfile} from './profile';

export type VideoTheoremCorollarySceneProps = TemplateProps<'video', 'theorem-corollary-edge'>;

const STATEMENT_START = 12;
const CONDITION_START = 48;
const COROLLARY_START = 78;

function planBeats(data: VideoTheoremCorollarySceneProps, stagger: number) {
  const corollaryStart = data.conditions?.length ? COROLLARY_START : CONDITION_START;
  const counterStart = corollaryStart + data.corollaries.length * stagger + 8;
  const end = counterStart + (data.counterexample ? 24 : 0);
  return {corollaryStart, counterStart, end};
}

const Body: React.FC<TemplateBodyProps<'theorem-corollary-edge'>> = ({data, scene, stagger}) => {
  const {theme, stage, type, space} = scene;
  const {corollaryStart, counterStart} = planBeats(data, stagger);
  const conditions = data.conditions ?? [];
  const count = data.corollaries.length;
  const tight = isTight(scene, count > 2 || (isSquarish(scene) && Boolean(data.counterexample)));
  const columns = stage.isLandscape ? Math.min(4, count) : isSquarish(scene) || tight ? Math.min(2, count) : 1;
  const textSize = tight ? type.body : type.subtitle;
  const isSparse = count <= 2 && !data.visual;
  const main = (
    <div style={{fontSize: textSize, display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: space(tight ? 12 : count > 3 ? 24 : 32), alignContent: 'start'}}>
      <div
        data-prose="true"
        style={{
          fontSize: tight ? (count > 3 ? type.body : type.subtitle) : Math.round(type.title * (data.statement.length > 100 ? 0.82 : isSparse ? 1.25 : 1)),
          lineHeight: 1.35,
          textWrap: 'balance',
          ...enter(scene, STATEMENT_START, 24),
        }}
      >
        <TemplateText>{data.statement}</TemplateText>
      </div>
      {conditions.length > 0 ? (
        <div style={{display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: `${space(8)}px ${space(32)}px`, ...enter(scene, CONDITION_START)}}>
          <SectionLabel scene={scene}>Điều kiện</SectionLabel>
          {conditions.map((text) => (
            <span key={text} style={{textWrap: 'pretty'}}>
              <span aria-hidden="true" style={{color: theme.colors.accent, marginRight: space(8)}}>
                ✓
              </span>
              <TemplateText>{text}</TemplateText>
            </span>
          ))}
        </div>
      ) : null}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
          gap: `${space(tight ? 16 : 32)}px ${space(tight ? 32 : 48)}px`,
        }}
      >
        {data.corollaries.map((entry, index) => (
          <div
            key={index}
            style={{
              display: 'grid',
              alignContent: 'start',
              gap: space(8),
              borderTop: `${theme.stroke.emphasis * 2}px solid ${theme.colors.accent}`,
              paddingTop: space(16),
              ...enter(scene, corollaryStart + index * stagger),
            }}
          >
            <SectionLabel scene={scene} color={theme.colors.accent}>{`Hệ quả ${index + 1}`}</SectionLabel>
            <ItemText
              scene={scene}
              item={toItem(entry)}
              titleSize={tight ? textSize : Math.round(type.subtitle * 1.2)}
              detailSize={Math.round(textSize * (count === 1 ? 1.3 : 1))}
            />
          </div>
        ))}
      </div>
      {data.counterexample ? (
        <VideoCallout tone="warning" title="Thiếu giả thiết thì sai" {...scene.timing(counterStart, 16)}>
          {data.counterexample}
        </VideoCallout>
      ) : null}
    </div>
  );
  if (!data.visual) return main;
  return (
    <div style={{display: 'grid', gridTemplateColumns: stage.isLandscape ? 'minmax(0, 1.6fr) minmax(0, 1fr)' : 'minmax(0, 1fr)', gap: space(48), alignItems: 'center'}}>
      {main}
      <div style={enter(scene, STATEMENT_START, 24)}>{data.visual}</div>
    </div>
  );
};

/** Định lý làm gốc, các hệ quả mọc ra từ đó, phản ví dụ cho thấy giả thiết không thừa. */
export const VideoTheoremCorollaryScene: React.FC<VideoTheoremCorollarySceneProps> = defineVideoTemplate({
  profile: theoremCorollaryProfile,
  Body,
  stagger: 30,
  enterFrames: (data, stagger) => planBeats(data, stagger).end,
});
