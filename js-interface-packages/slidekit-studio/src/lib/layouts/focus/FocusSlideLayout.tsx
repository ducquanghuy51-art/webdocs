import type { CSSProperties, ReactNode } from 'react';

export type FocusSlideMode = 'marginalia' | 'inset';
export type FocusSlideSide = 'left' | 'right';

export interface FocusSlideLayoutProps {
  primary: ReactNode;
  secondary?: ReactNode;
  mode?: FocusSlideMode;
  side?: FocusSlideSide;
  ratio?: '70-30' | '75-25' | '65-35';
  gap?: number | string;
  className?: string;
  style?: CSSProperties;
}

const FOCUS_RATIO_TEMPLATE: Record<NonNullable<FocusSlideLayoutProps['ratio']>, [string, string]> = {
  '70-30': ['2.33fr', '1fr'],
  '75-25': ['3fr', '1fr'],
  '65-35': ['1.85fr', '1fr'],
};

/**
 * Pure focal container pairing a dominant primary canvas with a marginalia or inset pane.
 */
export function FocusSlideLayout({
  primary,
  secondary,
  mode = 'marginalia',
  side = 'right',
  ratio = '70-30',
  gap = 24,
  className,
  style,
}: FocusSlideLayoutProps) {
  if (!secondary) {
    return (
      <div className={className} style={{ width: '100%', height: '100%', minWidth: 0, minHeight: 0, ...style }}>
        {primary}
      </div>
    );
  }

  if (mode === 'inset') {
    return (
      <div
        className={className}
        style={{
          position: 'relative',
          width: '100%',
          height: '100%',
          minWidth: 0,
          minHeight: 0,
          ...style,
        }}
      >
        <div style={{ width: '100%', height: '100%' }}>{primary}</div>
        <div
          style={{
            position: 'absolute',
            bottom: 20,
            ...(side === 'left' ? { left: 20 } : { right: 20 }),
            maxWidth: '32%',
          }}
        >
          {secondary}
        </div>
      </div>
    );
  }

  const [mainTrack, sideTrack] = FOCUS_RATIO_TEMPLATE[ratio];
  const gridTemplateColumns = side === 'left' ? `${sideTrack} ${mainTrack}` : `${mainTrack} ${sideTrack}`;

  return (
    <div
      className={className}
      style={{
        display: 'grid',
        gridTemplateColumns,
        gap,
        alignItems: 'stretch',
        width: '100%',
        height: '100%',
        ...style,
      }}
    >
      {side === 'left' ? (
        <>
          <div style={{ minWidth: 0 }}>{secondary}</div>
          <div style={{ minWidth: 0 }}>{primary}</div>
        </>
      ) : (
        <>
          <div style={{ minWidth: 0 }}>{primary}</div>
          <div style={{ minWidth: 0 }}>{secondary}</div>
        </>
      )}
    </div>
  );
}
