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

export type SignMark = '0' | 'double-bar' | '|' | 'none' | '';
export type SignIntervalValue = '+' | '-' | 'forbidden' | 'none';

export interface SignTableRow {
  label: string;
  marks: SignMark[];
  signs: SignIntervalValue[];
}

export interface CalcSignTableProps {
  variableLabel?: string;
  xValues: string[];
  rows: SignTableRow[];
  highlightRow?: number;
  highlightSigns?: '+' | '-';
  width?: number;
  headerColWidth?: number;
  rowHeight?: number;
  colorSigns?: boolean;
  delayFrames?: number;
  /** Stagger interval between rows in frames. */
  staggerFrames?: number;
  style?: React.CSSProperties;
}

const resolveMarkAt = (marks: SignMark[], nodeIdx: number, nodeCount: number): SignMark => {
  if (marks.length === nodeCount) {
    return marks[nodeIdx] ?? 'none';
  }
  // Ergonomic shorthand: caller only provides marks for interior critical points (length = nodeCount - 2)
  if (marks.length === Math.max(0, nodeCount - 2)) {
    if (nodeIdx === 0 || nodeIdx === nodeCount - 1) {
      return 'none';
    }
    return marks[nodeIdx - 1] ?? 'none';
  }
  return marks[nodeIdx] ?? 'none';
};

