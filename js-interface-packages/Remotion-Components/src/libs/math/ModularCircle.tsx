import React, {useMemo} from 'react';
import {interpolate} from 'remotion';
import {SvgLatex, useSafeFrame, useVideoTheme} from '@lib/core';

export type ModularStepMode = 'add' | 'multiply' | 'power' | 'custom';

export interface ModularEdge {
  from: number;
  to: number;
  label?: string;
  color?: string;
  highlight?: boolean;
}

export interface ModularCircleProps {
  modulus: number;
  stepMode?: ModularStepMode;
  multiplier?: number;
  startValue?: number;
  steps?: number;
  edges?: ModularEdge[];
  highlightResidues?: number[];
  showArrows?: boolean;
  centerLabel?: string;
  radius?: number;
  width?: number;
  height?: number;
  delayFrames?: number;
  /** Stagger interval between edges in frames. */
  staggerFrames?: number;
  /** @deprecated Use `staggerFrames` instead. */
  stepStaggerFrames?: number;
  ariaLabel?: string;
  style?: React.CSSProperties;
}

const normalizeMod = (n: number, m: number): number => ((n % m) + m) % m;

export const ModularCircle: React.FC<ModularCircleProps> = ({
  modulus,
  stepMode = 'power',
  multiplier = 3,
  startValue,
  steps,
  edges: customEdges,
  highlightResidues = [],
  showArrows = true,
  centerLabel,
  radius,
  width = 720,
  height = 720,
  delayFrames = 0,
  staggerFrames,
  stepStaggerFrames = 10,
  ariaLabel = 'Modular arithmetic residue circle',
  style,
}) => {
  const theme = useVideoTheme();
  const frame = useSafeFrame();
  const resolvedStagger = staggerFrames ?? stepStaggerFrames;

  const m = Math.max(2, Math.round(modulus));
  const cx = width / 2;
  const cy = height / 2;
  const r = radius ?? Math.min(width, height) * 0.36;

  const computedEdges = useMemo<ModularEdge[]>(() => {
    if (stepMode === 'custom' && customEdges) {
      return customEdges.map((e) => ({
        ...e,
        from: normalizeMod(e.from, m),
        to: normalizeMod(e.to, m),
      }));
    }

    if (stepMode === 'multiply') {
      const k = Math.round(multiplier);
      return Array.from({length: m}).map((_, i) => ({
        from: i,
        to: normalizeMod(i * k, m),
      }));
    }

    if (stepMode === 'add') {
      const k = Math.round(multiplier);
      if (startValue !== undefined) {
        const out: ModularEdge[] = [];
        const maxSteps = steps ?? m;
        let cur = normalizeMod(startValue, m);
        const seen = new Set<number>();
        for (let s = 0; s < maxSteps; s++) {
          if (seen.has(cur)) break;
          seen.add(cur);
          const next = normalizeMod(cur + k, m);
          out.push({from: cur, to: next, highlight: true});
          cur = next;
        }
        return out;
      }
      return Array.from({length: m}).map((_, i) => ({
        from: i,
        to: normalizeMod(i + k, m),
      }));
    }

    // Default: 'power' -> trace x_{n+1} = (x_n * a) mod m
    const a = Math.round(multiplier);
    const out: ModularEdge[] = [];
    const maxSteps = steps ?? m;
    let cur = normalizeMod(startValue ?? 1, m);
    const visitedEdges = new Set<string>();
    for (let s = 0; s < maxSteps; s++) {
      const next = normalizeMod(cur * a, m);
      const key = `${cur}->${next}`;
      if (visitedEdges.has(key)) break;
      visitedEdges.add(key);
      out.push({
        from: cur,
        to: next,
        highlight: true,
        label: s === 0 ? `\\times ${a}` : undefined,
      });
      cur = next;
      if (cur === normalizeMod(startValue ?? 1, m)) {
        break;
      }
    }
    return out;
  }, [stepMode, customEdges, m, multiplier, startValue, steps]);

  const localFrame = frame - delayFrames;
  const circleProgress = interpolate(localFrame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  if (circleProgress <= 0.01) {
    return null;
  }

  const nodePositions = Array.from({length: m}).map((_, i) => {
    const theta = -Math.PI / 2 + (2 * Math.PI * i) / m;
    return {
      index: i,
      x: cx + r * Math.cos(theta),
      y: cy + r * Math.sin(theta),
      lx: cx + (r + 36) * Math.cos(theta),
      ly: cy + (r + 36) * Math.sin(theta),
    };
  });

  const highlightSet = new Set<number>(highlightResidues.map((v) => normalizeMod(v, m)));
  const activeChainNodes = new Set<number>();
  computedEdges.forEach((e) => {
    if (e.highlight) {
      activeChainNodes.add(e.from);
      activeChainNodes.add(e.to);
    }
  });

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
        fontFamily: theme.typography.fontFamily,
        ...style,
      }}
    >
      {/* Outer modular ring */}
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke={theme.colors.border}
        strokeWidth={2.5}
        opacity={circleProgress}
      />

      {centerLabel && (
        <SvgLatex
          latex={centerLabel}
          x={cx}
          y={cy}
          fontSize={24}
          color={theme.colors.textMuted}
          opacity={circleProgress * 0.9}
          halo
        />
      )}

      {/* Chords / Transitions */}
      {computedEdges.map((edge, idx) => {
        const edgeDelay = 14 + idx * resolvedStagger;
        const p = interpolate(localFrame - edgeDelay, [0, 14], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        if (p <= 0.01) {
          return null;
        }
        const fromPt = nodePositions[edge.from];
        const toPt = nodePositions[edge.to];
        const edgeColor =
          edge.color ?? (edge.highlight ? theme.colors.accent : theme.colors.textSecondary);

        if (edge.from === edge.to) {
          // Fixed point small loop outside node
          const dx = fromPt.x - cx;
          const dy = fromPt.y - cy;
          const len = Math.hypot(dx, dy) || 1;
          const loopCx = fromPt.x + (dx / len) * 16;
          const loopCy = fromPt.y + (dy / len) * 16;
          return (
            <circle
              key={`e-${idx}`}
              cx={loopCx}
              cy={loopCy}
              r={14}
              fill="none"
              stroke={edgeColor}
              strokeWidth={2.4}
              opacity={p}
            />
          );
        }

        // Slight quadratic curve inward so opposite arrows do not overlap
        const midX = (fromPt.x + toPt.x) / 2;
        const midY = (fromPt.y + toPt.y) / 2;
        const vx = toPt.x - fromPt.x;
        const vy = toPt.y - fromPt.y;
        const vLen = Math.hypot(vx, vy) || 1;
        // Perpendicular offset for direction separation
        const nx = -vy / vLen;
        const ny = vx / vLen;
        const bend = Math.min(34, vLen * 0.14);
        const ctrlX = midX * 0.88 + cx * 0.12 + nx * bend;
        const ctrlY = midY * 0.88 + cy * 0.12 + ny * bend;

        // Approximate quadratic Bezier points up to p for partial draw
        const segs = 16;
        const pts: Array<{x: number; y: number}> = [];
        for (let s = 0; s <= segs; s++) {
          const t = (s / segs) * p;
          const mt = 1 - t;
          pts.push({
            x: mt * mt * fromPt.x + 2 * mt * t * ctrlX + t * t * toPt.x,
            y: mt * mt * fromPt.y + 2 * mt * t * ctrlY + t * t * toPt.y,
          });
        }
        const d = pts
          .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(2)} ${pt.y.toFixed(2)}`)
          .join(' ');

        const tip = pts[pts.length - 1];
        const pre = pts[Math.max(0, pts.length - 2)];
        const angle = Math.atan2(tip.y - pre.y, tip.x - pre.x);
        const headSize = 10;

        // Pull arrowhead slightly back from node circle radius (12px)
        const arrowX = tip.x - Math.cos(angle) * 11;
        const arrowY = tip.y - Math.sin(angle) * 11;

        return (
          <g key={`e-${idx}`}>
            <path
              d={d}
              fill="none"
              stroke={edgeColor}
              strokeWidth={edge.highlight ? 3 : 2}
              strokeOpacity={edge.highlight ? 0.92 : 0.65}
              strokeLinecap="round"
            />
            {showArrows && p > 0.85 && (
              <polygon
                points={`${arrowX},${arrowY} ${arrowX - headSize * Math.cos(angle - Math.PI / 6)},${arrowY - headSize * Math.sin(angle - Math.PI / 6)} ${arrowX - headSize * Math.cos(angle + Math.PI / 6)},${arrowY - headSize * Math.sin(angle + Math.PI / 6)}`}
                fill={edgeColor}
              />
            )}
            {edge.label && p > 0.5 && (
              <SvgLatex
                latex={edge.label}
                x={ctrlX}
                y={ctrlY}
                fontSize={19}
                color={edgeColor}
                opacity={p}
                halo
              />
            )}
          </g>
        );
      })}

      {/* Residue nodes 0..m-1 */}
      {nodePositions.map((np) => {
        const isHi = highlightSet.has(np.index) || activeChainNodes.has(np.index);
        const nodeColor = highlightSet.has(np.index)
          ? theme.colors.warning
          : isHi
            ? theme.colors.accent
            : theme.colors.textPrimary;
        return (
          <g key={`n-${np.index}`} opacity={circleProgress}>
            <circle
              cx={np.x}
              cy={np.y}
              r={isHi ? 10 : 7.5}
              fill={isHi ? nodeColor : theme.colors.surface}
              stroke={nodeColor}
              strokeWidth={2.6}
            />
            <SvgLatex
              latex={String(np.index)}
              x={np.lx}
              y={np.ly}
              fontSize={22}
              color={isHi ? nodeColor : theme.colors.textPrimary}
              halo
            />
          </g>
        );
      })}
    </svg>
  );
};
