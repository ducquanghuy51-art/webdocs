import { defineLibraryExamples } from './helpers.mjs';

const AREA_IMPORTS = `import {
  computeArea,
  computeValueTable,
  createFunction,
  solveEquation,
} from 'fastcalc';
import { axesLayer, createSceneBuilder, fitViewport } from 'fastcalc/ir';
import { renderSvg } from 'fastcalc/svg';`;

const AREA_COMPUTE_CORE = `// Bài toán: Tính và biểu diễn diện tích hình phẳng giới hạn bởi
// f(x) = -x^2 + 4x và g(x) = x
const f = createFunction('-x^2 + 4*x', { id: 'f' });
const g = createFunction('x', { id: 'g' });

// Tìm giao điểm của f(x) và g(x): -x^2 + 4x = x <=> x(3 - x) = 0
const intersections = solveEquation('-x^2 + 4*x = x');
const roots = intersections.solutions
  .map((s) => s.value)
  .filter((v) => typeof v === 'number' && Number.isFinite(v))
  .sort((a, b) => a - b);

const a = roots[0] ?? 0;
const b = roots[roots.length - 1] ?? 3;

// Tính diện tích hình phẳng bằng fastcalc.computeArea
const areaResult = computeArea(f, {
  second: g,
  range: [a, b],
  signed: false,
  steps: 400,
});`;

const AREA_COMPUTE_RETURN = `return {
  range: [a, b],
  area: Number(areaResult.area.toFixed(6)),
  exactArea: '9/2 = 4.5',
};`;

const AREA_RENDER = `// Lấy mẫu hai đồ thị trên miền [-0.6, 3.8] để vẽ trục tọa độ, đường cong và miền tô diện tích
const plotRange = [-0.6, 3.8];
const fPlot = computeValueTable(f, { range: plotRange, steps: 90 }).rows
  .filter((r) => r.y !== null)
  .map((r) => [r.x, r.y]);
const gPlot = computeValueTable(g, { range: plotRange, steps: 90 }).rows
  .filter((r) => r.y !== null)
  .map((r) => [r.x, r.y]);

// Tạo đa giác khép kín giữa f(x) và g(x) trên đoạn giao điểm [a, b]
const fBetween = computeValueTable(f, { range: [a, b], steps: 60 }).rows
  .filter((r) => r.y !== null)
  .map((r) => [r.x, r.y]);
const gBetween = computeValueTable(g, { range: [a, b], steps: 60 }).rows
  .filter((r) => r.y !== null)
  .map((r) => [r.x, r.y])
  .reverse();

const regionPoints = [...fBetween, ...gBetween];
const bounds = { x: [-0.8, 4.0], y: [-0.8, 4.6] };

const builder = createSceneBuilder({
  width: 680,
  height: 440,
  theme: 'sgk-vietnam',
});
builder.setViewport(bounds, { padding: 44 });
const vp = fitViewport(bounds, { width: 680, height: 440, padding: 44 });

builder
  .addLayer(axesLayer(vp, 'sgk-vietnam'))
  .addPolyline({
    id: 'shaded-area',
    points: regionPoints,
    closed: true,
    fill: 'rgba(37, 99, 235, 0.22)',
    stroke: '#2563EB',
    width: 1,
  })
  .addPolyline({
    id: 'curve-f',
    points: fPlot,
    stroke: '#2563EB',
    width: 2.5,
  })
  .addPolyline({
    id: 'curve-g',
    points: gPlot,
    stroke: '#DC2626',
    width: 2.2,
  })
  .addCircle({ id: 'hit-0', center: [a, a], radiusPx: 4.5, fill: '#111827' })
  .addCircle({ id: 'hit-1', center: [b, b], radiusPx: 4.5, fill: '#111827' })
  .addLegend([
    { label: 'f(x) = -x^2 + 4x', color: '#2563EB' },
    { label: 'g(x) = x', color: '#DC2626' },
    { label: \`S = \${areaResult.area.toFixed(4)} (9/2)\`, color: '#93C5FD' },
  ]);

const scene = builder.build();
const svg = renderSvg(scene, { themeId: 'sgk-vietnam' });

return {
  range: [a, b],
  area: Number(areaResult.area.toFixed(6)),
  scene,
  svg,
};`;

const AREA_WITHOUT_LIB = `// Tính diện tích giữa f(x) = -x^2 + 4x và g(x) = x bằng JS thuần (0 import)
function f(x) {
  return -x * x + 4 * x;
}

function g(x) {
  return x;
}

// Giải phương trình (-1)x^2 + (4 - 1)x + 0 = 0
const A = -1;
const B = 3;
const C = 0;
const delta = B * B - 4 * A * C;
const roots = [
  (-B - Math.sqrt(delta)) / (2 * A),
  (-B + Math.sqrt(delta)) / (2 * A),
].sort((u, v) => u - v);

const a = roots[0];
const b = roots[1];

// Tính tích phân |f(x) - g(x)| trên [a, b] bằng quy tắc Simpson ghép (n chẵn)
const n = 200;
const h = (b - a) / n;
let sum = Math.abs(f(a) - g(a)) + Math.abs(f(b) - g(b));
for (let i = 1; i < n; i++) {
  const x = a + i * h;
  const weight = i % 2 === 0 ? 2 : 4;
  sum += weight * Math.abs(f(x) - g(x));
}
const area = (h / 3) * sum;

return {
  range: [a, b],
  area: Number(area.toFixed(6)),
  exactArea: '9/2 = 4.5',
};`;

export const FASTCALC_LIBRARY_EXAMPLES = defineLibraryExamples([
  {
    id: 'area-between-two-curves',
    title: 'Biểu diễn Diện tích giữa Hai Đồ thị Hàm số',
    summary:
      'Tìm giao điểm giữa hai đồ thị f(x) = -x^2 + 4x và g(x) = x, tính diện tích hình phẳng giới hạn bởi hai đường cong trên đoạn [0, 3], và tô đậm miền diện tích trực tiếp trên hệ trục tọa độ SVG.',
    expectedOutput:
      'Giao điểm x = 0 và x = 3; diện tích S = 4.5 (9/2), kèm đồ thị SVG tô đậm miền phẳng giữa f(x) và g(x).',
    tags: ['Tích phân', 'Diện tích hình phẳng', 'Đồ thị hàm số'],
    relatedApiIds: [
      'fastcalc-createFunction',
      'fastcalc-solveEquation',
      'fastcalc-computeArea',
      'fastcalc-computeValueTable',
      'fastcalc-createSceneBuilder',
    ],
    sections: {
      importsLib: AREA_IMPORTS,
      computeWithLib: `${AREA_COMPUTE_CORE}\n\n${AREA_COMPUTE_RETURN}`,
      computeWithoutLib: AREA_WITHOUT_LIB,
      renderBrowser: AREA_RENDER,
      fullCode: `${AREA_IMPORTS}\n\n${AREA_COMPUTE_CORE}\n\n${AREA_RENDER}`,
    },
  },
]);
