import React from 'react';
import {
  ElectrochemicalCellView as BaseElectrochemicalCellView,
  type ElectrochemicalCellViewProps as BaseElectrochemicalCellViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoElectrochemicalCellProps = Omit<BaseElectrochemicalCellViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoElectrochemicalCell: React.FC<VideoElectrochemicalCellProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseElectrochemicalCellView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
