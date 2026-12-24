import React from 'react';
import {
  spring} from 'remotion';
import {
  useSafeFrame,
  useSafeVideoConfig,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';

export interface PeriodicHighlightEntry {
  z: number;
  color?: string;
  badge?: string;
}

export interface GenChemPeriodicTableProps {
  mode?: 'compact' | 'full';
  highlightElements?: PeriodicHighlightEntry[];
  zoomAtomicNumber?: number;
  trendOverlay?: 'radius' | 'electronegativity' | 'metallic' | 'none';
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

interface ElementRecord {
  z: number;
  symbol: string;
  name: string;
  mass: string;
  en: string;
  config: string;
  period: number;
  group: number;
}

// Deterministic periodic dataset covering Periods 1-4 fully + key representative elements in 5-7
const ELEMENTS: ElementRecord[] = [
  {z: 1, symbol: 'H', name: 'Hydrogen', mass: '1.008', en: '2.20', config: '1s^1', period: 1, group: 1},
  {z: 2, symbol: 'He', name: 'Helium', mass: '4.003', en: '—', config: '1s^2', period: 1, group: 18},
  {z: 3, symbol: 'Li', name: 'Lithium', mass: '6.94', en: '0.98', config: '[He]\\,2s^1', period: 2, group: 1},
  {z: 4, symbol: 'Be', name: 'Beryllium', mass: '9.01', en: '1.57', config: '[He]\\,2s^2', period: 2, group: 2},
  {z: 5, symbol: 'B', name: 'Boron', mass: '10.81', en: '2.04', config: '[He]\\,2s^2 2p^1', period: 2, group: 13},
  {z: 6, symbol: 'C', name: 'Carbon', mass: '12.01', en: '2.55', config: '[He]\\,2s^2 2p^2', period: 2, group: 14},
  {z: 7, symbol: 'N', name: 'Nitrogen', mass: '14.01', en: '3.04', config: '[He]\\,2s^2 2p^3', period: 2, group: 15},
  {z: 8, symbol: 'O', name: 'Oxygen', mass: '16.00', en: '3.44', config: '[He]\\,2s^2 2p^4', period: 2, group: 16},
  {z: 9, symbol: 'F', name: 'Fluorine', mass: '19.00', en: '3.98', config: '[He]\\,2s^2 2p^5', period: 2, group: 17},
  {z: 10, symbol: 'Ne', name: 'Neon', mass: '20.18', en: '—', config: '[He]\\,2s^2 2p^6', period: 2, group: 18},
  {z: 11, symbol: 'Na', name: 'Sodium', mass: '22.99', en: '0.93', config: '[Ne]\\,3s^1', period: 3, group: 1},
  {z: 12, symbol: 'Mg', name: 'Magnesium', mass: '24.31', en: '1.31', config: '[Ne]\\,3s^2', period: 3, group: 2},
  {z: 13, symbol: 'Al', name: 'Aluminium', mass: '26.98', en: '1.61', config: '[Ne]\\,3s^2 3p^1', period: 3, group: 13},
  {z: 14, symbol: 'Si', name: 'Silicon', mass: '28.09', en: '1.90', config: '[Ne]\\,3s^2 3p^2', period: 3, group: 14},
  {z: 15, symbol: 'P', name: 'Phosphorus', mass: '30.97', en: '2.19', config: '[Ne]\\,3s^2 3p^3', period: 3, group: 15},
  {z: 16, symbol: 'S', name: 'Sulfur', mass: '32.06', en: '2.58', config: '[Ne]\\,3s^2 3p^4', period: 3, group: 16},
  {z: 17, symbol: 'Cl', name: 'Chlorine', mass: '35.45', en: '3.16', config: '[Ne]\\,3s^2 3p^5', period: 3, group: 17},
  {z: 18, symbol: 'Ar', name: 'Argon', mass: '39.95', en: '—', config: '[Ne]\\,3s^2 3p^6', period: 3, group: 18},
  {z: 19, symbol: 'K', name: 'Potassium', mass: '39.10', en: '0.82', config: '[Ar]\\,4s^1', period: 4, group: 1},
  {z: 20, symbol: 'Ca', name: 'Calcium', mass: '40.08', en: '1.00', config: '[Ar]\\,4s^2', period: 4, group: 2},
  {z: 21, symbol: 'Sc', name: 'Scandium', mass: '44.96', en: '1.36', config: '[Ar]\\,3d^1 4s^2', period: 4, group: 3},
  {z: 22, symbol: 'Ti', name: 'Titanium', mass: '47.87', en: '1.54', config: '[Ar]\\,3d^2 4s^2', period: 4, group: 4},
  {z: 23, symbol: 'V', name: 'Vanadium', mass: '50.94', en: '1.63', config: '[Ar]\\,3d^3 4s^2', period: 4, group: 5},
  {z: 24, symbol: 'Cr', name: 'Chromium', mass: '52.00', en: '1.66', config: '[Ar]\\,3d^5 4s^1', period: 4, group: 6},
  {z: 25, symbol: 'Mn', name: 'Manganese', mass: '54.94', en: '1.55', config: '[Ar]\\,3d^5 4s^2', period: 4, group: 7},
  {z: 26, symbol: 'Fe', name: 'Iron', mass: '55.85', en: '1.83', config: '[Ar]\\,3d^6 4s^2', period: 4, group: 8},
  {z: 27, symbol: 'Co', name: 'Cobalt', mass: '58.93', en: '1.88', config: '[Ar]\\,3d^7 4s^2', period: 4, group: 9},
  {z: 28, symbol: 'Ni', name: 'Nickel', mass: '58.69', en: '1.91', config: '[Ar]\\,3d^8 4s^2', period: 4, group: 10},
  {z: 29, symbol: 'Cu', name: 'Copper', mass: '63.55', en: '1.90', config: '[Ar]\\,3d^{10} 4s^1', period: 4, group: 11},
  {z: 30, symbol: 'Zn', name: 'Zinc', mass: '65.38', en: '1.65', config: '[Ar]\\,3d^{10} 4s^2', period: 4, group: 12},
  {z: 31, symbol: 'Ga', name: 'Gallium', mass: '69.72', en: '1.81', config: '[Ar]\\,3d^{10} 4s^2 4p^1', period: 4, group: 13},
  {z: 32, symbol: 'Ge', name: 'Germanium', mass: '72.63', en: '2.01', config: '[Ar]\\,3d^{10} 4s^2 4p^2', period: 4, group: 14},
  {z: 33, symbol: 'As', name: 'Arsenic', mass: '74.92', en: '2.18', config: '[Ar]\\,3d^{10} 4s^2 4p^3', period: 4, group: 15},
  {z: 34, symbol: 'Se', name: 'Selenium', mass: '78.97', en: '2.55', config: '[Ar]\\,3d^{10} 4s^2 4p^4', period: 4, group: 16},
  {z: 35, symbol: 'Br', name: 'Bromine', mass: '79.90', en: '2.96', config: '[Ar]\\,3d^{10} 4s^2 4p^5', period: 4, group: 17},
  {z: 36, symbol: 'Kr', name: 'Krypton', mass: '83.80', en: '3.00', config: '[Ar]\\,3d^{10} 4s^2 4p^6', period: 4, group: 18},
  {z: 37, symbol: 'Rb', name: 'Rubidium', mass: '85.47', en: '0.82', config: '[Kr]\\,5s^1', period: 5, group: 1},
  {z: 38, symbol: 'Sr', name: 'Strontium', mass: '87.62', en: '0.95', config: '[Kr]\\,5s^2', period: 5, group: 2},
  {z: 47, symbol: 'Ag', name: 'Silver', mass: '107.87', en: '1.93', config: '[Kr]\\,4d^{10} 5s^1', period: 5, group: 11},
  {z: 53, symbol: 'I', name: 'Iodine', mass: '126.90', en: '2.66', config: '[Kr]\\,4d^{10} 5s^2 5p^5', period: 5, group: 17},
  {z: 54, symbol: 'Xe', name: 'Xenon', mass: '131.29', en: '2.60', config: '[Kr]\\,4d^{10} 5s^2 5p^6', period: 5, group: 18},
  {z: 55, symbol: 'Cs', name: 'Caesium', mass: '132.91', en: '0.79', config: '[Xe]\\,6s^1', period: 6, group: 1},
  {z: 56, symbol: 'Ba', name: 'Barium', mass: '137.33', en: '0.89', config: '[Xe]\\,6s^2', period: 6, group: 2},
  {z: 79, symbol: 'Au', name: 'Gold', mass: '196.97', en: '2.54', config: '[Xe]\\,4f^{14} 5d^{10} 6s^1', period: 6, group: 11},
  {z: 82, symbol: 'Pb', name: 'Lead', mass: '207.2', en: '2.33', config: '[Xe]\\,4f^{14} 5d^{10} 6s^2 6p^2', period: 6, group: 14},
];

export const GenChemPeriodicTable: React.FC<GenChemPeriodicTableProps> = ({
  mode = 'compact',
  highlightElements = [
    {z: 11, badge: 'IA'},
    {z: 17, badge: 'VIIA'},
  ],
  zoomAtomicNumber = 11,
  trendOverlay = 'electronegativity',
  delayFrames = 0,
  width = 1080,
  height = 600,
  ariaLabel = 'Periodic table element and trend explorer',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();

  const localFrame = Math.max(0, frame - delayFrames);
  const zoomScale = (reducedMotion ? 1 : spring({
    frame: localFrame,
    fps,
    config: {damping: 16, stiffness: 130},
  }));

  const maxPeriod = mode === 'compact' ? 4 : 6;
  const visibleElements = ELEMENTS.filter((e) => e.period <= maxPeriod);
  const highlightMap = new Map(highlightElements.map((h) => [h.z, h]));
  const zoomed = ELEMENTS.find((e) => e.z === zoomAtomicNumber) ?? ELEMENTS[10];

  const tableLeft = 64;
  const tableTop = 94;
  const cellW = 51;
  const cellH = mode === 'compact' ? 58 : 48;
  const cellGap = 3;

  const zoomBoxX = tableLeft + 2 * (cellW + cellGap) + 12;
  const zoomBoxY = tableTop + 4;
  const zoomBoxW = 460;
  const zoomBoxH = 116;

  const trendText =
    trendOverlay === 'electronegativity'
      ? {row: 'Độ âm điện χ tăng →', col: '← χ giảm'}
      : trendOverlay === 'radius'
        ? {row: 'Bán kính R giảm →', col: '↓ R tăng'}
        : trendOverlay === 'metallic'
          ? {row: 'Tính kim loại giảm →', col: '↓ Kim loại tăng'}
          : null;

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
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {/* Trend arrows along period & group */}
      {trendText && (
        <g>
          <line
            x1={tableLeft + 24}
            y1={tableTop - 42}
            x2={tableLeft + 18 * (cellW + cellGap) - 24}
            y2={tableTop - 42}
            stroke={theme.colors.accent}
            strokeWidth={2.5}
          />
          <polygon
            points={`${tableLeft + 18 * (cellW + cellGap) - 16},${tableTop - 42} ${tableLeft + 18 * (cellW + cellGap) - 28},${tableTop - 48} ${tableLeft + 18 * (cellW + cellGap) - 28},${tableTop - 36}`}
            fill={theme.colors.accent}
          />
          <text
            x={tableLeft + 9 * (cellW + cellGap)}
            y={tableTop - 52}
            textAnchor="middle"
            fill={theme.colors.accent}
            fontSize={16}
            fontWeight={600}
            fontFamily={theme.typography.fontFamily}
          >
            {trendText.row}
          </text>

          <line
            x1={tableLeft - 24}
            y1={tableTop + 12}
            x2={tableLeft - 24}
            y2={tableTop + maxPeriod * (cellH + cellGap) - 10}
            stroke={theme.colors.warning}
            strokeWidth={2.5}
          />
          <polygon
            points={`${tableLeft - 24},${tableTop + maxPeriod * (cellH + cellGap)} ${tableLeft - 30},${tableTop + maxPeriod * (cellH + cellGap) - 12} ${tableLeft - 18},${tableTop + maxPeriod * (cellH + cellGap) - 12}`}
            fill={theme.colors.warning}
          />
        </g>
      )}

      {/* Element cells */}
      {visibleElements.map((el) => {
        const cx = tableLeft + (el.group - 1) * (cellW + cellGap);
        const cy = tableTop + (el.period - 1) * (cellH + cellGap);
        const hl = highlightMap.get(el.z);
        const isZoomed = el.z === zoomed.z;
        const fillCol = hl
          ? hl.color ?? theme.colors.accentSoft
          : isZoomed
            ? theme.colors.accentSoft
            : theme.colors.surfaceElevated;
        const strokeCol = isZoomed
          ? theme.colors.warning
          : hl
            ? hl.color ?? theme.colors.accent
            : theme.colors.borderSubtle;

        return (
          <g key={`el-${el.z}`}>
            <rect
              x={cx}
              y={cy}
              width={cellW}
              height={cellH}
              rx={6}
              fill={fillCol}
              stroke={strokeCol}
              strokeWidth={isZoomed || hl ? 2.4 : 1.2}
            />
            <text
              x={cx + 5}
              y={cy + 14}
              fontSize={12}
              fontWeight={600}
              fill={theme.colors.textMuted}
              fontFamily={theme.typography.fontFamily}
            >
              {el.z}
            </text>
            <text
              x={cx + cellW / 2}
              y={cy + cellH * 0.62}
              textAnchor="middle"
              fontSize={18}
              fontWeight={700}
              fill={theme.colors.textPrimary}
              fontFamily={theme.typography.fontFamily}
            >
              {el.symbol}
            </text>
            {hl?.badge && (
              <text
                x={cx + cellW - 4}
                y={cy + 13}
                textAnchor="end"
                fontSize={12}
                fontWeight={700}
                fill={theme.colors.warning}
                fontFamily={theme.typography.fontFamily}
              >
                {hl.badge}
              </text>
            )}
          </g>
        );
      })}

      {/* Zoomed Element Detail Card in d-block empty upper space */}
      <g
        transform={`translate(${zoomBoxX + zoomBoxW / 2}, ${zoomBoxY + zoomBoxH / 2}) scale(${zoomScale.toFixed(3)}) translate(${-zoomBoxW / 2}, ${-zoomBoxH / 2})`}
      >
        <rect
          x={0}
          y={0}
          width={zoomBoxW}
          height={zoomBoxH}
          rx={14}
          fill={theme.colors.surfaceOverlay}
          stroke={theme.colors.warning}
          strokeWidth={2.2}
        />
        <rect
          x={14}
          y={14}
          width={88}
          height={88}
          rx={10}
          fill={theme.colors.accentSoft}
          stroke={theme.colors.accent}
          strokeWidth={2}
        />
        <text
          x={22}
          y={33}
          fontSize={14}
          fontWeight={700}
          fill={theme.colors.accent}
          fontFamily={theme.typography.fontFamily}
        >
          Z = {zoomed.z}
        </text>
        <text
          x={58}
          y={74}
          textAnchor="middle"
          fontSize={34}
          fontWeight={800}
          fill={theme.colors.textPrimary}
          fontFamily={theme.typography.fontFamily}
        >
          {zoomed.symbol}
        </text>
        <text
          x={58}
          y={94}
          textAnchor="middle"
          fontSize={12}
          fill={theme.colors.textMuted}
          fontFamily={theme.typography.fontFamily}
        >
          M = {zoomed.mass}
        </text>

        <text
          x={122}
          y={36}
          fontSize={20}
          fontWeight={700}
          fill={theme.colors.textPrimary}
          fontFamily={theme.typography.fontFamily}
        >
          {zoomed.name} (Chu kỳ {zoomed.period}, Nhóm {zoomed.group})
        </text>
        <SvgLatex
          latex={`\\text{Cấu hình: } ${zoomed.config}`}
          x={260}
          y={64}
          fontSize={19}
          color={theme.colors.accent}
        />
        <SvgLatex
          latex={`\\chi_{\\text{Pauling}} = ${zoomed.en}`}
          x={260}
          y={94}
          fontSize={18}
          color={theme.colors.warning}
        />
      </g>
    </svg>
  );
};
