'use client';

import React from 'react';
import {
  BohrAtomView as BaseBohrAtomView,
  type BohrAtomViewProps as BaseBohrAtomViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideBohrAtomProps = Omit<BaseBohrAtomViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideBohrAtom: React.FC<SlideBohrAtomProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseBohrAtomView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
