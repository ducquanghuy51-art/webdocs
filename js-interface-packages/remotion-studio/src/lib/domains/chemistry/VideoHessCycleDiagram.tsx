import React from 'react';
import {
  HessCycleDiagramView as BaseHessCycleDiagramView,
  type HessCycleDiagramViewProps as BaseHessCycleDiagramViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useResolvedVideoDomainContext,
  type VideoDomainVisualProps,
} from '../shared/theme';

export type VideoHessCycleDiagramProps = Omit<
  BaseHessCycleDiagramViewProps,
  keyof VideoDomainVisualProps
> &
  VideoDomainVisualProps;

export const VideoHessCycleDiagram: React.FC<VideoHessCycleDiagramProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({
    startFrame,
    durationFrames,
    progress,
    theme,
  });
  return (
    <BaseHessCycleDiagramView
      {...rest}
      progress={ctx.progress}
      theme={ctx.theme}
    />
  );
};
