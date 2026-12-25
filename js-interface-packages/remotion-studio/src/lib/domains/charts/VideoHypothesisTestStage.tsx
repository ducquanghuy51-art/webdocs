import React from 'react';
import {
  HypothesisTestStageView as BaseHypothesisTestStageView,
  type HypothesisTestStageViewProps as BaseHypothesisTestStageViewProps,
} from '@webdocs/domain-visuals/charts';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoHypothesisTestStageProps = Omit<BaseHypothesisTestStageViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoHypothesisTestStage: React.FC<VideoHypothesisTestStageProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseHypothesisTestStageView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
