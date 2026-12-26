import type { CSSProperties } from 'react';
import type { useSlideTheme } from '../../../core/tokens';

type Theme = ReturnType<typeof useSlideTheme>;

/** Khối nền của một ý; `accent` là điểm nhấn duy nhất của trang (vạch màu nhấn ở mép trên). */
export function panelStyle(theme: Theme, accent = false, dense = false): CSSProperties {
  return {
    backgroundColor: theme.colors.surface,
    borderTop: `${accent ? theme.stroke.emphasis : theme.stroke.grid}px solid ${accent ? theme.colors.accent : theme.colors.border}`,
    borderRadius: theme.radius.md,
    padding: `${theme.spacing[dense ? 12 : 24]}px ${theme.spacing[dense ? 16 : 24]}px`,
    minWidth: 0,
  };
}
