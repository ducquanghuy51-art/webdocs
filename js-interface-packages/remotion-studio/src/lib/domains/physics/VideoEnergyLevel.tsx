import React from 'react';
import {
  EnergyLevelView as BaseEnergyLevelView,
  type EnergyLevelViewProps as BaseEnergyLevelViewProps,
} from '@webdocs/domain-visuals/physics';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoEnergyLevelProps = Omit<BaseEnergyLevelViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoEnergyLevel: React.FC<VideoEnergyLevelProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseEnergyLevelView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
