import type { FC } from 'react';
import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { inkFromColor } from '../../figure-colors.js';
import { SvgFrame } from '../../svg-frame.js';
import { MathTextLabel } from '../shared/math-text-label.js';
import { geometryCanvasProfile } from './catalog.js';
import { DOT, layoutGeometryCanvas } from './layout.js';
import type { GeometryCanvasData, GeometryCanvasViewProps } from './types.js';

const Draw: FC<GeometryCanvasData & DomainVisualDrawProps> = (props) => {
  const { theme, progress, width = 480, height = 320, title, className, latexMode, description, points, segments = [], polygons = [] } = props;
  const { colors, stroke } = theme;
  const latex = latexMode === 'svg-foreign-object';
  const layout = layoutGeometryCanvas({ data: props, theme, width, height, hasTitle: Boolean(title), latex });
  const label = { fontSize: layout.labelSize, latexMode, haloColor: colors.background };
  const details = progress > 0.7;

  return (
    <SvgFrame theme={theme} width={layout.width} height={layout.height} title={title} ariaLabel={description} className={className}>
      {polygons.map((polygon, index) => (
        <polygon
          key={index}
          data-part="polygon"
          points={polygon.points.map((id) => layout.at(id)).map(({ x, y }) => `${x.toFixed(2)},${y.toFixed(2)}`).join(' ')}
          fill={colors.accent}
          fillOpacity={0.14}
          stroke={colors.accent}
          strokeWidth={stroke.axis}
          strokeLinejoin="round"
          opacity={progress}
        />
      ))}
      {layout.rings.map(({ x, y, r }, index) => (
        <circle key={index} data-part="circle" cx={x} cy={y} r={r * progress} fill="none" stroke={colors.secondary} strokeWidth={stroke.axis} />
      ))}
      {details
        ? layout.marks.map(({ path }, index) => (
            <path key={index} data-part="angle" d={path} fill="none" stroke={colors.highlight} strokeWidth={stroke.axis} strokeLinejoin="round" />
          ))
        : null}
      {layout.sides.map(({ start, end }, index) => (
        <line
          key={index}
          data-part="segment"
          x1={start.x}
          y1={start.y}
          x2={start.x + (end.x - start.x) * progress}
          y2={start.y + (end.y - start.y) * progress}
          stroke={colors.axis}
          strokeWidth={stroke.primary}
          strokeLinecap="round"
          strokeDasharray={segments[index].dashed ? '6 5' : undefined}
        />
      ))}
      {details
        ? layout.segmentLabels.map((item, index) => <MathTextLabel key={index} {...label} {...item} part="segment-label" fill={colors.textPrimary} />)
        : null}
      {details
        ? layout.angleLabels.map((item, index) => (
            <MathTextLabel key={index} {...label} {...item} part="angle-label" fill={inkFromColor(theme, colors.highlight)} />
          ))
        : null}
      {points.map(({ id }, index) => (
        <g key={id}>
          <circle data-part="point" cx={layout.spots[index].x} cy={layout.spots[index].y} r={DOT} fill={colors.accent} stroke={colors.background} strokeWidth={stroke.grid} />
          <MathTextLabel {...label} {...layout.pointLabels[index]} part="point-label" fill={colors.textPrimary} />
        </g>
      ))}
    </SvgFrame>
  );
};

/** Hình học phẳng: điểm, đoạn, đường tròn, đa giác và góc, giữ tỉ lệ 1:1. */
export const GeometryCanvasView: FC<GeometryCanvasViewProps> = defineDomainVisualView(geometryCanvasProfile, Draw);
