'use client';

import type { FocusLayoutProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';

export type FocusSlideMode = 'marginalia' | 'inset';
export type FocusSlideSide = 'left' | 'right';

export interface FocusSlideLayoutProps extends FocusLayoutProps {
  /** `marginalia`: phần bên đứng ở lề. `inset`: phần bên nổi trong góc tâm điểm. */
  readonly mode?: FocusSlideMode;
  readonly side?: FocusSlideSide;
  /** Phần chia của tâm điểm và phần bên. */
  readonly ratio?: readonly [number, number];
}

/** Một tâm điểm chiếm phần lớn, phần bên lùi về lề hoặc góc. */
export function FocusSlideLayout({
  focus,
  aside,
  mode = 'marginalia',
  side = 'right',
  ratio = [7, 3],
  gap = 32,
  className,
  style,
}: FocusSlideLayoutProps) {
  const { spacing } = useSlideTheme();
  const base = { width: '100%', height: '100%', minWidth: 0, minHeight: 0 } as const;

  if (!aside) {
    return (
      <div className={className} data-layout="focus" style={{ ...base, ...style }}>
        {focus}
      </div>
    );
  }

  if (mode === 'inset') {
    return (
      <div className={className} data-layout="focus" style={{ ...base, position: 'relative', ...style }}>
        {focus}
        <div
          style={{
            position: 'absolute',
            bottom: spacing[gap],
            [side]: spacing[gap],
            width: `${(100 * ratio[1]) / (ratio[0] + ratio[1])}%`,
          }}
        >
          {aside}
        </div>
      </div>
    );
  }

  const main = `minmax(0, ${ratio[0]}fr)`;
  const margin = `minmax(0, ${ratio[1]}fr)`;
  const panes = [
    <div key="focus" style={{ minWidth: 0, minHeight: 0 }}>
      {focus}
    </div>,
    <div key="aside" style={{ minWidth: 0, minHeight: 0 }}>
      {aside}
    </div>,
  ];
  return (
    <div
      className={className}
      data-layout="focus"
      style={{
        ...base,
        display: 'grid',
        gridTemplateColumns: side === 'left' ? `${margin} ${main}` : `${main} ${margin}`,
        alignContent: 'safe center',
        gap: spacing[gap],
        ...style,
      }}
    >
      {side === 'left' ? panes.reverse() : panes}
    </div>
  );
}
