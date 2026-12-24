import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTokens, type DomainVisualBaseProps } from '../theme.js';
import { SvgFrame, fmtNum } from '../svg-frame.js';
import { SvgMathLabel } from '../math-label.js';
import { computeLabelPillWidth, formatScientificText, trimEndpoint } from '../geometry-utils.js';

/* ───────────── UnitCircleView ───────────── */

export interface UnitCircleViewProps extends DomainVisualBaseProps {
  /** Góc hiển thị (độ). Nhân với `progress` để tạo hoạt ảnh quét góc. */
  readonly angleDeg: number;
  readonly showSin?: boolean;
  readonly showCos?: boolean;
  readonly showTan?: boolean;
  readonly showCotAxis?: boolean;
  readonly angleLabel?: string;
  readonly pointLabel?: string;
  readonly specialAngles?: readonly number[];
}

/** Đường tròn đơn vị: điểm (cos θ, sin θ), cung góc và các đoạn sin/cos/tan. */
export const UnitCircleView: FC<UnitCircleViewProps> = ({
  angleDeg,
  showSin = true,
  showCos = true,
  showTan = false,
  showCotAxis = false,
  angleLabel,
  pointLabel,
  specialAngles = [0, 30, 45, 60, 90, 120, 135, 150, 180, 210, 225, 240, 270, 300, 315, 330],
  theme,
  tokens: overrides,
  progress,
  width = 480,
  height = 400,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'uc'}-arrow-${reactId}`;
  const bottomBarH = 44;
  const topPad = title ? 46 : 24;
  const cx = width / 2;
  const cy = topPad + (height - topPad - bottomBarH) / 2;
  const R = Math.max(56, Math.min(width - 92, height - topPad - bottomBarH - 36) / 2);
  const a = (angleDeg * p * Math.PI) / 180;
  const px = cx + R * Math.cos(a);
  const py = cy - R * Math.sin(a);
  const arcR = R * 0.24;
  const large = Math.abs(angleDeg * p) % 360 > 180 ? 1 : 0;
  const ax = cx + arcR * Math.cos(a);
  const ay = cy - arcR * Math.sin(a);
  const rawTanY = cy - R * Math.tan(a);
  const tanY = Math.max(topPad + 6, Math.min(height - bottomBarH - 6, rawTanY));
  const tanOk = showTan && Math.abs(Math.cos(a)) > 0.12;
  const cotOk = showCotAxis && Math.abs(Math.sin(a)) > 0.12;
  const cotX = cotOk ? Math.max(16, Math.min(width - 16, cx + R / Math.tan(a))) : cx;

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Unit circle" className={className} medium={medium}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.axis} />
        </marker>
      </defs>
      <line x1={cx - R - 20} y1={cy} x2={cx + R + 24} y2={cy} stroke={t.axis} strokeWidth={1.6} markerEnd={`url(#${arrowId})`} />
      <line x1={cx} y1={cy + R + 20} x2={cx} y2={cy - R - 24} stroke={t.axis} strokeWidth={1.6} markerEnd={`url(#${arrowId})`} />
      <circle cx={cx} cy={cy} r={R} fill="none" stroke={t.muted} strokeWidth={1.8} />
      {specialAngles.map((deg) => {
        const r = (deg * Math.PI) / 180;
        return <circle key={`sa-${deg}`} cx={cx + R * Math.cos(r)} cy={cy - R * Math.sin(r)} r={2.4} fill={t.muted} />;
      })}
      {/* Cardinal π markers */}
      <SvgMathLabel x={cx + R + 12} y={cy + 14} text="0" fill={t.muted} fontSize={11} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />
      <SvgMathLabel x={cx + 14} y={cy - R - 10} text={'\\frac{\\pi}{2}'} fill={t.muted} fontSize={11} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />
      <SvgMathLabel x={cx - R - 14} y={cy + 14} text={'\\pi'} fill={t.muted} fontSize={11} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />
      <SvgMathLabel x={cx + 16} y={cy + R + 10} text={'\\frac{3\\pi}{2}'} fill={t.muted} fontSize={11} fontWeight={600} dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />

      {showCos ? <line x1={cx} y1={cy} x2={px} y2={cy} stroke={t.secondary} strokeWidth={3.2} /> : null}
      {showSin ? <line x1={px} y1={cy} x2={px} y2={py} stroke={t.accent} strokeWidth={3.2} /> : null}
      {tanOk ? <line x1={cx + R} y1={cy} x2={cx + R} y2={tanY} stroke={t.highlight} strokeWidth={2.8} /> : null}
      {cotOk ? (
        <g>
          <line x1={cx - R - 16} y1={cy - R} x2={cx + R + 16} y2={cy - R} stroke={t.grid} strokeWidth={1.2} strokeDasharray="4 4" />
          <line x1={cx} y1={cy - R} x2={cotX} y2={cy - R} stroke={t.secondary} strokeWidth={2.8} />
        </g>
      ) : null}
      <line x1={cx} y1={cy} x2={px} y2={py} stroke={t.primary} strokeWidth={2.8} />
      <path d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 ${large} 0 ${ax.toFixed(1)} ${ay.toFixed(1)}`} fill="none" stroke={t.primary} strokeWidth={2} />
      <circle cx={px} cy={py} r={5.5} fill={t.primary} stroke={t.canvas} strokeWidth={1.8} />
      {pointLabel ? (
        <SvgMathLabel x={px + 10} y={py - 12} text={pointLabel} fill={t.ink} fontSize={12} fontWeight={700} textAnchor="start" dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />
      ) : null}
      <SvgMathLabel
        x={cx + arcR + 10}
        y={cy - 10}
        text={angleLabel ?? `\\theta = ${fmtNum(angleDeg * p, 0)}^\\circ`}
        fill={t.primary}
        fontSize={12}
        fontWeight={700}
        textAnchor="start"
        dominantBaseline="middle"
        latexMode={latexMode}
        haloColor={t.canvas}
      />

      {/* Clean bottom readout bar with zero clipping */}
      <line x1={16} y1={height - bottomBarH + 4} x2={width - 16} y2={height - bottomBarH + 4} stroke={t.grid} strokeWidth={1} />
      {showCos ? (
        <text x={20} y={height - 22} fill={t.secondary} fontSize={11.5} fontWeight={600} fontFamily={t.fontMono}>
          {formatScientificText(`cos θ = ${fmtNum(Math.cos(a), 3)}`)}
        </text>
      ) : null}
      {showSin ? (
        <text x={width / 2} y={height - 22} textAnchor="middle" fill={t.accent} fontSize={11.5} fontWeight={600} fontFamily={t.fontMono}>
          {formatScientificText(`sin θ = ${fmtNum(Math.sin(a), 3)}`)}
        </text>
      ) : null}
      {tanOk ? (
        <text x={width - 20} y={height - 22} textAnchor="end" fill={t.highlight} fontSize={11.5} fontWeight={600} fontFamily={t.fontMono}>
          {formatScientificText(`tan θ = ${fmtNum(Math.tan(a), 3)}`)}
        </text>
      ) : null}
      {cotOk ? (
        <text x={width - 20} y={height - 8} textAnchor="end" fill={t.secondary} fontSize={11} fontWeight={600} fontFamily={t.fontMono}>
          {formatScientificText(`cot θ = ${fmtNum(1 / Math.tan(a), 3)}`)}
        </text>
      ) : null}
    </SvgFrame>
  );
};

/* ───────────── RiemannSumView ───────────── */

export interface RiemannSumViewProps extends DomainVisualBaseProps {
  /** Hàm số cần lấy tích phân (dùng giá trị số, không eval chuỗi). */
  readonly fn: (x: number) => number;
  readonly a: number;
  readonly b: number;
  readonly n: number;
  readonly rule?: 'left' | 'right' | 'midpoint';
  readonly exactValue?: number;
}

/** Tổng Riemann: các hình chữ nhật xấp xỉ diện tích dưới đồ thị hàm số trên [a, b]. */
export const RiemannSumView: FC<RiemannSumViewProps> = ({
  fn,
  a,
  b,
  n,
  rule = 'left',
  exactValue,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 320,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'rs'}-arrow-${reactId}`;
  const count = Math.max(1, Math.min(200, Math.round(n)));
  const padL = 48;
  const padR = 28;
  const padT = title ? 54 : 32;
  const padB = 56;
  const dx = (b - a) / count;
  const samples = Array.from({ length: 121 }, (_, i) => {
    const x = a + ((b - a) * i) / 120;
    return { x, y: fn(x) };
  });
  const ys = samples.map((s) => s.y).filter(Number.isFinite);
  const minY = Math.min(0, ...ys);
  const maxY = Math.max(0.0001, ...ys);
  const span = maxY - minY || 1;
  const toX = (x: number) => padL + ((x - a) / (b - a || 1)) * (width - padL - padR);
  const toY = (y: number) => padT + ((maxY - y) / span) * (height - padT - padB);
  const curve = samples.map((s, i) => `${i === 0 ? 'M' : 'L'} ${toX(s.x).toFixed(1)} ${toY(s.y).toFixed(1)}`).join(' ');
  let sum = 0;
  const rects = Array.from({ length: count }, (_, i) => {
    const x0 = a + i * dx;
    const sampleX = rule === 'left' ? x0 : rule === 'right' ? x0 + dx : x0 + dx / 2;
    const y = fn(sampleX);
    sum += y * dx;
    return { x0, y };
  });
  const visible = Math.max(0, Math.round(count * p));
  const zeroY = toY(0);

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Riemann sum" className={className} medium={medium}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.axis} />
        </marker>
      </defs>
      {/* Horizontal gridlines + y ticks */}
      {[minY, (minY + maxY) / 2, maxY].map((yv, idx) => (
        <g key={`rs-y-${idx}`}>
          <line x1={padL} y1={toY(yv)} x2={width - padR} y2={toY(yv)} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
          <text x={padL - 8} y={toY(yv) + 4} textAnchor="end" fill={t.muted} fontSize={11}>
            {formatScientificText(fmtNum(yv, 1))}
          </text>
        </g>
      ))}
      <line x1={padL} y1={zeroY} x2={width - padR + 8} y2={zeroY} stroke={t.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      <line x1={padL} y1={height - padB} x2={padL} y2={padT - 8} stroke={t.axis} strokeWidth={1.8} markerEnd={`url(#${arrowId})`} />
      {rects.slice(0, visible).map((r, i) => {
        const yTop = toY(Math.max(0, r.y));
        const yBot = toY(Math.min(0, r.y));
        return (
          <rect
            key={`rs-${i}`}
            x={toX(r.x0)}
            y={yTop}
            width={Math.max(1, toX(r.x0 + dx) - toX(r.x0))}
            height={Math.max(0, yBot - yTop)}
            fill={r.y >= 0 ? t.primary : t.accent}
            fillOpacity={0.28}
            stroke={r.y >= 0 ? t.primary : t.accent}
            strokeWidth={count > 40 ? 0.5 : 1.4}
          />
        );
      })}
      <path d={curve} fill="none" stroke={t.ink} strokeWidth={2.6} strokeLinecap="round" />
      <text x={toX(a)} y={height - padB + 18} textAnchor="middle" fill={t.muted} fontSize={11.5} fontFamily={t.fontMono}>
        {fmtNum(a)}
      </text>
      <text x={toX(b)} y={height - padB + 18} textAnchor="middle" fill={t.muted} fontSize={11.5} fontFamily={t.fontMono}>
        {fmtNum(b)}
      </text>
      <SvgMathLabel
        x={width - padR}
        y={height - 16}
        text={
          typeof exactValue === 'number'
            ? `S_{${count}} \\approx ${fmtNum(sum, 3)},\\; \\int_{${fmtNum(a, 1)}}^{${fmtNum(b, 1)}} f(x)\\,dx = ${fmtNum(exactValue, 3)}`
            : `S_{${count}} \\approx ${fmtNum(sum, 4)}`
        }
        textAnchor="end"
        dominantBaseline="middle"
        fill={t.ink}
        fontSize={12.5}
        fontWeight={700}
        latexMode={latexMode}
      />
    </SvgFrame>
  );
};

/* ───────────── StepDerivationBoardView ───────────── */

export interface DerivationBoardStep {
  readonly expression: string;
  readonly reason?: string;
}

export interface StepDerivationBoardViewProps extends DomainVisualBaseProps {
  readonly steps: readonly DerivationBoardStep[];
  /** Chỉ số bước nhấn mạnh (mặc định: bước mới nhất đang hiện). */
  readonly activeStep?: number;
}

/** Bảng biến đổi từng bước: mỗi dòng gồm biểu thức và lý do biến đổi, lộ dần theo progress. */
export const StepDerivationBoardView: FC<StepDerivationBoardViewProps> = ({
  steps,
  activeStep,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padT = title ? 50 : 20;
  const rowH = 60;
  const cardH = rowH - 8;
  const h = height ?? padT + steps.length * rowH + 14;
  const shown = p * steps.length;
  const current = activeStep ?? Math.max(0, Math.min(steps.length - 1, Math.ceil(shown) - 1));

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={h}
      title={title}
      ariaLabel="Step derivation board"
      className={className}
      medium={medium}
    >
      {steps.length > 1 ? (
        <line
          x1={38}
          y1={padT + cardH / 2}
          x2={38}
          y2={padT + (steps.length - 1) * rowH + cardH / 2}
          stroke={t.grid}
          strokeWidth={2}
        />
      ) : null}
      {steps.map((s, i) => {
        const y = padT + i * rowH;
        const op = Math.max(0, Math.min(1, shown - i));
        const active = i === current;
        return (
          <g key={`sd-${i}`} opacity={op}>
            <rect
              x={16}
              y={y}
              width={width - 32}
              height={cardH}
              rx={10}
              fill={active ? t.primary : t.surface}
              fillOpacity={active ? 0.09 : 1}
              stroke={active ? t.primary : t.grid}
              strokeWidth={active ? 1.5 : 1}
            />
            {active ? (
              <rect
                x={16}
                y={y + 8}
                width={3.5}
                height={cardH - 16}
                rx={2}
                fill={t.primary}
              />
            ) : null}
            <circle
              cx={38}
              cy={y + cardH / 2}
              r={11.5}
              fill={active ? t.primary : t.surface}
              stroke={active ? t.primary : t.muted}
              strokeWidth={1.6}
            />
            <text
              x={38}
              y={y + cardH / 2 + 4}
              textAnchor="middle"
              fill={active ? t.canvas : t.muted}
              fontSize={12}
              fontWeight={800}
            >
              {i + 1}
            </text>
            <SvgMathLabel
              x={66}
              y={y + (s.reason ? 21 : cardH / 2)}
              text={s.expression}
              fill={t.ink}
              fontSize={15}
              fontWeight={600}
              textAnchor="start"
              dominantBaseline="middle"
              latexMode={latexMode}
              boxWidth={width - 104}
              boxHeight={32}
            />
            {s.reason ? (
              <text x={66} y={y + 42} fill={t.muted} fontSize={11.5} fontWeight={500}>
                {formatScientificText(s.reason)}
              </text>
            ) : null}
          </g>
        );
      })}
    </SvgFrame>
  );
};

/* ───────────── VectorField2DView ───────────── */

export interface VectorField2DViewProps extends DomainVisualBaseProps {
  /** Trường vector F(x, y) = [Fx, Fy]. */
  readonly field: (x: number, y: number) => readonly [number, number];
  readonly xMin?: number;
  readonly xMax?: number;
  readonly yMin?: number;
  readonly yMax?: number;
  readonly density?: number;
}

/** Trường vector 2D lấy mẫu trên lưới; độ dài mũi tên chuẩn hóa, màu theo độ lớn. */
export const VectorField2DView: FC<VectorField2DViewProps> = ({
  field,
  xMin = -3,
  xMax = 3,
  yMin = -3,
  yMax = 3,
  density = 11,
  theme,
  tokens: overrides,
  progress,
  width = 480,
  height = 400,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padL = 36;
  const padR = 32;
  const padT = title ? 54 : 36;
  const padB = 34;
  const nx = Math.max(3, Math.min(30, Math.round(density)));
  const ny = Math.max(3, Math.min(30, Math.round((density * (yMax - yMin)) / (xMax - xMin || 1))));
  const toX = (x: number) => padL + ((x - xMin) / (xMax - xMin || 1)) * (width - padL - padR);
  const toY = (y: number) => padT + ((yMax - y) / (yMax - yMin || 1)) * (height - padT - padB);
  const cells: { x: number; y: number; fx: number; fy: number; m: number }[] = [];
  for (let i = 0; i < nx; i += 1) {
    for (let j = 0; j < ny; j += 1) {
      const x = xMin + ((xMax - xMin) * (i + 0.5)) / nx;
      const y = yMin + ((yMax - yMin) * (j + 0.5)) / ny;
      const [fx, fy] = field(x, y);
      cells.push({ x, y, fx, fy, m: Math.hypot(fx, fy) });
    }
  }
  const maxM = Math.max(0.0001, ...cells.map((c) => c.m));
  const cellPx = Math.min((width - padL - padR) / nx, (height - padT - padB) / ny);
  const len = cellPx * 0.8;

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="2D vector field" className={className} medium={medium}>
      <rect x={padL} y={padT} width={width - padL - padR} height={height - padT - padB} fill={t.surface} stroke={t.grid} strokeWidth={1} rx={6} />
      {xMin <= 0 && xMax >= 0 ? (
        <line x1={toX(0)} y1={padT} x2={toX(0)} y2={height - padB} stroke={t.axis} strokeWidth={1.3} opacity={0.55} />
      ) : null}
      {yMin <= 0 && yMax >= 0 ? (
        <line x1={padL} y1={toY(0)} x2={width - padR} y2={toY(0)} stroke={t.axis} strokeWidth={1.3} opacity={0.55} />
      ) : null}
      <SvgMathLabel
        x={width - padR}
        y={padT - 14}
        text={'\\vec{F}(x, y)'}
        textAnchor="end"
        dominantBaseline="middle"
        fill={t.primary}
        fontSize={12.5}
        fontWeight={700}
        latexMode={latexMode}
        haloColor={t.canvas}
      />
      <text x={padL} y={height - 12} fill={t.muted} fontSize={11} fontFamily={t.fontMono}>{formatScientificText(`${xMin}`)}</text>
      <text x={width - padR} y={height - 12} textAnchor="end" fill={t.muted} fontSize={11} fontFamily={t.fontMono}>{formatScientificText(`${xMax}`)}</text>
      <text x={padL - 8} y={padT + 8} textAnchor="end" fill={t.muted} fontSize={11} fontFamily={t.fontMono}>{formatScientificText(`${yMax}`)}</text>
      <text x={padL - 8} y={height - padB} textAnchor="end" fill={t.muted} fontSize={11} fontFamily={t.fontMono}>{formatScientificText(`${yMin}`)}</text>
      {cells.map((c, i) => {
        if (c.m < 1e-9) return <circle key={`vf-${i}`} cx={toX(c.x)} cy={toY(c.y)} r={2} fill={t.muted} />;
        const ux = c.fx / c.m;
        const uy = -c.fy / c.m;
        const L = len * p;
        const x0 = toX(c.x) - (ux * L) / 2;
        const y0 = toY(c.y) - (uy * L) / 2;
        const x1 = x0 + ux * L;
        const y1 = y0 + uy * L;
        const hx = ux * 5;
        const hy = uy * 5;
        const color = c.m / maxM > 0.66 ? t.accent : c.m / maxM > 0.33 ? t.primary : t.secondary;
        return (
          <g key={`vf-${i}`} stroke={color} strokeWidth={1.8} strokeLinecap="round" fill="none">
            <line x1={x0} y1={y0} x2={x1} y2={y1} />
            <path d={`M ${x1 - hx - uy * 3} ${y1 - hy + ux * 3} L ${x1} ${y1} L ${x1 - hx + uy * 3} ${y1 - hy - ux * 3}`} />
          </g>
        );
      })}
    </SvgFrame>
  );
};

/* ───────────── ProbabilityTreeView ───────────── */

export interface ProbabilityTreeNode {
  readonly id: string;
  readonly label: string;
  readonly probability?: string;
  readonly children?: readonly ProbabilityTreeNode[];
  readonly highlight?: boolean;
}

export interface ProbabilityTreeViewProps extends DomainVisualBaseProps {
  readonly root: ProbabilityTreeNode;
  readonly orientation?: 'horizontal' | 'vertical';
}

/** Cây xác suất phân nhánh hiển thị xác suất điều kiện trên nhánh và kết cục ở nút lá. */
export const ProbabilityTreeView: FC<ProbabilityTreeViewProps> = ({
  root = { id: 'root', label: 'Ω', children: [] },
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 360,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padL = 56;
  const padR = 84;
  const padT = title ? 56 : 28;
  const padB = 28;

  type PlacedNode = {
    readonly node: ProbabilityTreeNode;
    readonly depth: number;
    readonly x: number;
    readonly y: number;
    readonly parent?: PlacedNode;
  };

  const countLeaves = (n: ProbabilityTreeNode): number =>
    !n.children || n.children.length === 0
      ? 1
      : n.children.reduce((acc, c) => acc + countLeaves(c), 0);

  const getMaxDepth = (n: ProbabilityTreeNode, d = 0): number =>
    !n.children || n.children.length === 0
      ? d
      : Math.max(...n.children.map((c) => getMaxDepth(c, d + 1)));

  const totalLeaves = Math.max(1, countLeaves(root));
  const maxDepth = Math.max(1, getMaxDepth(root));
  const innerW = Math.max(120, width - padL - padR);
  const innerH = Math.max(100, height - padT - padB);

  const placed: PlacedNode[] = [];
  let leafIdx = 0;

  const place = (
    node: ProbabilityTreeNode,
    depth: number,
    parent?: PlacedNode,
  ): PlacedNode => {
    const x = padL + (depth / maxDepth) * innerW;
    if (!node.children || node.children.length === 0) {
      const y =
        totalLeaves === 1
          ? padT + innerH / 2
          : padT + (leafIdx / (totalLeaves - 1)) * innerH;
      leafIdx += 1;
      const item: PlacedNode = { node, depth, x, y, parent };
      placed.push(item);
      return item;
    }
    const childrenPlaced = node.children.map((c) => place(c, depth + 1));
    const y =
      childrenPlaced.reduce((sum, c) => sum + c.y, 0) / childrenPlaced.length;
    const item: PlacedNode = { node, depth, x, y, parent };
    for (const c of childrenPlaced) {
      placed.push({ ...c, parent: item });
    }
    if (depth === 0) placed.push(item);
    return item;
  };

  const dedup = new Map<string, PlacedNode>();
  place(root, 0);
  for (const item of placed) {
    const prev = dedup.get(item.node.id);
    if (!prev || item.parent) dedup.set(item.node.id, item);
  }
  const nodes = Array.from(dedup.values());

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Probability tree diagram"
      className={className}
    >
      {nodes
        .filter((n) => n.parent)
        .map((n, idx) => {
          const par = n.parent!;
          const stageOpacity = Math.max(
            0,
            Math.min(1, p * (maxDepth + 0.5) - (n.depth - 1)),
          );
          const color = n.node.highlight ? t.accent : t.secondary;
          const rPar = par.depth === 0 ? 15 : 13;
          const rNode = 13;
          const seg = trimEndpoint(par, n, rPar, rNode);
          const mx = (seg.start.x + seg.end.x) / 2;
          const my = (seg.start.y + seg.end.y) / 2;
          const pillW = n.node.probability ? computeLabelPillWidth(n.node.probability, 11, 16) : 0;
          return (
            <g key={`edge-${n.node.id}-${idx}`} opacity={stageOpacity}>
              <line
                x1={seg.start.x}
                y1={seg.start.y}
                x2={seg.end.x}
                y2={seg.end.y}
                stroke={color}
                strokeWidth={n.node.highlight ? 2.6 : 1.8}
                strokeLinecap="round"
              />
              {n.node.probability ? (
                <g>
                  <rect
                    x={mx - pillW / 2}
                    y={my - 10}
                    width={pillW}
                    height={20}
                    rx={5}
                    fill={t.canvas}
                    stroke={color}
                    strokeWidth={1}
                  />
                  <SvgMathLabel
                    x={mx}
                    y={my}
                    text={n.node.probability}
                    fill={color}
                    fontSize={11}
                    fontWeight={700}
                    dominantBaseline="middle"
                    latexMode={latexMode}
                    haloColor={t.canvas}
                  />
                </g>
              ) : null}
            </g>
          );
        })}
      {nodes.map((n) => {
        const isRoot = n.depth === 0;
        const isLeaf = !n.node.children || n.node.children.length === 0;
        const color = n.node.highlight ? t.accent : isRoot ? t.primary : t.ink;
        return (
          <g key={`node-${n.node.id}`}>
            <circle
              cx={n.x}
              cy={n.y}
              r={isRoot ? 14 : 12}
              fill={n.node.highlight ? t.accent : t.surface}
              stroke={color}
              strokeWidth={2}
            />
            <SvgMathLabel
              x={isLeaf ? n.x + 18 : n.x}
              y={n.y}
              text={n.node.label}
              textAnchor={isLeaf ? 'start' : 'middle'}
              dominantBaseline="middle"
              fill={isLeaf ? color : n.node.highlight ? t.canvas : color}
              fontSize={12}
              fontWeight={700}
              latexMode={latexMode}
              haloColor={isLeaf ? t.canvas : undefined}
            />
          </g>
        );
      })}
    </SvgFrame>
  );
};

/* ───────────── VennProbabilityView ───────────── */

export interface VennSetSpec {
  readonly label: string;
  readonly value?: string;
  readonly color?: string;
}

export interface VennProbabilityViewProps extends DomainVisualBaseProps {
  readonly sets: readonly VennSetSpec[];
  readonly intersectionLabel?: string;
  readonly universeLabel?: string;
  readonly highlightIntersection?: boolean;
}

/** Biểu đồ Venn 2 hoặc 3 tập hợp minh họa xác suất hợp, giao và phần bù. */
export const VennProbabilityView: FC<VennProbabilityViewProps> = ({
  sets = [],
  intersectionLabel,
  universeLabel = 'Ω',
  highlightIntersection = true,
  theme,
  tokens: overrides,
  progress,
  width = 520,
  height = 340,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padT = title ? 52 : 20;
  const boxX = 24;
  const boxY = padT;
  const boxW = width - 48;
  const boxH = height - padT - 20;
  const cx = boxX + boxW / 2;
  const cy = boxY + boxH / 2 + 6;
  const isThree = sets.length >= 3;
  const r = Math.min(boxW, boxH) * (isThree ? 0.28 : 0.33);
  const offset = r * 0.56;
  const palette = [t.primary, t.secondary, t.accent];

  const centers = isThree
    ? [
        { x: cx - offset * 0.9, y: cy - offset * 0.45 },
        { x: cx + offset * 0.9, y: cy - offset * 0.45 },
        { x: cx, y: cy + offset * 0.85 },
      ]
    : [
        { x: cx - offset * 0.95, y: cy },
        { x: cx + offset * 0.95, y: cy },
      ];
  const interPillW = intersectionLabel ? computeLabelPillWidth(intersectionLabel, 12, 24) : 0;

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Venn probability diagram"
      className={className}
      medium={medium}
    >
      <rect
        x={boxX}
        y={boxY}
        width={boxW}
        height={boxH}
        rx={12}
        fill={t.surface}
        stroke={t.grid}
        strokeWidth={1.5}
      />
      <SvgMathLabel
        x={boxX + 18}
        y={boxY + 20}
        text={universeLabel === 'Ω' ? '\\Omega' : universeLabel}
        textAnchor="start"
        dominantBaseline="middle"
        fill={t.muted}
        fontSize={13.5}
        fontWeight={700}
        latexMode={latexMode}
      />
      {centers.map((c, i) => {
        const spec = sets[i];
        if (!spec) return null;
        const color = spec.color ?? palette[i % palette.length];
        const lx = c.x + (i === 0 ? -r * 0.42 : i === 1 ? r * 0.42 : 0);
        const ly = c.y + (isThree && i === 2 ? r * 0.42 : -r * 0.22);
        return (
          <g key={`venn-${i}`} opacity={p}>
            <circle
              cx={c.x}
              cy={c.y}
              r={r * p}
              fill={color}
              fillOpacity={highlightIntersection ? 0.18 : 0.12}
              stroke={color}
              strokeWidth={2.2}
            />
            <SvgMathLabel
              x={lx}
              y={ly}
              text={spec.label}
              fill={color}
              fontSize={14}
              fontWeight={800}
              dominantBaseline="middle"
              latexMode={latexMode}
              haloColor={t.surface}
            />
            {spec.value ? (
              <SvgMathLabel
                x={lx}
                y={c.y + (isThree && i === 2 ? r * 0.66 : 6)}
                text={spec.value}
                fill={t.ink}
                fontSize={12.5}
                fontWeight={600}
                dominantBaseline="middle"
                latexMode={latexMode}
                haloColor={t.surface}
              />
            ) : null}
          </g>
        );
      })}
      {intersectionLabel ? (
        <g opacity={p > 0.4 ? 1 : 0}>
          <rect
            x={cx - interPillW / 2}
            y={cy - 14}
            width={interPillW}
            height={28}
            rx={7}
            fill={t.canvas}
            stroke={t.accent}
            strokeWidth={1.6}
          />
          <SvgMathLabel
            x={cx}
            y={cy}
            text={intersectionLabel}
            fill={t.accent}
            fontSize={12}
            fontWeight={800}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.canvas}
          />
        </g>
      ) : null}
    </SvgFrame>
  );
};
