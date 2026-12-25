import React from 'react';
import {
  interpolate} from 'remotion';
import {
  useSafeFrame,
  useSvgId,
  useVideoTheme,
} from '@lib/core';
import {
  measureLatexHeightPx,
} from '@lib/primitives';
import {
  measureLatexWidthPx,
  SvgLatex,
} from '@lib/primitives';

export type VariationYPosition = 'top' | 'middle' | 'bottom';

export interface VariationColumnNode {
  x: string;
  derivativeMark?: '0' | 'double-bar' | 'none';
  yPosition?: VariationYPosition;
  yValue?: string;
  yLeft?: string;
  yRight?: string;
  yLeftPosition?: VariationYPosition;
  yRightPosition?: VariationYPosition;
  yDoubleBar?: boolean;
}

export interface VariationInterval {
  sign: '+' | '-' | 'none';
  trend: 'up' | 'down' | 'flat';
  shadeForbidden?: boolean;
}

export interface CalcVariationTableProps {
  variableLabel?: string;
  derivativeLabel?: string;
  functionLabel?: string;
  nodes: VariationColumnNode[];
  intervals: VariationInterval[];
  width?: number;
  headerColWidth?: number;
  rowHeights?: [number, number, number];
  highlightColumn?: number;
  colorSigns?: boolean;
  revealMode?: 'all' | 'sequential';
  delayFrames?: number;
  stepFrames?: number;
  style?: React.CSSProperties;
}

const clamp01 = (v: number): number => Math.max(0, Math.min(1, v));

