import { useId, type FC } from 'react';
import { clampProgress, resolveVisualTokens, type DomainVisualBaseProps } from '../theme.js';
import { SvgFrame, fmtNum } from '../svg-frame.js';
import { SvgMathLabel } from '../math-label.js';
import { formatScientificText } from '../geometry-utils.js';

/* ───────────── WaveInterferenceView ───────────── */

export interface WaveInterferenceViewProps extends DomainVisualBaseProps {
  readonly amplitude1?: number;
  readonly amplitude2?: number;
  readonly wavelength1?: number;
  readonly wavelength2?: number;
  /** Độ lệch pha của sóng 2 (rad). */
  readonly phaseShift?: number;
}

/** Chồng chất hai sóng hình sin: hai sóng thành phần và sóng tổng hợp. */
export const WaveInterferenceView: FC<WaveInterferenceViewProps> = ({
  amplitude1 = 1,
  amplitude2 = 1,
  wavelength1 = 1,
  wavelength2 = 1,
  phaseShift = 0,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 340,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padL = 28;
  const padR = 24;
  const padT = title ? 54 : 34;
  const padB = 26;
  const periods = 3;
  const bandH = (height - padT - padB) / 3;
  const maxA = Math.max(0.0001, amplitude1 + amplitude2);
  const y1 = (x: number) => amplitude1 * Math.sin((2 * Math.PI * x) / wavelength1);
  const y2 = (x: number) => amplitude2 * Math.sin((2 * Math.PI * x) / wavelength2 + phaseShift);
  const N = 160;
  const path = (fn: (x: number) => number, band: number) => {
    const cy = padT + bandH * (band + 0.5);
    const count = Math.max(2, Math.round(N * p));
    return Array.from({ length: count }, (_, i) => {
      const x = (periods * Math.max(wavelength1, wavelength2) * i) / N;
      const px = padL + (i / N) * (width - padL - padR);
      const py = cy - (fn(x) / maxA) * (bandH * 0.42);
      return `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`;
    }).join(' ');
  };
  const tags = ['Sóng 1', 'Sóng 2', 'Tổng hợp'];
  const colors = [t.primary, t.secondary, t.accent];

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Wave interference" className={className} medium={medium}>
      {[0, 1, 2].map((b) => (
        <g key={`wi-${b}`}>
          <line x1={padL} y1={padT + bandH * (b + 0.5)} x2={width - padR} y2={padT + bandH * (b + 0.5)} stroke={t.grid} strokeWidth={1.1} strokeDasharray="4 4" />
          <text x={padL + 4} y={padT + bandH * b + 14} fill={colors[b]} fontSize={11.5} fontWeight={700}>
            {tags[b]}
          </text>
        </g>
      ))}
      <path d={path(y1, 0)} fill="none" stroke={colors[0]} strokeWidth={2.2} strokeLinecap="round" />
      <path d={path(y2, 1)} fill="none" stroke={colors[1]} strokeWidth={2.2} strokeLinecap="round" />
      <path d={path((x) => y1(x) + y2(x), 2)} fill="none" stroke={colors[2]} strokeWidth={3.2} strokeLinecap="round" />
      <SvgMathLabel
        x={width - padR}
        y={padT - 14}
        text={`\\Delta\\varphi = ${fmtNum(phaseShift, 2)}\\,\\mathrm{rad}`}
        textAnchor="end"
        dominantBaseline="middle"
        fill={t.muted}
        fontSize={12}
        fontWeight={600}
        latexMode={latexMode}
        haloColor={t.canvas}
      />
    </SvgFrame>
  );
};

/* ───────────── SpringOscillatorView ───────────── */

export interface SpringOscillatorViewProps extends DomainVisualBaseProps {
  readonly amplitude: number;
  /** Chu kỳ dao động (s). */
  readonly period: number;
  /** Thời điểm hiện tại (s); nếu bỏ trống sẽ lấy theo progress × 2 chu kỳ. */
  readonly time?: number;
  readonly massLabel?: string;
  readonly springConstantLabel?: string;
}

