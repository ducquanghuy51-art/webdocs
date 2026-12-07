var e=`import React from 'react';\r
import {spring} from 'remotion';\r
import {SvgLatex, useSafeFrame, useSafeVideoConfig, useVideoTheme} from '@lib/core';\r
\r
export interface PeriodicHighlightEntry {\r
  z: number;\r
  color?: string;\r
  badge?: string;\r
}\r
\r
export interface PeriodicTableHighlightProps {\r
  mode?: 'compact' | 'full';\r
  highlightElements?: PeriodicHighlightEntry[];\r
  zoomAtomicNumber?: number;\r
  trendOverlay?: 'radius' | 'electronegativity' | 'metallic' | 'none';\r
  delayFrames?: number;\r
  width?: number;\r
  height?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
interface ElementRecord {\r
  z: number;\r
  symbol: string;\r
  name: string;\r
  mass: string;\r
  en: string;\r
  config: string;\r
  period: number;\r
  group: number;\r
}\r
\r
// Deterministic periodic dataset covering Periods 1-4 fully + key representative elements in 5-7\r
const ELEMENTS: ElementRecord[] = [\r
  {z: 1, symbol: 'H', name: 'Hydrogen', mass: '1.008', en: '2.20', config: '1s^1', period: 1, group: 1},\r
  {z: 2, symbol: 'He', name: 'Helium', mass: '4.003', en: '—', config: '1s^2', period: 1, group: 18},\r
  {z: 3, symbol: 'Li', name: 'Lithium', mass: '6.94', en: '0.98', config: '[He]\\\\,2s^1', period: 2, group: 1},\r
  {z: 4, symbol: 'Be', name: 'Beryllium', mass: '9.01', en: '1.57', config: '[He]\\\\,2s^2', period: 2, group: 2},\r
  {z: 5, symbol: 'B', name: 'Boron', mass: '10.81', en: '2.04', config: '[He]\\\\,2s^2 2p^1', period: 2, group: 13},\r
  {z: 6, symbol: 'C', name: 'Carbon', mass: '12.01', en: '2.55', config: '[He]\\\\,2s^2 2p^2', period: 2, group: 14},\r
  {z: 7, symbol: 'N', name: 'Nitrogen', mass: '14.01', en: '3.04', config: '[He]\\\\,2s^2 2p^3', period: 2, group: 15},\r
  {z: 8, symbol: 'O', name: 'Oxygen', mass: '16.00', en: '3.44', config: '[He]\\\\,2s^2 2p^4', period: 2, group: 16},\r
  {z: 9, symbol: 'F', name: 'Fluorine', mass: '19.00', en: '3.98', config: '[He]\\\\,2s^2 2p^5', period: 2, group: 17},\r
  {z: 10, symbol: 'Ne', name: 'Neon', mass: '20.18', en: '—', config: '[He]\\\\,2s^2 2p^6', period: 2, group: 18},\r
  {z: 11, symbol: 'Na', name: 'Sodium', mass: '22.99', en: '0.93', config: '[Ne]\\\\,3s^1', period: 3, group: 1},\r
  {z: 12, symbol: 'Mg', name: 'Magnesium', mass: '24.31', en: '1.31', config: '[Ne]\\\\,3s^2', period: 3, group: 2},\r
  {z: 13, symbol: 'Al', name: 'Aluminium', mass: '26.98', en: '1.61', config: '[Ne]\\\\,3s^2 3p^1', period: 3, group: 13},\r
  {z: 14, symbol: 'Si', name: 'Silicon', mass: '28.09', en: '1.90', config: '[Ne]\\\\,3s^2 3p^2', period: 3, group: 14},\r
  {z: 15, symbol: 'P', name: 'Phosphorus', mass: '30.97', en: '2.19', config: '[Ne]\\\\,3s^2 3p^3', period: 3, group: 15},\r
  {z: 16, symbol: 'S', name: 'Sulfur', mass: '32.06', en: '2.58', config: '[Ne]\\\\,3s^2 3p^4', period: 3, group: 16},\r
  {z: 17, symbol: 'Cl', name: 'Chlorine', mass: '35.45', en: '3.16', config: '[Ne]\\\\,3s^2 3p^5', period: 3, group: 17},\r
  {z: 18, symbol: 'Ar', name: 'Argon', mass: '39.95', en: '—', config: '[Ne]\\\\,3s^2 3p^6', period: 3, group: 18},\r
  {z: 19, symbol: 'K', name: 'Potassium', mass: '39.10', en: '0.82', config: '[Ar]\\\\,4s^1', period: 4, group: 1},\r
  {z: 20, symbol: 'Ca', name: 'Calcium', mass: '40.08', en: '1.00', config: '[Ar]\\\\,4s^2', period: 4, group: 2},\r
  {z: 21, symbol: 'Sc', name: 'Scandium', mass: '44.96', en: '1.36', config: '[Ar]\\\\,3d^1 4s^2', period: 4, group: 3},\r
  {z: 22, symbol: 'Ti', name: 'Titanium', mass: '47.87', en: '1.54', config: '[Ar]\\\\,3d^2 4s^2', period: 4, group: 4},\r
  {z: 23, symbol: 'V', name: 'Vanadium', mass: '50.94', en: '1.63', config: '[Ar]\\\\,3d^3 4s^2', period: 4, group: 5},\r
  {z: 24, symbol: 'Cr', name: 'Chromium', mass: '52.00', en: '1.66', config: '[Ar]\\\\,3d^5 4s^1', period: 4, group: 6},\r
  {z: 25, symbol: 'Mn', name: 'Manganese', mass: '54.94', en: '1.55', config: '[Ar]\\\\,3d^5 4s^2', period: 4, group: 7},\r
  {z: 26, symbol: 'Fe', name: 'Iron', mass: '55.85', en: '1.83', config: '[Ar]\\\\,3d^6 4s^2', period: 4, group: 8},\r
  {z: 27, symbol: 'Co', name: 'Cobalt', mass: '58.93', en: '1.88', config: '[Ar]\\\\,3d^7 4s^2', period: 4, group: 9},\r
  {z: 28, symbol: 'Ni', name: 'Nickel', mass: '58.69', en: '1.91', config: '[Ar]\\\\,3d^8 4s^2', period: 4, group: 10},\r
  {z: 29, symbol: 'Cu', name: 'Copper', mass: '63.55', en: '1.90', config: '[Ar]\\\\,3d^{10} 4s^1', period: 4, group: 11},\r
  {z: 30, symbol: 'Zn', name: 'Zinc', mass: '65.38', en: '1.65', config: '[Ar]\\\\,3d^{10} 4s^2', period: 4, group: 12},\r
  {z: 31, symbol: 'Ga', name: 'Gallium', mass: '69.72', en: '1.81', config: '[Ar]\\\\,3d^{10} 4s^2 4p^1', period: 4, group: 13},\r
  {z: 32, symbol: 'Ge', name: 'Germanium', mass: '72.63', en: '2.01', config: '[Ar]\\\\,3d^{10} 4s^2 4p^2', period: 4, group: 14},\r
  {z: 33, symbol: 'As', name: 'Arsenic', mass: '74.92', en: '2.18', config: '[Ar]\\\\,3d^{10} 4s^2 4p^3', period: 4, group: 15},\r
  {z: 34, symbol: 'Se', name: 'Selenium', mass: '78.97', en: '2.55', config: '[Ar]\\\\,3d^{10} 4s^2 4p^4', period: 4, group: 16},\r
  {z: 35, symbol: 'Br', name: 'Bromine', mass: '79.90', en: '2.96', config: '[Ar]\\\\,3d^{10} 4s^2 4p^5', period: 4, group: 17},\r
  {z: 36, symbol: 'Kr', name: 'Krypton', mass: '83.80', en: '3.00', config: '[Ar]\\\\,3d^{10} 4s^2 4p^6', period: 4, group: 18},\r
  {z: 37, symbol: 'Rb', name: 'Rubidium', mass: '85.47', en: '0.82', config: '[Kr]\\\\,5s^1', period: 5, group: 1},\r
  {z: 38, symbol: 'Sr', name: 'Strontium', mass: '87.62', en: '0.95', config: '[Kr]\\\\,5s^2', period: 5, group: 2},\r
  {z: 47, symbol: 'Ag', name: 'Silver', mass: '107.87', en: '1.93', config: '[Kr]\\\\,4d^{10} 5s^1', period: 5, group: 11},\r
  {z: 53, symbol: 'I', name: 'Iodine', mass: '126.90', en: '2.66', config: '[Kr]\\\\,4d^{10} 5s^2 5p^5', period: 5, group: 17},\r
  {z: 54, symbol: 'Xe', name: 'Xenon', mass: '131.29', en: '2.60', config: '[Kr]\\\\,4d^{10} 5s^2 5p^6', period: 5, group: 18},\r
  {z: 55, symbol: 'Cs', name: 'Caesium', mass: '132.91', en: '0.79', config: '[Xe]\\\\,6s^1', period: 6, group: 1},\r
  {z: 56, symbol: 'Ba', name: 'Barium', mass: '137.33', en: '0.89', config: '[Xe]\\\\,6s^2', period: 6, group: 2},\r
  {z: 79, symbol: 'Au', name: 'Gold', mass: '196.97', en: '2.54', config: '[Xe]\\\\,4f^{14} 5d^{10} 6s^1', period: 6, group: 11},\r
  {z: 82, symbol: 'Pb', name: 'Lead', mass: '207.2', en: '2.33', config: '[Xe]\\\\,4f^{14} 5d^{10} 6s^2 6p^2', period: 6, group: 14},\r
];\r
\r
export const PeriodicTableHighlight: React.FC<PeriodicTableHighlightProps> = ({\r
  mode = 'compact',\r
  highlightElements = [\r
    {z: 11, badge: 'IA'},\r
    {z: 17, badge: 'VIIA'},\r
  ],\r
  zoomAtomicNumber = 11,\r
  trendOverlay = 'electronegativity',\r
  delayFrames = 0,\r
  width = 1080,\r
  height = 600,\r
  ariaLabel = 'Periodic table element and trend explorer',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const {fps} = useSafeVideoConfig();\r
\r
  const localFrame = Math.max(0, frame - delayFrames);\r
  const zoomScale = spring({\r
    frame: localFrame,\r
    fps,\r
    config: {damping: 16, stiffness: 130},\r
  });\r
\r
  const maxPeriod = mode === 'compact' ? 4 : 6;\r
  const visibleElements = ELEMENTS.filter((e) => e.period <= maxPeriod);\r
  const highlightMap = new Map(highlightElements.map((h) => [h.z, h]));\r
  const zoomed = ELEMENTS.find((e) => e.z === zoomAtomicNumber) ?? ELEMENTS[10];\r
\r
  const tableLeft = 64;\r
  const tableTop = 94;\r
  const cellW = 51;\r
  const cellH = mode === 'compact' ? 58 : 48;\r
  const cellGap = 3;\r
\r
  const zoomBoxX = tableLeft + 2 * (cellW + cellGap) + 12;\r
  const zoomBoxY = tableTop + 4;\r
  const zoomBoxW = 460;\r
  const zoomBoxH = 116;\r
\r
  const trendText =\r
    trendOverlay === 'electronegativity'\r
      ? {row: 'Độ âm điện χ tăng →', col: '← χ giảm'}\r
      : trendOverlay === 'radius'\r
        ? {row: 'Bán kính R giảm →', col: '↓ R tăng'}\r
        : trendOverlay === 'metallic'\r
          ? {row: 'Tính kim loại giảm →', col: '↓ Kim loại tăng'}\r
          : null;\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={height}\r
      viewBox={\`0 0 \${width} \${height}\`}\r
      aria-label={ariaLabel}\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      {/* Trend arrows along period & group */}\r
      {trendText && (\r
        <g>\r
          <line\r
            x1={tableLeft + 24}\r
            y1={tableTop - 42}\r
            x2={tableLeft + 18 * (cellW + cellGap) - 24}\r
            y2={tableTop - 42}\r
            stroke={theme.colors.accent}\r
            strokeWidth={2.5}\r
          />\r
          <polygon\r
            points={\`\${tableLeft + 18 * (cellW + cellGap) - 16},\${tableTop - 42} \${tableLeft + 18 * (cellW + cellGap) - 28},\${tableTop - 48} \${tableLeft + 18 * (cellW + cellGap) - 28},\${tableTop - 36}\`}\r
            fill={theme.colors.accent}\r
          />\r
          <text\r
            x={tableLeft + 9 * (cellW + cellGap)}\r
            y={tableTop - 52}\r
            textAnchor="middle"\r
            fill={theme.colors.accent}\r
            fontSize={16}\r
            fontWeight={600}\r
            fontFamily={theme.typography.fontFamily}\r
          >\r
            {trendText.row}\r
          </text>\r
\r
          <line\r
            x1={tableLeft - 24}\r
            y1={tableTop + 12}\r
            x2={tableLeft - 24}\r
            y2={tableTop + maxPeriod * (cellH + cellGap) - 10}\r
            stroke={theme.colors.warning}\r
            strokeWidth={2.5}\r
          />\r
          <polygon\r
            points={\`\${tableLeft - 24},\${tableTop + maxPeriod * (cellH + cellGap)} \${tableLeft - 30},\${tableTop + maxPeriod * (cellH + cellGap) - 12} \${tableLeft - 18},\${tableTop + maxPeriod * (cellH + cellGap) - 12}\`}\r
            fill={theme.colors.warning}\r
          />\r
        </g>\r
      )}\r
\r
      {/* Element cells */}\r
      {visibleElements.map((el) => {\r
        const cx = tableLeft + (el.group - 1) * (cellW + cellGap);\r
        const cy = tableTop + (el.period - 1) * (cellH + cellGap);\r
        const hl = highlightMap.get(el.z);\r
        const isZoomed = el.z === zoomed.z;\r
        const fillCol = hl\r
          ? hl.color ?? theme.colors.accentSoft\r
          : isZoomed\r
            ? theme.colors.accentSoft\r
            : theme.colors.surfaceElevated;\r
        const strokeCol = isZoomed\r
          ? theme.colors.warning\r
          : hl\r
            ? hl.color ?? theme.colors.accent\r
            : theme.colors.borderSubtle;\r
\r
        return (\r
          <g key={\`el-\${el.z}\`}>\r
            <rect\r
              x={cx}\r
              y={cy}\r
              width={cellW}\r
              height={cellH}\r
              rx={6}\r
              fill={fillCol}\r
              stroke={strokeCol}\r
              strokeWidth={isZoomed || hl ? 2.4 : 1.2}\r
            />\r
            <text\r
              x={cx + 5}\r
              y={cy + 14}\r
              fontSize={11}\r
              fontWeight={600}\r
              fill={theme.colors.textMuted}\r
              fontFamily={theme.typography.fontFamily}\r
            >\r
              {el.z}\r
            </text>\r
            <text\r
              x={cx + cellW / 2}\r
              y={cy + cellH * 0.62}\r
              textAnchor="middle"\r
              fontSize={18}\r
              fontWeight={700}\r
              fill={theme.colors.textPrimary}\r
              fontFamily={theme.typography.fontFamily}\r
            >\r
              {el.symbol}\r
            </text>\r
            {hl?.badge && (\r
              <text\r
                x={cx + cellW - 4}\r
                y={cy + 13}\r
                textAnchor="end"\r
                fontSize={10}\r
                fontWeight={700}\r
                fill={theme.colors.warning}\r
                fontFamily={theme.typography.fontFamily}\r
              >\r
                {hl.badge}\r
              </text>\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Zoomed Element Detail Card in d-block empty upper space */}\r
      <g\r
        transform={\`translate(\${zoomBoxX + zoomBoxW / 2}, \${zoomBoxY + zoomBoxH / 2}) scale(\${zoomScale.toFixed(3)}) translate(\${-zoomBoxW / 2}, \${-zoomBoxH / 2})\`}\r
      >\r
        <rect\r
          x={0}\r
          y={0}\r
          width={zoomBoxW}\r
          height={zoomBoxH}\r
          rx={14}\r
          fill={theme.colors.surfaceOverlay}\r
          stroke={theme.colors.warning}\r
          strokeWidth={2.2}\r
        />\r
        <rect\r
          x={14}\r
          y={14}\r
          width={88}\r
          height={88}\r
          rx={10}\r
          fill={theme.colors.accentSoft}\r
          stroke={theme.colors.accent}\r
          strokeWidth={2}\r
        />\r
        <text\r
          x={22}\r
          y={33}\r
          fontSize={14}\r
          fontWeight={700}\r
          fill={theme.colors.accent}\r
          fontFamily={theme.typography.fontFamily}\r
        >\r
          Z = {zoomed.z}\r
        </text>\r
        <text\r
          x={58}\r
          y={74}\r
          textAnchor="middle"\r
          fontSize={34}\r
          fontWeight={800}\r
          fill={theme.colors.textPrimary}\r
          fontFamily={theme.typography.fontFamily}\r
        >\r
          {zoomed.symbol}\r
        </text>\r
        <text\r
          x={58}\r
          y={94}\r
          textAnchor="middle"\r
          fontSize={12}\r
          fill={theme.colors.textMuted}\r
          fontFamily={theme.typography.fontFamily}\r
        >\r
          M = {zoomed.mass}\r
        </text>\r
\r
        <text\r
          x={122}\r
          y={36}\r
          fontSize={20}\r
          fontWeight={700}\r
          fill={theme.colors.textPrimary}\r
          fontFamily={theme.typography.fontFamily}\r
        >\r
          {zoomed.name} (Chu kỳ {zoomed.period}, Nhóm {zoomed.group})\r
        </text>\r
        <SvgLatex\r
          latex={\`\\\\text{Cấu hình: } \${zoomed.config}\`}\r
          x={260}\r
          y={64}\r
          fontSize={19}\r
          color={theme.colors.accent}\r
        />\r
        <SvgLatex\r
          latex={\`\\\\chi_{\\\\text{Pauling}} = \${zoomed.en}\`}\r
          x={260}\r
          y={94}\r
          fontSize={18}\r
          color={theme.colors.warning}\r
        />\r
      </g>\r
    </svg>\r
  );\r
};\r
`;export{e as default};