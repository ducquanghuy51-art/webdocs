import React from 'react';
import {
  ThermoCycleDiagramView as BaseThermoCycleDiagramView,
  type ThermoCycleDiagramViewProps as BaseThermoCycleDiagramViewProps,
} from '@webdocs/domain-visuals/physics';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoThermoCycleDiagramProps = Omit<BaseThermoCycleDiagramViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoThermoCycleDiagram: React.FC<VideoThermoCycleDiagramProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseThermoCycleDiagramView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