const phaseProgress = (localFrame: number, startPhase: number, stepFrames: number): number => {
  if (stepFrames <= 0) {
    return localFrame >= 0 ? 1 : 0;
  }
  return interpolate(localFrame, [startPhase * stepFrames, (startPhase + 1) * stepFrames], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
};

export const CalcVariationTable: React.FC<CalcVariationTableProps> = ({
  variableLabel = 'x',
  derivativeLabel = "y'",
  functionLabel = 'y',
  nodes,
  intervals,
  width = 980,
  headerColWidth = 96,
  rowHeights = [64, 64, 168],
  highlightColumn,
  colorSigns = true,
  revealMode = 'sequential',
  delayFrames = 0,
  stepFrames = 16,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const hatchId = useSvgId('bbt-forbidden');

  const [h1Prop, h2Prop, h3Prop] = rowHeights;

  const maxHeaderLabelW = Math.max(
    measureLatexWidthPx(variableLabel, 26, 'display'),
    measureLatexWidthPx(derivativeLabel, 26, 'display'),
    measureLatexWidthPx(functionLabel, 26, 'display')
  );
  const effHeaderColWidth = Math.max(headerColWidth, Math.ceil(maxHeaderLabelW + 28));
  const dataLeft = effHeaderColWidth;
  const availDataWidth = Math.max(120, width - dataLeft);
  const nodeCount = Math.max(1, nodes.length);

  const computeConstraintMetrics = (scale: number) => {
    const fsMain = Math.round(25 * scale * 10) / 10;
    const fsSplit = Math.round(23 * scale * 10) / 10;
    const gap = Math.max(8, 12 * scale);
    const minArrow = Math.max(28, 36 * scale);
    const splitOffset = 14;

    const nodeMetrics = nodes.map((node) => {
      const hasSplit = Boolean(node.yLeft || node.yRight);
      const wX = measureLatexWidthPx(node.x, fsMain, 'display');
      const wY = !hasSplit && node.yValue ? measureLatexWidthPx(node.yValue, fsMain, 'display') : 0;
      const wL = node.yLeft ? measureLatexWidthPx(node.yLeft, fsSplit, 'display') : 0;
      const wR = node.yRight ? measureLatexWidthPx(node.yRight, fsSplit, 'display') : 0;
      const leftOverhang = Math.max(wX / 2, node.yLeft ? splitOffset + wL : wY / 2, 16);
      const rightOverhang = Math.max(wX / 2, node.yRight ? splitOffset + wR : wY / 2, 16);
      return {
        wX,
        wY,
        wL,
        wR,
        leftOverhang,
        rightOverhang,
        mainBoxW: Math.max(48, Math.ceil(Math.max(wX, wY) + 12)),
        leftBoxW: Math.max(48, Math.ceil(wL + 10)),
        rightBoxW: Math.max(48, Math.ceil(wR + 10)),
      };
    });

    const minGaps: number[] = [];
    for (let i = 0; i < nodeCount - 1; i++) {
      const iv = intervals[i];
      const rOver = nodeMetrics[i].rightOverhang;
      const lOver = nodeMetrics[i + 1].leftOverhang;
      if (iv?.shadeForbidden) {
        minGaps.push(rOver + 16 + lOver);
      } else {
        minGaps.push(rOver + gap + minArrow + gap + lOver);
      }
    }

    const edgeMargin = Math.max(12, 16 * scale);
    const leftEdge = (nodeMetrics[0]?.leftOverhang ?? 16) + edgeMargin;
    const rightEdge = (nodeMetrics[nodeCount - 1]?.rightOverhang ?? 16) + edgeMargin;
    const reqWidth = leftEdge + minGaps.reduce((acc, v) => acc + v, 0) + rightEdge;

    return {
      fsMain,
      fsSplit,
      gap,
      minArrow,
      splitOffset,
      nodeMetrics,
      minGaps,
      leftEdge,
      rightEdge,
      reqWidth,
    };
  };

  let layout = computeConstraintMetrics(1);
  if (layout.reqWidth > availDataWidth) {
    const targetScale = Math.max(0.76, availDataWidth / layout.reqWidth);
    layout = computeConstraintMetrics(targetScale);
  }

  // Vertical constraint solver: ensure tall \displaystyle fractions have clear top/bottom padding
  const maxRow1Height = nodes.reduce(
    (maxH, node) => Math.max(maxH, measureLatexHeightPx(node.x, layout.fsMain, 'display')),
    0
  );
  const h1 = Math.max(h1Prop, Math.ceil(maxRow1Height + 22));
  const h2 = h2Prop;

  let maxTopHalf = 16;
  let maxBottomHalf = 16;
  nodes.forEach((node) => {
    const hasSplit = Boolean(node.yLeft || node.yRight);
    if (!hasSplit && node.yValue) {
      const half = measureLatexHeightPx(node.yValue, layout.fsMain, 'display') / 2;
      if (node.yPosition === 'top') maxTopHalf = Math.max(maxTopHalf, half);
      else if (node.yPosition === 'bottom') maxBottomHalf = Math.max(maxBottomHalf, half);
    }
    if (node.yLeft) {
      const half = measureLatexHeightPx(node.yLeft, layout.fsSplit, 'display') / 2;
      const pos = node.yLeftPosition ?? node.yPosition ?? 'top';
      if (pos === 'top') maxTopHalf = Math.max(maxTopHalf, half);
      else if (pos === 'bottom') maxBottomHalf = Math.max(maxBottomHalf, half);
    }
    if (node.yRight) {
      const half = measureLatexHeightPx(node.yRight, layout.fsSplit, 'display') / 2;
      const pos = node.yRightPosition ?? node.yPosition ?? 'bottom';
      if (pos === 'top') maxTopHalf = Math.max(maxTopHalf, half);
      else if (pos === 'bottom') maxBottomHalf = Math.max(maxBottomHalf, half);
    }
  });

  const topPad = Math.max(38, Math.ceil(maxTopHalf + 18));
  const bottomPad = Math.max(38, Math.ceil(maxBottomHalf + 18));
  const h3 = Math.max(h3Prop, topPad + bottomPad + 72);

  const totalHeight = h1 + h2 + h3;
  const r1Top = 0;
  const r2Top = h1;
  const r3Top = h1 + h2;
  const r3Bottom = totalHeight;

  const r1Mid = r1Top + h1 / 2;
  const r2Mid = r2Top + h2 / 2;

  const yAnchors: Record<VariationYPosition, number> = {
    top: r3Top + topPad,
    middle: r3Top + h3 / 2,
    bottom: r3Bottom - bottomPad,
  };

  const effectiveDataWidth = Math.max(availDataWidth, Math.ceil(layout.reqWidth));
  const effectiveWidth = dataLeft + effectiveDataWidth;

  const nodeXs = (() => {
    if (nodeCount <= 1) {
      return [dataLeft + effectiveDataWidth / 2];
    }
    const extra = Math.max(0, effectiveDataWidth - layout.reqWidth);
    const intervalCount = Math.max(1, nodeCount - 1);
    const perGapExtra = extra / intervalCount;
    const xs: number[] = [dataLeft + layout.leftEdge];
    for (let i = 0; i < layout.minGaps.length; i++) {
      xs.push(xs[i] + layout.minGaps[i] + perGapExtra);
    }
    return xs;
  })();

  const localFrame = frame - delayFrames;
  const isSeq = revealMode === 'sequential';

  const frameProgress = isSeq
    ? phaseProgress(localFrame, 0, stepFrames)
    : phaseProgress(localFrame, 0, Math.max(10, stepFrames));
  const xProgress = isSeq ? phaseProgress(localFrame, 1, stepFrames) : frameProgress;
  const markProgress = isSeq ? phaseProgress(localFrame, 2, stepFrames) : frameProgress;
  const signProgress = isSeq ? phaseProgress(localFrame, 3, stepFrames) : frameProgress;

  const borderStroke = theme.colors.axis;
  const bgFill = theme.colors.surface;

  const inferStartPos = (node: VariationColumnNode, trend: VariationInterval['trend']): VariationYPosition => {
    if (node.yRightPosition) {
      return node.yRightPosition;
    }
    if (node.yPosition) {
      return node.yPosition;
    }
    if (trend === 'up') {
      return 'bottom';
    }
    if (trend === 'down') {
      return 'top';
    }
    return 'middle';
  };

  const inferEndPos = (node: VariationColumnNode, trend: VariationInterval['trend']): VariationYPosition => {
    if (node.yLeftPosition) {
      return node.yLeftPosition;
    }
    if (node.yPosition) {
      return node.yPosition;
    }
    if (trend === 'up') {
      return 'top';
    }
    if (trend === 'down') {
      return 'bottom';
    }
    return 'middle';
  };

  return (
    <svg
      width={width}
      height={totalHeight}
      viewBox={`0 0 ${effectiveWidth} ${totalHeight}`}
      aria-label="Variation table"
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        fontVariantNumeric: 'tabular-nums',
        ...style,
      }}
    >
      <defs>
        <pattern
          id={hatchId}
          width={12}
          height={12}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={12}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
            strokeOpacity={0.35}
          />
        </pattern>
      </defs>

      {/* Outer frame & background */}
      <g opacity={frameProgress}>
        <rect
          x={1}
          y={1}
          width={effectiveWidth - 2}
          height={totalHeight - 2}
          rx={8}
          fill={bgFill}
          stroke={borderStroke}
          strokeWidth={2}
        />

        {/* Highlight column */}
        {highlightColumn !== undefined &&
          highlightColumn >= 0 &&
          highlightColumn < nodeXs.length &&
          (() => {
            const hx = nodeXs[highlightColumn];
            const leftGap = highlightColumn > 0 ? hx - nodeXs[highlightColumn - 1] : 90;
            const rightGap =
              highlightColumn + 1 < nodeXs.length ? nodeXs[highlightColumn + 1] - hx : 90;
            const hlWidth = Math.max(44, Math.min(80, Math.min(leftGap, rightGap) * 0.65));
            return (
              <rect
                x={Math.max(dataLeft + 1, hx - hlWidth / 2)}
                y={2}
                width={hlWidth}
                height={totalHeight - 4}
                fill={theme.colors.accentSoft}
                opacity={0.7}
              />
            );
          })()}

        {/* Row & column dividers */}
        <line x1={effHeaderColWidth} y1={1} x2={effHeaderColWidth} y2={totalHeight - 1} stroke={borderStroke} strokeWidth={2} />
        <line x1={1} y1={r2Top} x2={effectiveWidth - 1} y2={r2Top} stroke={borderStroke} strokeWidth={2} />
        <line x1={1} y1={r3Top} x2={effectiveWidth - 1} y2={r3Top} stroke={borderStroke} strokeWidth={2} />

        {/* Left headers */}
        <SvgLatex latex={variableLabel} x={effHeaderColWidth / 2} y={r1Mid} fontSize={26} color={theme.colors.textPrimary} boxWidth={effHeaderColWidth - 16} boxHeight={44} nowrap mathStyle="display" />
        <SvgLatex latex={derivativeLabel} x={effHeaderColWidth / 2} y={r2Mid} fontSize={26} color={theme.colors.textPrimary} boxWidth={effHeaderColWidth - 16} boxHeight={44} nowrap mathStyle="display" />
        <SvgLatex latex={functionLabel} x={effHeaderColWidth / 2} y={r3Top + h3 / 2} fontSize={26} color={theme.colors.textPrimary} boxWidth={effHeaderColWidth - 16} boxHeight={44} nowrap mathStyle="display" />
      </g>

      {/* Forbidden shaded intervals across y' and y */}
      {intervals.map((iv, i) => {
        if (!iv.shadeForbidden || i + 1 >= nodeXs.length) {
          return null;
        }
        const leftX = nodeXs[i] + 5;
        const rightX = nodeXs[i + 1] - 5;
        const spanW = Math.max(0, rightX - leftX);
        return (
          <rect
            key={`forbid-${i}`}
            x={leftX}
            y={r2Top + 2}
            width={spanW}
            height={h2 + h3 - 4}
            fill={`url(#${hatchId})`}
            opacity={signProgress}
          />
        );
      })}

      {/* Row 1: x nodes */}
      {nodes.map((node, i) => {
        const nodeStagger = isSeq
          ? clamp01((xProgress * nodeCount - i * 0.55) / 0.65)
          : xProgress;
        return (
          <SvgLatex
            key={`x-${i}`}
            latex={node.x}
            x={nodeXs[i]}
            y={r1Mid}
            fontSize={layout.fsMain}
            color={theme.colors.textPrimary}
            opacity={nodeStagger}
            boxWidth={layout.nodeMetrics[i]?.mainBoxW ?? 110}
            boxHeight={Math.max(52, Math.ceil(measureLatexHeightPx(node.x, layout.fsMain, 'display') + 6))}
            nowrap
            mathStyle="display"
          />
        );
      })}

      {/* Row 2: derivative marks (0 or ||) and double bars in y */}
      {nodes.map((node, i) => {
        const mark = node.derivativeMark ?? 'none';
        const hasYDoubleBar = node.yDoubleBar ?? mark === 'double-bar';
        if (mark === 'none' && !hasYDoubleBar) {
          return null;
        }
        const x = nodeXs[i];
        return (
          <g key={`mark-${i}`} opacity={markProgress}>
            {mark === '0' && (
              <SvgLatex
                latex="0"
                x={x}
                y={r2Mid}
                fontSize={24}
                color={theme.colors.textPrimary}
                boxWidth={48}
                boxHeight={40}
              />
            )}
            {mark === 'double-bar' && (
              <>
                <line x1={x - 4} y1={r2Top + 4} x2={x - 4} y2={hasYDoubleBar ? r3Bottom - 4 : r3Top - 4} stroke={theme.colors.axis} strokeWidth={2.2} />
                <line x1={x + 4} y1={r2Top + 4} x2={x + 4} y2={hasYDoubleBar ? r3Bottom - 4 : r3Top - 4} stroke={theme.colors.axis} strokeWidth={2.2} />
              </>
            )}
            {mark !== 'double-bar' && hasYDoubleBar && (
              <>
                <line x1={x - 4} y1={r3Top + 4} x2={x - 4} y2={r3Bottom - 4} stroke={theme.colors.axis} strokeWidth={2.2} />
                <line x1={x + 4} y1={r3Top + 4} x2={x + 4} y2={r3Bottom - 4} stroke={theme.colors.axis} strokeWidth={2.2} />
              </>
            )}
          </g>
        );
      })}

      {/* Row 2: + / - signs */}
      {intervals.map((iv, i) => {
        if (iv.sign === 'none' || iv.shadeForbidden || i + 1 >= nodeXs.length) {
          return null;
        }
        const midX = (nodeXs[i] + nodeXs[i + 1]) / 2;
        const signColor = colorSigns
          ? iv.sign === '+'
            ? theme.colors.tones.success.ink
            : theme.colors.tones.danger.ink
          : theme.colors.textPrimary;
        const p = isSeq
          ? clamp01((signProgress * intervals.length - i * 0.5) / 0.65)
          : signProgress;
        return (
          <SvgLatex
            key={`sign-${i}`}
            latex={iv.sign}
            x={midX}
            y={r2Mid}
            fontSize={28}
            color={signColor}
            opacity={p}
            boxWidth={48}
            boxHeight={40}
          />
        );
      })}

      {/* Row 3: y values */}
      {nodes.map((node, i) => {
        const yValProgress = isSeq ? phaseProgress(localFrame, 4 + i * 0.65, stepFrames) : frameProgress;
        const x = nodeXs[i];
        const hasSplitLimits = Boolean(node.yLeft || node.yRight);
        const posMain = node.yPosition ?? 'middle';
        const posLeft = node.yLeftPosition ?? node.yPosition ?? 'top';
        const posRight = node.yRightPosition ?? node.yPosition ?? 'bottom';

        return (
          <g key={`yval-${i}`} opacity={yValProgress}>
            {!hasSplitLimits && node.yValue && (
              <SvgLatex
                latex={node.yValue}
                x={x}
                y={yAnchors[posMain]}
                fontSize={layout.fsMain}
                color={
                  highlightColumn === i ? theme.colors.accent : theme.colors.textPrimary
                }
                boxWidth={layout.nodeMetrics[i]?.mainBoxW ?? 110}
                boxHeight={Math.max(52, Math.ceil(measureLatexHeightPx(node.yValue, layout.fsMain, 'display') + 6))}
                halo={bgFill}
                nowrap
                mathStyle="display"
              />
            )}
            {node.yLeft && (
              <SvgLatex
                latex={node.yLeft}
                x={x - layout.splitOffset}
                y={yAnchors[posLeft]}
                fontSize={layout.fsSplit}
                color={theme.colors.textPrimary}
                anchor="end"
                boxWidth={layout.nodeMetrics[i]?.leftBoxW ?? 80}
                boxHeight={Math.max(48, Math.ceil(measureLatexHeightPx(node.yLeft, layout.fsSplit, 'display') + 6))}
                halo={bgFill}
                nowrap
                mathStyle="display"
              />
            )}
            {node.yRight && (
              <SvgLatex
                latex={node.yRight}
                x={x + layout.splitOffset}
                y={yAnchors[posRight]}
                fontSize={layout.fsSplit}
                color={theme.colors.textPrimary}
                anchor="start"
                boxWidth={layout.nodeMetrics[i]?.rightBoxW ?? 80}
                boxHeight={Math.max(48, Math.ceil(measureLatexHeightPx(node.yRight, layout.fsSplit, 'display') + 6))}
                halo={bgFill}
                nowrap
                mathStyle="display"
              />
            )}
          </g>
        );
      })}

      {/* Row 3: Trend arrows */}
      {intervals.map((iv, i) => {
        if (iv.shadeForbidden || i + 1 >= nodeXs.length) {
          return null;
        }
        const leftNode = nodes[i];
        const rightNode = nodes[i + 1];
        const sx = nodeXs[i] + (layout.nodeMetrics[i]?.rightOverhang ?? 24) + layout.gap;
        const ex = nodeXs[i + 1] - (layout.nodeMetrics[i + 1]?.leftOverhang ?? 24) - layout.gap;
        if (ex <= sx + 10) {
          return null;
        }

        const startPos = inferStartPos(leftNode, iv.trend);
        const endPos = inferEndPos(rightNode, iv.trend);
        const sy = yAnchors[startPos];
        const ey = yAnchors[endPos];

        const arrowProgress = isSeq
          ? phaseProgress(localFrame, 4.2 + i * 0.75, stepFrames)
          : frameProgress;

        if (arrowProgress <= 0.01) {
          return null;
        }

        const curX = sx + (ex - sx) * arrowProgress;
        const curY = sy + (ey - sy) * arrowProgress;
        const angle = Math.atan2(ey - sy, ex - sx);
        const headSize = 12;
        const tipLeftX = curX - headSize * Math.cos(angle - Math.PI / 6);
        const tipLeftY = curY - headSize * Math.sin(angle - Math.PI / 6);
        const tipRightX = curX - headSize * Math.cos(angle + Math.PI / 6);
        const tipRightY = curY - headSize * Math.sin(angle + Math.PI / 6);

        const arrowColor =
          iv.trend === 'up'
            ? theme.colors.accent
            : iv.trend === 'down'
              ? theme.colors.tones.warning.ink
              : theme.colors.textSecondary;

        return (
          <g key={`arrow-${i}`} opacity={Math.min(1, arrowProgress * 2)}>
            <line
              x1={sx}
              y1={sy}
              x2={curX}
              y2={curY}
              stroke={arrowColor}
              strokeWidth={3.2}
              strokeLinecap="round"
            />
            <polygon
              points={`${curX},${curY} ${tipLeftX},${tipLeftY} ${tipRightX},${tipRightY}`}
              fill={arrowColor}
            />
          </g>
        );
      })}
    </svg>
  );
};
