import React from 'react';
import type {TemplateProps} from '@webdocs/domain-visuals/contracts';
import {VideoTraceTable} from '../../../../domains/code/VideoTraceTable';
import {defineVideoTemplate, limitItems, type TemplateBodyProps} from '../../shared';
import {StemFigure} from '../StemFigure';
import {StemRows} from '../StemRows';
import {FIGURE_FRAMES, FIGURE_START, isWide, stemEnterFrames} from '../stemParts';
import {algorithmTraceProfile} from './profile';

export type VideoAlgorithmTraceSceneProps = TemplateProps<'video', 'algorithm-trace'>;

const Body: React.FC<TemplateBodyProps<'algorithm-trace'>> = ({data, scene, stagger}) => {
  const {traceTable} = data;
  const steps = limitItems(traceTable?.steps ?? [], data.maxItems);
  const rows = [
    ...(data.invariant ? [{label: 'Bất biến', value: data.invariant}] : []),
    ...(data.timeComplexity ? [{label: 'Thời gian', value: data.timeComplexity}] : []),
    ...(data.spaceComplexity ? [{label: 'Bộ nhớ phụ', value: data.spaceComplexity}] : []),
  ];
  return (
    <div style={{display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: scene.space(isWide(scene) ? 32 : 24)}}>
      {traceTable ? (
        <StemFigure scene={scene} height={scene.stage.height * (isWide(scene) ? 0.44 : 0.36)}>
          {(width) => <VideoTraceTable {...traceTable} steps={steps.shown} width={width} progress={scene.progress(FIGURE_START, FIGURE_FRAMES)} />}
        </StemFigure>
      ) : null}
      <StemRows scene={scene} rows={rows} stagger={stagger} hidden={steps.hidden} />
    </div>
  );
};

/** Bảng vết theo từng bước, bất biến và độ phức tạp. */
export const VideoAlgorithmTraceScene: React.FC<VideoAlgorithmTraceSceneProps> = defineVideoTemplate({
  profile: algorithmTraceProfile,
  Body,
  stagger: 10,
  enterFrames: (data, stagger) => stemEnterFrames(3, stagger),
});
