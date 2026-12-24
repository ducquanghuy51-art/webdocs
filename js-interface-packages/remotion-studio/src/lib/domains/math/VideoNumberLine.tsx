import React from 'react';
import {
  NumberLineView as BaseNumberLineView,
  type NumberLineViewProps as BaseNumberLineViewProps,
} from '@webdocs/domain-visuals/math';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoNumberLineProps = Omit<BaseNumberLineViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoNumberLine: React.FC<VideoNumberLineProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseNumberLineView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
