'use client';

import React from 'react';
import {
  SignTableView as BaseSignTableView,
  type SignTableViewProps as BaseSignTableViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideSignTableProps = Omit<BaseSignTableViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideSignTable: React.FC<SlideSignTableProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseSignTableView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
