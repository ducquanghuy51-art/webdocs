import React from 'react';
import {
  ScatterRegressionView as BaseScatterRegressionView,
  type ScatterRegressionViewProps as BaseScatterRegressionViewProps,
} from '@webdocs/domain-visuals/charts';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoScatterRegressionProps = Omit<BaseScatterRegressionViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoScatterRegression: React.FC<VideoScatterRegressionProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseScatterRegressionView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
