'use client';

import type { CorePrimitiveProps } from '@webdocs/domain-visuals/contracts';
import { describeSvgArc, polarToCartesian } from '../shared/utils';
import { DiagramFigure, DiagramPart, ItemText, cellStyle, isLit } from './DiagramFigure';
import { computeRadialNodes } from './utils';

export type SlideCycleRadialDiagramProps = CorePrimitiveProps<'slide', 'CycleRadialDiagram'>;

const SIZE = 260;
const CENTER = SIZE / 2;
const ORBIT = 102;

/** Chu trình: vòng mũi tên theo chiều kim đồng hồ, bên cạnh là tên từng pha. */
export function SlideCycleRadialDiagram({ nodes, centerLabel, centerDetail, ...frame }: SlideCycleRadialDiagramProps) {
  const positions = computeRadialNodes(nodes.length, CENTER, CENTER, ORBIT, 0);
  const sweep = 360 / Math.max(1, nodes.length);
  const gap = Math.min(24, sweep * 0.28);
  return (
    <DiagramFigure {...frame} name="slide-cycle-radial-diagram" total={nodes.length}>
      {(stage) => {
        const { colors, fonts, textSizes, spacing } = stage.theme;
        return (
          <div className="flex items-center" style={{ gap: spacing[24] }}>
            <div className="relative shrink-0" style={{ width: SIZE, height: SIZE }}>
              <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true" className="block">
                {positions.map((node, index) => {
                  const end = node.angleDeg + sweep - gap;
                  const tip = polarToCartesian(CENTER, CENTER, ORBIT, end);
                  const color = stage.stateOf(index) === 'current' ? colors.accent : colors.borderStrong;
                  return (
                    <g key={index}>
                      <path d={describeSvgArc(CENTER, CENTER, ORBIT, node.angleDeg + gap, end)} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" />
                      <polygon points="0,-4 8,0 0,4" fill={color} transform={`translate(${tip.x}, ${tip.y}) rotate(${end})`} />
                    </g>
                  );
                })}
                {positions.map((node, index) => {
                  const state = stage.stateOf(index);
                  const color = state === 'current' ? colors.accent : colors.series[index % colors.series.length];
                  return (
                    <g key={index} opacity={state === 'upcoming' ? 0.42 : 1}>
                      <circle cx={node.x} cy={node.y} r={21} fill={colors.background} stroke={color} strokeWidth={2} />
                      <text x={node.x} y={node.y + 5} textAnchor="middle" fill={colors.textPrimary} fontSize={textSizes.figureLabel} fontWeight={700} fontFamily={fonts.mono}>
                        {index + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
              {(centerLabel || centerDetail) && (
                <div className="absolute inset-0 m-auto flex flex-col items-center justify-center text-center" style={{ width: 140, height: 140 }}>
                  {centerLabel && <div style={{ fontWeight: 700 }}>{centerLabel}</div>}
                  {centerDetail && <div style={{ color: colors.textSecondary, fontSize: textSizes.figureLabel }}>{centerDetail}</div>}
                </div>
              )}
            </div>

            <ol className="flex-1 min-w-0 flex flex-col" style={{ margin: 0, padding: 0, listStyle: 'none', gap: spacing[8] }}>
              {nodes.map((item, index) => {
                const state = stage.stateOf(index);
                return (
                  <li key={item.id ?? index}>
                    <DiagramPart
                      stage={stage}
                      state={state}
                      index={index}
                      className="flex items-baseline"
                      style={{ ...cellStyle(stage, isLit(state, item.emphasis)), gap: spacing[12], padding: `${spacing[8]}px ${spacing[12]}px` }}
                    >
                      <span
                        className="tabular-nums shrink-0"
                        style={{ fontFamily: fonts.mono, fontWeight: 700, borderBottom: `2px solid ${colors.series[index % colors.series.length]}` }}
                      >
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <ItemText stage={stage} badge={item.badge} title={item.title} detail={item.detail} />
                      </div>
                    </DiagramPart>
                  </li>
                );
              })}
            </ol>
          </div>
        );
      }}
    </DiagramFigure>
  );
}
