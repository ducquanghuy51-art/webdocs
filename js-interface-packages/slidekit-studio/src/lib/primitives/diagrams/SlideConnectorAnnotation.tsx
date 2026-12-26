'use client';

import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { useSlideTheme } from '../../core/tokens';
import { SlideSvgPathDraw } from '../animation/SlideSvgPathDraw';
import { SlideMorph, useSlideReveal } from '../surfaces/slide-step';
import { buildConnectorCurve } from './utils';

export type SlideConnectorAnnotationProps = CorePrimitiveProps<'slide', 'ConnectorAnnotation'>;

/**
 * Một đường nối có nhãn từ `from` tới `to` trong hệ tọa độ `width`×`height`: thẳng, cong, gấp khúc
 * hoặc ngoặc nhọn. Có `children` thì đường phủ lên hình đó.
 */
export function SlideConnectorAnnotation({
  from,
  to,
  title,
  width = 540,
  height = 220,
  tone,
  shape = 'curved',
  labelPosition = 'mid',
  arrowEnd = shape !== 'brace',
  dotStart = shape !== 'brace',
  step = 1,
  children,
  stepSync,
  activeStep,
  printMode,
  morphId,
  className = '',
  style,
}: SlideConnectorAnnotationProps) {
  const theme = useSlideTheme();
  const reveal = useSlideReveal(step, { stepSync, activeStep, printMode });
  const state = reveal.step >= step ? 'shown' : 'upcoming';
  const color = tone ? theme.colors.tones[tone].ink : theme.colors.accent;
  const geometry = buildConnectorCurve(from, to, shape);

  const anchor = labelPosition === 'start' ? from : labelPosition === 'end' ? to : geometry.mid;
  const length = Math.max(1e-6, Math.hypot(to.x - from.x, to.y - from.y));
  const normal = { x: -(to.y - from.y) / length, y: (to.x - from.x) / length };
  const label =
    shape === 'brace'
      ? { x: anchor.x + normal.x * 18, y: anchor.y + normal.y * 18 + (normal.y >= 0 ? 10 : -2) }
      : { x: anchor.x, y: anchor.y - 9 };

  return (
    <SlideMorph morphId={morphId}>
      <div data-primitive="slide-connector-annotation" className={`relative w-full ${className}`} style={{ fontFamily: theme.fonts.body, aspectRatio: `${width} / ${height}`, ...style }}>
        {children}
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className={`${children ? 'pointer-events-none absolute inset-0 w-full h-full' : 'w-full h-auto block'} overflow-visible`}
          role="img"
          aria-label={title ?? 'Đường nối chú thích'}
        >
          <g data-state={state} opacity={state === 'shown' ? 1 : 0.34}>
            <SlideSvgPathDraw d={geometry.path} stroke={color} strokeWidth={2} showPenTip={false} printMode={reveal.still} />
            {dotStart && <circle cx={from.x} cy={from.y} r={4} fill={color} stroke={theme.colors.surface} strokeWidth={1.5} />}
            {arrowEnd && <polygon points="-9,-4.5 0,0 -9,4.5" fill={color} transform={`translate(${to.x}, ${to.y}) rotate(${geometry.endAngleDeg})`} />}
            {title && (
              <text x={label.x} y={label.y} textAnchor="middle" fill={color} stroke={theme.colors.surface} strokeWidth={4} paintOrder="stroke" fontSize={theme.textSizes.figureLabel} fontWeight={600}>
                {title}
              </text>
            )}
          </g>
        </svg>
      </div>
    </SlideMorph>
  );
}
