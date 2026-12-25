import type { CSSProperties, ReactNode } from 'react';
import { useVideoTheme } from '@lib/core';

export type MediaFrameFit = 'contain' | 'cover' | 'fill';

export interface MediaFrameProps {
  src?: string;
  alt?: string;
  aspectRatio?: string;
  fit?: MediaFrameFit;
  caption?: ReactNode;
  children?: ReactNode;
  style?: CSSProperties;
}

/**
 * Atomic media & image framing container tuned for video compositions.
 */
export function MediaFrame({
  src,
  alt = '',
  aspectRatio = '16 / 9',
  fit = 'contain',
  caption,
  children,
  style,
}: MediaFrameProps) {
  const theme = useVideoTheme();

  return (
    <figure
      style={{
        margin: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        ...style,
      }}
    >
      <div
        style={{
          width: '100%',
          aspectRatio,
          borderRadius: theme.layout.radiusMd,
          border: `1px solid ${theme.colors.border}`,
          backgroundColor: theme.colors.surface,
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children ?? (src ? <img src={src} alt={alt} style={{ width: '100%', height: '100%', objectFit: fit }} /> : null)}
      </div>
      {caption ? (
        <figcaption
          style={{
            fontFamily: theme.typography.fontFamily,
            fontSize: 20,
            color: theme.colors.textMuted,
            textAlign: 'center',
          }}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
