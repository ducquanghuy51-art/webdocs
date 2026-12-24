import React from 'react';
import {
  UnitCircleView as BaseUnitCircleView,
  type UnitCircleViewProps as BaseUnitCircleViewProps,
} from '@webdocs/domain-visuals/math';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoUnitCircleProps = Omit<BaseUnitCircleViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoUnitCircle: React.FC<VideoUnitCircleProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseUnitCircleView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
