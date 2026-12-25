'use client';

import React from 'react';
import {
  TitrationBenchView as BaseTitrationBenchView,
  type TitrationBenchViewProps as BaseTitrationBenchViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideTitrationBenchProps = Omit<BaseTitrationBenchViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideTitrationBench: React.FC<SlideTitrationBenchProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseTitrationBenchView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
