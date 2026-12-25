import React from 'react';
import type {LayoutFrame} from './useLayoutFrame';

/** Bề mặt tách một vùng khỏi nền. `none` để nội dung nằm thẳng trên nền. */
export type LayoutSurfaceVariant = 'none' | 'subtle' | 'card' | 'glass' | 'outline';

export interface LayoutSurfaceProps {
  frame: LayoutFrame;
  variant: LayoutSurfaceVariant;
  /** Đổ bóng cao hơn cho vùng nổi trên hình. */
  floating?: boolean;
  borderColor?: string;
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export const LayoutSurface: React.FC<LayoutSurfaceProps> = ({
  frame: {theme, space, unit},
  variant,
  floating = false,
  borderColor,
  children,
  style,
}) => {
  const box: React.CSSProperties = {
    width: '100%',
    boxSizing: 'border-box',
    display: 'flex',
    flexDirection: 'column',
    minWidth: 0,
    ...style,
  };
  if (variant === 'none') return <div style={box}>{children}</div>;
  const background = {
    subtle: theme.colors.surfaceElevated,
    card: theme.colors.surface,
    glass: theme.colors.surfaceOverlay,
    outline: 'transparent',
  }[variant];
  const line =
    borderColor ?? (variant === 'subtle' ? theme.colors.borderSubtle : theme.colors.border);
  const lineStyle = variant === 'outline' ? theme.stroke.borderStyle : 'solid';
  const elevation = floating ? 'floating' : variant === 'glass' ? 'md' : 'sm';
  return (
    <div
      data-glass-surface={variant === 'glass' ? elevation : undefined}
      style={{
        ...box,
        borderRadius: theme.radius.lg,
        background,
        border: `${Math.max(1, theme.stroke.axis)}px ${lineStyle} ${line}`,
        backdropFilter:
          variant === 'glass' ? `blur(${Math.round(theme.effects.glassBlurPx * unit)}px)` : undefined,
        boxShadow:
          variant === 'card' || variant === 'glass'
            ? theme.effects.elevationShadows[elevation]
            : undefined,
        padding: space(24),
      }}
    >
      {children}
    </div>
  );
};
