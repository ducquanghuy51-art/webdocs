'use client';

import React from 'react';
import {
  SignTableView as BaseSignTableView,
  type SignTableViewProps as BaseSignTableViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideSignTableProps = Omit<BaseSignTableViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideSignTable: React.FC<SlideSignTableProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseSignTableView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
