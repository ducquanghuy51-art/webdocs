import React from 'react';
import type {LayoutFrame} from './useLayoutFrame';

export interface LayoutHeaderProps {
  frame: LayoutFrame;
  children: React.ReactNode;
}

/** Vùng đầu cảnh. Chữ thuần nhận kiểu tiêu đề của theme; khối có kiểu riêng thì giữ nguyên. */
export const LayoutHeader: React.FC<LayoutHeaderProps> = ({
  frame: {theme, type},
  children,
}) => (
  <div
    data-layout-header="true"
    style={{
      width: '100%',
      flexShrink: 0,
      fontFamily: theme.fonts.display,
      fontWeight: theme.fonts.displayWeight,
      fontSize: type.title,
      lineHeight: theme.lineHeights.display,
      color: theme.colors.textPrimary,
      textWrap: 'balance',
    }}
  >
    {children}
  </div>
);
