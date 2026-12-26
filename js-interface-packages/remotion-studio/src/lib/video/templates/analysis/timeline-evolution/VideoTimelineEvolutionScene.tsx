import React from 'react';
import {useRenderCapabilities} from '@lib/core';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {VideoTimelineRail} from '../../../../primitives/diagrams/VideoTimelineRail';
import {defineVideoTemplate, limitItems, type TemplateBodyProps} from '../../shared';
import {BODY_START, endOfBeats, isNarrow, ITEM_FRAMES, toItem} from '../analysisKit';
import {timelineEvolutionProfile} from './profile';

export type VideoTimelineEvolutionSceneProps = TemplateProps<'video', 'timeline-evolution'>;

const Body: React.FC<TemplateBodyProps<'timeline-evolution'>> = ({data, scene, stagger}) => {
  const {theme, type, space, timing} = scene;
  const narrow = isNarrow(scene);
  const {reducedMotion} = useRenderCapabilities();
  const {shown, hidden} = limitItems(data.milestones, data.maxItems);
  const items = shown.map((milestone) => {
    const item = toItem(milestone);
    return {...item, title: item.title ?? item.detail ?? '', detail: item.title ? item.detail : undefined, time: typeof milestone === 'string' ? '' : milestone.time};
  });
  const first = timing(BODY_START, ITEM_FRAMES);
  return (
    // Phóng cả khối để mốc và chữ đủ lớn cho khung video.
    <div style={{zoom: narrow ? (scene.stage.height > scene.stage.width * 1.5 ? 1.45 : 1.15) : items.length > 4 ? 1.35 : 1.6}}>
      <VideoTimelineRail
        items={items}
        orientation={narrow ? 'vertical' : 'horizontal'}
        animate={!reducedMotion}
        delayFrames={first.delayFrames}
        durationFrames={first.durationFrames}
        staggerFrames={timing(BODY_START + stagger, ITEM_FRAMES).delayFrames - first.delayFrames}
      />
      {hidden > 0 ? (
        <div style={{fontSize: type.label, color: theme.colors.textSecondary, marginTop: space(16)}}>+{hidden}</div>
      ) : null}
    </div>
  );
};

/** Các mốc thời gian hiện theo đúng thứ tự xảy ra. */
export const VideoTimelineEvolutionScene: React.FC<VideoTimelineEvolutionSceneProps> = defineVideoTemplate({
  profile: timelineEvolutionProfile,
  Body,
  stagger: 30,
  enterFrames: (data, stagger) => endOfBeats(limitItems(data.milestones, data.maxItems).shown.length, stagger),
});
