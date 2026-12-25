import { defineDomainVisualView, type DomainVisualDrawProps } from '../../domain-visual-view.js';
import { ArrowMarker, SvgFrame, useSvgId } from '../../svg-frame.js';
import type { ResolvedTheme } from '../../theme.js';
import { Arrow } from '../shared/arrow.js';
import { QuantityLabel, measureLabel } from '../shared/quantity-label.js';
import { electricCircuitProfile } from './catalog.js';
import { HALF_WIDTH, MAX_SCALE, isInstantaneous, isOpen, isSource, sidesOf, unsteadyCause } from './model.js';
import type { CircuitElement, ElectricCircuitData } from './types.js';

const PLATE = 18;

interface SymbolProps {
  readonly element: CircuitElement;
  readonly theme: ResolvedTheme;
  readonly cx: number;
  readonly cy: number;
  readonly scale: number;
  readonly color: string;
  /** Cực dương ở bên phải (1) hay bên trái (−1), để dòng điện ra khỏi cực dương. */
  readonly plusSide: 1 | -1;
}

/** Ký hiệu theo sách giáo khoa Vật lí Việt Nam: điện trở là hình chữ nhật, cực dương của nguồn là vạch dài mảnh. */
function CircuitSymbol({ element: { kind, state }, theme, cx, cy, scale: s, color, plusSide }: SymbolProps) {
  const half = HALF_WIDTH[kind] * s;
  const line = theme.stroke.axis + 0.9;
  switch (kind) {
    case 'source': {
      const [plus, minus] = [cx + plusSide * half, cx - plusSide * half];
      return (
        <g stroke={color}>
          <line data-part="plate-plus" x1={plus} y1={cy - PLATE * s} x2={plus} y2={cy + PLATE * s} strokeWidth={line} />
          <line data-part="plate-minus" x1={minus} y1={cy - 9 * s} x2={minus} y2={cy + 9 * s} strokeWidth={line * 2.1} />
          <g strokeWidth={line * 0.8}>
            <path d={`M ${plus + plusSide * 6 * s} ${cy - 11 * s} h ${plusSide * 7 * s} m ${-plusSide * 3.5 * s} ${-3.5 * s} v ${7 * s}`} fill="none" />
            <path d={`M ${minus - plusSide * 6 * s} ${cy - 11 * s} h ${-plusSide * 7 * s}`} fill="none" />
          </g>
        </g>
      );
    }
    case 'ac-source':
      return (
        <g fill="none" stroke={color} strokeWidth={line}>
          <circle cx={cx} cy={cy} r={half} fill={theme.colors.surface} />
          <path d={`M ${cx - 9 * s} ${cy} q ${4.5 * s} ${-10 * s} ${9 * s} 0 t ${9 * s} 0`} />
        </g>
      );
    case 'capacitor':
      return (
        <g stroke={color} strokeWidth={line * 1.3}>
          <line x1={cx - half} y1={cy - 15 * s} x2={cx - half} y2={cy + 15 * s} />
          <line x1={cx + half} y1={cy - 15 * s} x2={cx + half} y2={cy + 15 * s} />
        </g>
      );
    case 'inductor': {
      const radius = half / 4;
      return (
        <path
          d={`M ${cx - half} ${cy} ${`a ${radius} ${radius * 1.25} 0 0 1 ${radius * 2} 0 `.repeat(4)}`}
          fill="none"
          stroke={color}
          strokeWidth={line}
          strokeLinejoin="round"
        />
      );
    }
    case 'switch': {
      const r = 3 * s;
      const lift = state === 'open' ? 14 * s : 0;
      return (
        <g stroke={color} strokeWidth={line}>
          <line x1={cx - half + r} y1={cy} x2={cx + half - r - (state === 'open' ? 2 * s : 0)} y2={cy - lift} strokeLinecap="round" />
          <circle cx={cx - half + r} cy={cy} r={r} fill={theme.colors.background} />
          <circle cx={cx + half - r} cy={cy} r={r} fill={theme.colors.background} />
        </g>
      );
    }
    case 'resistor':
      return (
        <rect x={cx - half} y={cy - 8 * s} width={half * 2} height={16 * s} fill={theme.colors.surface} stroke={color} strokeWidth={line} />
      );
  }
}

