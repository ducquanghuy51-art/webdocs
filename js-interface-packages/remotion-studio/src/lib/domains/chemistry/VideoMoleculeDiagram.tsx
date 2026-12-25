import React from 'react';
import {
  MoleculeDiagramView as BaseMoleculeDiagramView,
  type MoleculeDiagramViewProps as BaseMoleculeDiagramViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoMoleculeDiagramProps = Omit<BaseMoleculeDiagramViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoMoleculeDiagram: React.FC<VideoMoleculeDiagramProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseMoleculeDiagramView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
