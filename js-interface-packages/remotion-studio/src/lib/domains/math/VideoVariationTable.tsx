import React from 'react';
import {
  VariationTableView as BaseVariationTableView,
  type VariationTableViewProps as BaseVariationTableViewProps,
} from '@webdocs/domain-visuals/math';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoVariationTableProps = Omit<BaseVariationTableViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoVariationTable: React.FC<VideoVariationTableProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseVariationTableView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
