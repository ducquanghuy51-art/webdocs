'use client';

import React from 'react';
import {
  BohrAtomView as BaseBohrAtomView,
  type BohrAtomViewProps as BaseBohrAtomViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainContext,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideBohrAtomProps = Omit<BaseBohrAtomViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideBohrAtom: React.FC<SlideBohrAtomProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const context = useSlideDomainContext(theme, animateOnStep, step);
  return <BaseBohrAtomView {...context} {...rest} />;
};