export const CalcSignTable: React.FC<CalcSignTableProps> = ({
  variableLabel = 'x',
  xValues,
  rows,
  highlightRow,
  highlightSigns,
  width = 980,
  headerColWidth = 170,
  rowHeight = 64,
  colorSigns = true,
  delayFrames = 0,
  staggerFrames,
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const hatchId = useSvgId('sign-forbidden');
  const resolvedStagger = staggerFrames ?? 14;

  const nodeCount = Math.max(1, xValues.length);

  const computeHorizontalLayout = (scale: number) => {
    const fsMain = Math.round(24 * scale * 10) / 10;
    const fsLabel = Math.round(23 * scale * 10) / 10;
    const gap = Math.max(8, 12 * scale);
    const signWidth = Math.max(18, 24 * scale);

    const maxLabelW = Math.max(
      measureLatexWidthPx(variableLabel, Math.round(25 * scale * 10) / 10, 'display'),
      ...rows.map((r) => measureLatexWidthPx(r.label, fsLabel, 'display'))
    );
    const effHeaderColW = Math.max(headerColWidth, Math.ceil(maxLabelW + 36));
    const availDataW = Math.max(160, width - effHeaderColW);

    const xWidths = xValues.map((v) => measureLatexWidthPx(v, fsMain, 'display'));
    const halfWidths = xWidths.map((w) => Math.max(w / 2, 16));
    const minGaps: number[] = [];
    for (let i = 0; i < nodeCount - 1; i++) {
      minGaps.push(halfWidths[i] + gap + signWidth + gap + halfWidths[i + 1]);
    }
    const edgeMargin = Math.max(12, 16 * scale);
    const leftEdge = (halfWidths[0] ?? 16) + edgeMargin;
    const rightEdge = (halfWidths[nodeCount - 1] ?? 16) + edgeMargin;
    const reqWidth = leftEdge + minGaps.reduce((acc, v) => acc + v, 0) + rightEdge;

    return {
      fsMain,
      fsLabel,
      effHeaderColW,
      availDataW,
      xWidths,
      minGaps,
      leftEdge,
      reqWidth,
    };
  };

  let hLayout = computeHorizontalLayout(1);
  if (hLayout.reqWidth > hLayout.availDataW) {
    const targetScale = Math.max(0.76, hLayout.availDataW / hLayout.reqWidth);
    hLayout = computeHorizontalLayout(targetScale);
  }

  const effHeaderColWidth = hLayout.effHeaderColW;
  const effectiveDataWidth = Math.max(hLayout.availDataW, Math.ceil(hLayout.reqWidth));
  const effectiveWidth = effHeaderColWidth + effectiveDataWidth;

  const nodeXs = (() => {
    if (nodeCount <= 1) {
      return [effHeaderColWidth + effectiveDataWidth / 2];
    }
    const extra = Math.max(0, effectiveDataWidth - hLayout.reqWidth);
    const perGapExtra = extra / Math.max(1, nodeCount - 1);
    const xs: number[] = [effHeaderColWidth + hLayout.leftEdge];
    for (let i = 0; i < hLayout.minGaps.length; i++) {
      xs.push(xs[i] + hLayout.minGaps[i] + perGapExtra);
    }
    return xs;
  })();

  // Vertical constraint solver: adapt row heights to tall \displaystyle fractions
  const headerRowHeight = Math.max(
    rowHeight,
    Math.ceil(
      xValues.reduce(
        (m, v) => Math.max(m, measureLatexHeightPx(v, hLayout.fsMain, 'display')),
        measureLatexHeightPx(variableLabel, hLayout.fsMain, 'display')
      ) + 22
    )
  );
  const factorRowHeights = rows.map((r) =>
    Math.max(rowHeight, Math.ceil(measureLatexHeightPx(r.label, hLayout.fsLabel, 'display') + 22))
  );
  const rowTops: number[] = [headerRowHeight];
  for (let r = 0; r < factorRowHeights.length; r++) {
    rowTops.push(rowTops[r] + factorRowHeights[r]);
  }
  const totalHeight = rowTops[rowTops.length - 1];

  const headerOpacity = interpolate(frame - delayFrames, [0, 14], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const resolvedHighlightRow =
    highlightRow !== undefined ? highlightRow : highlightSigns ? rows.length - 1 : -1;

  return (
    <svg
      width={width}
      height={totalHeight}
      viewBox={`0 0 ${effectiveWidth} ${totalHeight}`}
      aria-label="Sign table"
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
          width={10}
          height={10}
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <line
            x1={0}
            y1={0}
            x2={0}
            y2={10}
            stroke={theme.colors.textSecondary}
            strokeWidth={2}
            strokeOpacity={0.35}
          />
        </pattern>
      </defs>

      <g opacity={headerOpacity}>
        <rect
          x={1}
          y={1}
          width={effectiveWidth - 2}
          height={totalHeight - 2}
          rx={8}
          fill={theme.colors.surface}
          stroke={theme.colors.axis}
          strokeWidth={2}
        />

        {/* Header x row */}
        <SvgLatex
          latex={variableLabel}
          x={effHeaderColWidth / 2}
          y={headerRowHeight / 2}
          fontSize={hLayout.fsMain}
          color={theme.colors.textPrimary}
          boxWidth={effHeaderColWidth - 16}
          boxHeight={Math.max(44, headerRowHeight - 12)}
          nowrap
          mathStyle="display"
        />

        {xValues.map((val, i) => (
          <SvgLatex
            key={`sx-${i}`}
            latex={val}
            x={nodeXs[i]}
            y={headerRowHeight / 2}
            fontSize={hLayout.fsMain}
            color={theme.colors.textPrimary}
            boxWidth={Math.max(48, Math.ceil((hLayout.xWidths[i] ?? 40) + 12))}
            boxHeight={Math.max(44, headerRowHeight - 12)}
            nowrap
            mathStyle="display"
          />
        ))}
      </g>

      {/* Factor & result rows */}
      {rows.map((row, rowIdx) => {
        const rowTop = rowTops[rowIdx];
        const curRowHeight = factorRowHeights[rowIdx];
        const rowMid = rowTop + curRowHeight / 2;
        const rowLocal = frame - (delayFrames + (rowIdx + 1) * resolvedStagger);
        const rowProgress = interpolate(rowLocal, [0, 14], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const isHighlightedRow = rowIdx === resolvedHighlightRow;

        return (
          <g key={`row-${rowIdx}`} opacity={rowProgress}>
            {isHighlightedRow && (
              <rect
                x={2}
                y={rowTop}
                width={effectiveWidth - 4}
                height={curRowHeight - 1}
                fill={theme.colors.surfaceElevated}
              />
            )}

            {/* Highlighted solution intervals */}
            {isHighlightedRow &&
              highlightSigns &&
              row.signs.map((s, ivIdx) => {
                if (s !== highlightSigns || ivIdx + 1 >= nodeXs.length) {
                  return null;
                }
                const x1 = nodeXs[ivIdx];
                const x2 = nodeXs[ivIdx + 1];
                return (
                  <rect
                    key={`sol-${ivIdx}`}
                    x={x1}
                    y={rowTop + 2}
                    width={x2 - x1}
                    height={curRowHeight - 4}
                    fill={theme.colors.accentSoft}
                  />
                );
              })}

            {/* Row horizontal divider */}
            <line
              x1={1}
              y1={rowTop}
              x2={effectiveWidth - 1}
              y2={rowTop}
              stroke={theme.colors.axis}
              strokeWidth={isHighlightedRow ? 2.4 : 1.5}
            />

            {/* Factor label */}
            <SvgLatex
              latex={row.label}
              x={effHeaderColWidth / 2}
              y={rowMid}
              fontSize={hLayout.fsLabel}
              color={isHighlightedRow ? theme.colors.accent : theme.colors.textPrimary}
              boxWidth={effHeaderColWidth - 16}
              boxHeight={Math.max(44, curRowHeight - 12)}
              nowrap
              mathStyle="display"
            />

            {/* Marks at x nodes */}
            {xValues.map((_, i) => {
              const mark = resolveMarkAt(row.marks, i, nodeCount);
              const x = nodeXs[i];
              if (mark === '0') {
                return (
                  <SvgLatex
                    key={`m-${i}`}
                    latex="0"
                    x={x}
                    y={rowMid}
                    fontSize={23}
                    color={theme.colors.textPrimary}
                    boxWidth={40}
                    boxHeight={36}
                  />
                );
              }
              if (mark === 'double-bar') {
                return (
                  <g key={`m-${i}`}>
                    <line x1={x - 3.5} y1={rowTop + 4} x2={x - 3.5} y2={rowTop + curRowHeight - 4} stroke={theme.colors.axis} strokeWidth={2} />
                    <line x1={x + 3.5} y1={rowTop + 4} x2={x + 3.5} y2={rowTop + curRowHeight - 4} stroke={theme.colors.axis} strokeWidth={2} />
                  </g>
                );
              }
              if (mark === '|') {
                return (
                  <line
                    key={`m-${i}`}
                    x1={x}
                    y1={rowTop + 4}
                    x2={x}
                    y2={rowTop + curRowHeight - 4}
                    stroke={theme.colors.axis}
                    strokeWidth={1.5}
                    opacity={0.75}
                  />
                );
              }
              return null;
            })}

            {/* Interval signs */}
            {row.signs.map((s, ivIdx) => {
              if (ivIdx + 1 >= nodeXs.length || s === 'none') {
                return null;
              }
              const x1 = nodeXs[ivIdx];
              const x2 = nodeXs[ivIdx + 1];
              if (s === 'forbidden') {
                return (
                  <rect
                    key={`s-${ivIdx}`}
                    x={x1 + 5}
                    y={rowTop + 2}
                    width={Math.max(0, x2 - x1 - 10)}
                    height={curRowHeight - 4}
                    fill={`url(#${hatchId})`}
                  />
                );
              }
              const signColor = colorSigns
                ? s === '+'
                  ? theme.colors.tones.success.ink
                  : theme.colors.tones.danger.ink
                : theme.colors.textPrimary;
              return (
                <SvgLatex
                  key={`s-${ivIdx}`}
                  latex={s}
                  x={(x1 + x2) / 2}
                  y={rowMid}
                  fontSize={26}
                  color={signColor}
                  boxWidth={48}
                  boxHeight={40}
                />
              );
            })}
          </g>
        );
      })}

      {/* Vertical divider separating label column */}
      <line
        x1={effHeaderColWidth}
        y1={1}
        x2={effHeaderColWidth}
        y2={totalHeight - 1}
        stroke={theme.colors.axis}
        strokeWidth={2}
        opacity={headerOpacity}
      />
    </svg>
  );
};
