import type { FC } from 'react';
import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { variationTableProfile } from './catalog.js';
import { layoutVariationTable } from './layout.js';
import { readVariationTable } from './model.js';
import type { VariationTableData, VariationTableViewProps } from './types.js';

const SHOWN_AFTER = 0.05;

const Draw: FC<VariationTableData & DomainVisualDrawProps> = (props) => {
  const { theme, progress, width = 720, height, title, className, idPrefix = 'vt', latexMode, description } = props;
  const { variableLabel = 'x', derivativeLabel = "f'(x)", functionLabel = 'f(x)', highlightColumn } = props;
  const { colors, stroke } = theme;
  const arrowId = useSvgId('arrow', idPrefix);
  const hatchId = useSvgId('hatch', idPrefix);
  const model = readVariationTable(props);
  const layout = layoutVariationTable({
    model,
    rowLabels: [variableLabel, derivativeLabel, functionLabel],
    theme,
    width,
    height,
    top: title ? 44 : 20,
    latex: latexMode === 'svg-foreign-object',
  });
  const { fontSize, table, rows, centers, barHalf } = layout;
  const [top, signTop, valueTop, bottom] = rows;
  const signY = (signTop + valueTop) / 2;
  const shown = progress > SHOWN_AFTER;
  const label = { fontSize, latexMode, fill: colors.textPrimary };
  const line = { stroke: colors.axis, strokeWidth: stroke.axis };
  const trendColor = { '+': colors.accent, '-': colors.secondary, '0': colors.textSecondary };

  return (
    <SvgFrame theme={theme} width={layout.width} height={layout.height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={5} />
        {layout.gaps.length > 0 ? (
          <pattern id={hatchId} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1={0} y1={0} x2={0} y2={7} stroke={colors.axis} strokeWidth={stroke.grid} />
          </pattern>
        ) : null}
      </defs>

      <g data-part="frame">
        <rect {...line} x={table.x} y={top} width={table.width} height={bottom - top} fill={colors.surface} rx={theme.radius.md} />
        <line {...line} x1={table.labelRight} y1={top} x2={table.labelRight} y2={bottom} />
        <line {...line} x1={table.x} y1={signTop} x2={table.x + table.width} y2={signTop} />
        <line {...line} x1={table.x} y1={valueTop} x2={table.x + table.width} y2={valueTop} />
      </g>

      {highlightColumn !== undefined ? (
        <rect
          data-part="highlight"
          x={layout.columnBoxes[highlightColumn].left - fontSize * 0.5}
          y={top}
          width={layout.columnBoxes[highlightColumn].right - layout.columnBoxes[highlightColumn].left + fontSize}
          height={bottom - top}
          fill={colors.highlight}
          fillOpacity={0.12}
        />
      ) : null}

      {[
        [variableLabel, (top + signTop) / 2],
        [derivativeLabel, signY],
        [functionLabel, (valueTop + bottom) / 2],
      ].map(([text, y]) => (
        <MathTextLabel key={y} {...label} part="row-label" x={(table.x + table.labelRight) / 2} y={Number(y)} text={String(text)} />
      ))}

      {layout.gaps.map(({ interval, left, right }) => (
        <rect
          key={`gap-${interval}`}
          data-part="undefined-interval"
          x={left}
          y={signTop}
          width={right - left}
          height={bottom - signTop}
          fill={`url(#${hatchId})`}
          fillOpacity={0.55}
        />
      ))}

      {model.trends.map((trend, i) =>
        trend === '||' ? null : (
          <MathTextLabel
            key={`sign-${i}`}
            {...label}
            part="sign"
            x={(layout.columnBoxes[i].right + layout.columnBoxes[i + 1].left) / 2}
            y={signY}
            text={trend}
            fill={trendColor[trend]}
            fontSize={fontSize * 1.15}
            fontWeight={700}
          />
        ),
      )}

      {shown
        ? model.columns.map(({ x, xNumber, split, pointSign }, i) => {
            const cx = centers[i];
            const zero = pointSign === '0';
            const onAxis = layout.values.find((value) => value.column === i && Math.abs(value.x - cx) < 1);
            const guide = { stroke: colors.grid, strokeWidth: stroke.grid, strokeDasharray: '3 4' };
            const bars = (from: number, to: number) =>
              [-barHalf, barHalf].map((offset) => (
                <line key={offset} {...line} x1={cx + offset} y1={from} x2={cx + offset} y2={to} />
              ));
            return (
              <g key={`column-${i}`}>
                <MathTextLabel {...label} part="x-value" x={cx} y={(top + signTop) / 2} text={x} />
                {zero ? (
                  <>
                    <line {...guide} x1={cx} y1={signTop} x2={cx} y2={signY - fontSize * 0.7} />
                    <line {...guide} x1={cx} y1={signY + fontSize * 0.7} x2={cx} y2={valueTop} />
                    <MathTextLabel {...label} part="point-sign" x={cx} y={signY} text="0" />
                  </>
                ) : null}
                {zero && onAxis ? (
                  <line {...guide} x1={cx} y1={valueTop} x2={cx} y2={onAxis.y - onAxis.height / 2 - fontSize * 0.2} />
                ) : null}
                {pointSign === '||' && !split ? <g data-part="point-sign">{bars(signTop, valueTop)}</g> : null}
                {split && Number.isFinite(xNumber ?? 0) ? <g data-part="point-sign">{bars(signTop, bottom)}</g> : null}
              </g>
            );
          })
        : null}

      {shown
        ? layout.arrows.map(({ interval, trend, x1, y1, x2, y2 }) => (
            <line
              key={`arrow-${interval}`}
              data-part="arrow"
              x1={x1}
              y1={y1}
              x2={x1 + (x2 - x1) * progress}
              y2={y1 + (y2 - y1) * progress}
              stroke={trendColor[trend]}
              strokeWidth={stroke.primary}
              markerEnd={`url(#${arrowId})`}
            />
          ))
        : null}

      {shown
        ? layout.values.map(({ column, text, x, y }) => (
            <MathTextLabel key={`value-${column}-${x}`} {...label} part="value" x={x} y={y} text={text} />
          ))
        : null}
    </SvgFrame>
  );
};

/** Bảng biến thiên ba hàng theo cách trình bày của SGK Việt Nam. */
export const VariationTableView: FC<VariationTableViewProps> = defineDomainVisualView(variationTableProfile, Draw);
