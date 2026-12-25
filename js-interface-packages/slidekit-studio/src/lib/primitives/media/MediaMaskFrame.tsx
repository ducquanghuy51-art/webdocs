'use client';

import type { CSSProperties, ReactNode } from 'react';
import { SlideMorphElement } from '../../slide/navigation/transitions/SlideMorphElement';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { MediaMaskShape } from './types';
import type { PrimitiveSurface } from '../shared/types';
import { resolveAspectRatioValue, type DiagramAspectRatio } from '../shared/utils';

export interface MediaMaskFrameProps {
  /** Image source URL (optional if rendering custom SVG/visual `children`). */
  src?: string;
  /** Accessible alt text for the image. */
  alt?: string;
  /** Optional custom visual/SVG artwork rendered inside the mask. */
  children?: ReactNode;
  /** Geometric mask silhouette (`rounded` | `arch` | `diagonal` | `circle` | `chamfer`). Defaults to `'rounded'`. */
  shape?: MediaMaskShape;
  /** Locked aspect ratio (`'16/9'`, `'4/3'`, `'3/2'`, `'1/1'`, `'golden'`). Defaults to `'16/9'`. */
  aspectRatio?: DiagramAspectRatio | 'golden';
  /** Subtle static optical zoom factor (e.g., `1.04`). Defaults to `1`. */
  zoom?: number;
  /** Optional editorial caption beneath the frame. */
  caption?: string;
  /** Optional photo/artwork credit aligned right. */
  credit?: string;
  /** Visual surface preset (`editorial` | `kinetic` | `blueprint` | `inherit`). Defaults to `'editorial'`. */
  surface?: PrimitiveSurface;
  /** Optional Magic Move identifier for `SlideMorphElement`. */
  morphId?: string;
  className?: string;
}

function getShapeStyle(shape: MediaMaskShape, radiusPx: number): CSSProperties {
  switch (shape) {
    case 'arch':
      return { borderRadius: '999px 999px 10px 10px' };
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
    default:
      return { borderRadius: `${radiusPx}px` };
  }
}

/**
 * Apple Keynote "Mask with Shape" media frame with locked aspect ratios,
 * architectural silhouettes (`arch`, `chamfer`, `diagonal`, `circle`, `rounded`),
 * caption/credit footer, and `SlideMorphElement` Magic Move support.
 */
export function MediaMaskFrame({
  src,
  alt = '',
  children,
  shape = 'rounded',
  aspectRatio = '16/9',
  zoom = 1,
  caption,
  credit,
  surface = 'editorial',
  morphId,
  className = '',
}: MediaMaskFrameProps) {
  const tokens = getEffectivePrimitiveTokens(surface, 'editorial');
  const resolvedRatio =
    shape === 'circle'
      ? '1 / 1'
      : aspectRatio === 'golden'
        ? '1.618 / 1'
        : resolveAspectRatioValue(aspectRatio);
  const shapeStyle = getShapeStyle(shape, tokens.radiusPx);

  const figure = (
    <figure
      data-testid="media-mask-frame"
      data-primitive="media-mask-frame"
      data-surface={tokens.surface}
      data-shape={shape}
      style={{ fontFamily: tokens.fontBody }}
      className={`w-full flex flex-col gap-2 ${className}`}
    >
      <div
        style={{
          aspectRatio: resolvedRatio,
          backgroundColor: tokens.panelElevatedBg,
          borderColor: tokens.border,
          ...shapeStyle,
        }}
        className={`relative w-full overflow-hidden border ${
          shape === 'circle' ? 'max-w-[210px] mx-auto' : ''
        }`}
      >
        <div
          style={{
            transform: zoom !== 1 ? `scale(${zoom})` : undefined,
          }}
          className="w-full h-full flex items-center justify-center transition-transform duration-300"
        >
          {src ? (
            <img src={src} alt={alt} className="w-full h-full object-cover block" />
          ) : (
            children
          )}
        </div>
      </div>

      {(caption || credit) && (
        <figcaption className="flex items-baseline justify-between gap-3 px-0.5">
          {caption && (
            <span style={{ color: tokens.inkSecondary }} className="text-[11.5px] leading-snug">
              {caption}
            </span>
          )}
          {credit && (
            <span
              style={{ color: tokens.inkMuted, fontFamily: tokens.fontMono }}
              className="text-[10.5px] shrink-0"
            >
              {credit}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );

  if (morphId) {
    return (
      <SlideMorphElement morphId={morphId} className="w-full">
        {figure}
      </SlideMorphElement>
    );
  }

  return figure;
}
