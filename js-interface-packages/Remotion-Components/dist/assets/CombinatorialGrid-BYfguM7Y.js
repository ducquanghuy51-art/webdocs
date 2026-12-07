var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {\r
  computePolylineLength,\r
  MotionTimingProps,\r
  Point2D,\r
  SvgLatex,\r
  useSafeFrame,\r
  useVideoTheme,\r
} from '@lib/core';\r
\r
export interface GridCellHighlight {\r
  row: number;\r
  col: number;\r
  color?: string;\r
  label?: string;\r
  delayFrames?: number;\r
}\r
\r
export interface GridLatticePath extends MotionTimingProps {\r
  id?: string;\r
  /** Lattice vertex coordinates [col, row] in [0..cols] x [0..rows] */\r
  points: Array<[number, number]>;\r
  color?: string;\r
  strokeWidth?: number;\r
  dashed?: boolean;\r
  showVertices?: boolean;\r
  showArrow?: boolean;\r
  label?: string;\r
}\r
\r
export interface CombinatorialGridProps extends MotionTimingProps {\r
  rows: number;\r
  cols: number;\r
  origin?: 'bottom-left' | 'top-left';\r
  checkerboard?: boolean;\r
  highlightedCells?: GridCellHighlight[];\r
  paths?: GridLatticePath[];\r
  showCoordinates?: boolean;\r
  cellSize?: number;\r
  width?: number;\r
  height?: number;\r
  staggerFrames?: number;\r
  ariaLabel?: string;\r
  style?: React.CSSProperties;\r
}\r
\r
export const CombinatorialGrid: React.FC<CombinatorialGridProps> = ({\r
  rows,\r
  cols,\r
  origin = 'bottom-left',\r
  checkerboard = false,\r
  highlightedCells = [],\r
  paths = [],\r
  showCoordinates = true,\r
  cellSize,\r
  width = 860,\r
  height = 640,\r
  delayFrames = 0,\r
  durationFrames = 26,\r
  staggerFrames = 10,\r
  ariaLabel = 'Combinatorial lattice grid',\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
\r
  const safeRows = Math.max(1, Math.round(rows));\r
  const safeCols = Math.max(1, Math.round(cols));\r
\r
  const padLeft = showCoordinates ? 76 : 40;\r
  const padRight = 40;\r
  const padTop = 40;\r
  const padBottom = showCoordinates ? 72 : 40;\r
\r
  const availW = Math.max(100, width - padLeft - padRight);\r
  const availH = Math.max(100, height - padTop - padBottom);\r
  const resolvedCell = cellSize ?? Math.min(availW / safeCols, availH / safeRows);\r
\r
  const gridW = resolvedCell * safeCols;\r
  const gridH = resolvedCell * safeRows;\r
  const startX = padLeft + (availW - gridW) / 2;\r
  const startY = padTop + (availH - gridH) / 2;\r
\r
  const localFrame = frame - delayFrames;\r
  const baseProgress =\r
    durationFrames > 0\r
      ? interpolate(localFrame, [0, durationFrames], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        })\r
      : localFrame >= 0\r
        ? 1\r
        : 0;\r
\r
  const vertexToSvg = (colCoord: number, rowCoord: number): Point2D => ({\r
    x: startX + colCoord * resolvedCell,\r
    y:\r
      origin === 'bottom-left'\r
        ? startY + gridH - rowCoord * resolvedCell\r
        : startY + rowCoord * resolvedCell,\r
  });\r
\r
  const cellTopLeftSvg = (row: number, col: number): Point2D => ({\r
    x: startX + col * resolvedCell,\r
    y:\r
      origin === 'bottom-left'\r
        ? startY + gridH - (row + 1) * resolvedCell\r
        : startY + row * resolvedCell,\r
  });\r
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
      {/* Checkerboard or base cells */}\r
      <g opacity={baseProgress}>\r
        {Array.from({length: safeRows}).map((_, r) =>\r
          Array.from({length: safeCols}).map((__, c) => {\r
            const tl = cellTopLeftSvg(r, c);\r
            const isDarkCell = checkerboard && (r + c) % 2 === 1;\r
            return (\r
              <rect\r
                key={\`cell-\${r}-\${c}\`}\r
                x={tl.x}\r
                y={tl.y}\r
                width={resolvedCell}\r
                height={resolvedCell}\r
                fill={isDarkCell ? theme.colors.surfaceElevated : theme.colors.surface}\r
                fillOpacity={isDarkCell ? 0.9 : 0.45}\r
              />\r
            );\r
          })\r
        )}\r
      </g>\r
\r
      {/* Highlighted cells */}\r
      {highlightedCells.map((hc, idx) => {\r
        if (hc.row < 0 || hc.row >= safeRows || hc.col < 0 || hc.col >= safeCols) {\r
          return null;\r
        }\r
        const cellDelay = hc.delayFrames ?? durationFrames * 0.4 + idx * staggerFrames;\r
        const op = interpolate(localFrame - cellDelay, [0, 14], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
        if (op <= 0.01) {\r
          return null;\r
        }\r
        const tl = cellTopLeftSvg(hc.row, hc.col);\r
        const fillCol = hc.color ?? theme.colors.accent;\r
        return (\r
          <g key={\`hc-\${hc.row}-\${hc.col}-\${idx}\`} opacity={op}>\r
            <rect\r
              x={tl.x + 2}\r
              y={tl.y + 2}\r
              width={Math.max(2, resolvedCell - 4)}\r
              height={Math.max(2, resolvedCell - 4)}\r
              rx={4}\r
              fill={fillCol}\r
              fillOpacity={0.34}\r
              stroke={fillCol}\r
              strokeWidth={2}\r
            />\r
            {hc.label && (\r
              <SvgLatex\r
                latex={hc.label}\r
                x={tl.x + resolvedCell / 2}\r
                y={tl.y + resolvedCell / 2}\r
                fontSize={Math.max(16, Math.min(26, resolvedCell * 0.42))}\r
                color={theme.colors.textPrimary}\r
                halo\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Grid borders */}\r
      <g opacity={baseProgress}>\r
        {Array.from({length: safeCols + 1}).map((_, c) => {\r
          const x = startX + c * resolvedCell;\r
          return (\r
            <line\r
              key={\`v-\${c}\`}\r
              x1={x}\r
              y1={startY}\r
              x2={x}\r
              y2={startY + gridH}\r
              stroke={theme.colors.border}\r
              strokeWidth={c === 0 || c === safeCols ? 2.4 : 1.4}\r
            />\r
          );\r
        })}\r
        {Array.from({length: safeRows + 1}).map((_, r) => {\r
          const y = startY + r * resolvedCell;\r
          return (\r
            <line\r
              key={\`h-\${r}\`}\r
              x1={startX}\r
              y1={y}\r
              x2={startX + gridW}\r
              y2={y}\r
              stroke={theme.colors.border}\r
              strokeWidth={r === 0 || r === safeRows ? 2.4 : 1.4}\r
            />\r
          );\r
        })}\r
      </g>\r
\r
      {/* Coordinate ticks */}\r
      {showCoordinates && (\r
        <g opacity={baseProgress}>\r
          {Array.from({length: safeCols + 1}).map((_, c) => {\r
            const p = vertexToSvg(c, 0);\r
            const labelY = origin === 'bottom-left' ? startY + gridH + 26 : startY - 24;\r
            return (\r
              <SvgLatex\r
                key={\`cx-\${c}\`}\r
                latex={String(c)}\r
                x={p.x}\r
                y={labelY}\r
                fontSize={20}\r
                color={theme.colors.textMuted}\r
              />\r
            );\r
          })}\r
          {Array.from({length: safeRows + 1}).map((_, r) => {\r
            const p = vertexToSvg(0, r);\r
            return (\r
              <SvgLatex\r
                key={\`cy-\${r}\`}\r
                latex={String(r)}\r
                x={startX - 24}\r
                y={p.y}\r
                fontSize={20}\r
                color={theme.colors.textMuted}\r
              />\r
            );\r
          })}\r
        </g>\r
      )}\r
\r
      {/* Lattice paths */}\r
      {paths.map((lp, pIdx) => {\r
        if (lp.points.length < 2) {\r
          return null;\r
        }\r
        const pathDelay = lp.delayFrames ?? durationFrames * 0.6 + pIdx * 24;\r
        const pathDur = lp.durationFrames ?? 36;\r
        const pProg =\r
          pathDur > 0\r
            ? interpolate(localFrame - pathDelay, [0, pathDur], [0, 1], {\r
                extrapolateLeft: 'clamp',\r
                extrapolateRight: 'clamp',\r
              })\r
            : localFrame >= pathDelay\r
              ? 1\r
              : 0;\r
\r
        if (pProg <= 0.01) {\r
          return null;\r
        }\r
\r
        const svgPts = lp.points.map(([colC, rowC]) => vertexToSvg(colC, rowC));\r
        const len = computePolylineLength(svgPts);\r
        const pathD = svgPts\r
          .map((pt, i) => \`\${i === 0 ? 'M' : 'L'} \${pt.x.toFixed(2)} \${pt.y.toFixed(2)}\`)\r
          .join(' ');\r
        const strokeCol = lp.color ?? (pIdx % 2 === 0 ? theme.colors.accent : theme.colors.warning);\r
        const last = svgPts[svgPts.length - 1];\r
        const prev = svgPts[svgPts.length - 2];\r
        const mid = svgPts[Math.floor(svgPts.length / 2)];\r
        const angle = Math.atan2(last.y - prev.y, last.x - prev.x);\r
        const headSize = 12;\r
\r
        return (\r
          <g key={lp.id ?? \`path-\${pIdx}\`}>\r
            <path\r
              d={pathD}\r
              fill="none"\r
              stroke={strokeCol}\r
              strokeWidth={lp.strokeWidth ?? 4.5}\r
              strokeLinecap="round"\r
              strokeLinejoin="round"\r
              strokeDasharray={lp.dashed ? '10 6' : len}\r
              strokeDashoffset={lp.dashed ? undefined : len * (1 - pProg)}\r
              opacity={lp.dashed ? pProg : 1}\r
            />\r
            {lp.showVertices !== false &&\r
              svgPts.map((pt, vIdx) => {\r
                const vThresh = vIdx / Math.max(1, svgPts.length - 1);\r
                if (pProg + 0.02 < vThresh) {\r
                  return null;\r
                }\r
                return <circle key={\`pv-\${vIdx}\`} cx={pt.x} cy={pt.y} r={5.5} fill={strokeCol} />;\r
              })}\r
            {lp.showArrow !== false && pProg > 0.94 && (\r
              <polygon\r
                points={\`\${last.x},\${last.y} \${last.x - headSize * Math.cos(angle - Math.PI / 6)},\${last.y - headSize * Math.sin(angle - Math.PI / 6)} \${last.x - headSize * Math.cos(angle + Math.PI / 6)},\${last.y - headSize * Math.sin(angle + Math.PI / 6)}\`}\r
                fill={strokeCol}\r
              />\r
            )}\r
            {lp.label && pProg > 0.5 && (\r
              <SvgLatex\r
                latex={lp.label}\r
                x={mid.x + 14}\r
                y={mid.y - 20}\r
                fontSize={21}\r
                color={strokeCol}\r
                opacity={pProg}\r
                halo\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};