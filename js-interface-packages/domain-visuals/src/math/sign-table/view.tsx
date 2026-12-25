import type { FC } from 'react';
import { MEDIUM_TUNING_LIMITS } from '@webdocs/scene-renderer/theme';
import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { SvgFrame, useSvgId } from '../../svg-frame.js';
import type { ResolvedTheme } from '../../theme.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { measureMath } from '../shared/math-text.js';
import { signTableProfile } from './catalog.js';
import { readRowSigns } from './model.js';
import type { SignTableData, SignTableViewProps } from './types.js';

const OUTER = 20;

interface LayoutInput {
  readonly data: SignTableData;
  readonly theme: ResolvedTheme;
  readonly width: number;
  readonly height?: number;
  readonly top: number;
  readonly latex: boolean;
}

function layoutSignTable({ data, theme, width, height, top, latex }: LayoutInput) {
  const { xValues, rows, variableLabel = 'x' } = data;
  const labels = [variableLabel, ...rows.map((row) => row.label)];
  const floor = MEDIUM_TUNING_LIMITS[theme.medium].minTextPx.figureLabel;
  const intervals = xValues.length - 1;
  const fit = (fontSize: number) => {
    const marks = xValues.map((text) => measureMath(text, fontSize, latex).width);
    const labelWidth = Math.max(fontSize * 5, ...labels.map((text) => measureMath(text, fontSize, latex).width + fontSize * 1.6));
    const edge = fontSize * 0.9;
    const content = marks.reduce((sum, mark) => sum + mark, 0);
    return { fontSize, marks, labelWidth, edge, content, least: labelWidth + edge * 2 + content + intervals * fontSize * 1.8 };
  };
  const room = width - OUTER * 2;
  let plan = fit(theme.textSizes.label);
  while (plan.least > room && plan.fontSize > floor) plan = fit(Math.max(floor, plan.fontSize - 0.5));
  const { fontSize, marks, labelWidth, edge, content } = plan;
  // Chữ đã ở cỡ nhỏ nhất mà vẫn không vừa: hình rộng ra, không để chữ đè nhau.
  const tableWidth = Math.max(room, plan.least);
  const between = (tableWidth - labelWidth - edge * 2 - content) / intervals;
  const centers: number[] = [];
  let cursor = OUTER + labelWidth + edge;
  for (const mark of marks) {
    centers.push(cursor + mark / 2);
    cursor += mark + between;
  }

  const least = labels.map((text, index) => {
    const texts = index === 0 ? [text, ...xValues] : [text];
    return Math.max(fontSize * 2.4, ...texts.map((value) => measureMath(value, fontSize, latex).height + fontSize * 0.9));
  });
  const natural = least.reduce((sum, row) => sum + row, 0);
  const spare = Math.max(0, (height ?? 0) - top - OUTER - natural) / least.length;
  const tops = [top];
  for (const row of least) tops.push(tops[tops.length - 1] + row + spare);
  return {
    fontSize,
    centers,
    tops,
    labelRight: OUTER + labelWidth,
    tableWidth,
    width: Math.max(width, tableWidth + OUTER * 2),
    height: Math.max(height ?? 0, tops[tops.length - 1] + OUTER),
  };
}

