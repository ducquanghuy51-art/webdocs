'use client';

import React from 'react';
import {
  CollisionTrackView as BaseCollisionTrackView,
  type CollisionTrackViewProps as BaseCollisionTrackViewProps,
} from '@webdocs/domain-visuals/physics';
import {
  resolveSlideDomainTheme,
  useSlideDomainProgress,
  type SlideDomainBaseProps,
} from '../shared/theme';

export type SlideCollisionTrackProps = Omit<BaseCollisionTrackViewProps, 'theme' | 'progress'> & SlideDomainBaseProps;

export const SlideCollisionTrack: React.FC<SlideCollisionTrackProps> = ({
  slideStyle,
  animateOnStep,
  step,
  ...rest
}) => {
  const progress = useSlideDomainProgress(animateOnStep, step);
  return (
    <BaseCollisionTrackView
      theme={resolveSlideDomainTheme(slideStyle)}
      progress={progress}
      {...rest}
    />
  );
};
