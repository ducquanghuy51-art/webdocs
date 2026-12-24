import React from 'react';
import {
  CodeDiffView as BaseCodeDiffView,
  type CodeDiffViewProps as BaseCodeDiffViewProps,
} from '@webdocs/domain-visuals/code';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoCodeDiffProps = Omit<BaseCodeDiffViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoCodeDiff: React.FC<VideoCodeDiffProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseCodeDiffView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