const Draw: FC<SignTableData & DomainVisualDrawProps> = (props) => {
  const { theme, progress, width = 700, height, title, className, idPrefix = 'st', latexMode, description } = props;
  const { xValues, rows, variableLabel = 'x' } = props;
  const { colors, stroke } = theme;
  const hatchId = useSvgId('hatch', idPrefix);
  const latex = latexMode === 'svg-foreign-object';
  const layout = layoutSignTable({ data: props, theme, width, height, top: title ? 44 : 20, latex });
  const { fontSize, centers, tops, labelRight, tableWidth } = layout;
  const bottom = tops[tops.length - 1];
  const right = OUTER + tableWidth;
  const label = { fontSize, latexMode, fill: colors.textPrimary };
  const line = { stroke: colors.axis, strokeWidth: stroke.axis };
  // Chừa chỗ cho số 0 đứng ngay ở đầu khoảng không xác định.
  const hatchInset = fontSize * 0.6;
  const barHalf = Math.max(2.5, fontSize * 0.15);

  return (
    <SvgFrame theme={theme} width={layout.width} height={layout.height} title={title} ariaLabel={description} className={className}>
      <defs>
        <pattern id={hatchId} width={7} height={7} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1={0} y1={0} x2={0} y2={7} stroke={colors.axis} strokeWidth={stroke.grid} />
        </pattern>
      </defs>
      <g data-part="frame">
        <rect x={OUTER} y={tops[0]} width={tableWidth} height={bottom - tops[0]} fill={colors.surface} rx={theme.radius.md} />
        {rows.map((row, index) =>
          row.role === 'result' ? (
            <rect
              key={index}
              x={OUTER}
              y={tops[index + 1]}
              width={tableWidth}
              height={tops[index + 2] - tops[index + 1]}
              fill={colors.surfaceElevated}
              rx={theme.radius.md}
            />
          ) : null,
        )}
        {rows.map((_, index) => (
          <line key={index} {...line} x1={OUTER} y1={tops[index + 1]} x2={right} y2={tops[index + 1]} />
        ))}
        <rect {...line} x={OUTER} y={tops[0]} width={tableWidth} height={bottom - tops[0]} fill="none" rx={theme.radius.md} />
        <line {...line} x1={labelRight} y1={tops[0]} x2={labelRight} y2={bottom} />
      </g>

      <MathTextLabel {...label} part="row-label" x={(OUTER + labelRight) / 2} y={(tops[0] + tops[1]) / 2} text={variableLabel} />
      {xValues.map((text, index) => (
        <MathTextLabel key={index} {...label} part="x-value" x={centers[index]} y={(tops[0] + tops[1]) / 2} text={text} />
      ))}

      {rows.map((row, rowIndex) => {
        const [from, to] = [tops[rowIndex + 1], tops[rowIndex + 2]];
        const y = (from + to) / 2;
        const { intervals, points } = readRowSigns(row);
        const lit = Math.min(1, Math.max(0, progress * rows.length - rowIndex));
        return (
          <g key={rowIndex} opacity={0.25 + 0.75 * lit}>
            <MathTextLabel {...label} part="row-label" x={(OUTER + labelRight) / 2} y={y} text={row.label} />
            {intervals.map((sign, index) =>
              sign === '||' ? (
                <rect
                  key={`sign-${index}`}
                  data-part="undefined-interval"
                  x={centers[index] + hatchInset}
                  y={from}
                  width={centers[index + 1] - centers[index] - hatchInset * 2}
                  height={to - from}
                  fill={`url(#${hatchId})`}
                  fillOpacity={0.55}
                />
              ) : (
                <MathTextLabel
                  key={`sign-${index}`}
                  {...label}
                  part="sign"
                  x={(centers[index] + centers[index + 1]) / 2}
                  y={y}
                  text={sign}
                  fill={sign === '+' ? colors.accent : colors.secondary}
                  fontSize={fontSize * 1.15}
                  fontWeight={700}
                />
              ),
            )}
            {points.map((point, index) => {
              const x = centers[index + 1];
              if (point === '0') return <MathTextLabel key={`point-${index}`} {...label} part="point-sign" x={x} y={y} text="0" />;
              if (point === '||') {
                return (
                  <g key={`point-${index}`} data-part="point-sign">
                    <line {...line} x1={x - barHalf} y1={from} x2={x - barHalf} y2={to} />
                    <line {...line} x1={x + barHalf} y1={from} x2={x + barHalf} y2={to} />
                  </g>
                );
              }
              // Vạch đơn như trong SGK: tại mốc này dòng khác 0 nên giữ nguyên dấu.
              return (
                <line key={`point-${index}`} stroke={colors.borderStrong} strokeWidth={stroke.grid} x1={x} y1={from + (to - from) * 0.2} x2={x} y2={to - (to - from) * 0.2} />
              );
            })}
          </g>
        );
      })}
    </SvgFrame>
  );
};

/** Bảng xét dấu theo cách trình bày của SGK Việt Nam. */
export const SignTableView: FC<SignTableViewProps> = defineDomainVisualView(signTableProfile, Draw);
