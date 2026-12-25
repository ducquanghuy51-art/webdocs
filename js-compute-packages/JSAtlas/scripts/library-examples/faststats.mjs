import { defineLibraryExamples } from './helpers.mjs';

const DIST_IMPORTS = `import {
  createDistribution,
  statContinuousDist,
  statExpected,
  statStdDev,
  statVariance,
} from 'faststats';
import { axesLayer, createSceneBuilder, fitViewport } from 'faststats/ir';
import { renderSvg } from 'faststats/svg';`;

const DIST_COMPUTE_CORE = `// 1. Phân phối chuẩn tắc N(mu = 0, sigma = 1)
const normalSummary = statContinuousDist(
  'normal',
  { mu: 0, sigma: 1 },
  { pdf: 0, cdf: 1, between: [-1, 1] }
);

// Lấy mẫu mật độ chuẩn trên [-3.2, 3.2]
const normalSamples = [];
for (let i = 0; i <= 64; i += 1) {
  const x = -3.2 + (6.4 * i) / 64;
  const res = statContinuousDist('normal', { mu: 0, sigma: 1 }, { pdf: x });
  normalSamples.push([x, res.pdf ?? 0]);
}

// 2. Phân phối Bernoulli(p = 0.7)
const bernoulliDist = createDistribution('bern', 'bernoulli', { p: 0.7 });
const bernoulliMean = statExpected(bernoulliDist);
const bernoulliVariance = statVariance(bernoulliDist);
const bernoulliStdDev = statStdDev(bernoulliDist);`;

const DIST_COMPUTE_RETURN = `return {
  normal: {
    mean: normalSummary.mean,
    stdDev: normalSummary.stdDev,
    pdfAt0: Number((normalSummary.pdf ?? 0).toFixed(6)),
    cdfAt1: Number((normalSummary.cdf ?? 0).toFixed(6)),
    probBetweenMinus1And1: Number((normalSummary.betweenProb ?? 0).toFixed(6)),
  },
  bernoulli: {
    outcomes: bernoulliDist.outcomes,
    mean: Number(bernoulliMean.toFixed(6)),
    variance: Number(bernoulliVariance.toFixed(6)),
    stdDev: Number(bernoulliStdDev.toFixed(6)),
  },
};`;

const DIST_RENDER = `// Dựng SceneIR kết hợp đường cong mật độ chuẩn N(0,1), vùng P(-1 <= X <= 1) và 2 cột PMF Bernoulli(0.7)
const shadedAreaPts = [
  [-1, 0],
  ...normalSamples.filter(([x]) => x >= -1 && x <= 1),
  [1, 0],
];

const barWidth = 0.34;
const bernoulliBars = bernoulliDist.outcomes.map((o) => {
  const half = barWidth / 2;
  return {
    id: \`bern-bar-\${o.x}\`,
    points: [
      [o.x - half, 0],
      [o.x - half, o.p],
      [o.x + half, o.p],
      [o.x + half, 0],
    ],
  };
});

const bounds = { x: [-3.5, 3.5], y: [-0.05, 0.85] };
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
    id: 'normal-shaded',
    points: shadedAreaPts,
    closed: true,
    fill: 'rgba(37, 99, 235, 0.18)',
    stroke: 'none',
  });

for (const bar of bernoulliBars) {
  builder.addPolyline({
    id: bar.id,
    points: bar.points,
    closed: true,
    fill: 'rgba(220, 38, 38, 0.22)',
    stroke: '#DC2626',
    width: 2,
  });
}

builder
  .addPolyline({
    id: 'normal-pdf-curve',
    points: normalSamples,
    stroke: '#2563EB',
    width: 2.4,
  })
  .addText({
    id: 'bern-0-label',
    at: [0, 0.3],
    text: 'P(X=0)=0.30',
    fill: '#DC2626',
    fontSize: 11,
    align: 'middle',
    dy: -8,
  })
  .addText({
    id: 'bern-1-label',
    at: [1, 0.7],
    text: 'P(X=1)=0.70',
    fill: '#DC2626',
    fontSize: 11,
    align: 'middle',
    dy: -8,
  })
  .addLegend([
    { label: 'Chuẩn N(0, 1) — P(|Z|≤1) ≈ 68.27%', color: '#2563EB' },
    { label: 'Bernoulli(p = 0.7) — PMF', color: '#DC2626' },
  ]);

const scene = builder.build();
const svg = renderSvg(scene, { themeId: 'sgk-vietnam' });

return {
  normalMean: normalSummary.mean,
  normalProbBetweenMinus1And1: Number((normalSummary.betweenProb ?? 0).toFixed(6)),
  bernoulliMean: Number(bernoulliMean.toFixed(6)),
  bernoulliVariance: Number(bernoulliVariance.toFixed(6)),
  scene,
  svg,
};`;

