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
import { createSceneBuilder, shapeLayer } from 'fastgeo/ir';
import { renderSvg } from 'fastgeo/svg';
import { resolveFastThemeId } from '../../../src/lib/compute/theme/theme-mapper';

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

  const lineMN = createLine('MN', C, D);
  const triBEF = createTriangle('BEF', B, E, F);

  const theme = resolveFastThemeId('academic-editorial');
  const bounds = { x: [-4.5, 8.2] as const, y: [-5.6, 5.2] as const };
  const entities = [
    Omega,
    Gamma,
    circumBEF,
    lineMN,
    lineAP,
    tangentLine,
    triACD,
    triBEF,
    M,
    N,
    A,
    B,
    C,
    D,
    P,
    E,
    F,
    H,
  ];

  const layer = shapeLayer(entities as Parameters<typeof shapeLayer>[0], theme);
  const scene = createSceneBuilder({
    width: 640,
    height: 360,
    theme,
    grid: false,
    showAxes: false,
  })
    .setViewport(bounds, { padding: 20, grid: false })
    .addLayer(layer)
    .build();

  const svg = renderSvg(scene, {
    themeId: theme,
    background: null,
  });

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
