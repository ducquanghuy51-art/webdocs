import {
  createCircle,
  createCircleFromPoints,
  createLine,
  createParallelLine,
  createPoint,
  createTriangle,
  createTriangleCenter,
  intersectCircles,
  intersectLineCircle,
  isTangent,
} from 'fastgeo';
import { createSceneBuilder } from 'fastgeo/ir';
import { resolveTheme } from 'fastgeo/themes';
import { renderSvg } from 'fastgeo/svg';
import { resolveFastThemeId } from '../../../src/lib/compute/theme/theme-mapper';

type XY = { readonly x: number; readonly y: number };

export interface Imo2025P2RuntimeOutput {
  problem: string;
  radii: { rOmega: number; rGamma: number; distanceMN: number };
  points: Record<string, { x: number; y: number }>;
  isTangentVerified: boolean;
  circumradiusBEF: number;
  svg: string;
  svgLength: number;
}

function roundCoord(p: { x: number; y: number }): { x: number; y: number } {
  return {
    x: Number(p.x.toFixed(3)),
    y: Number(p.y.toFixed(3)),
  };
}

export function computeImo2025P2DeckData(): Imo2025P2RuntimeOutput {
  const rOmega = 3.0;
  const rGamma = 4.2;
  const M = createPoint('M', 0, 0);
  const N = createPoint('N', 2.8, 0);
  const Omega = createCircle('Omega', M, rOmega);
  const Gamma = createCircle('Gamma', N, rGamma);

  const ab = intersectCircles(Omega, Gamma);
  const rawA = ab[0].y >= ab[1].y ? ab[0] : ab[1];
  const rawB = ab[0].y >= ab[1].y ? ab[1] : ab[0];
  const A = createPoint('A', rawA.x, rawA.y);
  const B = createPoint('B', rawB.x, rawB.y);

  // C, M, N, D thẳng hàng theo đúng thứ tự trên đường thẳng MN
  const C = createPoint('C', -rOmega, 0);
  const D = createPoint('D', N.x + rGamma, 0);

  const triACD = createTriangle('ACD', A, C, D);
  const P = createTriangleCenter('P', triACD, 'circumcenter');
  const lineAP = createLine('AP', A, P);

  const apOmega = intersectLineCircle(lineAP, Omega);
  const rawE =
    Math.hypot(apOmega[0].x - A.x, apOmega[0].y - A.y) > 1e-4 ? apOmega[0] : apOmega[1];
  const E = createPoint('E', rawE.x, rawE.y);

  const apGamma = intersectLineCircle(lineAP, Gamma);
  const rawF =
    Math.hypot(apGamma[0].x - A.x, apGamma[0].y - A.y) > 1e-4 ? apGamma[0] : apGamma[1];
  const F = createPoint('F', rawF.x, rawF.y);

  const triPMN = createTriangle('PMN', P, M, N);
  const H = createTriangleCenter('H', triPMN, 'orthocenter');

  const tangentLine = createParallelLine('lineH', lineAP, H);
  const circumBEF = createCircleFromPoints('circleBEF', B, E, F);
  const isTangentVerified = isTangent(tangentLine, circumBEF);
  const circumradiusBEF = Math.hypot(circumBEF.center.x - B.x, circumBEF.center.y - B.y);

  const theme = resolveFastThemeId('editorial');
  const { slots } = resolveTheme(theme);
  const width = 640;
  const height = 400;

  /** Đoạn thẳng đi qua `from`, kéo từ tham số t0 đến t1 theo véc-tơ tới `to`. */
  const along = (from: XY, to: XY, t0: number, t1: number): [[number, number], [number, number]] => [
    [from.x + t0 * (to.x - from.x), from.y + t0 * (to.y - from.y)],
    [from.x + t1 * (to.x - from.x), from.y + t1 * (to.y - from.y)],
  ];
  const onAP = [A, P, E, F].map((p) => ((p.x - A.x) * (P.x - A.x) + (p.y - A.y) * (P.y - A.y)) / ((P.x - A.x) ** 2 + (P.y - A.y) ** 2));
  const [apFrom, apTo] = along(A, P, Math.min(...onAP) - 0.15, Math.max(...onAP) + 0.15);
  // Tiếp điểm là hình chiếu của tâm (BEF) lên ℓ_H.
  const ux = P.x - A.x;
  const uy = P.y - A.y;
  const center = circumBEF.center;
  const k = ((center.x - H.x) * ux + (center.y - H.y) * uy) / (ux * ux + uy * uy);
  const tangentFrom = Math.min(0, k) - 0.35;
  const tangentTo = Math.max(0, k) + 0.35;
  const [lFrom, lTo] = along(H, { x: H.x + ux, y: H.y + uy }, tangentFrom, tangentTo);

  const circles = [
    { c: Omega, stroke: slots.series[0]!, width: 2 },
    { c: Gamma, stroke: slots.series[0]!, width: 2 },
    { c: circumBEF, stroke: slots.series[1]!, width: 3 },
  ];
  const extent = [
    ...circles.flatMap(({ c }) => [
      [c.center.x - c.radius, c.center.y - c.radius],
      [c.center.x + c.radius, c.center.y + c.radius],
    ]),
    apFrom,
    apTo,
    lFrom,
    lTo,
  ] as [number, number][];
  const xs = extent.map((p) => p[0]);
  const ys = extent.map((p) => p[1]);

  const builder = createSceneBuilder({ width, height, theme, grid: false, showAxes: false }).setViewport(
    { x: [Math.min(...xs), Math.max(...xs)], y: [Math.min(...ys), Math.max(...ys)] },
    { padding: 36, grid: false },
  );
  for (const { c, stroke, width: w } of circles) {
    builder.addCircle({ id: c.id, center: [c.center.x, c.center.y], radius: c.radius, stroke, fill: 'none', width: w });
  }
  builder
    .addPolyline({ id: 'MN', points: [[C.x, C.y], [D.x, D.y]], stroke: slots.ink, width: 1.2 })
    .addPolyline({ id: 'ACD', points: [[C.x, C.y], [A.x, A.y], [D.x, D.y]], stroke: slots.ink, width: 1.2 })
    .addPolyline({ id: 'BEF', points: [[B.x, B.y], [E.x, E.y], [F.x, F.y]], closed: true, stroke: slots.series[1]!, width: 1.2 })
    .addLine({ id: 'AP', from: apFrom, to: apTo, stroke: slots.ink, width: 2 })
    .addLine({ id: 'lineH', from: lFrom, to: lTo, stroke: slots.series[2]!, width: 3 });

  // Nhãn điểm: [tên, điểm, lệch ngang, lệch dọc] theo pixel.
  const labels: [string, XY, number, number][] = [
    ['M', M, -8, 22], ['N', N, 6, 22], ['A', A, -6, -12], ['B', B, -6, 24], ['C', C, -20, 6],
    ['D', D, 8, 6], ['P', P, 8, -8], ['E', E, -20, -6], ['F', F, 8, -8], ['H', H, -22, 2],
  ];
  for (const [name, p, dx, dy] of labels) {
    builder.addCircle({ id: `pt-${name}`, center: [p.x, p.y], radiusPx: 4, fill: slots.ink, stroke: slots.ink });
    builder.addText({ id: `label-${name}`, at: [p.x, p.y], text: name, fill: slots.ink, fontSize: 19, dx, dy });
  }

  const svg = renderSvg(builder.build(), { themeId: theme, background: null });

  return {
    problem: 'IMO 2025 Problem 2 (Geometry)',
    radii: {
      rOmega,
      rGamma,
      distanceMN: Number(Math.hypot(N.x - M.x, N.y - M.y).toFixed(3)),
    },
    points: {
      M: roundCoord(M),
      N: roundCoord(N),
      A: roundCoord(A),
      B: roundCoord(B),
      C: roundCoord(C),
      D: roundCoord(D),
      P: roundCoord(P),
      E: roundCoord(E),
      F: roundCoord(F),
      H: roundCoord(H),
    },
    isTangentVerified,
    circumradiusBEF: Number(circumradiusBEF.toFixed(3)),
    svg,
    svgLength: svg.length,
  };
}
