import React from 'react';
import {
  VectorField2DView as BaseVectorField2DView,
  type VectorField2DViewProps as BaseVectorField2DViewProps,
} from '@webdocs/domain-visuals/math';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoVectorField2DProps = Omit<BaseVectorField2DViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoVectorField2D: React.FC<VideoVectorField2DProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseVectorField2DView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
