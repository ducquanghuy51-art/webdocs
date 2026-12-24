import React from 'react';
import {
  ReactionKineticsPlotView as BaseReactionKineticsPlotView,
  type ReactionKineticsPlotViewProps as BaseReactionKineticsPlotViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoReactionKineticsPlotProps = Omit<BaseReactionKineticsPlotViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoReactionKineticsPlot: React.FC<VideoReactionKineticsPlotProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseReactionKineticsPlotView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
