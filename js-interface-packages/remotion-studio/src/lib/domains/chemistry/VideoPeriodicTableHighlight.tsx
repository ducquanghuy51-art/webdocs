import React from 'react';
import {
  PeriodicTableHighlightView as BasePeriodicTableHighlightView,
  type PeriodicTableHighlightViewProps as BasePeriodicTableHighlightViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoPeriodicTableHighlightProps = Omit<BasePeriodicTableHighlightViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoPeriodicTableHighlight: React.FC<VideoPeriodicTableHighlightProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BasePeriodicTableHighlightView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
