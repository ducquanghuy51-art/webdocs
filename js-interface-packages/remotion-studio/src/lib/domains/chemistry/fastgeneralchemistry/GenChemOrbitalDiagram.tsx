import React from 'react';
import {
  interpolate} from 'remotion';
import {
  useSafeFrame,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface OrbitalSubshell {
  label: string;
  boxes: Array<'empty' | 'up' | 'down' | 'paired'>;
  highlight?: boolean;
}

export interface GenChemOrbitalDiagramProps {
  mode?: 'boxes' | 'shapes' | 'both';
  subshells?: OrbitalSubshell[];
  aoShape?: 's' | 'px' | 'py' | 'pz' | 'dz2' | 'dx2y2';
  elementLabel?: string;
  showRulesCheck?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const DEFAULT_SUBSHELLS: OrbitalSubshell[] = [
  {label: '1s', boxes: ['paired']},
  {label: '2s', boxes: ['paired']},
  {label: '2p', boxes: ['up', 'up', 'up'], highlight: true},
];

const renderSpinArrow = (
  x: number,
  yCenter: number,
  dir: 'up' | 'down',
  color: string,
  progress: number
) => {
  if (progress <= 0.05) return null;
  const h = 24 * progress;
  const y1 = dir === 'up' ? yCenter + h / 2 : yCenter - h / 2;
  const y2 = dir === 'up' ? yCenter - h / 2 : yCenter + h / 2;
  const tipDir = dir === 'up' ? -1 : 1;
  return (
    <g opacity={progress}>
      <line x1={x} y1={y1} x2={x} y2={y2} stroke={color} strokeWidth={2.8} strokeLinecap="round" />
      <polyline
        points={`${x - 4.5},${y2 - tipDir * 6} ${x},${y2} ${x + 4.5},${y2 - tipDir * 6}`}
        fill="none"
        stroke={color}
        strokeWidth={2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </g>
  );
};

export const GenChemOrbitalDiagram: React.FC<GenChemOrbitalDiagramProps> = ({
  mode = 'both',
  subshells = DEFAULT_SUBSHELLS,
  aoShape = 'pz',
  elementLabel = '_{7}\\text{N}:\\; 1s^2\\,2s^2\\,2p^3',
  showRulesCheck = true,
  delayFrames = 0,
  width = 980,
  height = 560,
  ariaLabel = 'Atomic orbital box diagram and wavefunction shape',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const localFrame = Math.max(0, frame - delayFrames);

  const boxSize = 48;
  const boxGap = 6;
  const subshellGap = 28;
  const showBoxes = mode === 'boxes' || mode === 'both';
  const showShapes = mode === 'shapes' || mode === 'both';

  // Compute total width of subshell groups for clean alignment
  const totalBoxesWidth = subshells.reduce(
    (acc, sh, idx) =>
      acc + sh.boxes.length * (boxSize + boxGap) - boxGap + (idx > 0 ? subshellGap : 0),
    0
  );

  const boxesCenterX = showShapes ? width * 0.34 : width * 0.5;
  const boxesStartX = Math.max(36, boxesCenterX - totalBoxesWidth / 2);
  const boxesY = height * 0.44;

  // Compute cumulative spin stagger index so electrons fill one by one deterministically
  let cursorX = boxesStartX;
  let slotCounter = 0;

  // Shape viewer center
  const shapeCx = showBoxes ? width * 0.78 : width * 0.5;
  const shapeCy = height * 0.52;
  const shapeScale = interpolate(localFrame, [6, 30], [0.4, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const renderAoShape = () => {
    const plusCol = theme.colors.accent;
    const minusCol = theme.colors.tones.warning.ink;
    const axisLen = 128;

    return (
      <g transform={`translate(${shapeCx}, ${shapeCy})`}>
        {/* 3D isometric reference axes x, y, z */}
        <line x1={-axisLen * 0.75} y1={axisLen * 0.45} x2={axisLen * 0.75} y2={-axisLen * 0.45} stroke={theme.colors.border} strokeWidth={1.8} />
        <line x1={-axisLen} y1={0} x2={axisLen} y2={0} stroke={theme.colors.border} strokeWidth={1.8} />
        <line x1={0} y1={axisLen} x2={0} y2={-axisLen} stroke={theme.colors.border} strokeWidth={1.8} />
        <SvgLatex latex="z" x={12} y={-axisLen + 4} fontSize={18} color={theme.colors.textSecondary} halo />
        <SvgLatex latex="y" x={axisLen + 10} y={-8} fontSize={18} color={theme.colors.textSecondary} halo />
        <SvgLatex latex="x" x={-axisLen * 0.75 - 12} y={axisLen * 0.45 + 14} fontSize={18} color={theme.colors.textSecondary} halo />

        <g transform={`scale(${shapeScale.toFixed(3)})`}>
          {aoShape === 's' && (
            <>
              <circle cx={0} cy={0} r={76} fill={plusCol} fillOpacity={0.34} stroke={plusCol} strokeWidth={3} />
              <SvgLatex latex="+" x={0} y={-24} fontSize={22} color={theme.colors.textPrimary} />
            </>
          )}

          {(aoShape === 'pz' || aoShape === 'py' || aoShape === 'px') &&
            (() => {
              const rot = aoShape === 'pz' ? 0 : aoShape === 'py' ? 90 : -120;
              return (
                <g transform={`rotate(${rot})`}>
                  <path
                    d="M 0 0 C -44 -34, -46 -104, 0 -106 C 46 -104, 44 -34, 0 0 Z"
                    fill={plusCol}
                    fillOpacity={0.38}
                    stroke={plusCol}
                    strokeWidth={2.8}
                  />
                  <path
                    d="M 0 0 C -44 34, -46 104, 0 106 C 46 104, 44 34, 0 0 Z"
                    fill={minusCol}
                    fillOpacity={0.34}
                    stroke={minusCol}
                    strokeWidth={2.8}
                  />
                  <SvgLatex latex="+" x={0} y={-58} fontSize={22} color={theme.colors.textPrimary} />
                  <SvgLatex latex="-" x={0} y={58} fontSize={22} color={theme.colors.textPrimary} />
                </g>
              );
            })()}

          {aoShape === 'dz2' && (
            <g>
              <ellipse cx={0} cy={0} rx={68} ry={22} fill={minusCol} fillOpacity={0.28} stroke={minusCol} strokeWidth={2.6} />
              <path
                d="M 0 0 C -36 -30, -38 -98, 0 -102 C 38 -98, 36 -30, 0 0 Z"
                fill={plusCol}
                fillOpacity={0.42}
                stroke={plusCol}
                strokeWidth={2.8}
              />
              <path
                d="M 0 0 C -36 30, -38 98, 0 102 C 38 98, 36 30, 0 0 Z"
                fill={plusCol}
                fillOpacity={0.42}
                stroke={plusCol}
                strokeWidth={2.8}
              />
            </g>
          )}

          {aoShape === 'dx2y2' && (
            <g>
              {[0, 180].map((deg) => (
                <path
                  key={`dp-${deg}`}
                  transform={`rotate(${deg})`}
                  d="M 0 0 C -30 -32, -32 -92, 0 -96 C 32 -92, 30 -32, 0 0 Z"
                  fill={plusCol}
                  fillOpacity={0.38}
                  stroke={plusCol}
                  strokeWidth={2.6}
                />
              ))}
              {[90, 270].map((deg) => (
                <path
                  key={`dm-${deg}`}
                  transform={`rotate(${deg})`}
                  d="M 0 0 C -30 -32, -32 -92, 0 -96 C 32 -92, 30 -32, 0 0 Z"
                  fill={minusCol}
                  fillOpacity={0.34}
                  stroke={minusCol}
                  strokeWidth={2.6}
                />
              ))}
            </g>
          )}
        </g>

        <SvgLatex
          latex={`\\text{AO } ${aoShape === 'dz2' ? 'd_{z^2}' : aoShape === 'dx2y2' ? 'd_{x^2-y^2}' : aoShape.length === 2 ? `${aoShape[0]}_${aoShape[1]}` : aoShape}`}
          x={0}
          y={axisLen + 36}
          fontSize={22}
          color={theme.colors.textPrimary}
          halo
        />
      </g>
    );
  };

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      {/* Element electron configuration header */}
      {elementLabel && (
        <g transform={`translate(${width / 2}, 52)`}>
          <rect
            x={-250}
            y={-28}
            width={500}
            height={56}
            rx={12}
            fill={theme.colors.surfaceOverlay}
            stroke={theme.colors.border}
            strokeWidth={1.8}
          />
          <SvgLatex
            latex={elementLabel}
            x={0}
            y={0}
            fontSize={26}
            color={theme.colors.textPrimary}
          />
        </g>
      )}

      {/* Orbital energy box diagrams (Hund & Pauli rules) */}
      {showBoxes && (
        <g>
          {subshells.map((sh, sIdx) => {
            const groupStart = cursorX;
            const groupWidth = sh.boxes.length * (boxSize + boxGap) - boxGap;
            cursorX += groupWidth + subshellGap;

            return (
              <g key={`sub-${sIdx}`}>
                {sh.boxes.map((state, bIdx) => {
                  const bx = groupStart + bIdx * (boxSize + boxGap);
                  const by = boxesY;
                  const slotIdx = slotCounter++;
                  const spinUpProg = interpolate(
                    localFrame - slotIdx * 5,
                    [0, 12],
                    [0, 1],
                    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
                  );
                  const spinDownProg = interpolate(
                    localFrame - (slotIdx * 5 + 8),
                    [0, 12],
                    [0, 1],
                    {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}
                  );

                  return (
                    <g key={`box-${sIdx}-${bIdx}`}>
                      <rect
                        x={bx}
                        y={by}
                        width={boxSize}
                        height={boxSize}
                        rx={6}
                        fill={sh.highlight ? theme.colors.accentSoft : theme.colors.surfaceElevated}
                        stroke={sh.highlight ? theme.colors.accent : theme.colors.border}
                        strokeWidth={sh.highlight ? 2.6 : 2}
                      />
                      {(state === 'up' || state === 'paired') &&
                        renderSpinArrow(
                          bx + (state === 'paired' ? boxSize * 0.34 : boxSize * 0.5),
                          by + boxSize / 2,
                          'up',
                          theme.colors.accent,
                          spinUpProg
                        )}
                      {(state === 'down' || state === 'paired') &&
                        renderSpinArrow(
                          bx + (state === 'paired' ? boxSize * 0.66 : boxSize * 0.5),
                          by + boxSize / 2,
                          'down',
                          theme.colors.tones.warning.ink,
                          spinDownProg
                        )}
                    </g>
                  );
                })}
                <SvgLatex
                  latex={sh.label}
                  x={groupStart + groupWidth / 2}
                  y={boxesY + boxSize + 28}
                  fontSize={22}
                  color={sh.highlight ? theme.colors.accent : theme.colors.textSecondary}
                />
              </g>
            );
          })}

          {showRulesCheck && (
            <g transform={`translate(${boxesCenterX - 210}, ${boxesY + boxSize + 72})`}>
              <rect
                x={0}
                y={0}
                width={420}
                height={52}
                rx={10}
                fill={theme.colors.surfaceOverlay}
                stroke={theme.colors.borderSubtle}
                strokeWidth={1.6}
              />
              <text
                x={210}
                y={32}
                textAnchor="middle"
                fill={theme.colors.tones.success.ink}
                fontSize={18}
                fontWeight={600}
                fontFamily={theme.fonts.body}
              >
                Hund & Pauli: Phân bố đều spin cùng chiều trước khi ghép đôi
              </text>
            </g>
          )}
        </g>
      )}

      {/* 3D Atomic Orbital Wavefunction Lobes */}
      {showShapes && renderAoShape()}
    </svg>
  );
};
