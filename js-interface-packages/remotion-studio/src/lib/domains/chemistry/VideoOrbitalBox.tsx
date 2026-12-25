import React from 'react';
import {
  OrbitalBoxView as BaseOrbitalBoxView,
  type OrbitalBoxViewProps as BaseOrbitalBoxViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoOrbitalBoxProps = Omit<BaseOrbitalBoxViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoOrbitalBox: React.FC<VideoOrbitalBoxProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseOrbitalBoxView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
