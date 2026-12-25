'use client';

import type { CSSProperties } from 'react';
import type { SplitLayoutProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';

export interface SplitSlideLayoutProps extends SplitLayoutProps {
  readonly align?: CSSProperties['alignItems'];
}

/** Hai vùng cạnh nhau, chia theo `ratio`. */
export function SplitSlideLayout({
  primary,
  secondary,
  ratio = [1, 1],
  gap = 32,
  align = 'stretch',
  className,
  style,
}: SplitSlideLayoutProps) {
  const { spacing } = useSlideTheme();
  return (
    <div
      className={className}
      data-layout="split"
      style={{
        display: 'grid',
        gridTemplateColumns: `minmax(0, ${ratio[0]}fr) minmax(0, ${ratio[1]}fr)`,
        alignContent: 'safe center',
        gap: spacing[gap],
        alignItems: align,
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      <div style={{ minWidth: 0, minHeight: 0 }}>{primary}</div>
      <div style={{ minWidth: 0, minHeight: 0 }}>{secondary}</div>
    </div>
  );
}
