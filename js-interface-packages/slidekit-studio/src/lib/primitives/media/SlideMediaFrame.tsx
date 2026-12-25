'use client';

import type { CSSProperties } from 'react';
import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';
import { SlideBlockStep } from '../surfaces/slide-step';
import type { MediaMaskShape } from './types';

export type SlideMediaFrameProps = CorePrimitiveProps<'slide', 'MediaFrame'>;

function getShapeStyle(shape: MediaMaskShape, radius: number): CSSProperties {
  switch (shape) {
    case 'arch':
      return { borderRadius: `999px 999px ${radius}px ${radius}px` };
    case 'circle':
      return { borderRadius: '9999px' };
    case 'diagonal':
      return { clipPath: 'polygon(6% 0%, 100% 0%, 94% 100%, 0% 100%)' };
    case 'chamfer':
      return {
        clipPath:
          'polygon(16px 0%, calc(100% - 16px) 0%, 100% 16px, 100% calc(100% - 16px), calc(100% - 16px) 100%, 16px 100%, 0% calc(100% - 16px), 0% 16px)',
      };
    case 'rounded':
      return { borderRadius: radius };
  }
}

/** Khung ảnh, phim hoặc hình vẽ khóa tỷ lệ, cắt theo khuôn, kèm tiêu đề, chú thích và nguồn. */
export function SlideMediaFrame({
  src,
  alt,
  children,
  title,
  caption,
  source,
  shape = 'rounded',
  aspectRatio = '16 / 9',
  fit = 'cover',
  zoom = 1,
  className = '',
  style,
  stepSync,
  activeStep,
  printMode,
  morphId,
}: SlideMediaFrameProps) {
  const theme = useSlideTheme();
  const circle = shape === 'circle';

  return (
    <SlideBlockStep stepSync={stepSync} activeStep={activeStep} printMode={printMode} morphId={morphId}>
      <figure
        data-testid="media-frame"
        data-primitive="slide-media-frame"
        data-shape={shape}
        style={{ fontFamily: theme.fonts.body, color: theme.colors.textPrimary, ...style }}
        className={`w-full flex flex-col gap-2 ${className}`}
      >
        {title && (
          <div style={{ fontSize: theme.textSizes.label }} className="font-semibold">
            {title}
          </div>
        )}
        <div
          style={{
            aspectRatio: circle ? '1 / 1' : aspectRatio,
            backgroundColor: theme.colors.surfaceElevated,
            borderColor: theme.colors.border,
            ...getShapeStyle(shape, theme.radius.md),
          }}
          className={`relative w-full overflow-hidden border ${circle ? 'max-w-[210px] mx-auto' : ''}`}
        >
          <div
            style={{ transform: zoom !== 1 ? `scale(${zoom})` : undefined }}
            className="w-full h-full flex items-center justify-center"
          >
            {src ? (
              <img src={src} alt={alt} style={{ objectFit: fit }} className="w-full h-full block" />
            ) : (
              children
            )}
          </div>
        </div>

        {(caption || source) && (
          <figcaption
            style={{ color: theme.colors.textSecondary }}
            className="flex items-baseline justify-between gap-3 px-0.5"
          >
            <span style={{ fontSize: theme.textSizes.caption }} className="leading-snug">
              {caption}
            </span>
            {source && (
              <span style={{ fontSize: theme.textSizes.figureLabel }} className="shrink-0">
                {source}
              </span>
            )}
          </figcaption>
        )}
      </figure>
    </SlideBlockStep>
  );
}
