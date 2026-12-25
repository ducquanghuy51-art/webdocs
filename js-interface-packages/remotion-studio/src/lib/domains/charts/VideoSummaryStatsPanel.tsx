import React from 'react';
import {
  SummaryStatsPanelView as BaseSummaryStatsPanelView,
  type SummaryStatsPanelViewProps as BaseSummaryStatsPanelViewProps,
} from '@webdocs/domain-visuals/charts';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoSummaryStatsPanelProps = Omit<BaseSummaryStatsPanelViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoSummaryStatsPanel: React.FC<VideoSummaryStatsPanelProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseSummaryStatsPanelView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
