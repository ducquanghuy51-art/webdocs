import React from 'react';
import type {TemplateScene} from '../shared';

export interface NumberDotProps {
  scene: TemplateScene;
  value: React.ReactNode;
  active?: boolean;
  size: number;
}

/** Số thứ tự trong vòng tròn; mục đang được nhấn thì tô kín. */
export const NumberDot: React.FC<NumberDotProps> = ({
  scene,
  value,
  active,
  size,
}) => (
  <span
    style={{
      flexShrink: 0,
      width: size * 1.7,
      height: size * 1.7,
      borderRadius: '50%',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxSizing: 'border-box',
      border: `${scene.theme.stroke.emphasis}px solid ${scene.theme.colors.accent}`,
      background: active ? scene.theme.colors.accent : 'transparent',
      color: active ? scene.theme.colors.background : scene.theme.colors.accent,
      fontSize: size,
      fontWeight: 600,
      lineHeight: 1,
    }}
  >
    {value}
  </span>
);
