import React from 'react';
import {
  SpringOscillatorView as BaseSpringOscillatorView,
  type SpringOscillatorViewProps as BaseSpringOscillatorViewProps,
} from '@webdocs/domain-visuals/physics';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoSpringOscillatorProps = Omit<BaseSpringOscillatorViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoSpringOscillator: React.FC<VideoSpringOscillatorProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseSpringOscillatorView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
