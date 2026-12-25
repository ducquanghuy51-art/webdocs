import type { FC } from 'react';
import type { PlotPoint } from '../../contracts/science.js';
import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkFromColor, seriesLineStyle } from '../../figure-colors.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { formatNumberVi } from '../shared/math-text.js';
import { coordinatePlaneProfile } from './catalog.js';
import { DOT, layoutCoordinatePlane } from './layout.js';
import { branchesOf, holesOf, pointsOf } from './model.js';
import type { CoordinateCurveItem, CoordinatePlaneData, CoordinatePlaneViewProps } from './types.js';

/** Phần đường đã vẽ tới; điểm cuối trượt đều giữa hai điểm mẫu. */
function drawnPart(curve: CoordinateCurveItem, data: CoordinatePlaneData, progress: number): readonly PlotPoint[] {
  const all = pointsOf(curve, data);
  const reach = (all.length - 1) * progress;
  const whole = Math.floor(reach);
  const [from, to] = [all[whole], all[whole + 1]];
  const part = reach - whole;
  return [...all.slice(0, whole + 1), ...(to && part > 0 ? [{ x: from.x + (to.x - from.x) * part, y: from.y + (to.y - from.y) * part }] : [])];
}

const Draw: FC<CoordinatePlaneData & DomainVisualDrawProps> = (props) => {
  const { theme, progress, width = 560, height = 340, title, className, idPrefix = 'cp', latexMode, description } = props;
  const { curves, points = [] } = props;
  const { colors, stroke } = theme;
  const arrowId = useSvgId('arrow', idPrefix);
  const latex = latexMode === 'svg-foreign-object';
  const layout = layoutCoordinatePlane({ data: props, theme, width, height, hasTitle: Boolean(title), latex });
  const { plot, project, axisX, axisY, xTicks, yTicks, origin, tickSize, nameSize, labelSize } = layout;
  const [right, bottom] = [plot.x + plot.width, plot.y + plot.height];

  const tick = { fontSize: tickSize, latexMode, fill: colors.textSecondary };
  const name = { fontSize: nameSize, latexMode, fill: colors.axis };
  const label = { fontSize: labelSize, latexMode, haloColor: colors.surface };
  const axis = { stroke: colors.axis, strokeWidth: stroke.axis, markerEnd: `url(#${arrowId})` };
  const grid = { stroke: colors.grid, strokeWidth: stroke.grid };

  return (
    <SvgFrame theme={theme} width={layout.width} height={layout.height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} />
      </defs>
      <g data-part="frame">
        <rect {...plot} {...grid} fill={colors.surface} />
        {xTicks.map(({ value, x }) => <line key={`x${value}`} {...grid} x1={x} y1={plot.y} x2={x} y2={bottom} />)}
        {yTicks.map(({ value, y }) => <line key={`y${value}`} {...grid} x1={plot.x} y1={y} x2={right} y2={y} />)}
      </g>
      {xTicks.map(({ value, x, labelled }) =>
        labelled ? <MathTextLabel key={value} {...tick} part="x-tick" x={x} y={layout.xTickY} text={formatNumberVi(value)} /> : null,
      )}
      {yTicks.map(({ value, y, labelled }) =>
        labelled ? <MathTextLabel key={value} {...tick} part="y-tick" x={layout.yTickX} y={y} text={formatNumberVi(value)} textAnchor="end" /> : null,
      )}
      <line {...axis} data-part="x-axis" x1={plot.x} y1={axisY} x2={right + 10} y2={axisY} />
      <line {...axis} data-part="y-axis" x1={axisX} y1={bottom} x2={axisX} y2={plot.y - 10} />
      <MathTextLabel {...name} part="axis-name" x={right + 14 + nameSize * 0.4} y={layout.xNameY} text="x" />
      <MathTextLabel {...name} part="axis-name" x={layout.yNameX} y={plot.y - 6 - nameSize * 0.4} text="y" />
      {origin ? <MathTextLabel {...tick} {...origin} part="origin" text="O" haloColor={colors.surface} /> : null}

      {progress > 0
        ? curves.map((curve, index) => {
            const d = branchesOf(drawnPart(curve, props, progress), props)
              .map((branch) => branch.map(project).map(({ x, y }, i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)}`).join(' '))
              .join(' ');
            return d ? <path key={index} data-part="curve" d={d} fill="none" strokeLinejoin="round" {...seriesLineStyle(theme, index)} /> : null;
          })
        : null}
      {curves.map((curve, index) =>
        holesOf(curve, props)
          .filter(({ x }) => progress > 0 && x <= props.xMin + (props.xMax - props.xMin) * progress)
          .map((hole) => {
            const { x, y } = project(hole);
            return <circle key={`${index}-${hole.x}`} data-part="hole" cx={x} cy={y} r={DOT} fill={colors.surface} stroke={colors.series[index]} strokeWidth={stroke.primary} />;
          }),
      )}
      {progress > 0.7
        ? layout.curveLabels.map((placed, index) =>
            placed ? (
              <MathTextLabel
                key={index}
                {...label}
                part="curve-label"
                x={placed.x}
                y={placed.y}
                text={curves[index].label!}
                fill={inkFromColor(theme, colors.series[index], colors.surface)}
              />
            ) : null,
          )
        : null}
      {progress > 0.1
        ? points.map((point, index) => {
            const { x, y } = project(point);
            const placed = layout.pointLabels[index];
            return (
              <g key={index}>
                <circle data-part="point" cx={x} cy={y} r={DOT} fill={colors.highlight} stroke={colors.surface} strokeWidth={stroke.grid * 1.5} />
                {placed ? <MathTextLabel {...label} part="point-label" x={placed.x} y={placed.y} text={point.label!} fill={colors.textPrimary} /> : null}
              </g>
            );
          })
        : null}
    </SvgFrame>
  );
};

/** Hệ trục Oxy với đồ thị hàm số, đường gấp khúc và điểm có tên. */
export const CoordinatePlaneView: FC<CoordinatePlaneViewProps> = defineDomainVisualView(coordinatePlaneProfile, Draw);
