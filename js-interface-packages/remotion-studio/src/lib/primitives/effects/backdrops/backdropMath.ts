/**
 * Pure closed-form mathematical utilities for generative backdrops (0 React, 0 DOM).
 * Every function is deterministic, seek-safe O(1)/bounded-O(N), and NaN-guarded.
 */

const clamp = (v: number, min: number, max: number): number =>
  !Number.isFinite(v) ? min : Math.max(min, Math.min(max, v));

export const smoothstep01 = (t: number): number => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};

export function backdropSmoothstep(edge0: number, edge1: number, x: number): number {
  if (Math.abs(edge1 - edge0) < 1e-6) {
    return x >= edge1 ? 1 : 0;
  }
  return smoothstep01((x - edge0) / (edge1 - edge0));
}

/**
 * Deterministic stateless PRNG mapping an arbitrary string seed to [0, 1).
 */
export function seededBackdropUnit(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h ^= h >>> 16;
  h = Math.imul(h, 0x85ebca6b);
  h ^= h >>> 13;
  h = Math.imul(h, 0xc2b2ae35);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/**
 * Attenuates opacity/density inside a central focal basin to preserve figure-ground readability.
 */
export function computeQuietZoneAttenuation(
  px: number,
  py: number,
  width: number,
  height: number,
  strength: number,
  radiusRatio = 0.42,
  center: [number, number] = [0.5, 0.5]
): number {
  const safeStrength = clamp(strength, 0, 0.95);
  if (safeStrength <= 0.001) {
    return 1;
  }
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const safeRadius = Math.max(0.08, radiusRatio);
  const dx = (px / safeW - center[0]) / safeRadius;
  const dy = (py / safeH - center[1]) / safeRadius;
  const normDist = Math.hypot(dx, dy);
  const clearWeight = 1 - smoothstep01(normDist);
  return 1 - safeStrength * clearWeight;
}

/**
 * Smooth edge fade in px around the four borders of a rectangular stage to eliminate boundary pop-in seams.
 */
export function computeEdgeFadeOpacity(
  px: number,
  py: number,
  width: number,
  height: number,
  fadePx = 64
): number {
  if (fadePx <= 0) {
    return px >= 0 && px <= width && py >= 0 && py <= height ? 1 : 0;
  }
  const mx = Math.min(fadePx, width * 0.45);
  const my = Math.min(fadePx, height * 0.45);
  const fx =
    backdropSmoothstep(0, mx, px) * backdropSmoothstep(width, width - mx, px);
  const fy =
    backdropSmoothstep(0, my, py) * backdropSmoothstep(height, height - my, py);
  return clamp(fx * fy, 0, 1);
}

/**
 * Seamless 2*pi-periodic trigonometric harmonic scalar field mapped on a 4D torus phase.
 * Guaranteed exact equality at theta = 0 and theta = 2*pi.
 */
export function evaluateToroidalHarmonicField(
  nx: number,
  ny: number,
  theta: number,
  seedOffset = 0,
  frequency = 1
): number {
  const c = Math.cos(theta);
  const s = Math.sin(theta);
  const freq = Math.max(0.25, frequency);
  const sx = nx * freq;
  const sy = ny * freq;

  const w1 = Math.sin(sx * 4.2 + 0.55 * c + 0.35 * s + seedOffset * 1.1);
  const w2 = Math.cos(sy * 3.8 - 0.48 * s + 0.32 * c + seedOffset * 1.9);
  const w3 = Math.sin((sx - sy) * 3.1 + 0.62 * c - 0.25 * s + seedOffset * 2.7);
  const w4 = Math.cos((sx * 1.7 + sy * 2.4) * 1.5 + 0.4 * s + seedOffset * 3.3);

  return (w1 * 0.36 + w2 * 0.3 + w3 * 0.22 + w4 * 0.12);
}

export interface HarmonicRibbonPathInput {
  width: number;
  height: number;
  levelIndex: number;
  totalLevels: number;
  theta: number;
  frequency?: number;
  amplitude?: number;
  stepPx?: number;
}

export interface HarmonicRibbonPathResult {
  pathD: string;
  skirtPathD: string;
  baselineY: number;
}

/**
 * Computes flowing layered silk wave SVG paths with closed-form harmonic interference.
 */
export function sampleHarmonicRibbonPath({
  width,
  height,
  levelIndex,
  totalLevels,
  theta,
  frequency = 1,
  amplitude = 48,
  stepPx = 48,
}: HarmonicRibbonPathInput): HarmonicRibbonPathResult {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const safeTotal = Math.max(1, totalLevels);
  const tRatio = (levelIndex + 0.5) / safeTotal;
  const baselineY = safeH * (0.24 + tRatio * 0.56);
  const safeStep = Math.max(16, stepPx);
  const cols = Math.max(8, Math.ceil(safeW / safeStep) + 1);
  const freq = Math.max(0.25, frequency);
  const layerPhase = levelIndex * 0.68;

  const points: Array<{x: number; y: number}> = [];
  for (let i = 0; i < cols; i++) {
    const u = cols > 1 ? i / (cols - 1) : 0;
    const x = u * safeW;
    const primary = Math.sin(u * Math.PI * 2.2 * freq + theta + layerPhase);
    const secondary =
      0.48 * Math.cos(u * Math.PI * 4.1 * freq - theta + layerPhase * 1.4);
    const envelope = 0.55 + 0.45 * Math.sin(u * Math.PI);
    const y = baselineY + (primary + secondary) * amplitude * envelope;
    points.push({x, y});
  }

  const pathParts = points.map(
    (p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
  );
  const pathD = pathParts.join(' ');
  const skirtPathD = `${pathD} L ${safeW.toFixed(1)} ${safeH.toFixed(1)} L 0 ${safeH.toFixed(1)} Z`;

  return {pathD, skirtPathD, baselineY};
}

interface LineSeg {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
}

function stitchContourSegments(segments: LineSeg[]): string {
  if (segments.length === 0) {
    return '';
  }

  const keyFor = (x: number, y: number): string =>
    `${Math.round(x * 4)}:${Math.round(y * 4)}`;

  const adj = new Map<string, number[]>();
  const used = new Uint8Array(segments.length);

  segments.forEach((seg, idx) => {
    const k1 = keyFor(seg.x1, seg.y1);
    const k2 = keyFor(seg.x2, seg.y2);
    const l1 = adj.get(k1);
    if (l1) l1.push(idx);
    else adj.set(k1, [idx]);
    const l2 = adj.get(k2);
    if (l2) l2.push(idx);
    else adj.set(k2, [idx]);
  });

  const paths: string[] = [];

  for (let startIdx = 0; startIdx < segments.length; startIdx++) {
    if (used[startIdx]) {
      continue;
    }
    used[startIdx] = 1;
    const s0 = segments[startIdx];
    const chain: Array<{x: number; y: number}> = [
      {x: s0.x1, y: s0.y1},
      {x: s0.x2, y: s0.y2},
    ];

    // Extend forward from tail
    while (true) {
      const tail = chain[chain.length - 1];
      const candidates = adj.get(keyFor(tail.x, tail.y));
      let nextIdx = -1;
      if (candidates) {
        for (const c of candidates) {
          if (!used[c]) {
            nextIdx = c;
            break;
          }
        }
      }
      if (nextIdx === -1) {
        break;
      }
      used[nextIdx] = 1;
      const seg = segments[nextIdx];
      const d1 = Math.hypot(seg.x1 - tail.x, seg.y1 - tail.y);
      const d2 = Math.hypot(seg.x2 - tail.x, seg.y2 - tail.y);
      chain.push(d1 <= d2 ? {x: seg.x2, y: seg.y2} : {x: seg.x1, y: seg.y1});
    }

    // Extend backward from head
    while (true) {
      const head = chain[0];
      const candidates = adj.get(keyFor(head.x, head.y));
      let prevIdx = -1;
      if (candidates) {
        for (const c of candidates) {
          if (!used[c]) {
            prevIdx = c;
            break;
          }
        }
      }
      if (prevIdx === -1) {
        break;
      }
      used[prevIdx] = 1;
      const seg = segments[prevIdx];
      const d1 = Math.hypot(seg.x1 - head.x, seg.y1 - head.y);
      const d2 = Math.hypot(seg.x2 - head.x, seg.y2 - head.y);
      chain.unshift(d1 <= d2 ? {x: seg.x2, y: seg.y2} : {x: seg.x1, y: seg.y1});
    }

    if (chain.length >= 2) {
      const dStr = chain
        .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`)
        .join(' ');
      paths.push(dStr);
    }
  }

  return paths.join(' ');
}

export interface ContourIsolinesInput {
  width: number;
  height: number;
  cols?: number;
  rows?: number;
  levels?: number;
  theta: number;
  frequency?: number;
  amplitude?: number;
  seedOffset?: number;
}

export interface ContourIsolineBand {
  levelIndex: number;
  threshold: number;
  pathD: string;
}

const interpCrossing = (
  x1: number,
  y1: number,
  v1: number,
  x2: number,
  y2: number,
  v2: number,
  threshold: number
): {x: number; y: number} => {
  const denom = v2 - v1;
  const u = Math.abs(denom) < 1e-6 ? 0.5 : clamp((threshold - v1) / denom, 0, 1);
  return {
    x: x1 + (x2 - x1) * u,
    y: y1 + (y2 - y1) * u,
  };
};

/**
 * Deterministic Marching-Squares topographic isoline generator over periodic harmonic fields.
 */
export function sampleContourIsolines({
  width,
  height,
  cols = 26,
  rows = 15,
  levels = 7,
  theta,
  frequency = 1,
  amplitude = 1,
  seedOffset = 0,
}: ContourIsolinesInput): ContourIsolineBand[] {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const safeCols = Math.max(6, Math.min(48, Math.round(cols)));
  const safeRows = Math.max(4, Math.min(32, Math.round(rows)));
  const safeLevels = Math.max(2, Math.min(14, Math.round(levels)));
  const safeAmp = Math.max(0.2, amplitude);

  const gridCols = safeCols + 1;
  const gridRows = safeRows + 1;
  const values = new Float32Array(gridCols * gridRows);

  for (let r = 0; r < gridRows; r++) {
    const ny = r / safeRows;
    for (let c = 0; c < gridCols; c++) {
      const nx = c / safeCols;
      values[r * gridCols + c] =
        evaluateToroidalHarmonicField(nx, ny, theta, seedOffset, frequency) *
        safeAmp;
    }
  }

  const cellW = safeW / safeCols;
  const cellH = safeH / safeRows;
  const result: ContourIsolineBand[] = [];

  for (let lv = 0; lv < safeLevels; lv++) {
    const threshold =
      (-0.78 + (lv / Math.max(1, safeLevels - 1)) * 1.56) * safeAmp;
    const segments: LineSeg[] = [];

    for (let r = 0; r < safeRows; r++) {
      const y0 = r * cellH;
      const y1 = (r + 1) * cellH;
      for (let c = 0; c < safeCols; c++) {
        const x0 = c * cellW;
        const x1 = (c + 1) * cellW;
        const v00 = values[r * gridCols + c]; // top-left
        const v10 = values[r * gridCols + c + 1]; // top-right
        const v11 = values[(r + 1) * gridCols + c + 1]; // bottom-right
        const v01 = values[(r + 1) * gridCols + c]; // bottom-left

        const b0 = v00 >= threshold ? 8 : 0;
        const b1 = v10 >= threshold ? 4 : 0;
        const b2 = v11 >= threshold ? 2 : 0;
        const b3 = v01 >= threshold ? 1 : 0;
        const code = b0 | b1 | b2 | b3;

        if (code === 0 || code === 15) {
          continue;
        }

        const top = () => interpCrossing(x0, y0, v00, x1, y0, v10, threshold);
        const right = () => interpCrossing(x1, y0, v10, x1, y1, v11, threshold);
        const bottom = () => interpCrossing(x0, y1, v01, x1, y1, v11, threshold);
        const left = () => interpCrossing(x0, y0, v00, x0, y1, v01, threshold);

        const pushPair = (p: {x: number; y: number}, q: {x: number; y: number}) => {
          if (Math.hypot(q.x - p.x, q.y - p.y) > 0.2) {
            segments.push({x1: p.x, y1: p.y, x2: q.x, y2: q.y});
          }
        };

        switch (code) {
          case 1:
          case 14:
            pushPair(left(), bottom());
            break;
          case 2:
          case 13:
            pushPair(bottom(), right());
            break;
          case 3:
          case 12:
            pushPair(left(), right());
            break;
          case 4:
          case 11:
            pushPair(top(), right());
            break;
          case 5: {
            const center = (v00 + v10 + v11 + v01) * 0.25;
            if (center >= threshold) {
              pushPair(left(), top());
              pushPair(bottom(), right());
            } else {
              pushPair(left(), bottom());
              pushPair(top(), right());
            }
            break;
          }
          case 6:
          case 9:
            pushPair(top(), bottom());
            break;
          case 7:
          case 8:
            pushPair(left(), top());
            break;
          case 10: {
            const center = (v00 + v10 + v11 + v01) * 0.25;
            if (center >= threshold) {
              pushPair(left(), bottom());
              pushPair(top(), right());
            } else {
              pushPair(left(), top());
              pushPair(bottom(), right());
            }
            break;
          }
        }
      }
    }

    const pathD = stitchContourSegments(segments);
    if (pathD) {
      result.push({levelIndex: lv, threshold, pathD});
    }
  }

  return result;
}

export interface AmbientFlowStreamsInput {
  width: number;
  height: number;
  count?: number;
  steps?: number;
  stepLengthPx?: number;
  theta: number;
  seedPrefix?: string;
}

export interface AmbientFlowStream {
  id: string;
  pathD: string;
  phaseOffset: number;
}

/**
 * Divergence-free RK2 curl-flow streamline generator using closed-form streamfunction.
 */
export function traceAmbientFlowStreams({
  width,
  height,
  count = 20,
  steps = 26,
  stepLengthPx = 20,
  theta,
  seedPrefix = 'flow',
}: AmbientFlowStreamsInput): AmbientFlowStream[] {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const safeCount = Math.max(1, Math.min(48, Math.round(count)));
  const safeSteps = Math.max(4, Math.min(48, Math.round(steps)));
  const eps = 1e-3;
  const seedShift = seededBackdropUnit(seedPrefix) * Math.PI * 2;

  const velocityAt = (px: number, py: number): {vx: number; vy: number} => {
    const nx = px / safeW;
    const ny = py / safeH;
    const psiY1 = evaluateToroidalHarmonicField(nx, ny + eps, theta, seedShift, 0.85);
    const psiY0 = evaluateToroidalHarmonicField(nx, ny - eps, theta, seedShift, 0.85);
    const psiX1 = evaluateToroidalHarmonicField(nx + eps, ny, theta, seedShift, 0.85);
    const psiX0 = evaluateToroidalHarmonicField(nx - eps, ny, theta, seedShift, 0.85);
    // Gentle rightward drift combined with divergence-free curl
    const curlX = (psiY1 - psiY0) / (2 * eps);
    const curlY = -(psiX1 - psiX0) / (2 * eps);
    const vx = curlX * 0.75 + 2.2;
    const vy = curlY * 0.75;
    const mag = Math.hypot(vx, vy) || 1;
    return {vx: vx / mag, vy: vy / mag};
  };

  const streams: AmbientFlowStream[] = [];
  for (let i = 0; i < safeCount; i++) {
    const rx = seededBackdropUnit(`${seedPrefix}-x-${i}`);
    const ry = seededBackdropUnit(`${seedPrefix}-y-${i}`);
    const phaseOffset = seededBackdropUnit(`${seedPrefix}-ph-${i}`);

    let x = rx * safeW * 0.92;
    let y = (0.08 + ry * 0.84) * safeH;
    const pts: Array<{x: number; y: number}> = [{x, y}];

    for (let s = 0; s < safeSteps; s++) {
      const k1 = velocityAt(x, y);
      const midX = x + k1.vx * stepLengthPx * 0.5;
      const midY = y + k1.vy * stepLengthPx * 0.5;
      const k2 = velocityAt(midX, midY);
      x += k2.vx * stepLengthPx;
      y += k2.vy * stepLengthPx;
      pts.push({x, y});
      if (x < -80 || x > safeW + 80 || y < -80 || y > safeH + 80) {
        break;
      }
    }

    if (pts.length >= 3) {
      const pathD = pts
        .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
        .join(' ');
      streams.push({
        id: `stream-${i}`,
        pathD,
        phaseOffset,
      });
    }
  }

  return streams;
}

export interface ConstellationNode {
  id: string;
  x: number;
  y: number;
  radius: number;
  opacity: number;
}

export interface ConstellationEdge {
  id: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  opacity: number;
}

export interface ConstellationNetworkInput {
  width: number;
  height: number;
  count: number;
  theta: number;
  connectRadiusPx?: number;
  quietStrength?: number;
  marginPx?: number;
  seedPrefix?: string;
}

export function buildConstellationNetwork({
  width,
  height,
  count,
  theta,
  connectRadiusPx = 210,
  quietStrength = 0.45,
  marginPx = 48,
  seedPrefix = 'constellation',
}: ConstellationNetworkInput): {nodes: ConstellationNode[]; edges: ConstellationEdge[]} {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const safeCount = Math.max(0, Math.min(60, Math.round(count)));
  const safeRadius = Math.max(20, connectRadiusPx);
  const padX = Math.min(marginPx, safeW * 0.15);
  const padY = Math.min(marginPx, safeH * 0.15);
  const spanW = Math.max(1, safeW - padX * 2);
  const spanH = Math.max(1, safeH - padY * 2);

  const nodes: ConstellationNode[] = [];
  for (let i = 0; i < safeCount; i++) {
    const bx = padX + seededBackdropUnit(`${seedPrefix}-bx-${i}`) * spanW;
    const by = padY + seededBackdropUnit(`${seedPrefix}-by-${i}`) * spanH;
    const ax = 28 + seededBackdropUnit(`${seedPrefix}-ax-${i}`) * 58;
    const ay = 24 + seededBackdropUnit(`${seedPrefix}-ay-${i}`) * 48;
    const px = seededBackdropUnit(`${seedPrefix}-px-${i}`) * Math.PI * 2;
    const py = seededBackdropUnit(`${seedPrefix}-py-${i}`) * Math.PI * 2;
    const r = 2 + seededBackdropUnit(`${seedPrefix}-r-${i}`) * 2.2;
    const freqX = i % 2 === 0 ? 1 : 2;
    const freqY = i % 3 === 0 ? 2 : 1;

    const x = bx + Math.sin(theta * freqX + px) * ax;
    const y = by + Math.cos(theta * freqY + py) * ay;
    const quiet = computeQuietZoneAttenuation(x, y, safeW, safeH, quietStrength, 0.42);

    nodes.push({
      id: `cn-${i}`,
      x,
      y,
      radius: r,
      opacity: clamp(quiet, 0.08, 1),
    });
  }

  const edges: ConstellationEdge[] = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i];
      const b = nodes[j];
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      if (d < safeRadius) {
        const proximity = 1 - d / safeRadius;
        const opacity = proximity * proximity * Math.min(a.opacity, b.opacity);
        if (opacity > 0.015) {
          edges.push({
            id: `ce-${i}-${j}`,
            x1: a.x,
            y1: a.y,
            x2: b.x,
            y2: b.y,
            opacity,
          });
        }
      }
    }
  }

  return {nodes, edges};
}

export interface HorizonFloorGridInput {
  width: number;
  height: number;
  vanishXRatio?: number;
  horizonYRatio?: number;
  travelPhase?: number;
  radialCount?: number;
  horizontalCount?: number;
}

export interface HorizonFloorGridResult {
  horizonY: number;
  vanishX: number;
  radialLines: Array<{x1: number; y1: number; x2: number; y2: number}>;
  horizontalLines: Array<{y: number; opacity: number}>;
}

export function projectHorizonFloorGrid({
  width,
  height,
  vanishXRatio = 0.5,
  horizonYRatio = 0.42,
  travelPhase = 0,
  radialCount = 16,
  horizontalCount = 14,
}: HorizonFloorGridInput): HorizonFloorGridResult {
  const safeW = Math.max(1, width);
  const safeH = Math.max(1, height);
  const vanishX = safeW * clamp(vanishXRatio, 0.1, 0.9);
  const horizonY = safeH * clamp(horizonYRatio, 0.15, 0.78);
  const floorDepth = Math.max(1, safeH - horizonY);

  const safeRadials = Math.max(4, Math.min(36, Math.round(radialCount)));
  const radialLines: Array<{x1: number; y1: number; x2: number; y2: number}> = [];
  const spreadBottom = safeW * 2.1;
  for (let i = 0; i <= safeRadials; i++) {
    const u = i / safeRadials - 0.5;
    const bottomX = vanishX + u * spreadBottom;
    radialLines.push({
      x1: vanishX,
      y1: horizonY,
      x2: bottomX,
      y2: safeH,
    });
  }

  const safeHorizontals = Math.max(3, Math.min(28, Math.round(horizontalCount)));
  const wrappedPhase = ((travelPhase % 1) + 1) % 1;
  const horizontalLines: Array<{y: number; opacity: number}> = [];
  for (let k = 0; k < safeHorizontals; k++) {
    const t = (k + wrappedPhase) / safeHorizontals;
    // Perspective foreshortening y ~ t^2.35 so far lines cluster cleanly toward horizon
    const depthRatio = Math.pow(t, 2.35);
    const y = horizonY + depthRatio * floorDepth;
    const opacity = smoothstep01(t * 2.2);
    horizontalLines.push({y, opacity});
  }

  return {horizonY, vanishX, radialLines, horizontalLines};
}
