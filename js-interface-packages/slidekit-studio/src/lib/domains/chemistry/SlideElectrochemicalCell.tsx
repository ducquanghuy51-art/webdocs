'use client';

import React from 'react';
import {
  ElectrochemicalCellView as BaseElectrochemicalCellView,
  type ElectrochemicalCellViewProps as BaseElectrochemicalCellViewProps,
} from '@webdocs/domain-visuals/chemistry';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideElectrochemicalCellProps = Omit<BaseElectrochemicalCellViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideElectrochemicalCell: React.FC<SlideElectrochemicalCellProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseElectrochemicalCellView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
