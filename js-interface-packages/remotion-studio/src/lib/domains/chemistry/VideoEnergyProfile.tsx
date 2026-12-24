import React from 'react';
import {
  EnergyProfileView as BaseEnergyProfileView,
  type EnergyProfileViewProps as BaseEnergyProfileViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoEnergyProfileProps = Omit<BaseEnergyProfileViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoEnergyProfile: React.FC<VideoEnergyProfileProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseEnergyProfileView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