/** Mạch điện nối tiếp một vòng; dòng điện chạy cùng chiều kim đồng hồ. */
function ElectricCircuitDrawing({
  elements,
  currentLabel: written,
  theme,
  progress: p,
  width = 560,
  height = 280,
  title,
  className,
  idPrefix = 'ec',
  latexMode,
  description,
}: ElectricCircuitData & DomainVisualDrawProps) {
  const arrowId = useSvgId('arrow', idPrefix);
  const { colors, stroke } = theme;
  const fontSize = theme.textSizes.figureLabel;
  const scale = Math.min(MAX_SCALE, fontSize / 13);
  const labelOffset = PLATE * scale + fontSize * 0.75;
  const margin = labelOffset + fontSize * 0.7 + 6;
  const left = 56;
  const right = width - 56;
  const top = (title ? 34 : 0) + margin;
  const bottom = height - margin;

  /** Chia chỗ theo bề rộng nhãn để nhãn dài không chạm nhãn bên cạnh. */
  const arrange = (side: readonly CircuitElement[], y: number, plusSide: 1 | -1) => {
    const widths = side.map(({ kind, label, value }) =>
      Math.max(HALF_WIDTH[kind] * 2 * scale + 12, ...[label, value ?? ''].map((text) => measureLabel(theme, text).width)),
    );
    const gap = (right - left - widths.reduce((sum, item) => sum + item, 0)) / (side.length + 1);
    let x = left;
    return side.map((element, index) => {
      const cx = x + gap + widths[index] / 2;
      x += gap + widths[index];
      return { element, cx, cy: y, plusSide };
    });
  };
  const sides = sidesOf(elements);
  const upper = arrange(sides.top, top, 1);
  const lower = arrange(sides.bottom, bottom, -1);

  /** Các điểm của vòng dây theo chiều dòng điện; mỗi phần tử để lại một khoảng hở đúng bằng ký hiệu. */
  const halfOf = ({ kind }: CircuitElement) => HALF_WIDTH[kind] * scale;
  const loop = [
    { x: left, y: top },
    ...upper.flatMap(({ element, cx }) => [{ x: cx - halfOf(element), y: top }, { x: cx + halfOf(element), y: top }]),
    { x: right, y: top },
    { x: right, y: bottom },
    ...[...lower].reverse().flatMap(({ element, cx }) => [{ x: cx + halfOf(element), y: bottom }, { x: cx - halfOf(element), y: bottom }]),
    { x: left, y: bottom },
    { x: left, y: top },
  ];
  const isSymbol = (index: number) => {
    const insideTop = index >= 1 && index <= upper.length * 2 && index % 2 === 1;
    const start = upper.length * 2 + 3;
    return insideTop || (index >= start && index < start + lower.length * 2 && (index - start) % 2 === 0);
  };

  const wire = stroke.axis + 0.7;
  const middle = (top + bottom) / 2;
  const arrowWidth = wire + 0.8;
  const head = fontSize * 0.95;
  const closed = !isOpen({ elements });
  // Không có dòng ổn định thì không vẽ mũi tên; nhãn "I = 0" vẫn hiện nếu người soạn ghi.
  const circuit = { elements, currentLabel: written };
  const flowing = closed && (!unsteadyCause(circuit) || isInstantaneous(circuit));
  const currentLabel = written ?? 'I';

  return (
    <SvgFrame theme={theme} width={width} height={height} title={title} ariaLabel={description} className={className}>
      <defs>
        <ArrowMarker id={arrowId} size={head / arrowWidth} />
      </defs>

      <g stroke={colors.axis} strokeWidth={wire} strokeLinecap="square">
        {loop.slice(1).map((to, index) =>
          isSymbol(index) ? null : <line key={index} data-part="wire" x1={loop[index].x} y1={loop[index].y} x2={to.x} y2={to.y} />,
        )}
      </g>

      {[...upper, ...lower].map(({ element, cx, cy, plusSide }) => {
        const outside = cy === top ? -labelOffset : labelOffset;
        return (
          <g key={element.id} data-part="element" opacity={0.3 + 0.7 * p}>
            <CircuitSymbol
              element={element}
              theme={theme}
              cx={cx}
              cy={cy}
              scale={scale}
              color={isSource(element) ? colors.accent : colors.secondary}
              plusSide={plusSide}
            />
            <QuantityLabel theme={theme} x={cx} y={cy + outside} text={element.label} fill={colors.textPrimary} part="element-label" latexMode={latexMode} />
            {element.value ? (
              <QuantityLabel theme={theme} x={cx} y={cy - outside} text={element.value} fill={colors.textSecondary} part="element-value" latexMode={latexMode} />
            ) : null}
          </g>
        );
      })}

      {flowing ? (
        <Arrow
          part="current"
          from={{ x: left, y: middle + head * 0.9 }}
          to={{ x: left, y: middle - head * 0.9 }}
          stroke={colors.accent}
          strokeWidth={arrowWidth}
          markerId={arrowId}
          head={head}
        />
      ) : null}
      {flowing || (closed && written) ? (
        <QuantityLabel
          theme={theme}
          x={left + head * 0.6 + 6}
          y={middle}
          text={currentLabel}
          textAnchor="start"
          fill={colors.accent}
          part="current-label"
          latexMode={latexMode}
        />
      ) : null}
    </SvgFrame>
  );
}

export const ElectricCircuitView = defineDomainVisualView(electricCircuitProfile, ElectricCircuitDrawing);
