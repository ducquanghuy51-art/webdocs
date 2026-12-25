import React from 'react';
import {
  SignTableView as BaseSignTableView,
  type SignTableViewProps as BaseSignTableViewProps,
} from '@webdocs/domain-visuals/math';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoSignTableProps = Omit<BaseSignTableViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoSignTable: React.FC<VideoSignTableProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseSignTableView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
