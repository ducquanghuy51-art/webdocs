import React from 'react';
import type {TemplateScene} from '../shared';

export type NumberDotProps = {scene: TemplateScene; active?: boolean; size: number; children: React.ReactNode};

/** Số thứ tự trong vòng tròn; mục đang giảng thì tô màu nhấn. */
export const NumberDot: React.FC<NumberDotProps> = ({
  scene,
  active = false,
  size,
  children,
}) => {
  const {colors, fonts, stroke} = scene.theme;
  return (
    <span
      style={{
        flexShrink: 0,
        boxSizing: 'border-box',
        width: size,
        height: size,
        borderRadius: '50%',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: `${stroke.emphasis}px solid ${active ? colors.accent : colors.border}`,
        background: active ? colors.accentSoft : undefined,
        color: active ? colors.accent : colors.textSecondary,
        fontFamily: fonts.mono,
        fontSize: Math.round(size * 0.46),
        fontWeight: 600,
        fontVariantNumeric: 'tabular-nums',
        lineHeight: 1,
      }}
    >
      {children}
    </span>
  );
};
