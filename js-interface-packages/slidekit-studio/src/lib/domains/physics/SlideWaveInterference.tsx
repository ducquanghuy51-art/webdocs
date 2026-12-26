'use client';

import React from 'react';
import {
  WaveInterferenceView as BaseWaveInterferenceView,
  type WaveInterferenceViewProps as BaseWaveInterferenceViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideWaveInterferenceProps = Omit<BaseWaveInterferenceViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideWaveInterference: React.FC<SlideWaveInterferenceProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseWaveInterferenceView {...context} {...rest} />;
};
