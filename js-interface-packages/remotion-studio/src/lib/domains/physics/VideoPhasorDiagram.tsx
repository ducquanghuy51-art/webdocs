import React from 'react';
import {
  PhasorDiagramView as BasePhasorDiagramView,
  type PhasorDiagramViewProps as BasePhasorDiagramViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useResolvedVideoDomainContext,
  type VideoDomainVisualProps,
} from '../shared/theme';

export type VideoPhasorDiagramProps = Omit<
  BasePhasorDiagramViewProps,
  keyof VideoDomainVisualProps
> &
  VideoDomainVisualProps;

export const VideoPhasorDiagram: React.FC<VideoPhasorDiagramProps> = ({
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
    <BasePhasorDiagramView
      {...rest}
      progress={ctx.progress}
      theme={ctx.theme}
    />
  );
};
