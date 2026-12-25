'use client';

import React from 'react';
import {
  WaveInterferenceView as BaseWaveInterferenceView,
  type WaveInterferenceViewProps as BaseWaveInterferenceViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideWaveInterferenceProps = Omit<BaseWaveInterferenceViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideWaveInterference: React.FC<SlideWaveInterferenceProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseWaveInterferenceView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
