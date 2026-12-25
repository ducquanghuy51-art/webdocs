import { defineLibraryExamples } from './helpers.mjs';

const IMO_2025_IMPORTS = `import {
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
import { buildScene } from 'fastgeo/ir';
import { renderSvg } from 'fastgeo/svg';`;

const IMO_2025_COMPUTE_CORE = `// Cấu hình hình học IMO 2025 Bài 2 (Trần Quang Hùng):
// Hai đường tròn Omega(M, 2.2) và Gamma(N, 3.0) cắt nhau tại A, B (r_Omega < r_Gamma).
const M = createPoint('M', 0, 0);
const N = createPoint('N', 3.2, 0);
const Omega = createCircle('Omega', M, 2.2);
const Gamma = createCircle('Gamma', N, 3.0);

const [A] = intersectCircles(Omega, Gamma, { id: 'A', which: 'top' });
const [B] = intersectCircles(Omega, Gamma, { id: 'B', otherThan: A });

// Đường thẳng MN cắt Omega tại C và Gamma tại D theo thứ tự C, M, N, D
const lineMN = createLine('MN', M, N);
const [C] = intersectLineCircle(lineMN, Omega, { id: 'C', which: 'left' });
const [D] = intersectLineCircle(lineMN, Gamma, { id: 'D', which: 'right' });

// P là tâm đường tròn ngoại tiếp tam giác ACD
const triACD = createTriangle('triACD', A, C, D);
const P = createTriangleCenter('P', triACD, 'circumcenter');

// Đường thẳng AP cắt lại Omega tại E và Gamma tại F
const lineAP = createLine('AP', A, P);
const [E] = intersectLineCircle(lineAP, Omega, { id: 'E', otherThan: A });
const [F] = intersectLineCircle(lineAP, Gamma, { id: 'F', otherThan: A });

// H là trực tâm tam giác PMN; đường thẳng qua H song song AP
const triPMN = createTriangle('triPMN', P, M, N);
const H = createTriangleCenter('H', triPMN, 'orthocenter');
const lineTangent = createParallelLine('h', lineAP, H);

// Đường tròn ngoại tiếp tam giác BEF và kiểm chứng tiếp xúc
const circleBEF = createCircleFromPoints('circleBEF', B, E, F);
const tangentVerified = isTangent(lineTangent, circleBEF);`;

const IMO_2025_COMPUTE_RETURN = `return {
  P: [Number(P.x.toFixed(6)), Number(P.y.toFixed(6))],
  E: [Number(E.x.toFixed(6)), Number(E.y.toFixed(6))],
  F: [Number(F.x.toFixed(6)), Number(F.y.toFixed(6))],
  H: [Number(H.x.toFixed(6)), Number(H.y.toFixed(6))],
  circleBEF_center: [Number(circleBEF.center.x.toFixed(6)), Number(circleBEF.center.y.toFixed(6))],
  circleBEF_radius: Number(circleBEF.radius.toFixed(6)),
  isTangent: tangentVerified,
};`;

const IMO_2025_RENDER = `// Kết xuất toàn bộ cấu hình IMO 2025 Bài 2 ra SVG trên trình duyệt
const scene = buildScene([
    Omega,
    Gamma,
    circleBEF,
    lineMN,
    lineAP,
    lineTangent,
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
]);
const svg = renderSvg(scene, { themeId: 'sgk-vietnam' });

return {
  isTangent: tangentVerified,
  P: [Number(P.x.toFixed(4)), Number(P.y.toFixed(4))],
  H: [Number(H.x.toFixed(4)), Number(H.y.toFixed(4))],
  circleBEF_radius: Number(circleBEF.radius.toFixed(4)),
  svg,
};`;

