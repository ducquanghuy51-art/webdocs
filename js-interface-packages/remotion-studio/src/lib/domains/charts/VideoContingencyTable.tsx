import React from 'react';
import {
  ContingencyTableView as BaseContingencyTableView,
  type ContingencyTableViewProps as BaseContingencyTableViewProps,
} from '@webdocs/domain-visuals/charts';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoContingencyTableProps = Omit<BaseContingencyTableViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoContingencyTable: React.FC<VideoContingencyTableProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseContingencyTableView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
