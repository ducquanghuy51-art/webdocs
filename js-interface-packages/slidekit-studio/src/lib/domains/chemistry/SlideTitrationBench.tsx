'use client';

import React from 'react';
import {
  TitrationBenchView as BaseTitrationBenchView,
  type TitrationBenchViewProps as BaseTitrationBenchViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideTitrationBenchProps = Omit<BaseTitrationBenchViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideTitrationBench: React.FC<SlideTitrationBenchProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseTitrationBenchView {...context} {...rest} />;
};
