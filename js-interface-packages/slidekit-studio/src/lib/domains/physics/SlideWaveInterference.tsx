'use client';

import React from 'react';
import {
  WaveInterferenceView as BaseWaveInterferenceView,
  type WaveInterferenceViewProps as BaseWaveInterferenceViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideWaveInterferenceProps = Omit<BaseWaveInterferenceViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideWaveInterference: React.FC<SlideWaveInterferenceProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseWaveInterferenceView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
