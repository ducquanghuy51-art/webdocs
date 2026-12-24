'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { STAGE_HEIGHT, STAGE_WIDTH } from '../../../core/types';

export interface SlideStageProps {
  children: ReactNode;
  className?: string;
  stageClassName?: string;
  onScaleChange?: (scale: number) => void;
}

/**
 * Fixed 1280x720 virtual stage that scales crisply to fit any parent container
 * using ResizeObserver without altering internal slide layout or typography.
 * Uses a Motion scale wrapper so descendant `<SlideMorphElement />` layoutId projections
 * remain pixel-accurate at any stage scale.
 */
export function SlideStage({
  children,
  className = '',
  stageClassName = '',
  onScaleChange,
}: SlideStageProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(1);
  const onScaleChangeRef = useRef(onScaleChange);
  onScaleChangeRef.current = onScaleChange;

  useEffect(() => {
    const element = containerRef.current;
    if (!element) return;

    const updateScale = (width: number, height: number) => {
      if (width <= 0 || height <= 0) return;
      const nextScale = Math.min(width / STAGE_WIDTH, height / STAGE_HEIGHT);
      setScale(nextScale);
      onScaleChangeRef.current?.(nextScale);
    };

    const rect = element.getBoundingClientRect();
    updateScale(rect.width, rect.height);

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      updateScale(entry.contentRect.width, entry.contentRect.height);
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      data-testid="slide-stage-container"
      className={`relative w-full h-full overflow-hidden flex items-center justify-center ${className}`}
    >
      <motion.div
        data-testid="slide-stage-canvas"
        data-stage-scale={scale.toFixed(4)}
        style={{
          width: `${STAGE_WIDTH}px`,
          height: `${STAGE_HEIGHT}px`,
          scale,
        }}
        className={`shrink-0 origin-center overflow-hidden ${stageClassName}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
