import React from 'react';
import {
  HeatmapMatrixView as BaseHeatmapMatrixView,
  type HeatmapMatrixViewProps as BaseHeatmapMatrixViewProps,
} from '@webdocs/domain-visuals/charts';
import {
  useResolvedVideoDomainContext,
  type VideoDomainVisualProps,
} from '../shared/theme';

export type VideoHeatmapMatrixProps = Omit<
  BaseHeatmapMatrixViewProps,
  keyof VideoDomainVisualProps
> &
  VideoDomainVisualProps;

export const VideoHeatmapMatrix: React.FC<VideoHeatmapMatrixProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({
    startFrame,
    durationFrames,
    progress,
    theme,
  });
  return (
    <BaseHeatmapMatrixView
      {...rest}
      progress={ctx.progress}
      theme={ctx.theme}
    />
  );
};