const DIST_WITHOUT_LIB = `// Tính Phân phối Chuẩn N(0, 1) và Bernoulli(p = 0.7) bằng JavaScript thuần (0 import)
function normalPdf(x, mu = 0, sigma = 1) {
  const z = (x - mu) / sigma;
  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));
}

// Tính P(a <= X <= b) bằng quy tắc Simpson ghép
function integrateNormal(a, b, mu = 0, sigma = 1, steps = 200) {
  const h = (b - a) / steps;
  let sum = normalPdf(a, mu, sigma) + normalPdf(b, mu, sigma);
  for (let i = 1; i < steps; i += 1) {
    const x = a + i * h;
    sum += (i % 2 === 0 ? 2 : 4) * normalPdf(x, mu, sigma);
  }
  return (h / 3) * sum;
}

const p = 0.7;
const bernoulliOutcomes = [
  { x: 0, p: Number((1 - p).toFixed(6)) },
  { x: 1, p: p },
];
const bernoulliMean = p;
const bernoulliVariance = p * (1 - p);

const pdfAt0 = normalPdf(0, 0, 1);
const probBetweenMinus1And1 = integrateNormal(-1, 1, 0, 1);
const cdfAt1 = 0.5 + integrateNormal(0, 1, 0, 1);

return {
  normal: {
    mean: 0,
    stdDev: 1,
    pdfAt0: Number(pdfAt0.toFixed(6)),
    cdfAt1: Number(cdfAt1.toFixed(6)),
    probBetweenMinus1And1: Number(probBetweenMinus1And1.toFixed(6)),
  },
  bernoulli: {
    outcomes: bernoulliOutcomes,
    mean: Number(bernoulliMean.toFixed(6)),
    variance: Number(bernoulliVariance.toFixed(6)),
    stdDev: Number(Math.sqrt(bernoulliVariance).toFixed(6)),
  },
};`;

export const FASTSTATS_LIBRARY_EXAMPLES = defineLibraryExamples([
  {
    id: 'normal-and-bernoulli-distributions',
    title: 'Vẽ Phân phối Chuẩn N(0, 1) và Phân phối Bernoulli(p = 0.7)',
    summary:
      'Tính toán các tham số đặc trưng của phân phối liên tục Chuẩn tắc N(0, 1) và phân phối rời rạc Bernoulli(p = 0.7), sau đó vẽ đồng thời đường cong mật độ chuẩn (tô vùng P(-1 ≤ Z ≤ 1)) và hai cột PMF Bernoulli trên hệ trục SVG.',
    expectedOutput:
      'Chuẩn N(0,1): P(-1 ≤ Z ≤ 1) ≈ 0.682689, phi(0) ≈ 0.398942; Bernoulli(0.7): E(X) = 0.7, Var(X) = 0.21; kèm đồ thị SVG rõ nét.',
    tags: ['Xác suất', 'Phân phối chuẩn', 'Bernoulli', 'PMF & PDF'],
    relatedApiIds: [
      'faststats-statContinuousDist',
      'faststats-createDistribution',
      'faststats-statExpected',
      'faststats-createSceneBuilder',
    ],
    sections: {
      importsLib: DIST_IMPORTS,
      computeWithLib: `${DIST_COMPUTE_CORE}\n\n${DIST_COMPUTE_RETURN}`,
      computeWithoutLib: DIST_WITHOUT_LIB,
      renderBrowser: DIST_RENDER,
      fullCode: `${DIST_IMPORTS}\n\n${DIST_COMPUTE_CORE}\n\n${DIST_RENDER}`,
    },
  },
]);
