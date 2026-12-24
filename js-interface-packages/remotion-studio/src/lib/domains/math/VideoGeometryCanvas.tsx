import React from 'react';
import {
  GeometryCanvasView as BaseGeometryCanvasView,
  type GeometryCanvasViewProps as BaseGeometryCanvasViewProps,
} from '@webdocs/domain-visuals/math';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoGeometryCanvasProps = Omit<BaseGeometryCanvasViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoGeometryCanvas: React.FC<VideoGeometryCanvasProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseGeometryCanvasView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
