var e=`import React from 'react';\r
import {interpolate} from 'remotion';\r
import {measureLatexHeightPx, measureLatexWidthPx, SvgLatex, useSafeFrame, useSvgId, useVideoTheme} from '@lib/core';\r
\r
export type VariationYPosition = 'top' | 'middle' | 'bottom';\r
\r
export interface VariationColumnNode {\r
  x: string;\r
  derivativeMark?: '0' | 'double-bar' | 'none';\r
  yPosition?: VariationYPosition;\r
  yValue?: string;\r
  yLeft?: string;\r
  yRight?: string;\r
  yLeftPosition?: VariationYPosition;\r
  yRightPosition?: VariationYPosition;\r
  yDoubleBar?: boolean;\r
}\r
\r
export interface VariationInterval {\r
  sign: '+' | '-' | 'none';\r
  trend: 'up' | 'down' | 'flat';\r
  shadeForbidden?: boolean;\r
}\r
\r
export interface VariationTableProps {\r
  variableLabel?: string;\r
  derivativeLabel?: string;\r
  functionLabel?: string;\r
  nodes: VariationColumnNode[];\r
  intervals: VariationInterval[];\r
  width?: number;\r
  headerColWidth?: number;\r
  rowHeights?: [number, number, number];\r
  highlightColumn?: number;\r
  colorSigns?: boolean;\r
  revealMode?: 'all' | 'sequential';\r
  delayFrames?: number;\r
  stepFrames?: number;\r
  style?: React.CSSProperties;\r
}\r
\r
const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));\r
\r
const phaseProgress = (localFrame: number, startPhase: number, stepFrames: number): number => {\r
  if (stepFrames <= 0) {\r
    return localFrame >= 0 ? 1 : 0;\r
  }\r
  return interpolate(localFrame, [startPhase * stepFrames, (startPhase + 1) * stepFrames], [0, 1], {\r
    extrapolateLeft: 'clamp',\r
    extrapolateRight: 'clamp',\r
  });\r
};\r
\r
export const VariationTable: React.FC<VariationTableProps> = ({\r
  variableLabel = 'x',\r
  derivativeLabel = "y'",\r
  functionLabel = 'y',\r
  nodes,\r
  intervals,\r
  width = 980,\r
  headerColWidth = 96,\r
  rowHeights = [64, 64, 168],\r
  highlightColumn,\r
  colorSigns = true,\r
  revealMode = 'sequential',\r
  delayFrames = 0,\r
  stepFrames = 16,\r
  style,\r
}) => {\r
  const theme = useVideoTheme();\r
  const frame = useSafeFrame();\r
  const hatchId = useSvgId('bbt-forbidden');\r
\r
  const [h1Prop, h2Prop, h3Prop] = rowHeights;\r
\r
  const maxHeaderLabelW = Math.max(\r
    measureLatexWidthPx(variableLabel, 26, 'display'),\r
    measureLatexWidthPx(derivativeLabel, 26, 'display'),\r
    measureLatexWidthPx(functionLabel, 26, 'display')\r
  );\r
  const effHeaderColWidth = Math.max(headerColWidth, Math.ceil(maxHeaderLabelW + 28));\r
  const dataLeft = effHeaderColWidth;\r
  const availDataWidth = Math.max(120, width - dataLeft);\r
  const nodeCount = Math.max(1, nodes.length);\r
\r
  const computeConstraintMetrics = (scale: number) => {\r
    const fsMain = Math.round(25 * scale * 10) / 10;\r
    const fsSplit = Math.round(23 * scale * 10) / 10;\r
    const gap = Math.max(8, 12 * scale);\r
    const minArrow = Math.max(28, 36 * scale);\r
    const splitOffset = 14;\r
\r
    const nodeMetrics = nodes.map((node) => {\r
      const hasSplit = Boolean(node.yLeft || node.yRight);\r
      const wX = measureLatexWidthPx(node.x, fsMain, 'display');\r
      const wY = !hasSplit && node.yValue ? measureLatexWidthPx(node.yValue, fsMain, 'display') : 0;\r
      const wL = node.yLeft ? measureLatexWidthPx(node.yLeft, fsSplit, 'display') : 0;\r
      const wR = node.yRight ? measureLatexWidthPx(node.yRight, fsSplit, 'display') : 0;\r
      const leftOverhang = Math.max(wX / 2, node.yLeft ? splitOffset + wL : wY / 2, 16);\r
      const rightOverhang = Math.max(wX / 2, node.yRight ? splitOffset + wR : wY / 2, 16);\r
      return {\r
        wX,\r
        wY,\r
        wL,\r
        wR,\r
        leftOverhang,\r
        rightOverhang,\r
        mainBoxW: Math.max(48, Math.ceil(Math.max(wX, wY) + 12)),\r
        leftBoxW: Math.max(48, Math.ceil(wL + 10)),\r
        rightBoxW: Math.max(48, Math.ceil(wR + 10)),\r
      };\r
    });\r
\r
    const minGaps: number[] = [];\r
    for (let i = 0; i < nodeCount - 1; i++) {\r
      const iv = intervals[i];\r
      const rOver = nodeMetrics[i].rightOverhang;\r
      const lOver = nodeMetrics[i + 1].leftOverhang;\r
      if (iv?.shadeForbidden) {\r
        minGaps.push(rOver + 16 + lOver);\r
      } else {\r
        minGaps.push(rOver + gap + minArrow + gap + lOver);\r
      }\r
    }\r
\r
    const edgeMargin = Math.max(12, 16 * scale);\r
    const leftEdge = (nodeMetrics[0]?.leftOverhang ?? 16) + edgeMargin;\r
    const rightEdge = (nodeMetrics[nodeCount - 1]?.rightOverhang ?? 16) + edgeMargin;\r
    const reqWidth = leftEdge + minGaps.reduce((acc, v) => acc + v, 0) + rightEdge;\r
\r
    return {\r
      fsMain,\r
      fsSplit,\r
      gap,\r
      minArrow,\r
      splitOffset,\r
      nodeMetrics,\r
      minGaps,\r
      leftEdge,\r
      rightEdge,\r
      reqWidth,\r
    };\r
  };\r
\r
  let layout = computeConstraintMetrics(1);\r
  if (layout.reqWidth > availDataWidth) {\r
    const targetScale = Math.max(0.76, availDataWidth / layout.reqWidth);\r
    layout = computeConstraintMetrics(targetScale);\r
  }\r
\r
  // Vertical constraint solver: ensure tall \\displaystyle fractions have clear top/bottom padding\r
  const maxRow1Height = nodes.reduce(\r
    (maxH, node) => Math.max(maxH, measureLatexHeightPx(node.x, layout.fsMain, 'display')),\r
    0\r
  );\r
  const h1 = Math.max(h1Prop, Math.ceil(maxRow1Height + 22));\r
  const h2 = h2Prop;\r
\r
  let maxTopHalf = 16;\r
  let maxBottomHalf = 16;\r
  nodes.forEach((node) => {\r
    const hasSplit = Boolean(node.yLeft || node.yRight);\r
    if (!hasSplit && node.yValue) {\r
      const half = measureLatexHeightPx(node.yValue, layout.fsMain, 'display') / 2;\r
      if (node.yPosition === 'top') maxTopHalf = Math.max(maxTopHalf, half);\r
      else if (node.yPosition === 'bottom') maxBottomHalf = Math.max(maxBottomHalf, half);\r
    }\r
    if (node.yLeft) {\r
      const half = measureLatexHeightPx(node.yLeft, layout.fsSplit, 'display') / 2;\r
      const pos = node.yLeftPosition ?? node.yPosition ?? 'top';\r
      if (pos === 'top') maxTopHalf = Math.max(maxTopHalf, half);\r
      else if (pos === 'bottom') maxBottomHalf = Math.max(maxBottomHalf, half);\r
    }\r
    if (node.yRight) {\r
      const half = measureLatexHeightPx(node.yRight, layout.fsSplit, 'display') / 2;\r
      const pos = node.yRightPosition ?? node.yPosition ?? 'bottom';\r
      if (pos === 'top') maxTopHalf = Math.max(maxTopHalf, half);\r
      else if (pos === 'bottom') maxBottomHalf = Math.max(maxBottomHalf, half);\r
    }\r
  });\r
\r
  const topPad = Math.max(38, Math.ceil(maxTopHalf + 18));\r
  const bottomPad = Math.max(38, Math.ceil(maxBottomHalf + 18));\r
  const h3 = Math.max(h3Prop, topPad + bottomPad + 72);\r
\r
  const totalHeight = h1 + h2 + h3;\r
  const r1Top = 0;\r
  const r2Top = h1;\r
  const r3Top = h1 + h2;\r
  const r3Bottom = totalHeight;\r
\r
  const r1Mid = r1Top + h1 / 2;\r
  const r2Mid = r2Top + h2 / 2;\r
\r
  const yAnchors: Record<VariationYPosition, number> = {\r
    top: r3Top + topPad,\r
    middle: r3Top + h3 / 2,\r
    bottom: r3Bottom - bottomPad,\r
  };\r
\r
  const effectiveDataWidth = Math.max(availDataWidth, Math.ceil(layout.reqWidth));\r
  const effectiveWidth = dataLeft + effectiveDataWidth;\r
\r
  const nodeXs = (() => {\r
    if (nodeCount <= 1) {\r
      return [dataLeft + effectiveDataWidth / 2];\r
    }\r
    const extra = Math.max(0, effectiveDataWidth - layout.reqWidth);\r
    const intervalCount = Math.max(1, nodeCount - 1);\r
    const perGapExtra = extra / intervalCount;\r
    const xs: number[] = [dataLeft + layout.leftEdge];\r
    for (let i = 0; i < layout.minGaps.length; i++) {\r
      xs.push(xs[i] + layout.minGaps[i] + perGapExtra);\r
    }\r
    return xs;\r
  })();\r
\r
  const localFrame = frame - delayFrames;\r
  const isSeq = revealMode === 'sequential';\r
\r
  const frameProgress = isSeq\r
    ? phaseProgress(localFrame, 0, stepFrames)\r
    : phaseProgress(localFrame, 0, Math.max(10, stepFrames));\r
  const xProgress = isSeq ? phaseProgress(localFrame, 1, stepFrames) : frameProgress;\r
  const markProgress = isSeq ? phaseProgress(localFrame, 2, stepFrames) : frameProgress;\r
  const signProgress = isSeq ? phaseProgress(localFrame, 3, stepFrames) : frameProgress;\r
\r
  const borderStroke = theme.colors.axis;\r
  const bgFill = theme.colors.surface;\r
\r
  const inferStartPos = (node: VariationColumnNode, trend: VariationInterval['trend']): VariationYPosition => {\r
    if (node.yRightPosition) {\r
      return node.yRightPosition;\r
    }\r
    if (node.yPosition) {\r
      return node.yPosition;\r
    }\r
    if (trend === 'up') {\r
      return 'bottom';\r
    }\r
    if (trend === 'down') {\r
      return 'top';\r
    }\r
    return 'middle';\r
  };\r
\r
  const inferEndPos = (node: VariationColumnNode, trend: VariationInterval['trend']): VariationYPosition => {\r
    if (node.yLeftPosition) {\r
      return node.yLeftPosition;\r
    }\r
    if (node.yPosition) {\r
      return node.yPosition;\r
    }\r
    if (trend === 'up') {\r
      return 'top';\r
    }\r
    if (trend === 'down') {\r
      return 'bottom';\r
    }\r
    return 'middle';\r
  };\r
\r
  return (\r
    <svg\r
      width={width}\r
      height={totalHeight}\r
      viewBox={\`0 0 \${effectiveWidth} \${totalHeight}\`}\r
      aria-label="Variation table"\r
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
          width={12}\r
          height={12}\r
          patternUnits="userSpaceOnUse"\r
          patternTransform="rotate(45)"\r
        >\r
          <line\r
            x1={0}\r
            y1={0}\r
            x2={0}\r
            y2={12}\r
            stroke={theme.colors.textMuted}\r
            strokeWidth={2}\r
            strokeOpacity={0.35}\r
          />\r
        </pattern>\r
      </defs>\r
\r
      {/* Outer frame & background */}\r
      <g opacity={frameProgress}>\r
        <rect\r
          x={1}\r
          y={1}\r
          width={effectiveWidth - 2}\r
          height={totalHeight - 2}\r
          rx={8}\r
          fill={bgFill}\r
          stroke={borderStroke}\r
          strokeWidth={2}\r
        />\r
\r
        {/* Highlight column */}\r
        {highlightColumn !== undefined &&\r
          highlightColumn >= 0 &&\r
          highlightColumn < nodeXs.length &&\r
          (() => {\r
            const hx = nodeXs[highlightColumn];\r
            const leftGap = highlightColumn > 0 ? hx - nodeXs[highlightColumn - 1] : 90;\r
            const rightGap =\r
              highlightColumn + 1 < nodeXs.length ? nodeXs[highlightColumn + 1] - hx : 90;\r
            const hlWidth = Math.max(44, Math.min(80, Math.min(leftGap, rightGap) * 0.65));\r
            return (\r
              <rect\r
                x={Math.max(dataLeft + 1, hx - hlWidth / 2)}\r
                y={2}\r
                width={hlWidth}\r
                height={totalHeight - 4}\r
                fill={theme.colors.accentSoft}\r
                opacity={0.7}\r
              />\r
            );\r
          })()}\r
\r
        {/* Row & column dividers */}\r
        <line x1={effHeaderColWidth} y1={1} x2={effHeaderColWidth} y2={totalHeight - 1} stroke={borderStroke} strokeWidth={2} />\r
        <line x1={1} y1={r2Top} x2={effectiveWidth - 1} y2={r2Top} stroke={borderStroke} strokeWidth={2} />\r
        <line x1={1} y1={r3Top} x2={effectiveWidth - 1} y2={r3Top} stroke={borderStroke} strokeWidth={2} />\r
\r
        {/* Left headers */}\r
        <SvgLatex latex={variableLabel} x={effHeaderColWidth / 2} y={r1Mid} fontSize={26} color={theme.colors.textPrimary} boxWidth={effHeaderColWidth - 16} boxHeight={44} nowrap mathStyle="display" />\r
        <SvgLatex latex={derivativeLabel} x={effHeaderColWidth / 2} y={r2Mid} fontSize={26} color={theme.colors.textPrimary} boxWidth={effHeaderColWidth - 16} boxHeight={44} nowrap mathStyle="display" />\r
        <SvgLatex latex={functionLabel} x={effHeaderColWidth / 2} y={r3Top + h3 / 2} fontSize={26} color={theme.colors.textPrimary} boxWidth={effHeaderColWidth - 16} boxHeight={44} nowrap mathStyle="display" />\r
      </g>\r
\r
      {/* Forbidden shaded intervals across y' and y */}\r
      {intervals.map((iv, i) => {\r
        if (!iv.shadeForbidden || i + 1 >= nodeXs.length) {\r
          return null;\r
        }\r
        const leftX = nodeXs[i] + 5;\r
        const rightX = nodeXs[i + 1] - 5;\r
        const spanW = Math.max(0, rightX - leftX);\r
        return (\r
          <rect\r
            key={\`forbid-\${i}\`}\r
            x={leftX}\r
            y={r2Top + 2}\r
            width={spanW}\r
            height={h2 + h3 - 4}\r
            fill={\`url(#\${hatchId})\`}\r
            opacity={signProgress}\r
          />\r
        );\r
      })}\r
\r
      {/* Row 1: x nodes */}\r
      {nodes.map((node, i) => {\r
        const nodeStagger = isSeq\r
          ? clamp01((xProgress * nodeCount - i * 0.55) / 0.65)\r
          : xProgress;\r
        return (\r
          <SvgLatex\r
            key={\`x-\${i}\`}\r
            latex={node.x}\r
            x={nodeXs[i]}\r
            y={r1Mid}\r
            fontSize={layout.fsMain}\r
            color={theme.colors.textPrimary}\r
            opacity={nodeStagger}\r
            boxWidth={layout.nodeMetrics[i]?.mainBoxW ?? 110}\r
            boxHeight={Math.max(52, Math.ceil(measureLatexHeightPx(node.x, layout.fsMain, 'display') + 6))}\r
            nowrap\r
            mathStyle="display"\r
          />\r
        );\r
      })}\r
\r
      {/* Row 2: derivative marks (0 or ||) and double bars in y */}\r
      {nodes.map((node, i) => {\r
        const mark = node.derivativeMark ?? 'none';\r
        const hasYDoubleBar = node.yDoubleBar ?? mark === 'double-bar';\r
        if (mark === 'none' && !hasYDoubleBar) {\r
          return null;\r
        }\r
        const x = nodeXs[i];\r
        return (\r
          <g key={\`mark-\${i}\`} opacity={markProgress}>\r
            {mark === '0' && (\r
              <SvgLatex\r
                latex="0"\r
                x={x}\r
                y={r2Mid}\r
                fontSize={24}\r
                color={theme.colors.textPrimary}\r
                boxWidth={48}\r
                boxHeight={40}\r
              />\r
            )}\r
            {mark === 'double-bar' && (\r
              <>\r
                <line x1={x - 4} y1={r2Top + 4} x2={x - 4} y2={hasYDoubleBar ? r3Bottom - 4 : r3Top - 4} stroke={theme.colors.axis} strokeWidth={2.2} />\r
                <line x1={x + 4} y1={r2Top + 4} x2={x + 4} y2={hasYDoubleBar ? r3Bottom - 4 : r3Top - 4} stroke={theme.colors.axis} strokeWidth={2.2} />\r
              </>\r
            )}\r
            {mark !== 'double-bar' && hasYDoubleBar && (\r
              <>\r
                <line x1={x - 4} y1={r3Top + 4} x2={x - 4} y2={r3Bottom - 4} stroke={theme.colors.axis} strokeWidth={2.2} />\r
                <line x1={x + 4} y1={r3Top + 4} x2={x + 4} y2={r3Bottom - 4} stroke={theme.colors.axis} strokeWidth={2.2} />\r
              </>\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Row 2: + / - signs */}\r
      {intervals.map((iv, i) => {\r
        if (iv.sign === 'none' || iv.shadeForbidden || i + 1 >= nodeXs.length) {\r
          return null;\r
        }\r
        const midX = (nodeXs[i] + nodeXs[i + 1]) / 2;\r
        const signColor = colorSigns\r
          ? iv.sign === '+'\r
            ? theme.colors.success\r
            : theme.colors.danger\r
          : theme.colors.textPrimary;\r
        const p = isSeq\r
          ? clamp01((signProgress * intervals.length - i * 0.5) / 0.65)\r
          : signProgress;\r
        return (\r
          <SvgLatex\r
            key={\`sign-\${i}\`}\r
            latex={iv.sign}\r
            x={midX}\r
            y={r2Mid}\r
            fontSize={28}\r
            color={signColor}\r
            opacity={p}\r
            boxWidth={48}\r
            boxHeight={40}\r
          />\r
        );\r
      })}\r
\r
      {/* Row 3: y values */}\r
      {nodes.map((node, i) => {\r
        const yValProgress = isSeq ? phaseProgress(localFrame, 4 + i * 0.65, stepFrames) : frameProgress;\r
        const x = nodeXs[i];\r
        const hasSplitLimits = Boolean(node.yLeft || node.yRight);\r
        const posMain = node.yPosition ?? 'middle';\r
        const posLeft = node.yLeftPosition ?? node.yPosition ?? 'top';\r
        const posRight = node.yRightPosition ?? node.yPosition ?? 'bottom';\r
\r
        return (\r
          <g key={\`yval-\${i}\`} opacity={yValProgress}>\r
            {!hasSplitLimits && node.yValue && (\r
              <SvgLatex\r
                latex={node.yValue}\r
                x={x}\r
                y={yAnchors[posMain]}\r
                fontSize={layout.fsMain}\r
                color={\r
                  highlightColumn === i ? theme.colors.accent : theme.colors.textPrimary\r
                }\r
                boxWidth={layout.nodeMetrics[i]?.mainBoxW ?? 110}\r
                boxHeight={Math.max(52, Math.ceil(measureLatexHeightPx(node.yValue, layout.fsMain, 'display') + 6))}\r
                halo={bgFill}\r
                nowrap\r
                mathStyle="display"\r
              />\r
            )}\r
            {node.yLeft && (\r
              <SvgLatex\r
                latex={node.yLeft}\r
                x={x - layout.splitOffset}\r
                y={yAnchors[posLeft]}\r
                fontSize={layout.fsSplit}\r
                color={theme.colors.textPrimary}\r
                anchor="end"\r
                boxWidth={layout.nodeMetrics[i]?.leftBoxW ?? 80}\r
                boxHeight={Math.max(48, Math.ceil(measureLatexHeightPx(node.yLeft, layout.fsSplit, 'display') + 6))}\r
                halo={bgFill}\r
                nowrap\r
                mathStyle="display"\r
              />\r
            )}\r
            {node.yRight && (\r
              <SvgLatex\r
                latex={node.yRight}\r
                x={x + layout.splitOffset}\r
                y={yAnchors[posRight]}\r
                fontSize={layout.fsSplit}\r
                color={theme.colors.textPrimary}\r
                anchor="start"\r
                boxWidth={layout.nodeMetrics[i]?.rightBoxW ?? 80}\r
                boxHeight={Math.max(48, Math.ceil(measureLatexHeightPx(node.yRight, layout.fsSplit, 'display') + 6))}\r
                halo={bgFill}\r
                nowrap\r
                mathStyle="display"\r
              />\r
            )}\r
          </g>\r
        );\r
      })}\r
\r
      {/* Row 3: Trend arrows */}\r
      {intervals.map((iv, i) => {\r
        if (iv.shadeForbidden || i + 1 >= nodeXs.length) {\r
          return null;\r
        }\r
        const leftNode = nodes[i];\r
        const rightNode = nodes[i + 1];\r
        const sx = nodeXs[i] + (layout.nodeMetrics[i]?.rightOverhang ?? 24) + layout.gap;\r
        const ex = nodeXs[i + 1] - (layout.nodeMetrics[i + 1]?.leftOverhang ?? 24) - layout.gap;\r
        if (ex <= sx + 10) {\r
          return null;\r
        }\r
\r
        const startPos = inferStartPos(leftNode, iv.trend);\r
        const endPos = inferEndPos(rightNode, iv.trend);\r
        const sy = yAnchors[startPos];\r
        const ey = yAnchors[endPos];\r
\r
        const arrowProgress = isSeq\r
          ? phaseProgress(localFrame, 4.2 + i * 0.75, stepFrames)\r
          : frameProgress;\r
\r
        if (arrowProgress <= 0.01) {\r
          return null;\r
        }\r
\r
        const curX = sx + (ex - sx) * arrowProgress;\r
        const curY = sy + (ey - sy) * arrowProgress;\r
        const angle = Math.atan2(ey - sy, ex - sx);\r
        const headSize = 12;\r
        const tipLeftX = curX - headSize * Math.cos(angle - Math.PI / 6);\r
        const tipLeftY = curY - headSize * Math.sin(angle - Math.PI / 6);\r
        const tipRightX = curX - headSize * Math.cos(angle + Math.PI / 6);\r
        const tipRightY = curY - headSize * Math.sin(angle + Math.PI / 6);\r
\r
        const arrowColor =\r
          iv.trend === 'up'\r
            ? theme.colors.accent\r
            : iv.trend === 'down'\r
              ? theme.colors.warning\r
              : theme.colors.textSecondary;\r
\r
        return (\r
          <g key={\`arrow-\${i}\`} opacity={Math.min(1, arrowProgress * 2)}>\r
            <line\r
              x1={sx}\r
              y1={sy}\r
              x2={curX}\r
              y2={curY}\r
              stroke={arrowColor}\r
              strokeWidth={3.2}\r
              strokeLinecap="round"\r
            />\r
            <polygon\r
              points={\`\${curX},\${curY} \${tipLeftX},\${tipLeftY} \${tipRightX},\${tipRightY}\`}\r
              fill={arrowColor}\r
            />\r
          </g>\r
        );\r
      })}\r
    </svg>\r
  );\r
};\r
`;export{e as default};