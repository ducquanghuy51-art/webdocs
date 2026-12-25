import React from 'react';
import {
  CodeWindowView as BaseCodeWindowView,
  type CodeWindowViewProps as BaseCodeWindowViewProps,
} from '@webdocs/domain-visuals/code';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoCodeWindowProps = Omit<BaseCodeWindowViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoCodeWindow: React.FC<VideoCodeWindowProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseCodeWindowView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
