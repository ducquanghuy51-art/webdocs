import React from 'react';
import {
  CoordinatePlaneView as BaseCoordinatePlaneView,
  type CoordinatePlaneViewProps as BaseCoordinatePlaneViewProps,
} from '@webdocs/domain-visuals/math';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoCoordinatePlaneProps = Omit<BaseCoordinatePlaneViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoCoordinatePlane: React.FC<VideoCoordinatePlaneProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseCoordinatePlaneView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
