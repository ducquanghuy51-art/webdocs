var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {measureLatexHeightPx, measureLatexWidthPx, SvgLatex, useSafeFrame, useSvgId, useVideoTheme} from '@lib/core';\r
\r
export type SignMark = '0' | 'double-bar' | '|' | 'none' | '';\r
export type SignIntervalValue = '+' | '-' | 'forbidden' | 'none';\r
\r
export interface SignTableRow {\r
  label: string;\r
  marks: SignMark[];\r
  signs: SignIntervalValue[];\r
}\r
\r
export interface SignTableProps {\r
  variableLabel?: string;\r
  xValues: string[];\r
  rows: SignTableRow[];\r
  highlightRow?: number;\r
  highlightSigns?: '+' | '-';\r
  width?: number;\r
  headerColWidth?: number;\r
  rowHeight?: number;\r
  colorSigns?: boolean;\r
  delayFrames?: number;\r
  /** Stagger interval between rows in frames. */\r
  staggerFrames?: number;\r
  /** @deprecated Use \`staggerFrames\` instead. */\r
  rowStaggerFrames?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
const resolveMarkAt = (marks: SignMark[], nodeIdx: number, nodeCount: number): SignMark => {\r
  if (marks.length === nodeCount) {\r
    return marks[nodeIdx] ?? 'none';\r
  }\r
  // Ergonomic shorthand: caller only provides marks for interior critical points (length = nodeCount - 2)\r
  if (marks.length === Math.max(0, nodeCount - 2)) {\r
    if (nodeIdx === 0 || nodeIdx === nodeCount - 1) {\r
      return 'none';\r
    }\r
    return marks[nodeIdx - 1] ?? 'none';\r
  }\r
  return marks[nodeIdx] ?? 'none';\r
};\r
\r
export const SignTable: React.FC<SignTableProps> = ({\r
  variableLabel = 'x',\r
  xValues,\r
  rows,\r
  highlightRow,\r
  highlightSigns,\r
  width = 980,\r
  headerColWidth = 170,\r
  rowHeight = 64,\r
  colorSigns = true,\r
  delayFrames = 0,\r
  staggerFrames,\r
  rowStaggerFrames = 14,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const hatchId = useSvgId('sign-forbidden');\r
  const resolvedStagger = staggerFrames ?? rowStaggerFrames;\r
\r
  const nodeCount = Math.max(1, xValues.length);\r
\r
  const computeHorizontalLayout = (scale: number) => {\r
    const fsMain = Math.round(24 * scale * 10) / 10;\r
    const fsLabel = Math.round(23 * scale * 10) / 10;\r
    const gap = Math.max(8, 12 * scale);\r
    const signWidth = Math.max(18, 24 * scale);\r
\r
    const maxLabelW = Math.max(\r
      measureLatexWidthPx(variableLabel, Math.round(25 * scale * 10) / 10, 'display'),\r
      ...rows.map((r) => measureLatexWidthPx(r.label, fsLabel, 'display'))\r
    );\r
    const effHeaderColW = Math.max(headerColWidth, Math.ceil(maxLabelW + 36));\r
    const availDataW = Math.max(160, width - effHeaderColW);\r
\r
    const xWidths = xValues.map((v) => measureLatexWidthPx(v, fsMain, 'display'));\r
    const halfWidths = xWidths.map((w) => Math.max(w / 2, 16));\r
    const minGaps: number[] = [];\r
    for (let i = 0; i < nodeCount - 1; i++) {\r
      minGaps.push(halfWidths[i] + gap + signWidth + gap + halfWidths[i + 1]);\r
    }\r
    const edgeMargin = Math.max(12, 16 * scale);\r
    const leftEdge = (halfWidths[0] ?? 16) + edgeMargin;\r
    const rightEdge = (halfWidths[nodeCount - 1] ?? 16) + edgeMargin;\r
    const reqWidth = leftEdge + minGaps.reduce((acc, v) => acc + v, 0) + rightEdge;\r
\r
    return {\r
      fsMain,\r
      fsLabel,\r
      effHeaderColW,\r
      availDataW,\r
      xWidths,\r
      minGaps,\r
      leftEdge,\r
      reqWidth,\r
    };\r
  };\r
\r
  let hLayout = computeHorizontalLayout(1);\r
  if (hLayout.reqWidth > hLayout.availDataW) {\r
    const targetScale = Math.max(0.76, hLayout.availDataW / hLayout.reqWidth);\r
    hLayout = computeHorizontalLayout(targetScale);\r
  }\r
\r
  const effHeaderColWidth = hLayout.effHeaderColW;\r
  const effectiveDataWidth = Math.max(hLayout.availDataW, Math.ceil(hLayout.reqWidth));\r
  const effectiveWidth = effHeaderColWidth + effectiveDataWidth;\r
\r
  const nodeXs = (() => {\r
    if (nodeCount <= 1) {\r
      return [effHeaderColWidth + effectiveDataWidth / 2];\r
    }\r
    const extra = Math.max(0, effectiveDataWidth - hLayout.reqWidth);\r
    const perGapExtra = extra / Math.max(1, nodeCount - 1);\r
    const xs: number[] = [effHeaderColWidth + hLayout.leftEdge];\r
    for (let i = 0; i < hLayout.minGaps.length; i++) {\r
      xs.push(xs[i] + hLayout.minGaps[i] + perGapExtra);\r
    }\r
    return xs;\r
  })();\r
\r
  // Vertical constraint solver: adapt row heights to tall \\displaystyle fractions\r
  const headerRowHeight = Math.max(\r
    rowHeight,\r
    Math.ceil(\r
      xValues.reduce(\r
        (m, v) => Math.max(m, measureLatexHeightPx(v, hLayout.fsMain, 'display')),\r
        measureLatexHeightPx(variableLabel, hLayout.fsMain, 'display')\r
      ) + 22\r
    )\r
  );\r
  const factorRowHeights = rows.map((r) =>\r
    Math.max(rowHeight, Math.ceil(measureLatexHeightPx(r.label, hLayout.fsLabel, 'display') + 22))\r
  );\r
  const rowTops: number[] = [headerRowHeight];\r
  for (let r = 0; r < factorRowHeights.length; r++) {\r
    rowTops.push(rowTops[r] + factorRowHeights[r]);\r
  }\r
  const totalHeight = rowTops[rowTops.length - 1];\r
\r
  const headerOpacity = interpolate(frame - delayFrames, [0, 14], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
\r
  const resolvedHighlightRow =\r
    highlightRow !== undefined ? highlightRow : highlightSigns ? rows.length - 1 : -1;\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={totalHeight}\r
      viewBox={\`0 0 \${effectiveWidth} \${totalHeight}\`}\r
      aria-label="Sign table"\r
      style={{\r
        display: 'block',\r
        maxWidth: '100%',\r
        height: 'auto',\r
        fontFamily: theme.typography.fontFamily,\r
        ...style,\r
      }}\r
    >\r
      <defs>\r
        <pattern\r
          id={hatchId}\r
          width={10}\r
          height={10}\r
          patternUnits="userSpaceOnUse"\r
          patternTransform="rotate(45)"\r
        >\r
          <line\r
            x1={0}\r
            y1={0}\r
            x2={0}\r
            y2={10}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={2}\r
            strokeOpacity={0.35}\r
          />\r
        </pattern>\r
      </defs>\r
\r
      <g opacity={headerOpacity}>\r
        <rect\r
          x={1}\r
          y={1}\r
          width={effectiveWidth - 2}\r
          height={totalHeight - 2}\r
          rx={8}\r
          fill={theme.colors.surface}\r
          stroke={theme.colors.axis}\r
          strokeWidth={2}\r
        />\r
\r
        {/* Header x row */}\r
        <SvgLatex\r
          latex={variableLabel}\r
          x={effHeaderColWidth / 2}\r
          y={headerRowHeight / 2}\r
          fontSize={hLayout.fsMain}\r
          color={theme.colors.textPrimary}\r
          boxWidth={effHeaderColWidth - 16}\r
          boxHeight={Math.max(44, headerRowHeight - 12)}\r
          nowrap\r
          mathStyle="display"\r
        />\r
\r
        {xValues.map((val, i) => (\r
          <SvgLatex\r
            key={\`sx-\${i}\`}\r
            latex={val}\r
            x={nodeXs[i]}\r
            y={headerRowHeight / 2}\r
            fontSize={hLayout.fsMain}\r
            color={theme.colors.textPrimary}\r
            boxWidth={Math.max(48, Math.ceil((hLayout.xWidths[i] ?? 40) + 12))}\r
            boxHeight={Math.max(44, headerRowHeight - 12)}\r
            nowrap\r
            mathStyle="display"\r
          />\r
        ))}\r
      </g>\r
\r
      {/* Factor & result rows */}\r
      {rows.map((row, rowIdx) => {\r
        const rowTop = rowTops[rowIdx];\r
        const curRowHeight = factorRowHeights[rowIdx];\r
        const rowMid = rowTop + curRowHeight / 2;\r
        const rowLocal = frame - (delayFrames + (rowIdx + 1) * resolvedStagger);\r
        const rowProgress = interpolate(rowLocal, [0, 14], [0, 1], {\r
          extrapolateLeft: 'clamp',\r
          extrapolateRight: 'clamp',\r
        });\r
        const isHighlightedRow = rowIdx === resolvedHighlightRow;\r
\r
        return (\r
          <g key={\`row-\${rowIdx}\`} opacity={rowProgress}>\r
            {isHighlightedRow && (\r
              <rect\r
                x={2}\r
                y={rowTop}\r
                width={effectiveWidth - 4}\r
                height={curRowHeight - 1}\r
                fill={theme.colors.surfaceElevated}\r
              />\r
            )}\r
\r
            {/* Highlighted solution intervals */}\r
            {isHighlightedRow &&\r
              highlightSigns &&\r
              row.signs.map((s, ivIdx) => {\r
                if (s !== highlightSigns || ivIdx + 1 >= nodeXs.length) {\r
                  return null;\r
                }\r
                const x1 = nodeXs[ivIdx];\r
                const x2 = nodeXs[ivIdx + 1];\r
                return (\r
                  <rect\r
                    key={\`sol-\${ivIdx}\`}\r
                    x={x1}\r
                    y={rowTop + 2}\r
                    width={x2 - x1}\r
                    height={curRowHeight - 4}\r
                    fill={theme.colors.accentSoft}\r
                  />\r
                );\r
              })}\r
\r
            {/* Row horizontal divider */}\r
            <line\r
              x1={1}\r
              y1={rowTop}\r
              x2={effectiveWidth - 1}\r
              y2={rowTop}\r
              stroke={theme.colors.axis}\r
              strokeWidth={isHighlightedRow ? 2.4 : 1.5}\r
            />\r
\r
            {/* Factor label */}\r
            <SvgLatex\r
              latex={row.label}\r
              x={effHeaderColWidth / 2}\r
              y={rowMid}\r
              fontSize={hLayout.fsLabel}\r
              color={isHighlightedRow ? theme.colors.accent : theme.colors.textPrimary}\r
              boxWidth={effHeaderColWidth - 16}\r
              boxHeight={Math.max(44, curRowHeight - 12)}\r
              nowrap\r
              mathStyle="display"\r
            />\r
\r
            {/* Marks at x nodes */}\r
            {xValues.map((_, i) => {\r
              const mark = resolveMarkAt(row.marks, i, nodeCount);\r
              const x = nodeXs[i];\r
              if (mark === '0') {\r
                return (\r
                  <SvgLatex\r
                    key={\`m-\${i}\`}\r
                    latex="0"\r
                    x={x}\r
                    y={rowMid}\r
                    fontSize={23}\r
                    color={theme.colors.textPrimary}\r
                    boxWidth={40}\r
                    boxHeight={36}\r
                  />\r
                );\r
              }\r
              if (mark === 'double-bar') {\r
                return (\r
                  <g key={\`m-\${i}\`}>\r
                    <line x1={x - 3.5} y1={rowTop + 4} x2={x - 3.5} y2={rowTop + curRowHeight - 4} stroke={theme.colors.axis} strokeWidth={2} />\r
                    <line x1={x + 3.5} y1={rowTop + 4} x2={x + 3.5} y2={rowTop + curRowHeight - 4} stroke={theme.colors.axis} strokeWidth={2} />\r
                  </g>\r
                );\r
              }\r
              if (mark === '|') {\r
                return (\r
                  <line\r
                    key={\`m-\${i}\`}\r
                    x1={x}\r
                    y1={rowTop + 4}\r
                    x2={x}\r
                    y2={rowTop + curRowHeight - 4}\r
                    stroke={theme.colors.axis}\r
                    strokeWidth={1.5}\r
                    opacity={0.75}\r
                  />\r
                );\r
              }\r
              return null;\r
            })}\r
\r
            {/* Interval signs */}\r
            {row.signs.map((s, ivIdx) => {\r
              if (ivIdx + 1 >= nodeXs.length || s === 'none') {\r
                return null;\r
              }\r
              const x1 = nodeXs[ivIdx];\r
              const x2 = nodeXs[ivIdx + 1];\r
              if (s === 'forbidden') {\r
                return (\r
                  <rect\r
                    key={\`s-\${ivIdx}\`}\r
                    x={x1 + 5}\r
                    y={rowTop + 2}\r
                    width={Math.max(0, x2 - x1 - 10)}\r
                    height={curRowHeight - 4}\r
                    fill={\`url(#\${hatchId})\`}\r
                  />\r
                );\r
              }\r
              const signColor = colorSigns\r
                ? s === '+'\r
                  ? theme.colors.success\r
                  : theme.colors.danger\r
                : theme.colors.textPrimary;\r
              return (\r
                <SvgLatex\r
                  key={\`s-\${ivIdx}\`}\r
                  latex={s}\r
                  x={(x1 + x2) / 2}\r
                  y={rowMid}\r
                  fontSize={26}\r
                  color={signColor}\r
                  boxWidth={48}\r
                  boxHeight={40}\r
                />\r
              );\r
            })}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Vertical divider separating label column */}\r
      <line\r
        x1={effHeaderColWidth}\r
        y1={1}\r
        x2={effHeaderColWidth}\r
        y2={totalHeight - 1}\r
        stroke={theme.colors.axis}\r
        strokeWidth={2}\r
        opacity={headerOpacity}\r
      />\r
    </svg>\r
  );\r
};\r
`;export{e as default};