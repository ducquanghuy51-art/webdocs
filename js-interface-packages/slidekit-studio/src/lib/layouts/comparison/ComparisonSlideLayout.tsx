'use client';

import { Fragment, type CSSProperties, type ReactNode } from 'react';
import type { ComparisonLayoutProps, ComparisonSide } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';

export interface ComparisonSlideLayoutProps extends ComparisonLayoutProps {
  readonly align?: CSSProperties['alignItems'];
  /** Ký hiệu đặt giữa hai cột kề nhau. */
  readonly connector?: ReactNode;
}

/** Các phương án cạnh nhau, kết luận nằm dưới. */
export function ComparisonSlideLayout({
  left,
  right,
  others = [],
  verdict,
  connector,
  gap = 24,
  align = 'stretch',
  className,
  style,
}: ComparisonSlideLayoutProps) {
  const { spacing } = useSlideTheme();
  const sides: readonly ComparisonSide[] = [left, right, ...others];
  const columns = sides.map(() => 'minmax(0, 1fr)').join(connector ? ' auto ' : ' ');
  return (
    <div
      className={className}
      data-layout="comparison"
      style={{ display: 'flex', flexDirection: 'column', gap: spacing[gap], width: '100%', height: '100%', ...style }}
    >
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: columns,
          gap: spacing[gap],
          alignItems: align,
          alignContent: 'safe center',
          flex: 1,
          minHeight: 0,
        }}
      >
        {sides.map((side, index) => (
          <Fragment key={index}>
            {connector && index > 0 ? <div style={{ alignSelf: 'center' }}>{connector}</div> : null}
            <ComparisonColumn side={side} />
          </Fragment>
        ))}
      </div>
      {verdict ? <div style={{ flexShrink: 0 }}>{verdict}</div> : null}
    </div>
  );
}

function ComparisonColumn({ side }: { readonly side: ComparisonSide }) {
  const theme = useSlideTheme();
  const { spacing } = theme;
  return (
    <div data-tone={side.tone} style={{ display: 'flex', flexDirection: 'column', gap: spacing[12], minWidth: 0, minHeight: 0 }}>
      {side.title || side.subtitle || side.badge ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: spacing[4] }}>
          {side.badge ? <div>{side.badge}</div> : null}
          {side.title ? (
            <div style={side.tone ? { color: theme.colors.tones[side.tone].ink } : undefined}>{side.title}</div>
          ) : null}
          {side.subtitle ? <div>{side.subtitle}</div> : null}
        </div>
      ) : null}
      <div style={{ flex: 1, minHeight: 0 }}>{side.content}</div>
      {side.summary ? <div>{side.summary}</div> : null}
    </div>
  );
}
