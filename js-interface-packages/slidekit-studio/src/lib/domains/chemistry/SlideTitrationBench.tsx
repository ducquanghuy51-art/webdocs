'use client';

import React from 'react';
import {
  TitrationBenchView as BaseTitrationBenchView,
  type TitrationBenchViewProps as BaseTitrationBenchViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideTitrationBenchProps = Omit<BaseTitrationBenchViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideTitrationBench: React.FC<SlideTitrationBenchProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseTitrationBenchView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
