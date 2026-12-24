'use client';

import React from 'react';
import {
  BohrAtomView as BaseBohrAtomView,
  type BohrAtomViewProps as BaseBohrAtomViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideBohrAtomProps = Omit<BaseBohrAtomViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideBohrAtom: React.FC<SlideBohrAtomProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseBohrAtomView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
