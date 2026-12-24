import React from 'react';
import {
  CollisionTrackView as BaseCollisionTrackView,
  type CollisionTrackViewProps as BaseCollisionTrackViewProps,
} from '@webdocs/domain-visuals/physics';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoCollisionTrackProps = Omit<BaseCollisionTrackViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoCollisionTrack: React.FC<VideoCollisionTrackProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseCollisionTrackView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
