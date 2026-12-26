import React from 'react';
import {useRenderCapabilities} from '@lib/core';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {VideoProcessChevronFlow} from '../../../../primitives/diagrams/VideoProcessChevronFlow';
import {defineVideoTemplate, limitItems, type TemplateBodyProps} from '../../shared';
import {BODY_START, endOfBeats, isNarrow, ITEM_FRAMES, isSquarish, toItem} from '../analysisKit';
import {processFrameworkProfile} from './profile';

export type VideoProcessFrameworkSceneProps = TemplateProps<'video', 'process-framework'>;

const Body: React.FC<TemplateBodyProps<'process-framework'>> = ({data, scene, stagger}) => {
  const {theme, type, space, timing} = scene;
  const narrow = isNarrow(scene);
  const {reducedMotion} = useRenderCapabilities();
  const {shown, hidden} = limitItems(data.stages, data.maxItems);
  const steps = shown.map((entry) => {
    const item = toItem(entry);
    return {...item, title: item.title ?? item.detail ?? '', detail: item.title ? item.detail : undefined};
  });
  // Khung vuông không đủ cao cho năm bước xếp dọc: chia hai hàng ngang.
  const perRow = isSquarish(scene) && steps.length > 4 ? 3 : steps.length;
  const rows = perRow < steps.length ? [steps.slice(0, perRow), steps.slice(perRow)] : [steps];
  const zoom = !narrow ? (steps.length > 4 ? 1.3 : 1.6) : scene.stage.height > scene.stage.width * 1.5 ? 1.45 : 1;
  const delayOf = (index: number) => timing(BODY_START + index * stagger, ITEM_FRAMES).delayFrames;
  return (
    // Phóng cả khối để thẻ bước và chữ đủ lớn cho khung video.
    <div style={{zoom, display: 'flex', flexDirection: 'column', gap: space(16)}}>
      {rows.map((row, at) => (
        <VideoProcessChevronFlow
          key={at}
          steps={row.map((step, index) => ({...step, badge: step.badge ?? String(at * perRow + index + 1).padStart(2, '0')}))}
          orientation={narrow && rows.length === 1 ? 'vertical' : 'horizontal'}
          animate={!reducedMotion}
          delayFrames={delayOf(at * perRow)}
          durationFrames={timing(BODY_START, ITEM_FRAMES).durationFrames}
          staggerFrames={delayOf(1) - delayOf(0)}
        />
      ))}
      {hidden > 0 ? (
        <div style={{fontSize: type.label, color: theme.colors.textSecondary, marginTop: space(16)}}>+{hidden}</div>
      ) : null}
    </div>
  );
};

/** Quy trình nhiều giai đoạn, giai đoạn sau nối vào giai đoạn trước. */
export const VideoProcessFrameworkScene: React.FC<VideoProcessFrameworkSceneProps> = defineVideoTemplate({
  profile: processFrameworkProfile,
  Body,
  stagger: 30,
  enterFrames: (data, stagger) => endOfBeats(limitItems(data.stages, data.maxItems).shown.length, stagger),
});
