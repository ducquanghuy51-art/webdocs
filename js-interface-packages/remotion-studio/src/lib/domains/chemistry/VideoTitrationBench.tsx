import React from 'react';
import {
  TitrationBenchView as BaseTitrationBenchView,
  type TitrationBenchViewProps as BaseTitrationBenchViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoTitrationBenchProps = Omit<BaseTitrationBenchViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoTitrationBench: React.FC<VideoTitrationBenchProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseTitrationBenchView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
