'use client';

import type { CSSProperties } from 'react';
import type { ShellLayoutProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';

export interface SlideLayoutShellProps extends ShellLayoutProps {
  /** Lề quanh khung; bỏ trống thì lấy từ thang khoảng cách của theme. */
  readonly padding?: number | string;
}

/** Khung ngoài: lề an toàn, phần đầu, nội dung canh giữa theo chiều dọc, phần chân. */
export function SlideLayoutShell({ header, children, footer, gap = 24, padding, className, style }: SlideLayoutShellProps) {
  const { spacing } = useSlideTheme();
  return (
    <div
      className={className}
      data-layout="shell"
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box',
        padding: padding ?? `${spacing[48]}px ${spacing[64]}px ${spacing[32]}px`,
        gap: spacing[gap],
        ...style,
      }}
    >
      {header ? <header style={{ flexShrink: 0, minWidth: 0 }}>{header}</header> : null}
      <div style={BODY}>{children}</div>
      {footer ? <footer style={{ flexShrink: 0, minWidth: 0 }}>{footer}</footer> : null}
    </div>
  );
}

/** `safe`: nội dung cao hơn vùng thì bám mép trên, không tràn ngược lên phần đầu. */
const BODY: CSSProperties = {
  flex: 1,
  minHeight: 0,
  minWidth: 0,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'safe center',
};
