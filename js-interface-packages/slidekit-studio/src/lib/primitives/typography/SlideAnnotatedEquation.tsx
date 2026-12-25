'use client';

import 'katex/dist/katex.min.css';
import React, { useMemo } from 'react';
import type { EquationTermAnnotation } from '@webdocs/domain-visuals/typography';
import { getEffectivePrimitiveTokens } from '../shared/tokens';
import type { PrimitiveSurface } from '../shared/types';
import { renderKatexToHtml } from '../shared/utils';

export type SlideAnnotatedEquationProps = {
  latex: string;
  annotations: readonly EquationTermAnnotation[];
  title?: string;
  surface?: PrimitiveSurface;
  className?: string;
  style?: React.CSSProperties;
};

/**
 * Renders a display equation with anchored top/bottom callout annotations for SlideKit.
 */
export const SlideAnnotatedEquation: React.FC<SlideAnnotatedEquationProps> = ({
  latex,
  annotations,
  title,
  surface = 'editorial',
  className,
  style,
}) => {
  const tokensCss = getEffectivePrimitiveTokens(surface);
  const html = useMemo(() => renderKatexToHtml(latex, true), [latex]);
  const hasTop = annotations.some((a) => (a.position ?? 'top') === 'top');
  const hasBottom = annotations.some((a) => a.position === 'bottom');

  return (
    <figure
      className={className}
      data-primitive="slide-annotated-equation"
      style={{
        margin: 0,
        padding: '16px 20px',
        borderRadius: 12,
        backgroundColor: tokensCss.panelBg,
        border: `1px solid ${tokensCss.border}`,
        color: tokensCss.inkPrimary,
        ...style,
      }}
    >
      {title ? (
        <figcaption
          style={{
            fontSize: '0.85em',
            fontWeight: 700,
            color: tokensCss.inkMuted,
            marginBottom: 12,
          }}
        >
          {title.normalize('NFC')}
        </figcaption>
      ) : null}
      <div
        style={{
          position: 'relative',
          paddingTop: hasTop ? 68 : 8,
          paddingBottom: hasBottom ? 68 : 8,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <div style={{ position: 'relative', display: 'inline-block', minWidth: '40%' }}>
          <div dangerouslySetInnerHTML={{ __html: html }} />
          {annotations.map((item) => {
            const isTop = (item.position ?? 'top') === 'top';
            const col = item.color ?? tokensCss.accent;
            return (
              <div
                key={item.id}
                style={{
                  position: 'absolute',
                  left: `${item.offsetPercent}%`,
                  ...(isTop ? { bottom: '100%', marginBottom: 6 } : { top: '100%', marginTop: 6 }),
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  flexDirection: isTop ? 'column' : 'column-reverse',
                  alignItems: 'center',
                  pointerEvents: 'none',
                  whiteSpace: 'nowrap',
                }}
              >
                <div
                  style={{
                    padding: '4px 10px',
                    borderRadius: 8,
                    backgroundColor: tokensCss.accentSoft,
                    border: `1px solid ${col}`,
                    textAlign: 'center',
                  }}
                >
                  <div style={{ fontSize: '0.78em', fontWeight: 700, color: col }}>
                    {item.label.normalize('NFC')}
                  </div>
                  {item.sublabel ? (
                    <div style={{ fontSize: '0.68em', color: tokensCss.inkMuted }}>
                      {item.sublabel.normalize('NFC')}
                    </div>
                  ) : null}
                </div>
                <div style={{ width: 2, height: 14, backgroundColor: col }} />
              </div>
            );
          })}
        </div>
      </div>
    </figure>
  );
};
