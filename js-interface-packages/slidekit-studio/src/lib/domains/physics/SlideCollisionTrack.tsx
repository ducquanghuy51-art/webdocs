'use client';

import React from 'react';
import {
  CollisionTrackView as BaseCollisionTrackView,
  type CollisionTrackViewProps as BaseCollisionTrackViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  useSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCollisionTrackProps = Omit<BaseCollisionTrackViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCollisionTrack: React.FC<SlideCollisionTrackProps> = ({
  theme,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  const visualTheme = useSlideDomainTheme(theme);
  return (
    <BaseCollisionTrackView
      theme={visualTheme}
      progress={progress}
      {...rest}
    />
  );
};
