import React from 'react';
import {
  ElectricCircuitView as BaseElectricCircuitView,
  type ElectricCircuitViewProps as BaseElectricCircuitViewProps,
} from '@webdocs/domain-visuals/physics';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoElectricCircuitProps = Omit<BaseElectricCircuitViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoElectricCircuit: React.FC<VideoElectricCircuitProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseElectricCircuitView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
