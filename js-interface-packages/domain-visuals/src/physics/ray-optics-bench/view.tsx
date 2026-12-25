import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import type { Segment } from '../../label-layout.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import { Arrow } from '../shared/arrow.js';
import { QuantityLabel } from '../shared/quantity-label.js';
import { rayOpticsBenchProfile } from './catalog.js';
import { readoutOf } from './describe.js';
import { layoutRayOpticsBench } from './layout.js';
import { imageOf } from './model.js';
import type { RayOpticsBenchData } from './types.js';

/** Nét của tia (2): chấm gạch, khác hẳn nét đứt ngắn dành cho đường kéo dài và ảnh ảo. */
const CENTRAL_DASH = '14 4 2.5 4';
const VIRTUAL_DASH = '5 4';

/** Đường đi của tia sáng qua thấu kính mỏng; trục ngang và trục dọc có thang riêng. */
function RayOpticsBenchDrawing({
  theme,
  progress: p,
  width = 560,
  height = 280,
  title,
  className,
  idPrefix = 'ro',
  latexMode,
  description,
  ...data
}: RayOpticsBenchData & DomainVisualDrawProps) {
  const arrowId = useSvgId('arrow', idPrefix);
  const imageArrowId = useSvgId('image-arrow', idPrefix);
  const { colors, stroke } = theme;
  const layout = layoutRayOpticsBench(data, theme, width, height, Boolean(title));
  const { axisY, lens } = layout;
  const { virtual } = imageOf(data);
  const converging = data.focalLength > 0;

  const thick = Math.min(stroke.primary, 3) + 0.2;
  const thin = Math.max(1.8, thick * 0.72);
  const head = theme.textSizes.figureLabel * 0.75;
  const markerSize = head / thin;
  const ink = {
    'ray-parallel': colors.highlight,
    'ray-central': colors.tones.info.ink,
    object: colors.secondary,
    image: colors.accent,
    point: colors.textPrimary,
  } as const;
  const wing = 7 * (converging ? 1 : -1);

  const ray = (part: 'ray-parallel' | 'ray-central', [from, to]: Segment, ratio = 0.55) => {
    const length = Math.hypot(to.x - from.x, to.y - from.y) || 1;
    const unit = { x: (to.x - from.x) / length, y: (to.y - from.y) / length };
    const tip = { x: from.x + (to.x - from.x) * ratio, y: from.y + (to.y - from.y) * ratio };
    return (
      <g key={`${from.x}-${to.x}`}>
        <line
          data-part={part}
          x1={from.x}
          y1={from.y}
          x2={to.x}
          y2={to.y}
          stroke={ink[part]}
          strokeWidth={thin}
          strokeDasharray={part === 'ray-central' ? CENTRAL_DASH : undefined}
        />
        <Arrow
          part="ray-direction"
          from={{ x: tip.x - unit.x * head, y: tip.y - unit.y * head }}
          to={tip}
          stroke={ink[part]}
          strokeWidth={thin}
          markerId={arrowId}
          head={head}
        />
      </g>
    );
  };
  const bodyHead = markerSize * thick;
  // Ảnh rất nhỏ thì đầu mũi tên nhỏ theo, để còn thấy thân.
  const imageHead = layout.image ? Math.min(bodyHead, Math.abs(layout.image[1].y - layout.image[0].y) * 0.55) : bodyHead;
  const [f1, f2] = layout.foci;
  const visible = p > 0 ? layout.labels : layout.labels.filter(({ role }) => role === 'object' || role === 'point');

  return (
    <SvgFrame theme={theme} width={width} height={height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={markerSize} />
        <ArrowMarker id={imageArrowId} size={imageHead / thick} />
      </defs>

      <line data-part="axis" x1={12} y1={axisY} x2={width - 12} y2={axisY} stroke={colors.axis} strokeWidth={stroke.axis} />

      {converging ? (
        <path
          d={`M ${lens.x} ${lens.top} Q ${lens.x + 14} ${axisY} ${lens.x} ${lens.bottom} Q ${lens.x - 14} ${axisY} ${lens.x} ${lens.top} Z`}
          fill={colors.accent}
          fillOpacity={0.12}
        />
      ) : (
        <path
          d={`M ${lens.x - 8} ${lens.top} H ${lens.x + 8} Q ${lens.x - 4} ${axisY} ${lens.x + 8} ${lens.bottom} H ${lens.x - 8} Q ${lens.x + 4} ${axisY} ${lens.x - 8} ${lens.top} Z`}
          fill={colors.accent}
          fillOpacity={0.12}
        />
      )}
      <line data-part="lens" x1={lens.x} y1={lens.top} x2={lens.x} y2={lens.bottom} stroke={colors.accent} strokeWidth={thick} />
      <g fill="none" stroke={colors.accent} strokeWidth={thick} strokeLinejoin="round" strokeLinecap="round">
        <polyline points={`${lens.x - 7},${lens.top + wing} ${lens.x},${lens.top} ${lens.x + 7},${lens.top + wing}`} />
        <polyline points={`${lens.x - 7},${lens.bottom - wing} ${lens.x},${lens.bottom} ${lens.x + 7},${lens.bottom - wing}`} />
      </g>

      {[f1, f2].map(({ x }, index) => (
        <g key={index}>
          <line data-part="focus" x1={x} y1={axisY - 5} x2={x} y2={axisY + 5} stroke={colors.axis} strokeWidth={stroke.axis} />
          <circle cx={x} cy={axisY} r={3} fill={colors.textPrimary} />
        </g>
      ))}
      <circle cx={lens.x} cy={axisY} r={3} fill={colors.textPrimary} />
      <Arrow
        part="object"
        from={layout.object[0]}
        to={layout.object[1]}
        stroke={ink.object}
        strokeWidth={thick}
        markerId={arrowId}
        head={bodyHead}
      />

      {p > 0 ? (
        <g opacity={p}>
          {layout.extensions.map(({ ray: part, line: [from, to] }) => (
            <line
              key={part}
              data-part="ray-extension"
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              stroke={ink[part]}
              strokeWidth={thin * 0.8}
              strokeDasharray={VIRTUAL_DASH}
            />
          ))}
          {ray('ray-parallel', layout.parallelRay[0], 0.5)}
          {ray('ray-parallel', layout.parallelRay[1], 0.45)}
          {ray('ray-central', layout.centralRay, 0.24)}
          {layout.image ? (
            <Arrow
              part="image"
              from={layout.image[0]}
              to={layout.image[1]}
              stroke={ink.image}
              strokeWidth={thick}
              markerId={imageArrowId}
              head={imageHead}
              dash={virtual ? VIRTUAL_DASH : undefined}
            />
          ) : null}
        </g>
      ) : null}

      {visible.map(({ x, y, text, role }) => (
        <g key={text} opacity={role === 'object' || role === 'point' ? undefined : p}>
          <QuantityLabel
            theme={theme}
            latexMode={latexMode}
            x={x}
            y={y}
            text={text}
            fill={ink[role]}
            part={role === 'object' ? 'object-label' : role === 'image' ? 'image-label' : role === 'point' ? 'point-label' : 'ray-label'}
          />
        </g>
      ))}

      {layout.note ? (
        <QuantityLabel theme={theme} x={width - 14} y={layout.noteY} text={layout.note} textAnchor="end" fontWeight={400} fill={colors.textSecondary} part="note" />
      ) : null}
      <QuantityLabel
        theme={theme}
        latexMode={latexMode}
        x={width - 14}
        y={layout.readoutY}
        text={readoutOf(data)}
        textAnchor="end"
        fill={colors.textSecondary}
        part="readout"
      />
    </SvgFrame>
  );
}

export const RayOpticsBenchView = defineDomainVisualView(rayOpticsBenchProfile, RayOpticsBenchDrawing);
