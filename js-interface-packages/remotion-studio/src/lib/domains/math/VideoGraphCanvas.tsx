import React from 'react';
import {
  GraphCanvasView as BaseGraphCanvasView,
  type GraphCanvasViewProps as BaseGraphCanvasViewProps,
} from '@webdocs/domain-visuals/math';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoGraphCanvasProps = Omit<BaseGraphCanvasViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoGraphCanvas: React.FC<VideoGraphCanvasProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseGraphCanvasView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
