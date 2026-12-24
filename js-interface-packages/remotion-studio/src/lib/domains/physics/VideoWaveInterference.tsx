import React from 'react';
import {
  WaveInterferenceView as BaseWaveInterferenceView,
  type WaveInterferenceViewProps as BaseWaveInterferenceViewProps,
} from '@webdocs/domain-visuals/physics';
import {useResolvedVideoDomainContext, type VideoDomainVisualProps} from '../shared/theme';

export type VideoWaveInterferenceProps = Omit<BaseWaveInterferenceViewProps, keyof VideoDomainVisualProps> &
  VideoDomainVisualProps;

export const VideoWaveInterference: React.FC<VideoWaveInterferenceProps> = ({
  startFrame,
  durationFrames,
  progress,
  theme,
  ...rest
}) => {
  const ctx = useResolvedVideoDomainContext({startFrame, durationFrames, progress, theme});
  return <BaseWaveInterferenceView {...rest} progress={ctx.progress} theme={ctx.theme} />;
};
