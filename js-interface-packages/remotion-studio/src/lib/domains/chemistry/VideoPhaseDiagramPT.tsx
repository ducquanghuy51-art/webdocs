import React from 'react';
import {
  PhaseDiagramPTView as BasePhaseDiagramPTView,
  type PhaseDiagramPTViewProps as BasePhaseDiagramPTViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoPhaseDiagramPTProps = Omit<BasePhaseDiagramPTViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoPhaseDiagramPT: React.FC<VideoPhaseDiagramPTProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BasePhaseDiagramPTView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
