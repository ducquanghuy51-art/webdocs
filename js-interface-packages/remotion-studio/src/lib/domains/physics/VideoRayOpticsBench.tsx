import React from 'react';
import {
  RayOpticsBenchView as BaseRayOpticsBenchView,
  type RayOpticsBenchViewProps as BaseRayOpticsBenchViewProps,
} from '@webdocs/domain-visuals/physics';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoRayOpticsBenchProps = Omit<BaseRayOpticsBenchViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoRayOpticsBench: React.FC<VideoRayOpticsBenchProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseRayOpticsBenchView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
