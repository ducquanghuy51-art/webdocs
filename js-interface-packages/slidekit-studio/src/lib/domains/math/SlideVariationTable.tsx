'use client';

import React from 'react';
import {
  VariationTableView as BaseVariationTableView,
  type VariationTableViewProps as BaseVariationTableViewProps,
} from '@webdocs/domain-visuals/math';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideVariationTableProps = Omit<BaseVariationTableViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideVariationTable: React.FC<SlideVariationTableProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseVariationTableView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