const IMO_2025_WITHOUT_LIB = `// Giải bài Hình học IMO 2025 Bài 2 bằng JavaScript thuần (0 import)
function dist(p, q) {
  return Math.hypot(p[0] - q[0], p[1] - q[1]);
}

function intersectCirclePair(c1, r1, c2, r2) {
  const dx = c2[0] - c1[0];
  const dy = c2[1] - c1[1];
  const d = Math.hypot(dx, dy);
  const a = (r1 * r1 - r2 * r2 + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, r1 * r1 - a * a));
  const xm = c1[0] + (a * dx) / d;
  const ym = c1[1] + (a * dy) / d;
  const rx = (-dy * h) / d;
  const ry = (dx * h) / d;
  const p1 = [xm + rx, ym + ry];
  const p2 = [xm - rx, ym - ry];
  return p1[1] >= p2[1] ? [p1, p2] : [p2, p1];
}

function intersectLineWithCircle(p1, p2, center, r) {
  const dx = p2[0] - p1[0];
  const dy = p2[1] - p1[1];
  const fx = p1[0] - center[0];
  const fy = p1[1] - center[1];
  const a = dx * dx + dy * dy;
  const b = 2 * (fx * dx + fy * dy);
  const c = fx * fx + fy * fy - r * r;
  const disc = Math.sqrt(Math.max(0, b * b - 4 * a * c));
  const t1 = (-b - disc) / (2 * a);
  const t2 = (-b + disc) / (2 * a);
  return [
    [p1[0] + t1 * dx, p1[1] + t1 * dy],
    [p1[0] + t2 * dx, p1[1] + t2 * dy],
  ];
}

function circumcircle(p1, p2, p3) {
  const [x1, y1] = p1;
  const [x2, y2] = p2;
  const [x3, y3] = p3;
  const d = 2 * (x1 * (y2 - y3) + x2 * (y3 - y1) + x3 * (y1 - y2));
  const s1 = x1 * x1 + y1 * y1;
  const s2 = x2 * x2 + y2 * y2;
  const s3 = x3 * x3 + y3 * y3;
  const cx = (s1 * (y2 - y3) + s2 * (y3 - y1) + s3 * (y1 - y2)) / d;
  const cy = (s1 * (x3 - x2) + s2 * (x1 - x3) + s3 * (x2 - x1)) / d;
  return { center: [cx, cy], radius: dist([cx, cy], p1) };
}

function orthocenter(p1, p2, p3) {
  const cc = circumcircle(p1, p2, p3).center;
  return [
    p1[0] + p2[0] + p3[0] - 2 * cc[0],
    p1[1] + p2[1] + p3[1] - 2 * cc[1],
  ];
}

const M = [0, 0];
const N = [3.2, 0];
const rOmega = 2.2;
const rGamma = 3.0;

const [A, B] = intersectCirclePair(M, rOmega, N, rGamma);
const C = [M[0] - rOmega, 0];
const D = [N[0] + rGamma, 0];
const P = circumcircle(A, C, D).center;

const hitsOmega = intersectLineWithCircle(A, P, M, rOmega);
const E = dist(hitsOmega[0], A) > 1e-7 ? hitsOmega[0] : hitsOmega[1];

const hitsGamma = intersectLineWithCircle(A, P, N, rGamma);
const F = dist(hitsGamma[0], A) > 1e-7 ? hitsGamma[0] : hitsGamma[1];

const H = orthocenter(P, M, N);
const circleBEF = circumcircle(B, E, F);

// Khoảng cách từ tâm (BEF) đến đường thẳng qua H song song AP
const ux = P[0] - A[0];
const uy = P[1] - A[1];
const lenAP = Math.hypot(ux, uy);
const distCenterToLine =
  Math.abs((circleBEF.center[0] - H[0]) * uy - (circleBEF.center[1] - H[1]) * ux) / lenAP;
const isTangent = Math.abs(distCenterToLine - circleBEF.radius) < 1e-9;

return {
  P: [Number(P[0].toFixed(6)), Number(P[1].toFixed(6))],
  E: [Number(E[0].toFixed(6)), Number(E[1].toFixed(6))],
  F: [Number(F[0].toFixed(6)), Number(F[1].toFixed(6))],
  H: [Number(H[0].toFixed(6)), Number(H[1].toFixed(6))],
  circleBEF_center: [
    Number(circleBEF.center[0].toFixed(6)),
    Number(circleBEF.center[1].toFixed(6)),
  ],
  circleBEF_radius: Number(circleBEF.radius.toFixed(6)),
  isTangent,
};`;

export const FASTGEO_LIBRARY_EXAMPLES = defineLibraryExamples([
  {
    id: 'imo-2025-problem-2',
    title: 'Bài toán Hình học IMO 2025 (Bài 2)',
    summary:
      'Dựng cấu hình hai đường tròn Omega(M), Gamma(N) cắt nhau tại A, B; đường thẳng MN cắt tại C, D; P là tâm ngoại tiếp ACD; AP cắt lại tại E, F; H là trực tâm PMN. Kiểm chứng đường thẳng qua H song song AP tiếp xúc với đường tròn ngoại tiếp tam giác BEF.',
    expectedOutput:
      'isTangent = true (khoảng cách từ tâm (BEF) tới đường thẳng qua H song song AP bằng đúng bán kính R_BEF), kèm bản vẽ SVG đầy đủ các điểm và đường tròn.',
    tags: ['IMO 2025', 'Hình học phẳng', 'Đường tròn', 'Tiếp tuyến'],
    relatedApiIds: [
      'fastgeo-createCircle',
      'fastgeo-intersectCircles',
      'fastgeo-intersectLineCircle',
      'fastgeo-createTriangleCenter',
      'fastgeo-createParallelLine',
      'fastgeo-createCircleFromPoints',
      'fastgeo-isTangent',
    ],
    sections: {
      importsLib: IMO_2025_IMPORTS,
      computeWithLib: `${IMO_2025_COMPUTE_CORE}\n\n${IMO_2025_COMPUTE_RETURN}`,
      computeWithoutLib: IMO_2025_WITHOUT_LIB,
      renderBrowser: IMO_2025_RENDER,
      fullCode: `${IMO_2025_IMPORTS}\n\n${IMO_2025_COMPUTE_CORE}\n\n${IMO_2025_RENDER}`,
    },
  },
]);
