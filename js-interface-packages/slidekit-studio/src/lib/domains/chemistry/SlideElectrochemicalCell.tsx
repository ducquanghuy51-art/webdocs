'use client';

import React from 'react';
import {
  ElectrochemicalCellView as BaseElectrochemicalCellView,
  type ElectrochemicalCellViewProps as BaseElectrochemicalCellViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideElectrochemicalCellProps = Omit<BaseElectrochemicalCellViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideElectrochemicalCell: React.FC<SlideElectrochemicalCellProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseElectrochemicalCellView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
