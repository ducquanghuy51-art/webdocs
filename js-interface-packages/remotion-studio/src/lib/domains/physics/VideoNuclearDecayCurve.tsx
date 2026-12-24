import React from 'react';
import {
  NuclearDecayCurveView as BaseNuclearDecayCurveView,
  type NuclearDecayCurveViewProps as BaseNuclearDecayCurveViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useResolvedVideoDomainContext,
  type VideoDomainVisualProps,
} from '../shared/theme';

export type VideoNuclearDecayCurveProps = Omit<
  BaseNuclearDecayCurveViewProps,
  keyof VideoDomainVisualProps
> &
  VideoDomainVisualProps;

export const VideoNuclearDecayCurve: React.FC<VideoNuclearDecayCurveProps> = ({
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
    <BaseNuclearDecayCurveView
      {...rest}
      progress={ctx.progress}
      theme={ctx.theme}
    />
  );
};
