import React from 'react';
import {
  ForceVectorView as BaseForceVectorView,
  type ForceVectorViewProps as BaseForceVectorViewProps,
} from '@webdocs/domain-visuals/physics';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoForceVectorProps = Omit<BaseForceVectorViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoForceVector: React.FC<VideoForceVectorProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseForceVectorView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