/** Con lắc lò xo ngang: vị trí vật, lò xo co giãn và đồ thị x(t) song song. */
export const SpringOscillatorView: FC<SpringOscillatorViewProps> = ({
  amplitude,
  period,
  time,
  massLabel = 'm',
  springConstantLabel = 'k',
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 300,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'sp'}-arrow-${reactId}`;
  const T = Math.max(0.0001, period);
  const now = time ?? p * 2 * T;
  const omega = (2 * Math.PI) / T;
  const safeAmp = Math.max(0.0001, Math.abs(amplitude));
  const x = amplitude * Math.cos(omega * now);
  const padT = title ? 52 : 28;
  const wallX = 36;
  const railY = padT + 52;
  const eqX = 178;
  const scale = 88 / safeAmp;
  const massX = eqX + x * scale;
  const massW = 44;
  const turns = 10;
  const sx0 = wallX;
  const sx1 = massX - massW / 2;
  const springPts = Array.from({ length: turns * 2 + 1 }, (_, i) => {
    const px = sx0 + ((sx1 - sx0) * i) / (turns * 2);
    const py = i === 0 || i === turns * 2 ? railY : railY + (i % 2 === 0 ? -11 : 11);
    return `${px.toFixed(1)},${py.toFixed(1)}`;
  }).join(' ');
  const gx0 = 316;
  const gx1 = width - 28;
  const gy0 = padT + 132;
  const gh = 54;
  const curve = Array.from({ length: 100 }, (_, i) => {
    const tt = (i / 99) * 2 * T;
    if (tt > now) return null;
    const px = gx0 + ((gx1 - gx0) * i) / 99;
    const py = gy0 - ((amplitude * Math.cos(omega * tt)) / safeAmp) * gh;
    return `${px.toFixed(1)} ${py.toFixed(1)}`;
  })
    .filter((v): v is string => v !== null)
    .map((v, i) => `${i === 0 ? 'M' : 'L'} ${v}`)
    .join(' ');
  const curDotX = gx0 + Math.min(1, now / (2 * T)) * (gx1 - gx0);
  const curDotY = gy0 - (x / safeAmp) * gh;

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Spring oscillator" className={className} medium={medium}>
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.axis} />
        </marker>
      </defs>
      {/* Hatched fixed wall */}
      <line x1={wallX} y1={railY - 44} x2={wallX} y2={railY + 38} stroke={t.axis} strokeWidth={3.5} />
      {Array.from({ length: 8 }, (_, i) => {
        const hy = railY - 40 + i * 10;
        return <line key={`wh-${i}`} x1={wallX} y1={hy} x2={wallX - 9} y2={hy + 7} stroke={t.muted} strokeWidth={1.3} />;
      })}
      <line x1={wallX} y1={railY + 24} x2={gx0 - 24} y2={railY + 24} stroke={t.grid} strokeWidth={2} />
      <line x1={eqX} y1={railY - 40} x2={eqX} y2={railY + 42} stroke={t.muted} strokeWidth={1.3} strokeDasharray="5 4" />
      <SvgMathLabel
        x={eqX}
        y={railY + 56}
        text="x = 0"
        fill={t.muted}
        fontSize={11.5}
        fontWeight={600}
        dominantBaseline="middle"
        latexMode={latexMode}
        haloColor={t.canvas}
      />
      <polyline points={springPts} fill="none" stroke={t.secondary} strokeWidth={2.3} strokeLinejoin="round" />
      <rect x={massX - massW / 2} y={railY - 22} width={massW} height={44} rx={8} fill={t.primary} />
      <SvgMathLabel x={massX} y={railY} text={massLabel} fill={t.canvas} fontSize={14} fontWeight={800} dominantBaseline="middle" latexMode={latexMode} />
      <SvgMathLabel x={(wallX + sx1) / 2} y={railY - 22} text={springConstantLabel} fill={t.secondary} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} haloColor={t.canvas} />
      <text x={24} y={padT + 148} fill={t.muted} fontSize={11.5} fontFamily={t.fontMono}>
        {formatScientificText(`x = ${fmtNum(x, 2)} · T = ${fmtNum(T, 2)} s`)}
      </text>

      {/* Synchronized x(t) plot */}
      <line x1={gx0} y1={gy0 - gh} x2={gx1} y2={gy0 - gh} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={gx0} y1={gy0 + gh} x2={gx1} y2={gy0 + gh} stroke={t.grid} strokeWidth={1} strokeDasharray="3 3" />
      <line x1={gx0} y1={gy0} x2={gx1 + 8} y2={gy0} stroke={t.axis} strokeWidth={1.6} markerEnd={`url(#${arrowId})`} />
      <line x1={gx0} y1={gy0 + gh + 8} x2={gx0} y2={gy0 - gh - 12} stroke={t.axis} strokeWidth={1.6} markerEnd={`url(#${arrowId})`} />
      <SvgMathLabel x={gx0 - 10} y={gy0 - gh} text="A" textAnchor="end" dominantBaseline="middle" fill={t.muted} fontSize={11} fontWeight={600} latexMode={latexMode} />
      <SvgMathLabel x={gx0 - 10} y={gy0 + gh} text="-A" textAnchor="end" dominantBaseline="middle" fill={t.muted} fontSize={11} fontWeight={600} latexMode={latexMode} />
      <SvgMathLabel x={gx0 - 10} y={gy0 - gh - 18} text="x" textAnchor="end" dominantBaseline="middle" fill={t.axis} fontSize={12} fontWeight={700} latexMode={latexMode} />
      <SvgMathLabel x={gx1 + 14} y={gy0} text="t" textAnchor="start" dominantBaseline="middle" fill={t.axis} fontSize={12} fontWeight={700} latexMode={latexMode} />
      {curve ? <path d={curve} fill="none" stroke={t.accent} strokeWidth={2.6} strokeLinecap="round" /> : null}
      <circle cx={curDotX} cy={curDotY} r={4} fill={t.accent} stroke={t.canvas} strokeWidth={1.5} />
    </SvgFrame>
  );
};

