import React from 'react';
import {
  TraceTableView as BaseTraceTableView,
  type TraceTableViewProps as BaseTraceTableViewProps,
} from '@webdocs/domain-visuals/code';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoTraceTableProps = Omit<BaseTraceTableViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoTraceTable: React.FC<VideoTraceTableProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseTraceTableView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
