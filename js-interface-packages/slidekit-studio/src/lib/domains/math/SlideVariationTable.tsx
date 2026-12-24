'use client';

import React from 'react';
import {
  VariationTableView as BaseVariationTableView,
  type VariationTableViewProps as BaseVariationTableViewProps,
} from '@webdocs/domain-visuals/math';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideVariationTableProps = Omit<BaseVariationTableViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideVariationTable: React.FC<SlideVariationTableProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseVariationTableView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