/* ───────────── CollisionTrackView ───────────── */

export interface CollisionBody {
  readonly label: string;
  readonly mass: number;
  readonly velocityBefore: number;
  readonly velocityAfter: number;
}

export interface CollisionTrackViewProps extends DomainVisualBaseProps {
  readonly bodies: readonly [CollisionBody, CollisionBody];
  readonly elastic?: boolean;
  readonly showMomentumBar?: boolean;
}

/** Va chạm một chiều: trước/sau va chạm với vận tốc, động lượng tổng và động năng. */
export const CollisionTrackView: FC<CollisionTrackViewProps> = ({
  bodies,
  elastic,
  showMomentumBar = false,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 300,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padT = title ? 50 : 26;
  const phaseH = (height - padT - 74) / 2;
  const palette = [t.primary, t.accent];
  const pBefore = bodies.reduce((s, b) => s + b.mass * b.velocityBefore, 0);
  const pAfter = bodies.reduce((s, b) => s + b.mass * b.velocityAfter, 0);
  const kBefore = bodies.reduce((s, b) => s + 0.5 * b.mass * b.velocityBefore ** 2, 0);
  const kAfter = bodies.reduce((s, b) => s + 0.5 * b.mass * b.velocityAfter ** 2, 0);
  const maxV = Math.max(1, ...bodies.flatMap((b) => [Math.abs(b.velocityBefore), Math.abs(b.velocityAfter)]));
  const maxM = Math.max(1, ...bodies.map((b) => b.mass));

  const renderPhase = (phase: 'before' | 'after', row: number) => {
    const cy = padT + phaseH * (row + 0.5);
    const op = phase === 'before' ? Math.min(1, p * 2) : Math.max(0, p * 2 - 1);
    return (
      <g key={phase} opacity={op}>
        <text x={20} y={cy - phaseH / 2 + 14} fill={t.muted} fontSize={12} fontWeight={700}>
          {phase === 'before' ? 'Trước va chạm' : 'Sau va chạm'}
        </text>
        <line x1={20} y1={cy + 28} x2={width - 20} y2={cy + 28} stroke={t.grid} strokeWidth={2} />
        {bodies.map((b, i) => {
          const v = phase === 'before' ? b.velocityBefore : b.velocityAfter;
          const size = 28 + (b.mass / maxM) * 20;
          const cx = width * (i === 0 ? 0.34 : 0.66);
          const len = Math.max(18, (Math.abs(v) / maxV) * 58);
          const dir = Math.sign(v);
          const vStart = cx + dir * (size / 2 + 4);
          const vEnd = vStart + dir * len;
          const vy = cy + 28 - size / 2;
          return (
            <g key={`${phase}-${i}`}>
              <rect x={cx - size / 2} y={cy + 28 - size} width={size} height={size} rx={6} fill={palette[i]} fillOpacity={0.92} />
              <SvgMathLabel x={cx} y={vy} text={b.label} fill={t.canvas} fontSize={13} fontWeight={800} dominantBaseline="middle" latexMode={latexMode} />
              {dir !== 0 ? (
                <g stroke={palette[i]} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round">
                  <line x1={vStart} y1={vy} x2={vEnd} y2={vy} />
                  <path d={`M ${vEnd - dir * 7} ${vy - 5} L ${vEnd} ${vy} L ${vEnd - dir * 7} ${vy + 5}`} />
                </g>
              ) : null}
              <text x={cx} y={cy + 46} textAnchor="middle" fill={t.ink} fontSize={11} fontFamily={t.fontMono}>
                {formatScientificText(`m=${fmtNum(b.mass)} · v=${fmtNum(v)}`)}
              </text>
            </g>
          );
        })}
      </g>
    );
  };

  return (
    <SvgFrame tokens={t} width={width} height={height} title={title} ariaLabel="Collision track" className={className} medium={medium}>
      {renderPhase('before', 0)}
      {renderPhase('after', 1)}
      {showMomentumBar ? (() => {
        const maxMom = Math.max(1, Math.abs(pBefore), Math.abs(pAfter));
        const barMaxW = Math.max(80, (width - 140) * 0.45);
        const w1 = (Math.abs(pBefore) / maxMom) * barMaxW * p;
        const w2 = (Math.abs(pAfter) / maxMom) * barMaxW * p;
        return (
          <g data-testid="collision-momentum-bar" opacity={p > 0.4 ? 1 : 0}>
            <rect x={20} y={height - 38} width={w1} height={6} rx={3} fill={t.primary} />
            <rect x={20} y={height - 29} width={w2} height={6} rx={3} fill={t.accent} />
          </g>
        );
      })() : null}
      <g opacity={p > 0.8 ? 1 : 0}>
        <SvgMathLabel
          x={20}
          y={height - 14}
          text={`\\Sigma p: ${fmtNum(pBefore)} \\to ${fmtNum(pAfter)},\\; \\Sigma K: ${fmtNum(kBefore)} \\to ${fmtNum(kAfter)}`}
          textAnchor="start"
          dominantBaseline="middle"
          fill={t.ink}
          fontSize={12}
          fontWeight={600}
          latexMode={latexMode}
        />
        {elastic !== undefined ? (
          <text x={width - 20} y={height - 10} textAnchor="end" fill={t.muted} fontSize={11}>
            {elastic ? '(đàn hồi)' : '(không đàn hồi)'}
          </text>
        ) : null}
      </g>
    </SvgFrame>
  );
};

/* ───────────── PhasorDiagramView ───────────── */

export interface PhasorVectorSpec {
  readonly label: string;
  readonly magnitude: number;
  readonly angleDeg: number;
  readonly color?: string;
  readonly dashed?: boolean;
}

export interface PhasorDiagramViewProps extends DomainVisualBaseProps {
  readonly phasors: readonly PhasorVectorSpec[];
  readonly referenceLabel?: string;
  readonly phaseAngleLabel?: string;
}

/** Giản đồ vector quay Fresnel / RLC biểu diễn biên độ và độ lệch pha giữa điện áp và dòng điện. */
export const PhasorDiagramView: FC<PhasorDiagramViewProps> = ({
  phasors = [],
  referenceLabel = 'I',
  phaseAngleLabel,
  theme,
  tokens: overrides,
  progress,
  width = 480,
  height = 360,
  title,
  className,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const padT = title ? 52 : 24;
  const cx = width * 0.46;
  const cy = padT + (height - padT - 24) * 0.54;
  const maxR = Math.min(width * 0.36, (height - padT - 48) * 0.44);
  const maxMag = Math.max(1, ...phasors.map((v) => Math.abs(v.magnitude)));
  const palette = [t.primary, t.secondary, t.accent, t.highlight];

  const refPhasor =
    phasors.find((v) => Math.abs(v.angleDeg) > 1 && Math.abs(v.angleDeg) < 179) ??
    phasors[0];
  const arcDeg = refPhasor ? refPhasor.angleDeg : 0;
  const arcRad = (-arcDeg * Math.PI) / 180;
  const arcR = 34;
  const arcEndX = cx + Math.cos(arcRad) * arcR;
  const arcEndY = cy + Math.sin(arcRad) * arcR;
  const arcSweep = arcDeg >= 0 ? 0 : 1;
  const arcMidRad = arcRad / 2;

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Phasor diagram"
      className={className}
      medium={medium}
    >
      <circle
        cx={cx}
        cy={cy}
        r={maxR}
        fill="none"
        stroke={t.grid}
        strokeDasharray="4 4"
      />
      <line
        x1={cx - maxR - 22}
        y1={cy}
        x2={cx + maxR + 36}
        y2={cy}
        stroke={t.muted}
        strokeWidth={1.4}
      />
      <line
        x1={cx}
        y1={cy + maxR + 20}
        x2={cx}
        y2={cy - maxR - 24}
        stroke={t.grid}
        strokeWidth={1.2}
      />
      <SvgMathLabel
        x={cx + maxR + 46}
        y={cy}
        text={referenceLabel}
        fill={t.muted}
        fontSize={13}
        fontWeight={700}
        dominantBaseline="middle"
        latexMode={latexMode}
        haloColor={t.canvas}
      />
      {phasors.map((v, i) => {
        const rad = (-v.angleDeg * Math.PI) / 180;
        const len = (v.magnitude / maxMag) * maxR * p;
        const x1 = cx + Math.cos(rad) * len;
        const y1 = cy + Math.sin(rad) * len;
        const color = v.color ?? palette[i % palette.length];
        const ux = Math.cos(rad);
        const uy = Math.sin(rad);
        return (
          <g key={`phasor-${i}`}>
            <line
              x1={cx}
              y1={cy}
              x2={x1}
              y2={y1}
              stroke={color}
              strokeWidth={v.dashed ? 1.8 : 2.8}
              strokeDasharray={v.dashed ? '5 4' : undefined}
              strokeLinecap="round"
            />
            {len > 10 ? (
              <path
                d={`M ${x1 - ux * 9 - uy * 4.5} ${y1 - uy * 9 + ux * 4.5} L ${x1} ${y1} L ${x1 - ux * 9 + uy * 4.5} ${y1 - uy * 9 - ux * 4.5}`}
                fill="none"
                stroke={color}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
            ) : null}
            <SvgMathLabel
              x={cx + Math.cos(rad) * (len + 18)}
              y={cy + Math.sin(rad) * (len + 18)}
              text={v.label}
              fill={color}
              fontSize={12.5}
              fontWeight={700}
              dominantBaseline="middle"
              latexMode={latexMode}
              haloColor={t.canvas}
            />
          </g>
        );
      })}
      {phaseAngleLabel && Math.abs(arcDeg) > 1 ? (
        <g opacity={p > 0.5 ? 1 : 0}>
          <path
            d={`M ${cx + arcR} ${cy} A ${arcR} ${arcR} 0 0 ${arcSweep} ${arcEndX.toFixed(1)} ${arcEndY.toFixed(1)}`}
            fill="none"
            stroke={t.accent}
            strokeWidth={1.8}
          />
          <SvgMathLabel
            x={cx + Math.cos(arcMidRad) * (arcR + 18)}
            y={cy + Math.sin(arcMidRad) * (arcR + 18)}
            text={phaseAngleLabel}
            fill={t.accent}
            fontSize={12}
            fontWeight={700}
            dominantBaseline="middle"
            latexMode={latexMode}
            haloColor={t.canvas}
          />
        </g>
      ) : null}
    </SvgFrame>
  );
};

/* ───────────── NuclearDecayCurveView ───────────── */

export interface NuclearDecayCurveViewProps extends DomainVisualBaseProps {
  readonly halfLife: number;
  readonly initialAmount?: number;
  readonly unit?: string;
  readonly timeUnit?: string;
  readonly maxHalfLives?: number;
}

/** Đường cong phân rã phóng xạ N(t) = N₀ · 2^(-t/T) theo số chu kỳ bán rã. */
export const NuclearDecayCurveView: FC<NuclearDecayCurveViewProps> = ({
  halfLife = 1,
  initialAmount = 100,
  unit = '%',
  timeUnit = 'T',
  maxHalfLives = 4,
  theme,
  tokens: overrides,
  progress,
  width = 560,
  height = 340,
  title,
  className,
  idPrefix,
  medium,
  latexMode = 'none',
}) => {
  const t = resolveVisualTokens(theme, overrides);
  const p = clampProgress(progress);
  const reactId = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const arrowId = `${idPrefix ?? 'nd'}-arrow-${reactId}`;
  const padL = 68;
  const padR = 32;
  const padT = title ? 56 : 32;
  const padB = 48;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const safeMaxT = Math.max(2, maxHalfLives);

  const toX = (k: number) => padL + (k / safeMaxT) * plotW;
  const toY = (ratio: number) => padT + (1 - ratio) * plotH;

  const samples = 60;
  const maxDraw = Math.max(1, Math.round(samples * p));
  const pts: string[] = [];
  for (let i = 0; i <= maxDraw; i += 1) {
    const k = (i / samples) * safeMaxT;
    const ratio = Math.pow(0.5, k);
    pts.push(`${i === 0 ? 'M' : 'L'} ${toX(k).toFixed(1)} ${toY(ratio).toFixed(1)}`);
  }

  return (
    <SvgFrame
      tokens={t}
      width={width}
      height={height}
      title={title}
      ariaLabel="Nuclear decay curve"
      className={className}
      medium={medium}
    >
      <defs>
        <marker id={arrowId} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 1 L 10 5 L 0 9 z" fill={t.axis} />
        </marker>
      </defs>
      <line
        x1={padL}
        y1={padT + plotH}
        x2={padL + plotW + 10}
        y2={padT + plotH}
        stroke={t.axis}
        strokeWidth={1.7}
        markerEnd={`url(#${arrowId})`}
      />
      <line
        x1={padL}
        y1={padT + plotH}
        x2={padL}
        y2={padT - 10}
        stroke={t.axis}
        strokeWidth={1.7}
        markerEnd={`url(#${arrowId})`}
      />
      <SvgMathLabel x={padL - 22} y={padT - 10} text="N" fill={t.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />
      <SvgMathLabel x={padL + plotW + 18} y={padT + plotH} text="t" fill={t.axis} fontSize={12.5} fontWeight={700} dominantBaseline="middle" latexMode={latexMode} />
      {[1, 2, 3, 4].map((k) => {
        if (k > safeMaxT) return null;
        const ratio = Math.pow(0.5, k);
        const x = toX(k);
        const y = toY(ratio);
        return (
          <g key={`hl-${k}`} opacity={p >= k / safeMaxT ? 1 : 0.25}>
            <line x1={x} y1={y} x2={x} y2={padT + plotH} stroke={t.grid} strokeDasharray="4 3" />
            <line x1={padL} y1={y} x2={x} y2={y} stroke={t.grid} strokeDasharray="4 3" />
            <circle cx={x} cy={y} r={4.5} fill={t.accent} stroke={t.canvas} strokeWidth={1.5} />
            <SvgMathLabel
              x={x}
              y={padT + plotH + 18}
              text={k === 1 ? `T_{1/2}` : `${k}T_{1/2}`}
              fill={t.muted}
              fontSize={11.5}
              fontWeight={600}
              dominantBaseline="middle"
              latexMode={latexMode}
            />
            <text
              x={padL - 8}
              y={y + 4}
              textAnchor="end"
              fill={t.muted}
              fontSize={11}
              fontFamily={t.fontMono}
            >
              {fmtNum(initialAmount * ratio, 1)}
              {unit}
            </text>
          </g>
        );
      })}
      <path
        d={pts.join(' ')}
        fill="none"
        stroke={t.primary}
        strokeWidth={2.8}
        strokeLinecap="round"
      />
      <SvgMathLabel
        x={padL - 8}
        y={padT + 2}
        text={`N_0 = ${fmtNum(initialAmount, 0)}${unit === '%' ? '\\%' : ''}`}
        textAnchor="end"
        dominantBaseline="middle"
        fill={t.ink}
        fontSize={11.5}
        fontWeight={700}
        latexMode={latexMode}
      />
      <SvgMathLabel
        x={padL + plotW}
        y={padT + 14}
        text={`N(t) = N_0 e^{-\\lambda t},\\; T_{1/2} = ${fmtNum(halfLife)}\\,${timeUnit}`}
        textAnchor="end"
        dominantBaseline="middle"
        fill={t.secondary}
        fontSize={12}
        fontWeight={700}
        latexMode={latexMode}
        haloColor={t.canvas}
      />
    </SvgFrame>
  );
};
