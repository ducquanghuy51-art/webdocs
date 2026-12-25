import React from 'react';
import {useMotionProgress, type MotionTimingProps} from '@lib/core';
import type {LayoutFrame} from './useLayoutFrame';

export interface LayoutRevealProps
  extends Pick<MotionTimingProps, 'delayFrames' | 'durationFrames'> {
  frame: LayoutFrame;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

/** Hiện dần và nhích lên một bậc khoảng cách. Không cắt mép nên bóng và dấu tiếng Việt còn nguyên. */
export const LayoutReveal: React.FC<LayoutRevealProps> = ({
  frame,
  delayFrames = 0,
  durationFrames = 18,
  children,
  style,
}) => {
  const {progress} = useMotionProgress({
    delayFrames,
    durationFrames,
    easing: 'editorialOut',
    disabled: !frame.moving,
  });
  const settled = !frame.moving || progress >= 1;
  return (
    <div
      style={{
        ...style,
        opacity: settled ? 1 : progress,
        transform: settled
          ? undefined
          : `translateY(${((1 - progress) * frame.space(16)).toFixed(2)}px)`,
      }}
    >
      {children}
    </div>
  );
};
