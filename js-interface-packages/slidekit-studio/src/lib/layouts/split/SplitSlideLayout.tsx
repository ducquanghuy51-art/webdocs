import type { CSSProperties, ReactNode } from 'react';

export type SplitSlideRatio = '50-50' | '60-40' | '40-60' | '65-35';

const RATIO_TO_TEMPLATE: Record<SplitSlideRatio, string> = {
  '50-50': '1fr 1fr',
  '60-40': '1.5fr 1fr',
  '40-60': '1fr 1.5fr',
  '65-35': '1.85fr 1fr',
};

export interface SplitSlideLayoutProps {
  left: ReactNode;
  right: ReactNode;
  ratio?: SplitSlideRatio;
  gap?: number | string;
  align?: CSSProperties['alignItems'];
  className?: string;
  style?: CSSProperties;
}

/**
 * Two-column proportional slide layout for pairing narrative and visual content.
 */
export function SplitSlideLayout({
  left,
  right,
  ratio = '50-50',
  gap = 32,
  align = 'stretch',
  className,
  style,
}: SplitSlideLayoutProps) {
  return (
    <div
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns: RATIO_TO_TEMPLATE[ratio],
        gap,
        alignItems: align,
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      <div style={{ minWidth: 0 }}>{left}</div>
      <div style={{ minWidth: 0 }}>{right}</div>
    </div>
  );
}
