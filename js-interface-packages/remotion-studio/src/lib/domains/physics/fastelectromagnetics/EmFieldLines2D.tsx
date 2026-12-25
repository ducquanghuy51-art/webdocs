import React, {useContext, useMemo} from 'react';
import {
  spring} from 'remotion';
import {
  Point2D,
  traceStreamline2D,
  useSafeFrame,
  useSafeVideoConfig,
  useSvgId,
  useRenderCapabilities,
  useVideoTheme,
} from '@lib/core';
import {
  SvgLatex,
} from '@lib/primitives';
import {PhysicsContext} from '../contexts/PhysicsContext';

export interface ElectricChargePoint {
  id?: string;
  x: number;
  y: number;
  q: number;
  label?: string;
}

export interface MagneticParticleConfig {
  id?: string;
  x0: number;
  y0: number;
  vx0: number;
  vy0: number;
  q: number;
  m: number;
  label?: string;
  color?: string;
}

export interface EmFieldLines2DProps {
  mode?: 'electrostatic' | 'magnetic-uniform';
  charges?: ElectricChargePoint[];
  linesPerCharge?: number;
  magneticDirection?: 'cross' | 'dot';
  magneticStrengthB?: number;
  magneticLabel?: string;
  particles?: MagneticParticleConfig[];
  showLorentzForces?: boolean;
  domainX?: [number, number];
  domainY?: [number, number];
  halo?: boolean;
  delayFrames?: number;
  width?: number;
  height?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

export const EmFieldLines2D: React.FC<EmFieldLines2DProps> = ({
  mode = 'electrostatic',
  charges = [
    {id: 'q1', x: -1.6, y: 0, q: 1, label: '+q'},
    {id: 'q2', x: 1.6, y: 0, q: -1, label: '-q'},
  ],
  linesPerCharge = 12,
  magneticDirection = 'cross',
  magneticStrengthB = 1.5,
  magneticLabel = '\\vec{B}',
  particles = [
    {id: 'e1', x0: 0, y0: -1.4, vx0: 2.2, vy0: 0, q: 1, m: 1, label: 'q > 0'},
  ],
  showLorentzForces = true,
  domainX = [-4.2, 4.2],
  domainY = [-2.7, 2.7],
  halo = true,
  delayFrames = 0,
  width = 1000,
  height = 640,
  ariaLabel = '2D electromagnetic field lines simulation',
  style,
}) => {
  const theme = useVideoTheme();
  const {reducedMotion} = useRenderCapabilities();
  const stageCtx = useContext(PhysicsContext);
  const frame = useSafeFrame();
  const {fps} = useSafeVideoConfig();
  const clipId = useSvgId('fieldlines-clip');

  const w = stageCtx ? stageCtx.width : width;
  const h = stageCtx ? stageCtx.height : height;
  const timeScale = stageCtx ? stageCtx.timeScale : 1;

  const {toSvgX, toSvgY} = useMemo(() => {
    if (stageCtx) {
      return {toSvgX: stageCtx.toSvgX, toSvgY: stageCtx.toSvgY};
    }
    const padX = 48;
    const padY = 48;
    const spanX = Math.max(1e-3, domainX[1] - domainX[0]);
    const spanY = Math.max(1e-3, domainY[1] - domainY[0]);
    const scale = Math.min((w - padX * 2) / spanX, (h - padY * 2) / spanY);
    const midX = (domainX[0] + domainX[1]) / 2;
    const midY = (domainY[0] + domainY[1]) / 2;
    return {
      toSvgX: (mx: number) => w / 2 + (mx - midX) * scale,
      toSvgY: (my: number) => h / 2 - (my - midY) * scale,
    };
  }, [stageCtx, domainX, domainY, w, h]);

  const localFrame = Math.max(0, frame - delayFrames);
  const t = (localFrame / fps) * timeScale;
  const reveal = (reducedMotion ? 1 : spring({
    frame: localFrame,
    fps,
    config: {damping: 22, stiffness: 90},
  }));

  // Trace electrostatic field lines deterministically via RK2
  const streamlines = useMemo(() => {
    if (mode !== 'electrostatic' || charges.length === 0) {
      return [] as Array<{d: string; arrow: {x: number; y: number; angleDeg: number}}>;
    }

    const fieldFn = (x: number, y: number): Point2D => {
      let ex = 0;
      let ey = 0;
      for (const c of charges) {
        const dx = x - c.x;
        const dy = y - c.y;
        const r2 = dx * dx + dy * dy + 0.008;
        const invR3 = 1 / (r2 * Math.sqrt(r2));
        ex += c.q * dx * invR3;
        ey += c.q * dy * invR3;
      }
      return {x: ex, y: ey};
    };

    const bounds = {
      minX: domainX[0] - 0.1,
      maxX: domainX[1] + 0.1,
      minY: domainY[0] - 0.1,
      maxY: domainY[1] + 0.1,
    };
    const posCharges = charges.filter((c) => c.q > 0);
    const negCharges = charges.filter((c) => c.q < 0);
    const allStops = charges.map((c) => ({x: c.x, y: c.y}));
    const seedR = 0.22;
    const stopR = 0.19;
    const count = Math.max(4, linesPerCharge);
    const rawPaths: Point2D[][] = [];

    // Trace outward from positive charges
    for (const c of posCharges) {
      for (let i = 0; i < count; i++) {
        const ang = (2 * Math.PI * i) / count + 0.001;
        const seed = {x: c.x + seedR * Math.cos(ang), y: c.y + seedR * Math.sin(ang)};
        const pts = traceStreamline2D(fieldFn, seed, 0.08, 180, bounds, allStops, stopR);
        if (pts.length >= 2) {
          rawPaths.push(pts);
        }
      }
    }

    // Trace backward from negative charges (either when no + charges or when excess lines escape boundary)
    for (const c of negCharges) {
      for (let i = 0; i < count; i++) {
        const ang = (2 * Math.PI * i) / count + 0.001;
        const seed = {x: c.x + seedR * Math.cos(ang), y: c.y + seedR * Math.sin(ang)};
        const pts = traceStreamline2D(fieldFn, seed, -0.08, 180, bounds, allStops, stopR);
        const endPt = pts[pts.length - 1];
        const endedAtPos = posCharges.some((p) => Math.hypot(endPt.x - p.x, endPt.y - p.y) <= stopR + 0.08);
        if (pts.length >= 2 && (!endedAtPos || posCharges.length === 0)) {
          // Reverse so points run in physical E-field direction (+ -> -)
          rawPaths.push([...pts].reverse());
        }
      }
    }

    return rawPaths.map((pts) => {
      const svgPts = pts.map((pt) => ({x: toSvgX(pt.x), y: toSvgY(pt.y)}));
      const d = svgPts
        .map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
        .join(' ');
      const midIdx = Math.min(svgPts.length - 2, Math.max(0, Math.floor(svgPts.length * 0.48)));
      const pA = svgPts[midIdx];
      const pB = svgPts[midIdx + 1];
      const angleDeg = (Math.atan2(pB.y - pA.y, pB.x - pA.x) * 180) / Math.PI;
      return {d, arrow: {x: (pA.x + pB.x) / 2, y: (pA.y + pB.y) / 2, angleDeg}};
    });
  }, [mode, charges, linesPerCharge, domainX, domainY, toSvgX, toSvgY]);

  // Magnetic grid coordinates
  const magSymbols = useMemo(() => {
    if (mode !== 'magnetic-uniform') return [];
    const cols = 9;
    const rows = 6;
    const out: Array<{x: number; y: number}> = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const mx = domainX[0] + ((domainX[1] - domainX[0]) * (c + 0.5)) / cols;
        const my = domainY[0] + ((domainY[1] - domainY[0]) * (r + 0.5)) / rows;
        out.push({x: toSvgX(mx), y: toSvgY(my)});
      }
    }
    return out;
  }, [mode, domainX, domainY, toSvgX, toSvgY]);

  const boxLeft = toSvgX(domainX[0]);
  const boxRight = toSvgX(domainX[1]);
  const boxTop = toSvgY(domainY[1]);
  const boxBottom = toSvgY(domainY[0]);
  const boxW = Math.max(40, boxRight - boxLeft);
  const boxH = Math.max(40, boxBottom - boxTop);

  const bz = (magneticDirection === 'dot' ? 1 : -1) * magneticStrengthB;

  const innerContent = (
    <g style={stageCtx ? style : undefined}>
      <defs>
        <clipPath id={clipId}>
          <rect x={boxLeft} y={boxTop} width={boxW} height={boxH} rx={12} />
        </clipPath>
      </defs>

      {/* Field stage frame */}
      <rect
        x={boxLeft}
        y={boxTop}
        width={boxW}
        height={boxH}
        rx={12}
        fill={theme.colors.surface}
        fillOpacity={0.38}
        stroke={theme.colors.border}
        strokeWidth={2}
      />

      {mode === 'electrostatic' && (
        <g clipPath={`url(#${clipId})`} opacity={0.25 + 0.75 * reveal}>
          {streamlines.map((s, idx) => (
            <g key={`ef-${idx}`}>
              <path
                d={s.d}
                fill="none"
                stroke={theme.colors.accent}
                strokeOpacity={0.78}
                strokeWidth={2.2}
                strokeLinecap="round"
              />
              <polygon
                points="8,0 -6,-4.8 -6,4.8"
                fill={theme.colors.accent}
                transform={`translate(${s.arrow.x.toFixed(1)}, ${s.arrow.y.toFixed(1)}) rotate(${s.arrow.angleDeg.toFixed(1)})`}
              />
            </g>
          ))}

          {charges.map((c, idx) => {
            const cx = toSvgX(c.x);
            const cy = toSvgY(c.y);
            const isPos = c.q >= 0;
            const cColor = isPos ? theme.colors.tones.danger.ink : theme.colors.accent;
            return (
              <g key={`chg-${c.id ?? idx}`}>
                <circle
                  cx={cx}
                  cy={cy}
                  r={18}
                  fill={cColor}
                  stroke={theme.colors.background}
                  strokeWidth={2.5}
                />
                <text
                  x={cx}
                  y={cy + 7}
                  textAnchor="middle"
                  fill={theme.colors.textOnAccent}
                  fontSize={22}
                  fontWeight={600}
                >
                  {isPos ? '+' : '−'}
                </text>
                {c.label && (
                  <SvgLatex
                    latex={c.label}
                    x={cx}
                    y={cy - 32}
                    fontSize={21}
                    color={cColor}
                    halo={halo}
                  />
                )}
              </g>
            );
          })}
        </g>
      )}

      {mode === 'magnetic-uniform' && (
        <g clipPath={`url(#${clipId})`}>
          {/* Uniform B-field symbols: cross (into page) or dot (out of page) */}
          {magSymbols.map((pt, idx) => (
            <g key={`b-${idx}`} opacity={0.42}>
              <circle
                cx={pt.x}
                cy={pt.y}
                r={10}
                fill="none"
                stroke={theme.colors.textSecondary}
                strokeWidth={1.6}
              />
              {magneticDirection === 'dot' ? (
                <circle cx={pt.x} cy={pt.y} r={3.2} fill={theme.colors.textSecondary} />
              ) : (
                <>
                  <line
                    x1={pt.x - 5.5}
                    y1={pt.y - 5.5}
                    x2={pt.x + 5.5}
                    y2={pt.y + 5.5}
                    stroke={theme.colors.textSecondary}
                    strokeWidth={1.6}
                  />
                  <line
                    x1={pt.x + 5.5}
                    y1={pt.y - 5.5}
                    x2={pt.x - 5.5}
                    y2={pt.y + 5.5}
                    stroke={theme.colors.textSecondary}
                    strokeWidth={1.6}
                  />
                </>
              )}
            </g>
          ))}

          {magneticLabel && (
            <SvgLatex
              latex={magneticLabel}
              x={boxRight - 36}
              y={boxTop + 32}
              fontSize={24}
              color={theme.colors.textPrimary}
              halo={halo}
            />
          )}

          {/* Charged particles executing cyclotron circular motion under Lorentz force */}
          {particles.map((p, idx) => {
            const pColor = p.color ?? (p.q >= 0 ? theme.colors.tones.warning.ink : theme.colors.accent);
            const omegaC = (p.q * bz) / Math.max(1e-4, p.m);
            const speed = Math.hypot(p.vx0, p.vy0);
            if (Math.abs(omegaC) < 1e-4 || speed < 1e-4) {
              const px = toSvgX(p.x0 + p.vx0 * t);
              const py = toSvgY(p.y0 + p.vy0 * t);
              return <circle key={`part-${idx}`} cx={px} cy={py} r={9} fill={pColor} />;
            }

            const posAt = (tau: number): [number, number] => {
              const th = omegaC * tau;
              return [
                p.x0 + (p.vy0 * (1 - Math.cos(th)) + p.vx0 * Math.sin(th)) / omegaC,
                p.y0 + (p.vy0 * Math.sin(th) - p.vx0 * (1 - Math.cos(th))) / omegaC,
              ];
            };

            const centerM: [number, number] = [p.x0 + p.vy0 / omegaC, p.y0 - p.vx0 / omegaC];
            const radiusM = speed / Math.abs(omegaC);
            const centerSvg = {x: toSvgX(centerM[0]), y: toSvgY(centerM[1])};
            const radiusPx = Math.abs(toSvgX(centerM[0] + radiusM) - centerSvg.x);

            const [curX, curY] = posAt(t);
            const curSvg = {x: toSvgX(curX), y: toSvgY(curY)};
            const th = omegaC * t;
            const vx = p.vx0 * Math.cos(th) + p.vy0 * Math.sin(th);
            const vy = p.vy0 * Math.cos(th) - p.vx0 * Math.sin(th);

            // Centripetal direction toward cyclotron center
            const dxCenter = centerSvg.x - curSvg.x;
            const dyCenter = centerSvg.y - curSvg.y;
            const dLen = Math.max(1e-4, Math.hypot(dxCenter, dyCenter));
            const fxEnd = {
              x: curSvg.x + (dxCenter / dLen) * 58,
              y: curSvg.y + (dyCenter / dLen) * 58,
            };

            const vSvgLen = Math.hypot(toSvgX(curX + vx * 0.45) - curSvg.x, toSvgY(curY + vy * 0.45) - curSvg.y);
            const vEnd = {
              x: toSvgX(curX + vx * (64 / Math.max(24, vSvgLen)) * 0.45),
              y: toSvgY(curY + vy * (64 / Math.max(24, vSvgLen)) * 0.45),
            };
            const vAng = Math.atan2(vEnd.y - curSvg.y, vEnd.x - curSvg.x);
            const fAng = Math.atan2(fxEnd.y - curSvg.y, fxEnd.x - curSvg.x);

            // Trail over past steps
            const trailSteps = 36;
            const maxSpan = Math.min(t, (2 * Math.PI) / Math.abs(omegaC));
            const trailPts: string[] = [];
            for (let s = 0; s <= trailSteps; s++) {
              const tau = t - maxSpan * (1 - s / trailSteps);
              const [tx, ty] = posAt(Math.max(0, tau));
              trailPts.push(`${s === 0 ? 'M' : 'L'} ${toSvgX(tx).toFixed(2)} ${toSvgY(ty).toFixed(2)}`);
            }

            return (
              <g key={`mp-${p.id ?? idx}`}>
                {/* Full reference cyclotron orbit */}
                <circle
                  cx={centerSvg.x}
                  cy={centerSvg.y}
                  r={radiusPx}
                  fill="none"
                  stroke={pColor}
                  strokeOpacity={0.28}
                  strokeWidth={2}
                  strokeDasharray="6 6"
                />
                {/* Live trail */}
                {t > 0.01 && (
                  <path
                    d={trailPts.join(' ')}
                    fill="none"
                    stroke={pColor}
                    strokeWidth={3.2}
                    strokeLinecap="round"
                  />
                )}
                {/* Velocity vector v */}
                <line
                  x1={curSvg.x}
                  y1={curSvg.y}
                  x2={vEnd.x}
                  y2={vEnd.y}
                  stroke={theme.colors.tones.success.ink}
                  strokeWidth={3.2}
                  strokeLinecap="round"
                />
                <polygon
                  points={`${vEnd.x},${vEnd.y} ${vEnd.x - 10 * Math.cos(vAng - Math.PI / 6)},${vEnd.y - 10 * Math.sin(vAng - Math.PI / 6)} ${vEnd.x - 10 * Math.cos(vAng + Math.PI / 6)},${vEnd.y - 10 * Math.sin(vAng + Math.PI / 6)}`}
                  fill={theme.colors.tones.success.ink}
                />
                <SvgLatex
                  latex="\vec{v}"
                  x={vEnd.x + Math.cos(vAng) * 16}
                  y={vEnd.y + Math.sin(vAng) * 16}
                  fontSize={20}
                  color={theme.colors.tones.success.ink}
                  halo={halo}
                />

                {/* Lorentz force vector F_L toward center */}
                {showLorentzForces && (
                  <>
                    <line
                      x1={curSvg.x}
                      y1={curSvg.y}
                      x2={fxEnd.x}
                      y2={fxEnd.y}
                      stroke={theme.colors.tones.danger.ink}
                      strokeWidth={3.2}
                      strokeLinecap="round"
                    />
                    <polygon
                      points={`${fxEnd.x},${fxEnd.y} ${fxEnd.x - 10 * Math.cos(fAng - Math.PI / 6)},${fxEnd.y - 10 * Math.sin(fAng - Math.PI / 6)} ${fxEnd.x - 10 * Math.cos(fAng + Math.PI / 6)},${fxEnd.y - 10 * Math.sin(fAng + Math.PI / 6)}`}
                      fill={theme.colors.tones.danger.ink}
                    />
                    <SvgLatex
                      latex="\vec{F}_L"
                      x={fxEnd.x + Math.cos(fAng) * 20}
                      y={fxEnd.y + Math.sin(fAng) * 20}
                      fontSize={20}
                      color={theme.colors.tones.danger.ink}
                      halo={halo}
                    />
                  </>
                )}

                {/* Particle body */}
                <circle
                  cx={curSvg.x}
                  cy={curSvg.y}
                  r={10}
                  fill={pColor}
                  stroke={theme.colors.background}
                  strokeWidth={2.5}
                />
                {p.label && (
                  <SvgLatex
                    latex={p.label}
                    x={curSvg.x}
                    y={curSvg.y - 24}
                    fontSize={20}
                    color={pColor}
                    halo={halo}
                  />
                )}
              </g>
            );
          })}
        </g>
      )}
    </g>
  );

  if (stageCtx) {
    return innerContent;
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      aria-label={ariaLabel}
      style={{
        display: 'block',
        maxWidth: '100%',
        height: 'auto',
        fontFamily: theme.fonts.body,
        ...style,
      }}
    >
      {innerContent}
    </svg>
  );
};
