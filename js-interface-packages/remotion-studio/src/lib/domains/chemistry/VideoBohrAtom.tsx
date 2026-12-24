import React from 'react';
import {
  BohrAtomView as BaseBohrAtomView,
  type BohrAtomViewProps as BaseBohrAtomViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoBohrAtomProps = Omit<BaseBohrAtomViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoBohrAtom: React.FC<VideoBohrAtomProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseBohrAtomView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
