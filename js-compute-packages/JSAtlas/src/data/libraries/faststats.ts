import type { JsLibrary } from '../../types/atlas';

export const faststatsLibrary: JsLibrary = {
  "id": "faststats",
  "name": "FastStats",
  "packageName": "faststats",
  "version": "2.0.0",
  "description": "Engine tính toán thống kê xác định với SceneIR, driver SVG/Canvas, bộ theme WCAG và xuất dữ liệu biểu đồ.",
  "stats": {
    "computeCount": 65,
    "sceneBuilderCount": 16,
    "typeCount": 119,
    "internalCount": 6,
    "visualExampleCount": 3,
    "handwrittenMweCount": 2,
    "exampleCount": 1
  },
  "capabilities": {
    "supported": [
      {
        "id": "stats-desc",
        "title": "Thống kê mô tả & Dữ liệu ghép nhóm",
        "summary": "Trung bình, trung vị, mốt, tứ phân vị, phương sai, độ lệch chuẩn Welford, bảng tần số.",
        "apiIds": [
          "faststats-createraw",
          "faststats-statmean",
          "faststats-statsdsample",
          "faststats-buildscene"
        ],
        "outputs": [
          "number",
          "table",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "stats-infer",
        "title": "Xác suất, Phân phối, Hồi quy & Kiểm định",
        "summary": "Tổ hợp, Bayes, cây xác suất, phân phối chuẩn/Nhị thức/Poisson, hồi quy tuyến tính/đa thức, kiểm định Z/t/Chi2/ANOVA.",
        "apiIds": [
          "faststats-exportforplotengine",
          "faststats-exportdelimited"
        ],
        "outputs": [
          "number",
          "table",
          "svg",
          "scene-ir"
        ]
      }
    ],
    "constraints": [
      "Hồi quy đa biến và ANOVA thiết kế cho dữ liệu bảng số liệu dạy học/nghiên cứu vừa."
    ],
    "gaps": [
      "Chưa hỗ trợ chuỗi thời gian chuyên sâu (ARIMA/SARIMAX) hay mô hình học máy phi tuyến."
    ],
    "roadmap": [
      "Bổ sung đầy đủ ví dụ SVG cho Histogram, BoxPlot, Scatter Regression và phân phối chuẩn."
    ]
  },
  "examples": [
    {
      "id": "normal-and-bernoulli-distributions",
      "title": "Vẽ Phân phối Chuẩn N(0, 1) và Phân phối Bernoulli(p = 0.7)",
      "summary": "Tính toán các tham số đặc trưng của phân phối liên tục Chuẩn tắc N(0, 1) và phân phối rời rạc Bernoulli(p = 0.7), sau đó vẽ đồng thời đường cong mật độ chuẩn (tô vùng P(-1 ≤ Z ≤ 1)) và hai cột PMF Bernoulli trên hệ trục SVG.",
      "expectedOutput": "Chuẩn N(0,1): P(-1 ≤ Z ≤ 1) ≈ 0.682689, phi(0) ≈ 0.398942; Bernoulli(0.7): E(X) = 0.7, Var(X) = 0.21; kèm đồ thị SVG rõ nét.",
      "tags": [
        "Xác suất",
        "Phân phối chuẩn",
        "Bernoulli",
        "PMF & PDF"
      ],
      "relatedApiIds": [
        "faststats-statContinuousDist",
        "faststats-createDistribution",
        "faststats-statExpected",
        "faststats-createSceneBuilder"
      ],
      "sections": {
        "importsLib": "import {\n  createDistribution,\n  statContinuousDist,\n  statExpected,\n  statStdDev,\n  statVariance,\n} from 'faststats';\nimport { axesLayer, createSceneBuilder } from 'faststats/ir';\nimport { renderSvg } from 'faststats/svg';",
        "computeWithLib": "// 1. Phân phối chuẩn tắc N(mu = 0, sigma = 1)\nconst normalSummary = statContinuousDist(\n  'normal',\n  { mu: 0, sigma: 1 },\n  { pdf: 0, cdf: 1, between: [-1, 1] }\n);\n\n// Lấy mẫu mật độ chuẩn trên [-3.2, 3.2]\nconst normalSamples = [];\nfor (let i = 0; i <= 64; i += 1) {\n  const x = -3.2 + (6.4 * i) / 64;\n  const res = statContinuousDist('normal', { mu: 0, sigma: 1 }, { pdf: x });\n  normalSamples.push([x, res.pdf ?? 0]);\n}\n\n// 2. Phân phối Bernoulli(p = 0.7)\nconst bernoulliDist = createDistribution('bern', 'bernoulli', { p: 0.7 });\nconst bernoulliMean = statExpected(bernoulliDist);\nconst bernoulliVariance = statVariance(bernoulliDist);\nconst bernoulliStdDev = statStdDev(bernoulliDist);\n\nreturn {\n  normal: {\n    mean: normalSummary.mean,\n    stdDev: normalSummary.stdDev,\n    pdfAt0: Number((normalSummary.pdf ?? 0).toFixed(6)),\n    cdfAt1: Number((normalSummary.cdf ?? 0).toFixed(6)),\n    probBetweenMinus1And1: Number((normalSummary.betweenProb ?? 0).toFixed(6)),\n  },\n  bernoulli: {\n    outcomes: bernoulliDist.outcomes,\n    mean: Number(bernoulliMean.toFixed(6)),\n    variance: Number(bernoulliVariance.toFixed(6)),\n    stdDev: Number(bernoulliStdDev.toFixed(6)),\n  },\n};",
        "computeWithoutLib": "// Tính Phân phối Chuẩn N(0, 1) và Bernoulli(p = 0.7) bằng JavaScript thuần (0 import)\nfunction normalPdf(x, mu = 0, sigma = 1) {\n  const z = (x - mu) / sigma;\n  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));\n}\n\n// Tính P(a <= X <= b) bằng quy tắc Simpson ghép\nfunction integrateNormal(a, b, mu = 0, sigma = 1, steps = 200) {\n  const h = (b - a) / steps;\n  let sum = normalPdf(a, mu, sigma) + normalPdf(b, mu, sigma);\n  for (let i = 1; i < steps; i += 1) {\n    const x = a + i * h;\n    sum += (i % 2 === 0 ? 2 : 4) * normalPdf(x, mu, sigma);\n  }\n  return (h / 3) * sum;\n}\n\nconst p = 0.7;\nconst bernoulliOutcomes = [\n  { x: 0, p: Number((1 - p).toFixed(6)) },\n  { x: 1, p: p },\n];\nconst bernoulliMean = p;\nconst bernoulliVariance = p * (1 - p);\n\nconst pdfAt0 = normalPdf(0, 0, 1);\nconst probBetweenMinus1And1 = integrateNormal(-1, 1, 0, 1);\nconst cdfAt1 = 0.5 + integrateNormal(0, 1, 0, 1);\n\nreturn {\n  normal: {\n    mean: 0,\n    stdDev: 1,\n    pdfAt0: Number(pdfAt0.toFixed(6)),\n    cdfAt1: Number(cdfAt1.toFixed(6)),\n    probBetweenMinus1And1: Number(probBetweenMinus1And1.toFixed(6)),\n  },\n  bernoulli: {\n    outcomes: bernoulliOutcomes,\n    mean: Number(bernoulliMean.toFixed(6)),\n    variance: Number(bernoulliVariance.toFixed(6)),\n    stdDev: Number(Math.sqrt(bernoulliVariance).toFixed(6)),\n  },\n};",
        "renderBrowser": "// Dựng SceneIR kết hợp đường cong mật độ chuẩn N(0,1), vùng P(-1 <= X <= 1) và 2 cột PMF Bernoulli(0.7)\nconst shadedAreaPts = [\n  [-1, 0],\n  ...normalSamples.filter(([x]) => x >= -1 && x <= 1),\n  [1, 0],\n];\n\nconst barWidth = 0.34;\nconst bernoulliBars = bernoulliDist.outcomes.map((o) => {\n  const half = barWidth / 2;\n  return {\n    id: `bern-bar-${o.x}`,\n    points: [\n      [o.x - half, 0],\n      [o.x - half, o.p],\n      [o.x + half, o.p],\n      [o.x + half, 0],\n    ],\n  };\n});\n\nconst bounds = { x: [-3.5, 3.5], y: [-0.05, 0.85] };\nconst builder = createSceneBuilder({\n  width: 680,\n  height: 440,\n  theme: 'sgk-vietnam',\n});\nbuilder.setViewport(bounds, { padding: 44 });\nconst vp = builder.build().viewport;\n\nbuilder\n  .addLayer(axesLayer(vp, 'sgk-vietnam'))\n  .addPolyline({\n    id: 'normal-shaded',\n    points: shadedAreaPts,\n    closed: true,\n    fill: 'rgba(37, 99, 235, 0.18)',\n    stroke: 'none',\n  });\n\nfor (const bar of bernoulliBars) {\n  builder.addPolyline({\n    id: bar.id,\n    points: bar.points,\n    closed: true,\n    fill: 'rgba(220, 38, 38, 0.22)',\n    stroke: '#DC2626',\n    width: 2,\n  });\n}\n\nbuilder\n  .addPolyline({\n    id: 'normal-pdf-curve',\n    points: normalSamples,\n    stroke: '#2563EB',\n    width: 2.4,\n  })\n  .addText({\n    id: 'bern-0-label',\n    at: [0, 0.3],\n    text: 'P(X=0)=0.30',\n    fill: '#DC2626',\n    fontSize: 11,\n    align: 'middle',\n    dy: -8,\n  })\n  .addText({\n    id: 'bern-1-label',\n    at: [1, 0.7],\n    text: 'P(X=1)=0.70',\n    fill: '#DC2626',\n    fontSize: 11,\n    align: 'middle',\n    dy: -8,\n  })\n  .addLegend([\n    { label: 'Chuẩn N(0, 1) — P(|Z|≤1) ≈ 68.27%', color: '#2563EB' },\n    { label: 'Bernoulli(p = 0.7) — PMF', color: '#DC2626' },\n  ]);\n\nconst scene = builder.build();\nconst svg = renderSvg(scene, { theme: 'sgk-vietnam', includeBackground: true });\n\nreturn {\n  normalMean: normalSummary.mean,\n  normalProbBetweenMinus1And1: Number((normalSummary.betweenProb ?? 0).toFixed(6)),\n  bernoulliMean: Number(bernoulliMean.toFixed(6)),\n  bernoulliVariance: Number(bernoulliVariance.toFixed(6)),\n  scene,\n  svg,\n};",
        "fullCode": "import {\n  createDistribution,\n  statContinuousDist,\n  statExpected,\n  statStdDev,\n  statVariance,\n} from 'faststats';\nimport { axesLayer, createSceneBuilder } from 'faststats/ir';\nimport { renderSvg } from 'faststats/svg';\n\n// 1. Phân phối chuẩn tắc N(mu = 0, sigma = 1)\nconst normalSummary = statContinuousDist(\n  'normal',\n  { mu: 0, sigma: 1 },\n  { pdf: 0, cdf: 1, between: [-1, 1] }\n);\n\n// Lấy mẫu mật độ chuẩn trên [-3.2, 3.2]\nconst normalSamples = [];\nfor (let i = 0; i <= 64; i += 1) {\n  const x = -3.2 + (6.4 * i) / 64;\n  const res = statContinuousDist('normal', { mu: 0, sigma: 1 }, { pdf: x });\n  normalSamples.push([x, res.pdf ?? 0]);\n}\n\n// 2. Phân phối Bernoulli(p = 0.7)\nconst bernoulliDist = createDistribution('bern', 'bernoulli', { p: 0.7 });\nconst bernoulliMean = statExpected(bernoulliDist);\nconst bernoulliVariance = statVariance(bernoulliDist);\nconst bernoulliStdDev = statStdDev(bernoulliDist);\n\n// Dựng SceneIR kết hợp đường cong mật độ chuẩn N(0,1), vùng P(-1 <= X <= 1) và 2 cột PMF Bernoulli(0.7)\nconst shadedAreaPts = [\n  [-1, 0],\n  ...normalSamples.filter(([x]) => x >= -1 && x <= 1),\n  [1, 0],\n];\n\nconst barWidth = 0.34;\nconst bernoulliBars = bernoulliDist.outcomes.map((o) => {\n  const half = barWidth / 2;\n  return {\n    id: `bern-bar-${o.x}`,\n    points: [\n      [o.x - half, 0],\n      [o.x - half, o.p],\n      [o.x + half, o.p],\n      [o.x + half, 0],\n    ],\n  };\n});\n\nconst bounds = { x: [-3.5, 3.5], y: [-0.05, 0.85] };\nconst builder = createSceneBuilder({\n  width: 680,\n  height: 440,\n  theme: 'sgk-vietnam',\n});\nbuilder.setViewport(bounds, { padding: 44 });\nconst vp = builder.build().viewport;\n\nbuilder\n  .addLayer(axesLayer(vp, 'sgk-vietnam'))\n  .addPolyline({\n    id: 'normal-shaded',\n    points: shadedAreaPts,\n    closed: true,\n    fill: 'rgba(37, 99, 235, 0.18)',\n    stroke: 'none',\n  });\n\nfor (const bar of bernoulliBars) {\n  builder.addPolyline({\n    id: bar.id,\n    points: bar.points,\n    closed: true,\n    fill: 'rgba(220, 38, 38, 0.22)',\n    stroke: '#DC2626',\n    width: 2,\n  });\n}\n\nbuilder\n  .addPolyline({\n    id: 'normal-pdf-curve',\n    points: normalSamples,\n    stroke: '#2563EB',\n    width: 2.4,\n  })\n  .addText({\n    id: 'bern-0-label',\n    at: [0, 0.3],\n    text: 'P(X=0)=0.30',\n    fill: '#DC2626',\n    fontSize: 11,\n    align: 'middle',\n    dy: -8,\n  })\n  .addText({\n    id: 'bern-1-label',\n    at: [1, 0.7],\n    text: 'P(X=1)=0.70',\n    fill: '#DC2626',\n    fontSize: 11,\n    align: 'middle',\n    dy: -8,\n  })\n  .addLegend([\n    { label: 'Chuẩn N(0, 1) — P(|Z|≤1) ≈ 68.27%', color: '#2563EB' },\n    { label: 'Bernoulli(p = 0.7) — PMF', color: '#DC2626' },\n  ]);\n\nconst scene = builder.build();\nconst svg = renderSvg(scene, { theme: 'sgk-vietnam', includeBackground: true });\n\nreturn {\n  normalMean: normalSummary.mean,\n  normalProbBetweenMinus1And1: Number((normalSummary.betweenProb ?? 0).toFixed(6)),\n  bernoulliMean: Number(bernoulliMean.toFixed(6)),\n  bernoulliVariance: Number(bernoulliVariance.toFixed(6)),\n  scene,\n  svg,\n};"
      }
    }
  ],
  "majorGroups": [
    {
      "id": "faststats-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "faststats-stat-factories",
          "name": "Khởi tạo & Kiểm định Tập dữ liệu",
          "description": "Tạo RawDataset, Grouped, Freq, Bivariate, Series, bảng chéo và kiểm định dữ liệu.",
          "items": [
            {
              "id": "faststats-createraw",
              "groupId": "faststats-stat-factories",
              "name": "createRaw",
              "title": "Khởi tạo tập dữ liệu thô (RawDataset)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "Raw"
              },
              "summary": "Tạo RawDataset bất biến từ mảng số liệu để tính thống kê mô tả.",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createRaw(values: readonly number[], options?: DatasetOptions): RawDataset",
                "parameters": [],
                "returnType": "RawDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "RawDataset",
                "fields": [
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statMean, statMedian, statStdDev } from 'faststats';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30], { id: 'Scores' });\nreturn {\n  mean: statMean(ds),\n  median: statMedian(ds),\n  stdDev: Number(statStdDev(ds).toFixed(4)),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RawDataset (entity) bất biến.",
              "scenarios": [
                {
                  "id": "compute",
                  "label": "Thống kê mô tả cơ bản",
                  "kind": "compute",
                  "code": "import { createRaw, statMean, statMedian, statStdDev } from 'faststats';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30], { id: 'Scores' });\nreturn { mean: statMean(ds), median: statMedian(ds), stdDev: Number(statStdDev(ds).toFixed(4)) };",
                  "expectedOutput": "mean ≈ 21.43, median: 22, stdDev ≈ 6.1379"
                },
                {
                  "id": "visual",
                  "label": "Vẽ biểu đồ cột tần số SVG",
                  "kind": "visual",
                  "code": "import { createRaw } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { SvgDriver } from 'faststats/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30], { id: 'ScoresPlot' });\nconst vp = fitViewport({ x: [10, 35], y: [0, 5] });\nconst scene = buildScene([chartLayer(ds, 'histogram', vp)], { bounds: vp.bounds });\nconst svg = new SvgDriver().renderToString(scene);\nreturn { svg, scene };",
                  "expectedOutput": "Chuỗi SVG biểu đồ histogram phân bố điểm số"
                },
                {
                  "id": "edge",
                  "label": "Mẫu đồng nhất (độ lệch chuẩn = 0)",
                  "kind": "edge",
                  "code": "import { createRaw, statMean, statStdDev } from 'faststats';\n\nconst ds = createRaw([42, 42], { id: 'ConstantPair' });\nreturn { mean: statMean(ds), stdDev: statStdDev(ds) };",
                  "expectedOutput": "mean: 42, stdDev: 0"
                }
              ]
            },
            {
              "id": "faststats-creategrouped",
              "groupId": "faststats-stat-factories",
              "name": "createGrouped",
              "title": "createGrouped (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "Grouped"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGrouped } from 'faststats';",
                "parameters": [],
                "returnType": "GroupedDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "GroupedDataset",
                "fields": [
                  {
                    "name": "bins",
                    "type": "readonly GroupedBin[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGrouped, statMean, statN } from 'faststats';\nconst commuteMins = createGrouped('commute_bins', [\n  { min: 0, max: 15, freq: 14 },\n  { min: 15, max: 30, freq: 38 },\n  { min: 30, max: 45, freq: 22 },\n  { min: 45, max: 60, freq: 6 },\n]);\nreturn { n: statN(commuteMins), approxMean: statMean(commuteMins) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GroupedDataset (entity) bất biến."
            },
            {
              "id": "faststats-createfreq",
              "groupId": "faststats-stat-factories",
              "name": "createFreq",
              "title": "createFreq (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "Freq"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createFreq } from 'faststats';",
                "parameters": [],
                "returnType": "FreqDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "FreqDataset",
                "fields": [
                  {
                    "name": "entries",
                    "type": "readonly FreqEntry[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createFreq, statMean, statN } from 'faststats';\nconst householdSize = createFreq('household_size', [\n  { value: 1, freq: 18 },\n  { value: 2, freq: 34 },\n  { value: 3, freq: 27 },\n  { value: 4, freq: 15 },\n]);\nreturn { n: statN(householdSize), mean: statMean(householdSize) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FreqDataset (entity) bất biến."
            },
            {
              "id": "faststats-createdataset",
              "groupId": "faststats-stat-factories",
              "name": "createDataset",
              "title": "createDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "Dataset"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createDataset } from 'faststats';",
                "parameters": [],
                "returnType": "Dataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "Dataset",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createDataset, statMean } from 'faststats';\nconst latency = createDataset('raw', 'api_latency_ms', [18, 24, 19, 31, 22]);\nreturn { kind: latency.kind, meanMs: statMean(latency) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Dataset (entity) bất biến."
            },
            {
              "id": "faststats-createemptydataset",
              "groupId": "faststats-stat-factories",
              "name": "createEmptyDataset",
              "title": "createEmptyDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "EmptyDataset"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createEmptyDataset } from 'faststats';",
                "parameters": [],
                "returnType": "Dataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "Dataset",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createEmptyDataset, isValidDataset } from 'faststats';\nconst emptySeries = createEmptyDataset('sensor_buffer', 'series');\nreturn { kind: emptySeries.kind, valid: isValidDataset(emptySeries) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Dataset (entity) bất biến."
            },
            {
              "id": "faststats-createbivariate",
              "groupId": "faststats-stat-factories",
              "name": "createBivariate",
              "title": "createBivariate (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "Bivariate"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createBivariate } from 'faststats';",
                "parameters": [],
                "returnType": "BivariateDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "BivariateDataset",
                "fields": [
                  {
                    "name": "points",
                    "type": "readonly BivariatePoint[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createBivariate, statCorrelation } from 'faststats';\nconst studyHoursVsScore = createBivariate('study_scores', [\n  { x: 2, y: 58 }, { x: 4, y: 69 }, { x: 6, y: 78 }, { x: 8, y: 91 },\n]);\nreturn { count: studyHoursVsScore.points.length, r: statCorrelation(studyHoursVsScore) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BivariateDataset (entity) bất biến."
            },
            {
              "id": "faststats-createcategorical",
              "groupId": "faststats-stat-factories",
              "name": "createCategorical",
              "title": "createCategorical (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "Categorical"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createCategorical } from 'faststats';",
                "parameters": [],
                "returnType": "CategoricalDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "CategoricalDataset",
                "fields": [
                  {
                    "name": "categories",
                    "type": "readonly CategoryEntry[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCategorical, statN } from 'faststats';\nconst transportMode = createCategorical('commute_modes', [\n  { label: 'Bus', count: 42 },\n  { label: 'Train', count: 65 },\n  { label: 'Bike', count: 23 },\n]);\nreturn { total: statN(transportMode), categories: transportMode.categories.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CategoricalDataset (entity) bất biến."
            },
            {
              "id": "faststats-createcontingency",
              "groupId": "faststats-stat-factories",
              "name": "createContingency",
              "title": "createContingency (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "Contingency"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContingency } from 'faststats';",
                "parameters": [],
                "returnType": "ContingencyDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ContingencyDataset",
                "fields": [
                  {
                    "name": "rowLabels",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "colLabels",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "matrix",
                    "type": "readonly (readonly number[])[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createContingency, statChiSquare } from 'faststats';\nconst survey = createContingency(\n  'shift_quality',\n  ['Day', 'Night'],\n  ['Pass', 'Rework'],\n  [[110, 10], [88, 22]],\n);\nconst res = statChiSquare(survey);\nreturn { n: res.n, chiSquare: res.chiSquare };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContingencyDataset (entity) bất biến."
            },
            {
              "id": "faststats-createseries",
              "groupId": "faststats-stat-factories",
              "name": "createSeries",
              "title": "createSeries (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "Series"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSeries } from 'faststats';",
                "parameters": [],
                "returnType": "SeriesDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "SeriesDataset",
                "fields": [
                  {
                    "name": "points",
                    "type": "readonly SeriesPoint[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createSeries, statGrowth } from 'faststats';\nconst activeUsers = createSeries('dau_q1', [\n  { t: 1, y: 1200 },\n  { t: 2, y: 1380 },\n  { t: 3, y: 1587 },\n  { t: 4, y: 1825 },\n]);\nconst growth = statGrowth(activeUsers);\nreturn { points: activeUsers.points.length, cagr: growth.cagr };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SeriesDataset (entity) bất biến."
            },
            {
              "id": "faststats-createmultiseries",
              "groupId": "faststats-stat-factories",
              "name": "createMultiSeries",
              "title": "createMultiSeries (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "MultiSeries"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createMultiSeries } from 'faststats';",
                "parameters": [],
                "returnType": "MultiSeriesDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "MultiSeriesDataset",
                "fields": [
                  {
                    "name": "series",
                    "type": "readonly NamedSeries[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createMultiSeries, extractSlice, statMean } from 'faststats';\nconst temps = createMultiSeries('city_temps', [\n  { name: 'Hanoi', points: [{ t: 1, y: 19 }, { t: 2, y: 21 }, { t: 3, y: 24 }] },\n  { name: 'Saigon', points: [{ t: 1, y: 27 }, { t: 2, y: 28 }, { t: 3, y: 30 }] },\n]);\nconst hanoi = extractSlice(temps, 'Hanoi');\nreturn { seriesCount: temps.series.length, hanoiMean: statMean(hanoi) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MultiSeriesDataset (entity) bất biến."
            },
            {
              "id": "faststats-iscompatible",
              "groupId": "faststats-stat-factories",
              "name": "isCompatible",
              "title": "isCompatible (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "check",
                "targetObject": "Compatible"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isCompatible } from 'faststats';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { createRaw, createSeries, isCompatible } from 'faststats';\nconst batchA = createRaw('batch_a', [10.1, 10.3, 9.9]);\nconst batchB = createRaw('batch_b', [10.0, 10.2, 10.4]);\nconst trend = createSeries('batch_trend', [{ t: 1, y: 10.1 }, { t: 2, y: 10.3 }]);\nreturn { sameKind: isCompatible(batchA, batchB), diffKind: isCompatible(batchA, trend) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "faststats-isdatasettype",
              "groupId": "faststats-stat-factories",
              "name": "isDatasetType",
              "title": "isDatasetType (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "check",
                "targetObject": "DatasetType"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isDatasetType } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { createGrouped, isDatasetType } from 'faststats';\nconst ageBins = createGrouped('age_brackets', [\n  { min: 18, max: 30, freq: 25 },\n  { min: 30, max: 45, freq: 40 },\n]);\nreturn { isGrouped: isDatasetType(ageBins, 'grouped'), isRaw: isDatasetType(ageBins, 'raw') };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "faststats-isvaliddataset",
              "groupId": "faststats-stat-factories",
              "name": "isValidDataset",
              "title": "isValidDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "check",
                "targetObject": "ValidDataset"
              },
              "summary": "Biểu tượng function thuộc nhóm Khởi tạo & Kiểm định Tập dữ liệu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isValidDataset } from 'faststats';",
                "parameters": [],
                "returnType": "value is Dataset"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is Dataset",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { createRaw, isValidDataset } from 'faststats';\nconst heartRates = createRaw('resting_hr', [62, 68, 65, 71, 64]);\nreturn { validDataset: isValidDataset(heartRates), invalidPlainObj: isValidDataset({ foo: 1 }) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            }
          ]
        },
        {
          "id": "faststats-stat-data",
          "name": "Biến đổi & Lọc Dữ liệu Mẫu",
          "description": "Lọc, sắp xếp, cắt, gộp, chia khoảng, chuyển đổi và quản lý metadata.",
          "items": [
            {
              "id": "faststats-filterdataset",
              "groupId": "faststats-stat-data",
              "name": "filterDataset",
              "title": "filterDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "filterDataset"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { filterDataset } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, filterDataset, statMean } from 'faststats';\nconst voltages = createRaw('sensor_mv', [3290, 3310, 120, 3305, 3295]);\nconst valid = filterDataset(voltages, (v) => v > 1000);\nreturn { kept: valid.values.length, cleanMean: statMean(valid) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
            },
            {
              "id": "faststats-sortdataset",
              "groupId": "faststats-stat-data",
              "name": "sortDataset",
              "title": "sortDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "sortDataset"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { sortDataset } from 'faststats';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, sortDataset } from 'faststats';\nconst sprintTimes = createRaw('sprint_100m', [11.4, 10.9, 11.8, 10.7, 11.2]);\nconst fastestFirst = sortDataset(sprintTimes, 'asc');\nreturn { fastest: fastestFirst.values[0], slowest: fastestFirst.values[4] };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: T (entity) bất biến."
            },
            {
              "id": "faststats-slicedataset",
              "groupId": "faststats-stat-data",
              "name": "sliceDataset",
              "title": "sliceDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "sliceDataset"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { sliceDataset } from 'faststats';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, sliceDataset, statMean } from 'faststats';\nconst dailySteps = createRaw('weekly_steps', [6200, 7400, 8100, 5900, 9300, 10200, 8800]);\nconst midweek = sliceDataset(dailySteps, 1, 4);\nreturn { slicedCount: midweek.values.length, midweekMean: statMean(midweek) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: T (entity) bất biến."
            },
            {
              "id": "faststats-trimdataset",
              "groupId": "faststats-stat-data",
              "name": "trimDataset",
              "title": "trimDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "trimDataset"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { trimDataset } from 'faststats';",
                "parameters": [],
                "returnType": "RawDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "RawDataset",
                "fields": [
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, trimDataset, statMean } from 'faststats';\nconst lapTimes = createRaw('track_laps_s', [58.2, 59.1, 58.7, 58.9, 59.0, 74.5, 41.0, 58.8, 59.2, 58.6]);\nconst trimmed = trimDataset(lapTimes, 0.1);\nreturn { trimmedCount: trimmed.values.length, trimmedMean: statMean(trimmed) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RawDataset (entity) bất biến."
            },
            {
              "id": "faststats-mergedatasets",
              "groupId": "faststats-stat-data",
              "name": "mergeDatasets",
              "title": "mergeDatasets (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "mergeDatasets"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { mergeDatasets } from 'faststats';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, mergeDatasets, statN } from 'faststats';\nconst morning = createRaw('morning_orders', [14, 18, 21]);\nconst afternoon = createRaw('afternoon_orders', [25, 19, 22]);\nconst fullDay = mergeDatasets('full_day_orders', morning, afternoon);\nreturn { mergedId: fullDay.id, totalObs: statN(fullDay) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: T (entity) bất biến."
            },
            {
              "id": "faststats-rebindataset",
              "groupId": "faststats-stat-data",
              "name": "rebinDataset",
              "title": "rebinDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "rebinDataset"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { rebinDataset } from 'faststats';",
                "parameters": [],
                "returnType": "GroupedDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "GroupedDataset",
                "fields": [
                  {
                    "name": "bins",
                    "type": "readonly GroupedBin[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, rebinDataset } from 'faststats';\nconst examScores = createRaw('physics_midterm', [48, 55, 62, 67, 71, 74, 79, 83, 88, 94]);\nconst binned = rebinDataset(examScores, 5);\nreturn { kind: binned.kind, binCount: binned.bins.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GroupedDataset (entity) bất biến."
            },
            {
              "id": "faststats-expandtoraw",
              "groupId": "faststats-stat-data",
              "name": "expandToRaw",
              "title": "expandToRaw (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "expandToRaw"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { expandToRaw } from 'faststats';",
                "parameters": [],
                "returnType": "RawDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "RawDataset",
                "fields": [
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createFreq, expandToRaw, statMedian } from 'faststats';\nconst ratings = createFreq('app_stars', [\n  { value: 3, freq: 2 },\n  { value: 4, freq: 5 },\n  { value: 5, freq: 8 },\n]);\nconst expanded = expandToRaw(ratings);\nreturn { rawLength: expanded.values.length, median: statMedian(expanded) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RawDataset (entity) bất biến."
            },
            {
              "id": "faststats-extractslice",
              "groupId": "faststats-stat-data",
              "name": "extractSlice",
              "title": "extractSlice (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "extractSlice"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { extractSlice } from 'faststats';",
                "parameters": [],
                "returnType": "RawDataset"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RawDataset",
                "fields": [
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createBivariate, extractSlice, statMean } from 'faststats';\nconst heightsWeights = createBivariate('athlete_hw', [\n  { x: 170, y: 65 },\n  { x: 176, y: 72 },\n  { x: 182, y: 79 },\n]);\nconst weightsOnly = extractSlice(heightsWeights, 'y');\nreturn { count: weightsOnly.values.length, meanWeight: statMean(weightsOnly) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RawDataset (metrics) bất biến."
            },
            {
              "id": "faststats-transformdataset",
              "groupId": "faststats-stat-data",
              "name": "transformDataset",
              "title": "transformDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "transformDataset"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { transformDataset } from 'faststats';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, transformDataset, statMean } from 'faststats';\nconst celsius = createRaw('oven_c', [180, 190, 200, 210]);\nconst fahrenheit = transformDataset(celsius, (c) => (c * 9) / 5 + 32, { id: 'oven_f' });\nreturn { meanF: statMean(fahrenheit) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: T (entity) bất biến."
            },
            {
              "id": "faststats-getmeta",
              "groupId": "faststats-stat-data",
              "name": "getMeta",
              "title": "getMeta (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "Meta"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getMeta } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, getMeta } from 'faststats';\nconst rainfall = createRaw('monsoon_mm', [12.4, 45.2, 31.0], {\n  meta: { title: 'Monsoon Rainfall', unit: 'mm', source: 'Station A' },\n});\nreturn { title: getMeta(rainfall, 'title'), unit: getMeta(rainfall, 'unit') };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
            },
            {
              "id": "faststats-setmeta",
              "groupId": "faststats-stat-data",
              "name": "setMeta",
              "title": "setMeta (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "Meta"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { setMeta } from 'faststats';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, setMeta, getMeta } from 'faststats';\nconst base = createRaw('wind_knots', [12, 15, 18, 14]);\nconst tagged = setMeta(base, { title: 'Coastal Wind Speed', unit: 'knots' });\nreturn { title: getMeta(tagged, 'title'), unit: getMeta(tagged, 'unit') };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: T (entity) bất biến."
            },
            {
              "id": "faststats-evalmathexpr",
              "groupId": "faststats-stat-data",
              "name": "evalMathExpr",
              "title": "evalMathExpr (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "evalMathExpr"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến đổi & Lọc Dữ liệu Mẫu, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { evalMathExpr } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { evalMathExpr } from 'faststats';\nconst zScore = evalMathExpr('(x - mu) / sigma', { x: 84, mu: 72, sigma: 6 });\nreturn { zScore };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            }
          ]
        },
        {
          "id": "faststats-stat-descriptive",
          "name": "Thống kê Mô tả & Phân vị",
          "description": "Trung bình, trung vị, mốt, phương sai, độ lệch chuẩn, IQR, MAD và phân vị.",
          "items": [
            {
              "id": "faststats-statmean",
              "groupId": "faststats-stat-descriptive",
              "name": "statMean",
              "title": "statMean (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statMean"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMean } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statMean } from 'faststats';\nconst quizScores = createRaw('calculus_quiz', [78, 84, 91, 67, 88, 76]);\nreturn { meanScore: statMean(quizScores) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statmedian",
              "groupId": "faststats-stat-descriptive",
              "name": "statMedian",
              "title": "statMedian (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statMedian"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMedian } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statMedian } from 'faststats';\nconst responseTimes = createRaw('checkout_ms', [142, 158, 139, 890, 151, 147]);\nreturn { medianMs: statMedian(responseTimes) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statmode",
              "groupId": "faststats-stat-descriptive",
              "name": "statMode",
              "title": "statMode (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statMode"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMode } from 'faststats';",
                "parameters": [],
                "returnType": "readonly number[]"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly number[]",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statMode } from 'faststats';\nconst shoeSizes = createRaw('shoe_sizes_eu', [40, 41, 42, 42, 43, 42, 41, 44]);\nreturn { modes: statMode(shoeSizes) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly number[] (metrics) bất biến."
            },
            {
              "id": "faststats-statvariance",
              "groupId": "faststats-stat-descriptive",
              "name": "statVariance",
              "title": "statVariance (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statVariance"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statVariance } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statVariance } from 'faststats';\nconst machineNoiseDb = createRaw('fan_noise_db', [41.2, 42.0, 41.6, 42.4, 41.8]);\nreturn { variance: statVariance(machineNoiseDb) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statstddev",
              "groupId": "faststats-stat-descriptive",
              "name": "statStdDev",
              "title": "statStdDev (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statStdDev"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statStdDev } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statStdDev } from 'faststats';\nconst fillWeights = createRaw('coffee_bag_g', [249, 251, 250, 248, 252, 250]);\nreturn { sampleStdDev: statStdDev(fillWeights, { population: false }) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statcv",
              "groupId": "faststats-stat-descriptive",
              "name": "statCV",
              "title": "statCV (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statCV"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCV } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statCV } from 'faststats';\nconst boltDiameters = createRaw('m6_bolts_mm', [5.98, 6.01, 6.00, 5.99, 6.02]);\nreturn { cv: statCV(boltDiameters) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statiqr",
              "groupId": "faststats-stat-descriptive",
              "name": "statIQR",
              "title": "statIQR (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statIQR"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statIQR } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statIQR } from 'faststats';\nconst housePricesK = createRaw('suburb_prices', [310, 345, 360, 380, 410, 425, 490, 520]);\nreturn { iqr: statIQR(housePricesK) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statmad",
              "groupId": "faststats-stat-descriptive",
              "name": "statMAD",
              "title": "statMAD (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statMAD"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMAD } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statMAD } from 'faststats';\nconst assay = createRaw('assay_ppm', [14.2, 14.5, 14.1, 14.4, 29.8, 14.3]);\nreturn { mad: statMAD(assay) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statrange",
              "groupId": "faststats-stat-descriptive",
              "name": "statRange",
              "title": "statRange (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statRange"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statRange } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statRange } from 'faststats';\nconst altitudesM = createRaw('trail_altitudes', [420, 680, 1150, 940, 1310]);\nreturn { elevationSpan: statRange(altitudesM) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statsem",
              "groupId": "faststats-stat-descriptive",
              "name": "statSEM",
              "title": "statSEM (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statSEM"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSEM } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statSEM } from 'faststats';\nconst sampleHeights = createRaw('seedling_cm', [14.1, 14.8, 13.9, 15.2, 14.5, 14.7]);\nreturn { sem: statSEM(sampleHeights) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statskewness",
              "groupId": "faststats-stat-descriptive",
              "name": "statSkewness",
              "title": "statSkewness (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statSkewness"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSkewness } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statSkewness } from 'faststats';\nconst waitTimes = createRaw('clinic_wait_min', [4, 6, 7, 8, 9, 12, 18, 34]);\nreturn { skewness: statSkewness(waitTimes) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statkurtosis",
              "groupId": "faststats-stat-descriptive",
              "name": "statKurtosis",
              "title": "statKurtosis (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statKurtosis"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statKurtosis } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statKurtosis } from 'faststats';\nconst logReturns = createRaw('fx_returns_bps', [-18, -4, 1, 2, -1, 3, 21, 0, -2, 4]);\nreturn { excessKurtosis: statKurtosis(logReturns) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statquantile",
              "groupId": "faststats-stat-descriptive",
              "name": "statQuantile",
              "title": "statQuantile (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statQuantile"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statQuantile } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statQuantile } from 'faststats';\nconst cpuLoad = createRaw('cpu_pct', [18, 22, 29, 35, 44, 52, 61, 74, 83, 95]);\nreturn { p90: statQuantile(cpuLoad, 0.9) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statn",
              "groupId": "faststats-stat-descriptive",
              "name": "statN",
              "title": "statN (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statN"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statN } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createFreq, statN } from 'faststats';\nconst defectsPerShift = createFreq('shift_defects', [\n  { value: 0, freq: 44 },\n  { value: 1, freq: 11 },\n  { value: 2, freq: 5 },\n]);\nreturn { totalShifts: statN(defectsPerShift) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statsummary",
              "groupId": "faststats-stat-descriptive",
              "name": "statSummary",
              "title": "statSummary (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statSummary"
              },
              "summary": "Biểu tượng function thuộc nhóm Thống kê Mô tả & Phân vị, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSummary } from 'faststats';",
                "parameters": [],
                "returnType": "StatSummaryResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "StatSummaryResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'summary'"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "min",
                    "type": "number"
                  },
                  {
                    "name": "q1",
                    "type": "number"
                  },
                  {
                    "name": "median",
                    "type": "number"
                  },
                  {
                    "name": "q3",
                    "type": "number"
                  },
                  {
                    "name": "max",
                    "type": "number"
                  },
                  {
                    "name": "mean",
                    "type": "number"
                  },
                  {
                    "name": "variance",
                    "type": "number"
                  },
                  {
                    "name": "stdDev",
                    "type": "number"
                  },
                  {
                    "name": "sem",
                    "type": "number"
                  },
                  {
                    "name": "iqr",
                    "type": "number"
                  },
                  {
                    "name": "range",
                    "type": "number"
                  },
                  {
                    "name": "skewness",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statSummary } from 'faststats';\nconst examGrades = createRaw('chem_final', [61, 68, 72, 75, 79, 82, 86, 91]);\nconst summary = statSummary(examGrades);\nreturn { q1: summary.q1, median: summary.median, q3: summary.q3, mean: summary.mean };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StatSummaryResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "faststats-stat-infer",
          "name": "Tương quan, Hồi quy & Kiểm định",
          "description": "Hồi quy tuyến tính, tương quan, kiểm định Chi-bình phương, ngoại lai và tăng trưởng.",
          "items": [
            {
              "id": "faststats-statcorrelation",
              "groupId": "faststats-stat-infer",
              "name": "statCorrelation",
              "title": "statCorrelation (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statCorrelation"
              },
              "summary": "Biểu tượng function thuộc nhóm Tương quan, Hồi quy & Kiểm định, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCorrelation } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createBivariate, statCorrelation } from 'faststats';\nconst tempVsIceCream = createBivariate('ice_cream_sales', [\n  { x: 22, y: 140 },\n  { x: 26, y: 210 },\n  { x: 30, y: 295 },\n  { x: 34, y: 360 },\n]);\nreturn { pearsonR: statCorrelation(tempVsIceCream, { method: 'pearson' }) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statcovariance",
              "groupId": "faststats-stat-infer",
              "name": "statCovariance",
              "title": "statCovariance (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statCovariance"
              },
              "summary": "Biểu tượng function thuộc nhóm Tương quan, Hồi quy & Kiểm định, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCovariance } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createBivariate, statCovariance } from 'faststats';\nconst portfolio = createBivariate('asset_ab_returns', [\n  { x: 0.04, y: 0.03 },\n  { x: -0.02, y: -0.01 },\n  { x: 0.06, y: 0.05 },\n  { x: 0.01, y: 0.02 },\n]);\nreturn { cov: statCovariance(portfolio) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statregression",
              "groupId": "faststats-stat-infer",
              "name": "statRegression",
              "title": "statRegression (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statRegression"
              },
              "summary": "Biểu tượng function thuộc nhóm Tương quan, Hồi quy & Kiểm định, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statRegression } from 'faststats';",
                "parameters": [],
                "returnType": "RegressionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RegressionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'regression'"
                  },
                  {
                    "name": "slope",
                    "type": "number"
                  },
                  {
                    "name": "intercept",
                    "type": "number"
                  },
                  {
                    "name": "r",
                    "type": "number"
                  },
                  {
                    "name": "rSquared",
                    "type": "number"
                  },
                  {
                    "name": "seEstimate",
                    "type": "number"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "residuals",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createBivariate, statRegression } from 'faststats';\nconst calibration = createBivariate('thermistor_calib', [\n  { x: 10, y: 20.5 },\n  { x: 20, y: 40.2 },\n  { x: 30, y: 60.8 },\n  { x: 40, y: 80.1 },\n]);\nconst fit = statRegression(calibration);\nreturn { slope: fit.slope, rSquared: fit.rSquared, at25: fit.predict(25) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RegressionResult (metrics) bất biến."
            },
            {
              "id": "faststats-statchisquare",
              "groupId": "faststats-stat-infer",
              "name": "statChiSquare",
              "title": "statChiSquare (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statChiSquare"
              },
              "summary": "Biểu tượng function thuộc nhóm Tương quan, Hồi quy & Kiểm định, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statChiSquare } from 'faststats';",
                "parameters": [],
                "returnType": "ChiSquareResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ChiSquareResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'chi-square'"
                  },
                  {
                    "name": "chiSquare",
                    "type": "number"
                  },
                  {
                    "name": "df",
                    "type": "number"
                  },
                  {
                    "name": "cramersV",
                    "type": "number"
                  },
                  {
                    "name": "pValue",
                    "type": "number"
                  },
                  {
                    "name": "expected",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createContingency, statChiSquare } from 'faststats';\nconst abTest = createContingency('checkout_ab', {\n  rowLabels: ['Control', 'VariantB'],\n  colLabels: ['Converted', 'Bounced'],\n  matrix: [[120, 380], [165, 335]],\n});\nconst test = statChiSquare(abTest);\nreturn { chiSquare: test.chiSquare, pValue: test.pValue, cramersV: test.cramersV };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ChiSquareResult (metrics) bất biến."
            },
            {
              "id": "faststats-stathypothesistest",
              "groupId": "faststats-stat-infer",
              "name": "statHypothesisTest",
              "title": "statHypothesisTest (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statHypothesisTest"
              },
              "summary": "Biểu tượng function thuộc nhóm Tương quan, Hồi quy & Kiểm định, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statHypothesisTest } from 'faststats';",
                "parameters": [],
                "returnType": "HypothesisTestOutput"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HypothesisTestOutput",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'hypothesis-test'"
                  },
                  {
                    "name": "test",
                    "type": "string"
                  },
                  {
                    "name": "statistic",
                    "type": "number"
                  },
                  {
                    "name": "df",
                    "type": "number | readonly [number, number] | null"
                  },
                  {
                    "name": "pValue",
                    "type": "number"
                  },
                  {
                    "name": "alpha",
                    "type": "number"
                  },
                  {
                    "name": "reject",
                    "type": "boolean"
                  },
                  {
                    "name": "confidenceInterval",
                    "type": "readonly [number, number] | null"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statHypothesisTest } from 'faststats';\nconst res = statHypothesisTest('t-test-1', { sample: [51.2, 49.8, 52.1, 50.5, 51.4], mu0: 50 }, { alpha: 0.05 });\nreturn { tStat: Number(res.statistic.toFixed(4)), pValue: Number(res.pValue.toFixed(4)), reject: res.reject };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HypothesisTestOutput (metrics) bất biến."
            },
            {
              "id": "faststats-statinference",
              "groupId": "faststats-stat-infer",
              "name": "statInference",
              "title": "statInference (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statInference"
              },
              "summary": "Biểu tượng function thuộc nhóm Tương quan, Hồi quy & Kiểm định, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statInference } from 'faststats';",
                "parameters": [],
                "returnType": "InferenceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "InferenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'inference'"
                  },
                  {
                    "name": "mode",
                    "type": "InferenceMode"
                  },
                  {
                    "name": "value",
                    "type": "number | null"
                  },
                  {
                    "name": "params",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statInference } from 'faststats';\nconst post = statInference('bayes-conjugate', { family: 'beta-binomial', alpha: 2, beta: 2, successes: 7, trials: 10 });\nconst kl = statInference('kl', { p: [0.6, 0.4], q: [0.5, 0.5], base: 2 });\nreturn { posteriorMean: Number((post.value ?? 0).toFixed(4)), klBits: Number((kl.value ?? 0).toFixed(4)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InferenceResult (metrics) bất biến."
            },
            {
              "id": "faststats-statgrowth",
              "groupId": "faststats-stat-infer",
              "name": "statGrowth",
              "title": "statGrowth (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statGrowth"
              },
              "summary": "Biểu tượng function thuộc nhóm Tương quan, Hồi quy & Kiểm định, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statGrowth } from 'faststats';",
                "parameters": [],
                "returnType": "GrowthResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GrowthResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'growth'"
                  },
                  {
                    "name": "absoluteChanges",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "relativeRates",
                    "type": "readonly (number | null)[]"
                  },
                  {
                    "name": "meanRate",
                    "type": "number | null"
                  },
                  {
                    "name": "cagr",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createSeries, statGrowth } from 'faststats';\nconst revenue = createSeries('annual_arr_k', [\n  { t: 2022, y: 100 },\n  { t: 2023, y: 125 },\n  { t: 2024, y: 150 },\n  { t: 2025, y: 195 },\n]);\nconst g = statGrowth(revenue);\nreturn { meanRate: g.meanRate, cagr: g.cagr };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GrowthResult (metrics) bất biến."
            },
            {
              "id": "faststats-statoutliers",
              "groupId": "faststats-stat-infer",
              "name": "statOutliers",
              "title": "statOutliers (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statOutliers"
              },
              "summary": "Biểu tượng function thuộc nhóm Tương quan, Hồi quy & Kiểm định, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statOutliers } from 'faststats';",
                "parameters": [],
                "returnType": "OutliersResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "OutliersResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'outliers'"
                  },
                  {
                    "name": "method",
                    "type": "'iqr' | 'zscore'"
                  },
                  {
                    "name": "lowerFence",
                    "type": "number"
                  },
                  {
                    "name": "upperFence",
                    "type": "number"
                  },
                  {
                    "name": "outliers",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "indices",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "inliers",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRaw, statOutliers } from 'faststats';\nconst powerDrawW = createRaw('rack_watts', [410, 418, 415, 422, 419, 980, 414]);\nconst res = statOutliers(powerDrawW, { method: 'iqr', k: 1.5 });\nreturn { outliers: res.outliers, upperFence: res.upperFence };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OutliersResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "faststats-stat-prob",
          "name": "Xác suất & Tổ hợp",
          "description": "Xác suất cổ điển, thực nghiệm, có điều kiện, tổ hợp và cây xác suất.",
          "items": [
            {
              "id": "faststats-statprob",
              "groupId": "faststats-stat-prob",
              "name": "statProb",
              "title": "statProb (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statProb"
              },
              "summary": "Biểu tượng function thuộc nhóm Xác suất & Tổ hợp, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProb } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createDistribution, statProb } from 'faststats';\nconst arrivals = createDistribution('hourly_calls', 'poisson', { lambda: 3 });\nreturn { pBetween2And4: statProb(arrivals, { between: [2, 4] }) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statclassicalprob",
              "groupId": "faststats-stat-prob",
              "name": "statClassicalProb",
              "title": "statClassicalProb (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statClassicalProb"
              },
              "summary": "Biểu tượng function thuộc nhóm Xác suất & Tổ hợp, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statClassicalProb } from 'faststats';",
                "parameters": [],
                "returnType": "ClassicalProbResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ClassicalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'classical-prob'"
                  },
                  {
                    "name": "omegaSize",
                    "type": "number"
                  },
                  {
                    "name": "eventSize",
                    "type": "number"
                  },
                  {
                    "name": "probability",
                    "type": "number"
                  },
                  {
                    "name": "exact",
                    "type": "string"
                  },
                  {
                    "name": "outcomes",
                    "type": "readonly (string | number)[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statClassicalProb } from 'faststats';\nconst dice = [1, 2, 3, 4, 5, 6];\nconst res = statClassicalProb(dice, { union: [[1, 2], (x) => Number(x) >= 5] });\nreturn { exact: res.exact, probability: res.probability, outcomes: res.outcomes };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ClassicalProbResult (metrics) bất biến."
            },
            {
              "id": "faststats-statempiricalprob",
              "groupId": "faststats-stat-prob",
              "name": "statEmpiricalProb",
              "title": "statEmpiricalProb (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statEmpiricalProb"
              },
              "summary": "Biểu tượng function thuộc nhóm Xác suất & Tổ hợp, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statEmpiricalProb } from 'faststats';",
                "parameters": [],
                "returnType": "EmpiricalProbResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EmpiricalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'empirical-prob'"
                  },
                  {
                    "name": "trials",
                    "type": "number"
                  },
                  {
                    "name": "successes",
                    "type": "number"
                  },
                  {
                    "name": "probability",
                    "type": "number"
                  },
                  {
                    "name": "frequencies",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "relativeFrequencies",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statEmpiricalProb } from 'faststats';\nconst tosses = statEmpiricalProb({ simulate: { outcomes: ['Heads', 'Tails'], trials: 500, seed: 11 } }, 'Heads');\nreturn { trials: tosses.trials, successes: tosses.successes, empiricalP: tosses.probability };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EmpiricalProbResult (metrics) bất biến."
            },
            {
              "id": "faststats-statconditionalprob",
              "groupId": "faststats-stat-prob",
              "name": "statConditionalProb",
              "title": "statConditionalProb (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statConditionalProb"
              },
              "summary": "Biểu tượng function thuộc nhóm Xác suất & Tổ hợp, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statConditionalProb } from 'faststats';",
                "parameters": [],
                "returnType": "ConditionalProbResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ConditionalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'conditional-prob'"
                  },
                  {
                    "name": "mode",
                    "type": "'events' | 'contingency' | 'bayes'"
                  },
                  {
                    "name": "pA",
                    "type": "number | null"
                  },
                  {
                    "name": "pB",
                    "type": "number | null"
                  },
                  {
                    "name": "pAAndB",
                    "type": "number | null"
                  },
                  {
                    "name": "pAUnionB",
                    "type": "number | null"
                  },
                  {
                    "name": "pAGivenB",
                    "type": "number | null"
                  },
                  {
                    "name": "pBGivenA",
                    "type": "number | null"
                  },
                  {
                    "name": "isMutuallyExclusive",
                    "type": "boolean | null"
                  },
                  {
                    "name": "isIndependent",
                    "type": "boolean | null"
                  },
                  {
                    "name": "totalProbability",
                    "type": "number | null"
                  },
                  {
                    "name": "posteriors",
                    "type": "readonly {"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  },
                  {
                    "name": "prior",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statConditionalProb } from 'faststats';\nconst bayes = statConditionalProb({\n  priors: [0.3, 0.7],\n  likelihoods: [0.85, 0.12],\n  labels: ['Factory_A', 'Factory_B'],\n});\nreturn { totalProb: Number((bayes.totalProbability ?? 0).toFixed(4)), posteriorA: Number((bayes.posteriors[0]?.posterior ?? 0).toFixed(4)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConditionalProbResult (metrics) bất biến."
            },
            {
              "id": "faststats-statcombinatorics",
              "groupId": "faststats-stat-prob",
              "name": "statCombinatorics",
              "title": "statCombinatorics (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statCombinatorics"
              },
              "summary": "Biểu tượng function thuộc nhóm Xác suất & Tổ hợp, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCombinatorics } from 'faststats';",
                "parameters": [],
                "returnType": "CombinatoricsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CombinatoricsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'combinatorics'"
                  },
                  {
                    "name": "op",
                    "type": "CombinatoricsOp"
                  },
                  {
                    "name": "value",
                    "type": "number"
                  },
                  {
                    "name": "exact",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statCombinatorics } from 'faststats';\nconst committees = statCombinatorics('comb', 12, 4);\nconst passwords = statCombinatorics('perm', 10, 3);\nreturn { committees: committees.value, passwords: passwords.value };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CombinatoricsResult (metrics) bất biến."
            },
            {
              "id": "faststats-statprobabilitytree",
              "groupId": "faststats-stat-prob",
              "name": "statProbabilityTree",
              "title": "statProbabilityTree (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statProbabilityTree"
              },
              "summary": "Biểu tượng function thuộc nhóm Xác suất & Tổ hợp, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProbabilityTree } from 'faststats';",
                "parameters": [],
                "returnType": "ProbabilityTreeResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ProbabilityTreeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'probability-tree'"
                  },
                  {
                    "name": "leaves",
                    "type": "readonly ProbTreePath[]"
                  },
                  {
                    "name": "totalProbability",
                    "type": "number"
                  },
                  {
                    "name": "marginalProbabilities",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statProbabilityTree } from 'faststats';\nconst tree = statProbabilityTree([\n  { label: 'Rain', p: 0.3, children: [{ label: 'Late', p: 0.6 }, { label: 'OnTime', p: 0.4 }] },\n  { label: 'Dry', p: 0.7, children: [{ label: 'Late', p: 0.1 }, { label: 'OnTime', p: 0.9 }] },\n]);\nreturn { totalProb: tree.totalProbability, probLate: Number((tree.marginalProbabilities.Late ?? 0).toFixed(4)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProbabilityTreeResult (metrics) bất biến."
            },
            {
              "id": "faststats-statprobbound",
              "groupId": "faststats-stat-prob",
              "name": "statProbBound",
              "title": "statProbBound (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statProbBound"
              },
              "summary": "Biểu tượng function thuộc nhóm Xác suất & Tổ hợp, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProbBound } from 'faststats';",
                "parameters": [],
                "returnType": "ProbBoundResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ProbBoundResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'prob-bound'"
                  },
                  {
                    "name": "inequality",
                    "type": "'markov' | 'chebyshev'"
                  },
                  {
                    "name": "upperTailBound",
                    "type": "number"
                  },
                  {
                    "name": "lowerInsideBound",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statProbBound } from 'faststats';\nconst cheb = statProbBound({ inequality: 'chebyshev', stdDev: 4, epsilon: 10 });\nreturn { upperTailBound: cheb.upperTailBound, lowerInsideBound: cheb.lowerInsideBound };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProbBoundResult (metrics) bất biến."
            },
            {
              "id": "faststats-statbinat",
              "groupId": "faststats-stat-prob",
              "name": "statBinAt",
              "title": "statBinAt (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statBinAt"
              },
              "summary": "Biểu tượng function thuộc nhóm Xác suất & Tổ hợp, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statBinAt } from 'faststats';",
                "parameters": [],
                "returnType": "BinMatch | null"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BinMatch | null",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'bin-match'"
                  },
                  {
                    "name": "index",
                    "type": "number"
                  },
                  {
                    "name": "bin",
                    "type": "GroupedBin"
                  },
                  {
                    "name": "relativeFreq",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGrouped, statBinAt } from 'faststats';\nconst deliveryTimes = createGrouped('delivery_min', [\n  { min: 10, max: 20, freq: 12 },\n  { min: 20, max: 30, freq: 28 },\n  { min: 30, max: 40, freq: 10 },\n]);\nconst match = statBinAt(deliveryTimes, 24);\nreturn { index: match?.index, relativeFreq: match?.relativeFreq };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BinMatch | null (metrics) bất biến."
            }
          ]
        },
        {
          "id": "faststats-stat-rv-sim",
          "name": "Biến ngẫu nhiên, Phân phối & Mô phỏng",
          "description": "Biến ngẫu nhiên rời rạc/liên tục, kỳ vọng, xích Markov và mô phỏng Monte Carlo.",
          "items": [
            {
              "id": "faststats-createdistribution",
              "groupId": "faststats-stat-rv-sim",
              "name": "createDistribution",
              "title": "createDistribution (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "Distribution"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến ngẫu nhiên, Phân phối & Mô phỏng, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createDistribution } from 'faststats';",
                "parameters": [],
                "returnType": "RVDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "RVDataset",
                "fields": [
                  {
                    "name": "outcomes",
                    "type": "readonly RVOutcome[]"
                  },
                  {
                    "name": "distribution",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "params",
                    "type": "Readonly<Record<string, number>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createDistribution, statExpected, statProb } from 'faststats';\nconst clicks = createDistribution('ad_clicks', 'binomial', { n: 8, p: 0.25 });\nreturn { expected: statExpected(clicks), pAtLeast2: statProb(clicks, { gte: 2 }) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RVDataset (entity) bất biến."
            },
            {
              "id": "faststats-createrv",
              "groupId": "faststats-stat-rv-sim",
              "name": "createRV",
              "title": "createRV (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "create",
                "targetObject": "RV"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến ngẫu nhiên, Phân phối & Mô phỏng, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRV } from 'faststats';",
                "parameters": [],
                "returnType": "RVDataset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RVDataset",
                "fields": [
                  {
                    "name": "outcomes",
                    "type": "readonly RVOutcome[]"
                  },
                  {
                    "name": "distribution",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "params",
                    "type": "Readonly<Record<string, number>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createRV, statExpected, statVariance } from 'faststats';\nconst payout = createRV('game_payout', [\n  { x: 0, p: 0.5 },\n  { x: 10, p: 0.35 },\n  { x: 50, p: 0.15 },\n]);\nreturn { expected: statExpected(payout), variance: statVariance(payout) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RVDataset (json) bất biến."
            },
            {
              "id": "faststats-convolverv",
              "groupId": "faststats-stat-rv-sim",
              "name": "convolveRV",
              "title": "convolveRV (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "convolveRV"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến ngẫu nhiên, Phân phối & Mô phỏng, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convolveRV } from 'faststats';",
                "parameters": [],
                "returnType": "RVDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "RVDataset",
                "fields": [
                  {
                    "name": "outcomes",
                    "type": "readonly RVOutcome[]"
                  },
                  {
                    "name": "distribution",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "params",
                    "type": "Readonly<Record<string, number>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { convolveRV, createRV, statExpected } from 'faststats';\nconst dieA = createRV('die_a', [\n  { x: 1, p: 1 / 6 }, { x: 2, p: 1 / 6 }, { x: 3, p: 1 / 6 },\n  { x: 4, p: 1 / 6 }, { x: 5, p: 1 / 6 }, { x: 6, p: 1 / 6 },\n]);\nconst dieB = createRV('die_b', [\n  { x: 1, p: 1 / 6 }, { x: 2, p: 1 / 6 }, { x: 3, p: 1 / 6 },\n  { x: 4, p: 1 / 6 }, { x: 5, p: 1 / 6 }, { x: 6, p: 1 / 6 },\n]);\nconst sumDice = convolveRV('two_dice_sum', dieA, dieB);\nreturn { outcomes: sumDice.outcomes.length, expectedSum: statExpected(sumDice) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RVDataset (entity) bất biến."
            },
            {
              "id": "faststats-statcontinuousdist",
              "groupId": "faststats-stat-rv-sim",
              "name": "statContinuousDist",
              "title": "statContinuousDist (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statContinuousDist"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến ngẫu nhiên, Phân phối & Mô phỏng, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statContinuousDist } from 'faststats';",
                "parameters": [],
                "returnType": "ContinuousDistResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ContinuousDistResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'continuous-dist'"
                  },
                  {
                    "name": "dist",
                    "type": "ContinuousDistKind"
                  },
                  {
                    "name": "params",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "mean",
                    "type": "number"
                  },
                  {
                    "name": "variance",
                    "type": "number"
                  },
                  {
                    "name": "stdDev",
                    "type": "number"
                  },
                  {
                    "name": "pdf",
                    "type": "number | null"
                  },
                  {
                    "name": "cdf",
                    "type": "number | null"
                  },
                  {
                    "name": "quantile",
                    "type": "number | null"
                  },
                  {
                    "name": "betweenProb",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statContinuousDist } from 'faststats';\nconst iq = statContinuousDist('normal', { mu: 100, sigma: 15 }, { cdf: 130, quantile: 0.95, between: [85, 115] });\nreturn { cdf130: Number((iq.cdf ?? 0).toFixed(4)), p95: Number((iq.quantile ?? 0).toFixed(2)), within1SD: Number((iq.betweenProb ?? 0).toFixed(4)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContinuousDistResult (metrics) bất biến."
            },
            {
              "id": "faststats-statexpected",
              "groupId": "faststats-stat-rv-sim",
              "name": "statExpected",
              "title": "statExpected (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statExpected"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến ngẫu nhiên, Phân phối & Mô phỏng, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statExpected } from 'faststats';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRV, statExpected } from 'faststats';\nconst insuranceClaim = createRV('claim_severity', [\n  { x: 0, p: 0.85 },\n  { x: 500, p: 0.10 },\n  { x: 2000, p: 0.05 },\n]);\nreturn { expectedClaim: statExpected(insuranceClaim) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "faststats-statjointrv",
              "groupId": "faststats-stat-rv-sim",
              "name": "statJointRV",
              "title": "statJointRV (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statJointRV"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến ngẫu nhiên, Phân phối & Mô phỏng, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statJointRV } from 'faststats';",
                "parameters": [],
                "returnType": "JointRVResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "JointRVResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'joint-rv'"
                  },
                  {
                    "name": "marginalX",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "marginalY",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "meanX",
                    "type": "number"
                  },
                  {
                    "name": "meanY",
                    "type": "number"
                  },
                  {
                    "name": "varX",
                    "type": "number"
                  },
                  {
                    "name": "varY",
                    "type": "number"
                  },
                  {
                    "name": "covariance",
                    "type": "number"
                  },
                  {
                    "name": "correlation",
                    "type": "number"
                  },
                  {
                    "name": "conditionalMeanYGivenX",
                    "type": "readonly (number | null)[]"
                  },
                  {
                    "name": "conditionalMeanXGivenY",
                    "type": "readonly (number | null)[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statJointRV } from 'faststats';\nconst joint = statJointRV({\n  xs: [0, 1],\n  ys: [1, 2],\n  probs: [[0.3, 0.2], [0.1, 0.4]],\n});\nreturn { covariance: Number(joint.covariance.toFixed(4)), correlation: Number(joint.correlation.toFixed(4)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: JointRVResult (metrics) bất biến."
            },
            {
              "id": "faststats-statmarkovchain",
              "groupId": "faststats-stat-rv-sim",
              "name": "statMarkovChain",
              "title": "statMarkovChain (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statMarkovChain"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến ngẫu nhiên, Phân phối & Mô phỏng, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMarkovChain } from 'faststats';",
                "parameters": [],
                "returnType": "MarkovChainResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MarkovChainResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'markov-chain'"
                  },
                  {
                    "name": "stateCount",
                    "type": "number"
                  },
                  {
                    "name": "steps",
                    "type": "number"
                  },
                  {
                    "name": "transitionMatrixPower",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "distributionAfterSteps",
                    "type": "readonly number[] | null"
                  },
                  {
                    "name": "stationaryDistribution",
                    "type": "readonly number[] | null"
                  },
                  {
                    "name": "isIrreducible",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statMarkovChain } from 'faststats';\nconst weather = statMarkovChain([[0.8, 0.2], [0.3, 0.7]], { initial: [1, 0], steps: 3 });\nreturn { after3Steps: weather.distributionAfterSteps, stationary: weather.stationaryDistribution };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MarkovChainResult (metrics) bất biến."
            },
            {
              "id": "faststats-statmontecarlo",
              "groupId": "faststats-stat-rv-sim",
              "name": "statMonteCarlo",
              "title": "statMonteCarlo (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statMonteCarlo"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến ngẫu nhiên, Phân phối & Mô phỏng, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMonteCarlo } from 'faststats';",
                "parameters": [],
                "returnType": "MonteCarloResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MonteCarloResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'monte-carlo'"
                  },
                  {
                    "name": "trials",
                    "type": "number"
                  },
                  {
                    "name": "estimateMean",
                    "type": "number"
                  },
                  {
                    "name": "sampleVariance",
                    "type": "number"
                  },
                  {
                    "name": "sampleStdDev",
                    "type": "number"
                  },
                  {
                    "name": "standardError",
                    "type": "number"
                  },
                  {
                    "name": "absError",
                    "type": "number | null"
                  },
                  {
                    "name": "checkpoints",
                    "type": "readonly {"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "mean",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statMonteCarlo } from 'faststats';\nconst piEst = statMonteCarlo({\n  fn: (rng) => (rng() ** 2 + rng() ** 2 <= 1 ? 4 : 0),\n  trials: 4000,\n  seed: 99,\n  trueMean: Math.PI,\n});\nreturn { estimatePi: Number(piEst.estimateMean.toFixed(4)), absError: Number((piEst.absError ?? 0).toFixed(4)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MonteCarloResult (metrics) bất biến."
            },
            {
              "id": "faststats-statstochastic",
              "groupId": "faststats-stat-rv-sim",
              "name": "statStochastic",
              "title": "statStochastic (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "statStochastic"
              },
              "summary": "Biểu tượng function thuộc nhóm Biến ngẫu nhiên, Phân phối & Mô phỏng, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statStochastic } from 'faststats';",
                "parameters": [],
                "returnType": "StochasticResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "StochasticResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'stochastic'"
                  },
                  {
                    "name": "mode",
                    "type": "StochasticMode"
                  },
                  {
                    "name": "poisson",
                    "type": "{",
                    "optional": true
                  },
                  {
                    "name": "lambda",
                    "type": "number"
                  },
                  {
                    "name": "t",
                    "type": "number"
                  },
                  {
                    "name": "meanEvents",
                    "type": "number"
                  },
                  {
                    "name": "probExactK",
                    "type": "number | null"
                  },
                  {
                    "name": "interArrivalMean",
                    "type": "number"
                  },
                  {
                    "name": "randomWalk",
                    "type": "{",
                    "optional": true
                  },
                  {
                    "name": "trajectory",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "finalPosition",
                    "type": "number"
                  },
                  {
                    "name": "stoppingTime",
                    "type": "number | null"
                  },
                  {
                    "name": "timeSeries",
                    "type": "{",
                    "optional": true
                  },
                  {
                    "name": "acf",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { statStochastic } from 'faststats';\nconst ts = statStochastic('time-series', { data: [10, 12, 15, 14, 18, 20], maxLag: 2, maWindow: 3 });\nreturn { acf: ts.timeSeries?.acf.map((v) => Number(v.toFixed(4))), pacf: ts.timeSeries?.pacf.map((v) => Number(v.toFixed(4))) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StochasticResult (metrics) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "faststats-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "faststats-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": [
            {
              "id": "faststats-axeslayer",
              "groupId": "faststats-graphics-scenes",
              "name": "axesLayer",
              "title": "axesLayer (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { axesLayer } from 'faststats';",
                "parameters": [],
                "returnType": "Layer"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "Layer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'layer'"
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "primitives",
                    "type": "readonly ScenePrimitive[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { axesLayer, fitViewport } from 'faststats/ir';\nconst vp = fitViewport({ x: [0, 100], y: [0, 50] }, { width: 640, height: 360 });\nconst layer = axesLayer(vp, 'nordic-textbook');\nreturn { layerId: layer.id, primitiveCount: layer.primitives.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-legendlayer",
              "groupId": "faststats-graphics-scenes",
              "name": "legendLayer",
              "title": "legendLayer (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { legendLayer } from 'faststats';",
                "parameters": [],
                "returnType": "Layer"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "Layer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'layer'"
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "primitives",
                    "type": "readonly ScenePrimitive[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { fitViewport, legendLayer } from 'faststats/ir';\nconst vp = fitViewport({ x: [0, 12], y: [0, 100] }, { width: 600, height: 360 });\nconst layer = legendLayer(\n  [\n    { label: 'Control Group', color: '#2563eb' },\n    { label: 'Treatment Group', color: '#ea580c', dash: [5, 3] },\n  ],\n  vp,\n  'ams-classic',\n);\nreturn { layerId: layer.id, primitives: layer.primitives.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-buildscene",
              "groupId": "faststats-graphics-scenes",
              "name": "buildScene",
              "title": "Dựng SceneIR và render SVG biểu đồ thống kê",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Biến đổi Dataset thành SceneIR trung gian để render SVG hoặc Canvas.",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildScene(input?: BuildSceneInput, options?: SceneOptions): SceneIR",
                "parameters": [],
                "returnType": "SceneIR"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneIR",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'scene-ir'"
                  },
                  {
                    "name": "schemaVersion",
                    "type": "1"
                  },
                  {
                    "name": "packageId",
                    "type": "PackageId"
                  },
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "themeId",
                    "type": "string"
                  },
                  {
                    "name": "viewport",
                    "type": "SceneViewport"
                  },
                  {
                    "name": "layers",
                    "type": "readonly SceneLayer[]"
                  },
                  {
                    "name": "title",
                    "type": "string | null"
                  },
                  {
                    "name": "metadata",
                    "type": "Readonly<Record<string, SceneMetadataValue>>"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { SvgDriver } from 'faststats/svg';\n\nconst ds = createRaw([4, 7, 9, 11, 12, 15, 18, 21], { id: 'HistData' });\nconst vp = fitViewport({ x: [0, 25], y: [0, 5] });\nconst layer = chartLayer(ds, 'histogram', vp);\nconst scene = buildScene([layer], { bounds: vp.bounds });\nreturn { svg: new SvgDriver().renderToString(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR).",
              "scenarios": [
                {
                  "id": "visual",
                  "label": "Render histogram ra SVG",
                  "kind": "visual",
                  "code": "import { createRaw } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { SvgDriver } from 'faststats/svg';\n\nconst ds = createRaw([4, 7, 9, 11, 12, 15, 18, 21], { id: 'HistData' });\nconst vp = fitViewport({ x: [0, 25], y: [0, 5] });\nconst scene = buildScene([chartLayer(ds, 'histogram', vp)], { bounds: vp.bounds });\nconst svg = new SvgDriver().renderToString(scene);\nreturn { svg, scene };",
                  "expectedOutput": "Chuỗi SVG biểu đồ histogram hoàn chỉnh"
                },
                {
                  "id": "compute",
                  "label": "Kiểm tra cấu trúc SceneIR",
                  "kind": "compute",
                  "code": "import { createRaw } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\n\nconst ds = createRaw([4, 7, 9, 11, 12], { id: 'IrCheck' });\nconst vp = fitViewport({ x: [0, 15], y: [0, 5] });\nconst scene = buildScene([chartLayer(ds, 'histogram', vp)], { bounds: vp.bounds });\nreturn { layerCount: scene.layers?.length ?? 0, hasBounds: Boolean(scene.bounds) };",
                  "expectedOutput": "SceneIR có 1 layer histogram và bounds hợp lệ"
                }
              ]
            },
            {
              "id": "faststats-createscenebuilder",
              "groupId": "faststats-graphics-scenes",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSceneBuilder } from 'faststats';",
                "parameters": [],
                "returnType": "SceneBuilder"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "version",
                    "type": "string"
                  },
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "theme",
                    "type": "ThemeId"
                  },
                  {
                    "name": "viewport",
                    "type": "Viewport"
                  },
                  {
                    "name": "layers",
                    "type": "readonly SceneLayer[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createSceneBuilder } from 'faststats/ir';\nconst scene = createSceneBuilder({ title: 'Regression Residual Plot', width: 560, height: 340 })\n  .setViewport({ x: [0, 10], y: [-2, 2] })\n  .addLine({ id: 'zero_line', from: [0, 0], to: [10, 0], stroke: '#64748b', dash: [4, 4] })\n  .addCircle({ id: 'res_1', center: [3, 0.4], radiusPx: 5, fill: '#2563eb' })\n  .build();\nreturn { layers: scene.layers.length, width: scene.width };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-chartlayer",
              "groupId": "faststats-graphics-scenes",
              "name": "chartLayer",
              "title": "chartLayer (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "scene",
                "targetObject": "chartLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { chartLayer } from 'faststats';",
                "parameters": [],
                "returnType": "Layer"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "Layer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'layer'"
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "primitives",
                    "type": "readonly ScenePrimitive[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createCategorical } from 'faststats';\nimport { chartLayer, fitViewport } from 'faststats/ir';\nconst browserShare = createCategorical('browser_share', [\n  { label: 'Chrome', count: 64 },\n  { label: 'Safari', count: 19 },\n  { label: 'Firefox', count: 11 },\n]);\nconst vp = fitViewport({ x: [0, 3], y: [0, 70] }, { width: 520, height: 320 });\nconst layer = chartLayer(browserShare, 'bar', vp, 'swiss-editorial');\nreturn { layerId: layer.id, primitives: layer.primitives.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            }
          ]
        },
        {
          "id": "faststats-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": [
            {
              "id": "faststats-rendercanvas",
              "groupId": "faststats-graphics-drivers",
              "name": "renderCanvas",
              "title": "renderCanvas (faststats/canvas)",
              "kind": "function",
              "subpath": "faststats/canvas",
              "exportSubpaths": [
                "faststats/canvas"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"faststats/canvas\".",
              "definition": "Thuộc hợp đồng công khai (faststats/canvas) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/canvas",
                  "purpose": "Subpath export faststats/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'faststats/canvas';",
                "parameters": [],
                "returnType": "CanvasRenderSummary"
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "CanvasRenderSummary",
                "fields": [
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "drawCalls",
                    "type": "number"
                  },
                  {
                    "name": "layersRendered",
                    "type": "number"
                  }
                ],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { createBivariate } from 'faststats';\nimport { renderCanvas } from 'faststats/canvas';\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '12px sans-serif',\n  textAlign: 'left', textBaseline: 'alphabetic',\n  save() {}, restore() {}, setTransform() {}, clearRect() {},\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {},\n  fill() {}, stroke() {}, fillRect() {}, strokeRect() {}, fillText() {}, setLineDash() {},\n};\nconst scatter = createBivariate('dose_response', [\n  { x: 1, y: 12 }, { x: 2, y: 24 }, { x: 3, y: 31 }, { x: 4, y: 45 },\n]);\nconst summary = renderCanvas(scatter, mockCtx, { theme: 'cinema-dark', clear: true });\nreturn { height: summary.height, drawCalls: summary.drawCalls };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (canvas) bất biến."
            },
            {
              "id": "faststats-canvasdriver",
              "groupId": "faststats-graphics-drivers",
              "name": "CanvasDriver",
              "title": "CanvasDriver (faststats/canvas)",
              "kind": "class",
              "subpath": "faststats/canvas",
              "exportSubpaths": [
                "faststats/canvas"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"faststats/canvas\".",
              "definition": "Thuộc hợp đồng công khai (faststats/canvas) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/canvas",
                  "purpose": "Subpath export faststats/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'faststats/canvas';",
                "parameters": []
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { CanvasDriver } from 'faststats/canvas';\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '12px sans-serif',\n  textAlign: 'left', textBaseline: 'alphabetic',\n  save() {}, restore() {}, setTransform() {}, clearRect() {},\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {},\n  fill() {}, stroke() {}, fillRect() {}, strokeRect() {}, fillText() {}, setLineDash() {},\n};\nconst scores = createRaw('bio_lab_scores', [74, 81, 79, 85, 90, 77]);\nconst driver = new CanvasDriver({ theme: 'ams-classic', dpr: 1 });\nconst summary = driver.render(scores, mockCtx);\nreturn { width: summary.width, drawCalls: summary.drawCalls };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (canvas) bất biến."
            },
            {
              "id": "faststats-niceticks",
              "groupId": "faststats-graphics-drivers",
              "name": "niceTicks",
              "title": "niceTicks (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { niceTicks } from 'faststats';",
                "parameters": [],
                "returnType": "TickSet"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "TickSet",
                "fields": [
                  {
                    "name": "step",
                    "type": "number"
                  },
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { niceTicks } from 'faststats/ir';\nconst ticks = niceTicks([13, 87], 5);\nreturn { step: ticks.step, values: ticks.values };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-fitviewport",
              "groupId": "faststats-graphics-drivers",
              "name": "fitViewport",
              "title": "fitViewport (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { fitViewport } from 'faststats';",
                "parameters": [],
                "returnType": "Viewport"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "Viewport",
                "fields": [
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "padding",
                    "type": "number"
                  },
                  {
                    "name": "bounds",
                    "type": "Bounds"
                  },
                  {
                    "name": "grid",
                    "type": "boolean"
                  },
                  {
                    "name": "xTicks",
                    "type": "TickSet"
                  },
                  {
                    "name": "yTicks",
                    "type": "TickSet"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { fitViewport } from 'faststats/ir';\nconst vp = fitViewport([[0, 12], [5, 28], [10, 44]], { width: 700, height: 420, padding: 48 });\nreturn { xTicks: vp.xTicks.values.length, yTicks: vp.yTicks.values.length };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-toviewportpoint",
              "groupId": "faststats-graphics-drivers",
              "name": "toViewportPoint",
              "title": "toViewportPoint (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toViewportPoint } from 'faststats';",
                "parameters": [],
                "returnType": "Point2D"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "Point2D",
                "fields": [
                  {
                    "name": "version",
                    "type": "string"
                  },
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "theme",
                    "type": "ThemeId"
                  },
                  {
                    "name": "viewport",
                    "type": "Viewport"
                  },
                  {
                    "name": "layers",
                    "type": "readonly SceneLayer[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { fitViewport, toViewportPoint } from 'faststats/ir';\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 600, height: 400, padding: 40 });\nconst [px, py] = toViewportPoint(vp, [5, 50]);\nreturn { px, py };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-hittestscene",
              "groupId": "faststats-graphics-drivers",
              "name": "hitTestScene",
              "title": "hitTestScene (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTestScene } from 'faststats';",
                "parameters": [],
                "returnType": "HitTestResult"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "HitTestResult",
                "fields": [
                  {
                    "name": "hit",
                    "type": "boolean"
                  },
                  {
                    "name": "layerId",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "targetId",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "primitiveKind",
                    "type": "ScenePrimitive['kind'] | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createSceneBuilder, hitTestScene, toViewportPoint } from 'faststats/ir';\nconst scene = createSceneBuilder({ width: 500, height: 300 })\n  .setViewport({ x: [0, 10], y: [0, 10] })\n  .addCircle({ id: 'target_pt', center: [5, 5], radiusPx: 6, fill: '#dc2626' })\n  .build();\nconst px = toViewportPoint(scene.viewport, [5, 5]);\nconst hit = hitTestScene(scene, px, 10);\nreturn { hit: hit.hit, targetId: hit.targetId };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-getscenelatexlabels",
              "groupId": "faststats-graphics-drivers",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getSceneLatexLabels } from 'faststats';",
                "parameters": [],
                "returnType": "readonly LatexLabel[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly LatexLabel[]",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "layerId",
                    "type": "string"
                  },
                  {
                    "name": "latex",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "type": "string"
                  },
                  {
                    "name": "pixel",
                    "type": "Point2D"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createSceneBuilder, getSceneLatexLabels } from 'faststats/ir';\nconst scene = createSceneBuilder({ width: 500, height: 300 })\n  .setViewport({ x: [0, 10], y: [0, 10] })\n  .addText({ id: 'mu_lbl', at: [5, 8], text: 'mu = 5.0', latex: '\\\\mu = 5.0' })\n  .build();\nconst labels = getSceneLatexLabels(scene);\nreturn { labelCount: labels.length, latex: labels[0]?.latex };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-rendersvg",
              "groupId": "faststats-graphics-drivers",
              "name": "renderSvg",
              "title": "renderSvg (faststats/svg)",
              "kind": "function",
              "subpath": "faststats/svg",
              "exportSubpaths": [
                "faststats/svg"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"faststats/svg\".",
              "definition": "Thuộc hợp đồng công khai (faststats/svg) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/svg",
                  "purpose": "Subpath export faststats/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderSvg } from 'faststats/svg';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { createSeries } from 'faststats';\nimport { renderSvg } from 'faststats/svg';\nconst pressure = createSeries('barometer_hpa', [\n  { t: 1, y: 1012 },\n  { t: 2, y: 1015 },\n  { t: 3, y: 1011 },\n  { t: 4, y: 1009 },\n]);\nconst svg = renderSvg(pressure, { theme: 'swiss-editorial', className: 'pressure-chart' });\nreturn { hasSvgTag: svg.includes('<svg'), length: svg.length };",
              "exampleCaption": "Đầu vào: tham số mẫu của renderSvg → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "faststats-svgdriver",
              "groupId": "faststats-graphics-drivers",
              "name": "SvgDriver",
              "title": "SvgDriver (faststats/svg)",
              "kind": "class",
              "subpath": "faststats/svg",
              "exportSubpaths": [
                "faststats/svg"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"faststats/svg\".",
              "definition": "Thuộc hợp đồng công khai (faststats/svg) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/svg",
                  "purpose": "Subpath export faststats/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'faststats/svg';",
                "parameters": []
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { SvgDriver } from 'faststats/svg';\nconst driver = new SvgDriver({ theme: 'nordic-textbook', includeBackground: true });\nconst depths = createRaw('ocean_depths_m', [120, 145, 160, 138, 172, 155]);\nconst svg = driver.renderToString(depths, { ariaLabel: 'Ocean depth histogram' });\nreturn { isSvg: svg.startsWith('<svg'), length: svg.length };",
              "exampleCaption": "Đầu vào: tham số mẫu của SvgDriver → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            }
          ]
        },
        {
          "id": "faststats-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": [
            {
              "id": "faststats-encodejson",
              "groupId": "faststats-graphics-tables-io",
              "name": "encodeJson",
              "title": "encodeJson (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export faststats/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { encodeJson } from 'faststats';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createFreq } from 'faststats';\nimport { encodeJson } from 'faststats/serialization';\nconst freq = createFreq('dice_rolls', [{ value: 1, freq: 4 }, { value: 6, freq: 7 }]);\nconst json = encodeJson(freq);\nreturn { length: json.length, hasId: json.includes('dice_rolls') };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "faststats-decodejson",
              "groupId": "faststats-graphics-tables-io",
              "name": "decodeJson",
              "title": "decodeJson (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export faststats/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJson } from 'faststats';",
                "parameters": [],
                "returnType": "Readonly<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<T>",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { encodeJson, decodeJson } from 'faststats/serialization';\nconst original = createRaw('wind_gusts', [24, 31, 28, 35]);\nconst decoded = decodeJson(encodeJson(original));\nreturn { id: decoded.id, count: decoded.values.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Readonly<T> (json) bất biến."
            },
            {
              "id": "faststats-exporttable",
              "groupId": "faststats-graphics-tables-io",
              "name": "exportTable",
              "title": "exportTable (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "format",
                "targetObject": "exportTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export faststats/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportTable } from 'faststats';",
                "parameters": [],
                "returnType": "Table"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "Table",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'table'"
                  },
                  {
                    "name": "headers",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "rows",
                    "type": "readonly (readonly (string | number | boolean | null)[])[]"
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { exportTable } from 'faststats/serialization';\nconst table = exportTable(\n  [\n    { metric: 'Mean', value: 74.5 },\n    { metric: 'Median', value: 76.0 },\n  ],\n  { columns: ['metric', 'value'], headers: ['Statistic', 'Score'] },\n);\nreturn { kind: table.kind, rows: table.rows.length, headers: table.headers };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "faststats-exportdelimited",
              "groupId": "faststats-graphics-tables-io",
              "name": "exportDelimited",
              "title": "exportDelimited (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "format",
                "targetObject": "exportDelimited"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export faststats/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportDelimited } from 'faststats';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "string",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'table'"
                  },
                  {
                    "name": "columns",
                    "type": "readonly TableColumn[]"
                  },
                  {
                    "name": "rows",
                    "type": "readonly Record<string, unknown>[]"
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { exportDelimited } from 'faststats/serialization';\nconst csv = exportDelimited(\n  [\n    { city: 'Hanoi', meanTemp: 23.6, humidity: 78 },\n    { city: 'Danang', meanTemp: 25.8, humidity: 81 },\n  ],\n  { delimiter: ',', includeHeader: true },\n);\nreturn { lines: csv.trim().split('\\n').length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "faststats-exportforplotengine",
              "groupId": "faststats-graphics-tables-io",
              "name": "exportForPlotEngine",
              "title": "exportForPlotEngine (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "format",
                "targetObject": "exportForPlotEngine"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export faststats/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportForPlotEngine } from 'faststats';",
                "parameters": [],
                "returnType": "PlotEnginePayload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PlotEnginePayload",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'plot-engine-export'"
                  },
                  {
                    "name": "chartKind",
                    "type": "ChartKind"
                  },
                  {
                    "name": "datasetId",
                    "type": "string"
                  },
                  {
                    "name": "datasetKind",
                    "type": "Dataset['kind']"
                  },
                  {
                    "name": "scene",
                    "type": "SceneIR"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { exportForPlotEngine } from 'faststats/serialization';\nconst heights = createRaw('pine_heights_m', [12.1, 14.4, 15.8, 13.5, 16.2, 14.9]);\nconst payload = exportForPlotEngine(heights, 'histogram', { title: 'Pine Stand Heights' });\nreturn { kind: payload.kind, chartKind: payload.chartKind, layers: payload.scene.layers.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PlotEnginePayload (json) bất biến."
            },
            {
              "id": "faststats-formatnumber",
              "groupId": "faststats-graphics-tables-io",
              "name": "formatNumber",
              "title": "formatNumber (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "format",
                "targetObject": "Number"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatNumber } from 'faststats';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { formatNumber } from 'faststats';\nconst formatted = formatNumber(3.1415926, { precision: 3, locale: 'en', trimTrailingZeros: true });\nreturn { formatted };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "faststats-formatsymbolicsteps",
              "groupId": "faststats-graphics-tables-io",
              "name": "formatSymbolicSteps",
              "title": "formatSymbolicSteps (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "format",
                "targetObject": "SymbolicSteps"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatSymbolicSteps } from 'faststats';",
                "parameters": [],
                "returnType": "SymbolicStepsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SymbolicStepsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'symbolic-steps'"
                  },
                  {
                    "name": "operation",
                    "type": "string"
                  },
                  {
                    "name": "steps",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "result",
                    "type": "number | string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { formatSymbolicSteps } from 'faststats';\nconst steps = formatSymbolicSteps('sample_mean', { sum: 245, n: 5 }, 49);\nreturn { kind: steps.kind, stepCount: steps.steps.length, result: steps.result };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SymbolicStepsResult (metrics) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "faststats-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "faststats-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": [
            {
              "id": "faststats-version",
              "groupId": "faststats-sdk-config",
              "name": "VERSION",
              "title": "VERSION (faststats)",
              "kind": "const",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "sdk",
                "targetObject": "VERSION"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION } from 'faststats';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, requireVersion } from 'faststats';\nconst major = Number(VERSION.split('.')[0]);\nrequireVersion(VERSION);\nreturn { version: VERSION, major };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "faststats-version-date",
              "groupId": "faststats-sdk-config",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (faststats)",
              "kind": "const",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "sdk",
                "targetObject": "VERSION_DATE"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION_DATE } from 'faststats';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION_DATE } from 'faststats';\nconst [year, month, day] = VERSION_DATE.split('-').map(Number);\nreturn { versionDate: VERSION_DATE, year, month, day };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "faststats-requireversion",
              "groupId": "faststats-sdk-config",
              "name": "requireVersion",
              "title": "requireVersion (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "sdk",
                "targetObject": "requireVersion"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { requireVersion } from 'faststats';",
                "parameters": [],
                "returnType": "void"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "void",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { requireVersion, VERSION } from 'faststats';\nrequireVersion('2.0.0');\nreturn { verifiedMin: '2.0.0', current: VERSION };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: void (json) bất biến."
            },
            {
              "id": "faststats-configureglobal",
              "groupId": "faststats-sdk-config",
              "name": "configureGlobal",
              "title": "configureGlobal (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "sdk",
                "targetObject": "configureGlobal"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { configureGlobal } from 'faststats';",
                "parameters": [],
                "returnType": "ContextSettings"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextSettings",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en'"
                  },
                  {
                    "name": "theme",
                    "type": "string"
                  },
                  {
                    "name": "tolerance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'faststats';\nconst updated = configureGlobal({ locale: 'en', tolerance: 1e-9 });\nconst current = getGlobalSetup();\nreturn { locale: updated.locale, tolerance: current.tolerance };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextSettings (json) bất biến."
            },
            {
              "id": "faststats-getglobalsetup",
              "groupId": "faststats-sdk-config",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "sdk",
                "targetObject": "GlobalSetup"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getGlobalSetup } from 'faststats';",
                "parameters": [],
                "returnType": "ContextSettings"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextSettings",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en'"
                  },
                  {
                    "name": "theme",
                    "type": "string"
                  },
                  {
                    "name": "tolerance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { getGlobalSetup } from 'faststats';\nconst setup = getGlobalSetup();\nreturn { locale: setup.locale, theme: setup.theme, tolerance: setup.tolerance };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextSettings (json) bất biến."
            },
            {
              "id": "faststats-faststatscontext",
              "groupId": "faststats-sdk-config",
              "name": "FastStatsContext",
              "title": "FastStatsContext (faststats)",
              "kind": "class",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "sdk",
                "targetObject": "FastStatsContext"
              },
              "summary": "Biểu tượng class thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastStatsContext } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FastStatsContext, createRaw } from 'faststats';\nconst ctx = new FastStatsContext({ locale: 'en', theme: 'nordic-textbook' });\nconst ds = createRaw('soil_ph', [6.4, 6.8, 6.5, 7.1]);\nctx.register(ds);\nreturn { hasDs: ctx.has('soil_ph'), ids: ctx.list() };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (json) bất biến."
            },
            {
              "id": "faststats-createcontext",
              "groupId": "faststats-sdk-config",
              "name": "createContext",
              "title": "createContext (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContext } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext, createFreq } from 'faststats';\nconst labCtx = createContext({ theme: 'swiss-editorial', locale: 'en' });\nconst defects = createFreq('pcb_defects', [{ value: 0, freq: 85 }, { value: 1, freq: 12 }, { value: 2, freq: 3 }]);\nlabCtx.register(defects);\nreturn { stored: labCtx.get('pcb_defects')?.id, theme: labCtx.getSettings().theme };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (json) bất biến."
            },
            {
              "id": "faststats-defaultcontext",
              "groupId": "faststats-sdk-config",
              "name": "defaultContext",
              "title": "defaultContext (faststats)",
              "kind": "const",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "sdk",
                "targetObject": "defaultContext"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defaultContext } from 'faststats';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { defaultContext, createRaw } from 'faststats';\nconst weights = createRaw('package_weights_g', [498, 502, 500, 499, 501]);\ndefaultContext.set('package_weights_g', weights);\nconst exists = defaultContext.has('package_weights_g');\ndefaultContext.delete('package_weights_g');\nreturn { registeredAndCleaned: exists && !defaultContext.has('package_weights_g') };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "faststats-default-meta",
              "groupId": "faststats-sdk-config",
              "name": "DEFAULT_META",
              "title": "DEFAULT_META (faststats)",
              "kind": "const",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "sdk",
                "targetObject": "DEFAULT_META"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DEFAULT_META } from 'faststats';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DEFAULT_META, createRaw } from 'faststats';\nconst temps = createRaw('ambient_temps', [21.4, 22.1, 20.8, 23.0], {\n  meta: { ...DEFAULT_META, title: 'Lab Temperatures', unit: 'C' },\n});\nreturn { precision: DEFAULT_META.precision, title: temps.meta.title };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "faststats-epsilon",
              "groupId": "faststats-sdk-config",
              "name": "EPSILON",
              "title": "EPSILON (faststats)",
              "kind": "const",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "sdk",
                "targetObject": "EPSILON"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EPSILON } from 'faststats';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EPSILON, createRaw, statMean } from 'faststats';\nconst readings = createRaw('scale_zero', [0.0000000000001, -0.0000000000001, 0]);\nconst mean = statMean(readings);\nreturn { isZeroWithinEps: Math.abs(mean) < EPSILON, epsilon: EPSILON };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            }
          ]
        },
        {
          "id": "faststats-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": [
            {
              "id": "faststats-relativeluminance",
              "groupId": "faststats-sdk-themes",
              "name": "relativeLuminance",
              "title": "relativeLuminance (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "exportSubpaths": [
                "faststats/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "theme",
                "targetObject": "relativeLuminance"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export faststats/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { relativeLuminance } from 'faststats/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { relativeLuminance } from 'faststats/themes';\nconst lumWhite = relativeLuminance('#ffffff');\nconst lumNavy = relativeLuminance('#1e3a8a');\nreturn { lumWhite, lumNavy };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-contrastratio",
              "groupId": "faststats-sdk-themes",
              "name": "contrastRatio",
              "title": "contrastRatio (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "exportSubpaths": [
                "faststats/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "theme",
                "targetObject": "contrastRatio"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export faststats/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { contrastRatio } from 'faststats/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { contrastRatio } from 'faststats/themes';\nconst ratio = contrastRatio('#0f172a', '#ffffff');\nreturn { ratio, meetsWCAG_AA: ratio >= 4.5 };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-resolvecontrastsafecolor",
              "groupId": "faststats-sdk-themes",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "exportSubpaths": [
                "faststats/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "theme",
                "targetObject": "resolveContrastSafeColor"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export faststats/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveContrastSafeColor } from 'faststats/themes';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveContrastSafeColor } from 'faststats/themes';\nconst safeInk = resolveContrastSafeColor('#cbd5e1', '#0f172a', '#ffffff', 4.5);\nreturn { safeInk };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-gettheme",
              "groupId": "faststats-sdk-themes",
              "name": "getTheme",
              "title": "getTheme (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "exportSubpaths": [
                "faststats/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "theme",
                "targetObject": "Theme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export faststats/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getTheme } from 'faststats/themes';",
                "parameters": [],
                "returnType": "ThemeSpec"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeSpec",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "ThemeMeta"
                  },
                  {
                    "name": "showBackground",
                    "type": "boolean"
                  },
                  {
                    "name": "slots",
                    "type": "ThemeSlots"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { getTheme } from 'faststats/themes';\nconst theme = getTheme('blueprint-cad');\nreturn { id: theme.id, mode: theme.meta.mode, primary: theme.slots.primary };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-definetheme",
              "groupId": "faststats-sdk-themes",
              "name": "defineTheme",
              "title": "defineTheme (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "exportSubpaths": [
                "faststats/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "theme",
                "targetObject": "defineTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export faststats/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defineTheme } from 'faststats/themes';",
                "parameters": [],
                "returnType": "ThemeSpec"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeSpec",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "ThemeMeta"
                  },
                  {
                    "name": "showBackground",
                    "type": "boolean"
                  },
                  {
                    "name": "slots",
                    "type": "ThemeSlots"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { defineTheme, getTheme } from 'faststats/themes';\nconst base = getTheme('nordic-textbook');\nconst custom = defineTheme('ocean-observatory', {\n  ...base,\n  id: 'ocean-observatory',\n  meta: { ...base.meta, name: 'Ocean Observatory' },\n});\nreturn { id: custom.id, name: custom.meta.name };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-resolvetheme",
              "groupId": "faststats-sdk-themes",
              "name": "resolveTheme",
              "title": "resolveTheme (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "exportSubpaths": [
                "faststats/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "theme",
                "targetObject": "resolveTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export faststats/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveTheme } from 'faststats/themes';",
                "parameters": []
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveTheme } from 'faststats/themes';\nconst customized = resolveTheme('swiss-editorial', {\n  showBackground: false,\n  slots: { primary: '#0369a1' },\n});\nreturn { id: customized.id, primary: customized.slots.primary, showBg: customized.showBackground };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-withtheme",
              "groupId": "faststats-sdk-themes",
              "name": "withTheme",
              "title": "withTheme (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "exportSubpaths": [
                "faststats/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "theme",
                "targetObject": "withTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export faststats/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { withTheme } from 'faststats/themes';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { withTheme } from 'faststats/themes';\nconst paletteSize = withTheme('risograph-studio', (active) => active.slots.series.length);\nreturn { paletteSize };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-tothemecssvars",
              "groupId": "faststats-sdk-themes",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "exportSubpaths": [
                "faststats/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "theme",
                "targetObject": "toThemeCssVars"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export faststats/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toThemeCssVars } from 'faststats/themes';",
                "parameters": [],
                "returnType": "Readonly<Record<string, string>>"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "Readonly<Record<string, string>>",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { toThemeCssVars } from 'faststats/themes';\nconst vars = toThemeCssVars('exam-universal');\nreturn { varCount: Object.keys(vars).length, inkVar: vars['--fs-ink'] ?? Object.values(vars)[0] };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-theme-ids",
              "groupId": "faststats-sdk-themes",
              "name": "THEME_IDS",
              "title": "THEME_IDS (faststats/themes)",
              "kind": "const",
              "subpath": "faststats/themes",
              "exportSubpaths": [
                "faststats/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "theme",
                "targetObject": "_IDS"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export faststats/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEME_IDS } from 'faststats/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEME_IDS } from 'faststats/themes';\nreturn { count: THEME_IDS.length, firstThree: THEME_IDS.slice(0, 3) };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-themes",
              "groupId": "faststats-sdk-themes",
              "name": "THEMES",
              "title": "THEMES (faststats/themes)",
              "kind": "const",
              "subpath": "faststats/themes",
              "exportSubpaths": [
                "faststats/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "theme",
                "targetObject": "readonly constant"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export faststats/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEMES } from 'faststats/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEMES } from 'faststats/themes';\nconst darkThemes = Object.values(THEMES).filter((t) => t.meta.mode === 'dark').map((t) => t.id);\nreturn { totalThemes: Object.keys(THEMES).length, darkThemes };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            }
          ]
        },
        {
          "id": "faststats-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": [
            {
              "id": "faststats-isfaststatserror",
              "groupId": "faststats-sdk-errors",
              "name": "isFastStatsError",
              "title": "isFastStatsError (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "error",
                "targetObject": "value is FastStatsError"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/errors",
                  "purpose": "Subpath export faststats/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastStatsError } from 'faststats';",
                "parameters": [],
                "returnType": "value is FastStatsError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is FastStatsError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FastStatsError, FASTSTATS_ERROR_CODES, isFastStatsError } from 'faststats/errors';\nconst err = new FastStatsError(FASTSTATS_ERROR_CODES.NOT_FOUND, 'get', 'Dataset not found.');\nreturn { isFsErr: isFastStatsError(err), isPlainErr: isFastStatsError(new Error('plain')) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "faststats-isfaststatserrorcode",
              "groupId": "faststats-sdk-errors",
              "name": "isFastStatsErrorCode",
              "title": "isFastStatsErrorCode (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "error",
                "targetObject": "value is ErrorCode"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/errors",
                  "purpose": "Subpath export faststats/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastStatsErrorCode } from 'faststats';",
                "parameters": [],
                "returnType": "value is ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastStatsErrorCode } from 'faststats/errors';\nreturn { valid: isFastStatsErrorCode('WRONG_KIND'), invalid: isFastStatsErrorCode('UNKNOWN_99') };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "faststats-faststats-error-codes",
              "groupId": "faststats-sdk-errors",
              "name": "FASTSTATS_ERROR_CODES",
              "title": "FASTSTATS_ERROR_CODES (faststats)",
              "kind": "const",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "error",
                "targetObject": "FASTSTATS_ERROR_CODES"
              },
              "summary": "Biểu tượng const thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/errors",
                  "purpose": "Subpath export faststats/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FASTSTATS_ERROR_CODES } from 'faststats';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTSTATS_ERROR_CODES } from 'faststats/errors';\nconst codes = Object.keys(FASTSTATS_ERROR_CODES);\nreturn { count: codes.length, sampleCode: FASTSTATS_ERROR_CODES.INVALID_INPUT };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "faststats-faststatserror",
              "groupId": "faststats-sdk-errors",
              "name": "FastStatsError",
              "title": "FastStatsError (faststats)",
              "kind": "class",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "error",
                "targetObject": "FastStatsError"
              },
              "summary": "Biểu tượng class thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/errors",
                  "purpose": "Subpath export faststats/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastStatsError } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FastStatsError, FASTSTATS_ERROR_CODES } from 'faststats/errors';\nconst err = new FastStatsError(\n  FASTSTATS_ERROR_CODES.INVALID_OPTION,\n  'statQuantile',\n  'Quantile probability p must be in [0, 1].',\n  { received: 1.4 },\n);\nreturn { code: err.code, operation: err.operation };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            }
          ]
        },
        {
          "id": "faststats-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": [
            {
              "id": "faststats-canvasrenderoptions",
              "groupId": "faststats-sdk-types",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/canvas",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "CanvasRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/canvas",
                  "purpose": "Subpath export faststats/canvas"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderOptions } from 'faststats';",
                "parameters": [],
                "returnType": "CanvasRenderOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CanvasRenderOptions",
                "fields": [
                  {
                    "name": "clear",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderOptions } from 'faststats/canvas';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'faststats/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderOptions (json) bất biến."
            },
            {
              "id": "faststats-canvasrendersummary",
              "groupId": "faststats-sdk-types",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/canvas",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "CanvasRenderSummary"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/canvas",
                  "purpose": "Subpath export faststats/canvas"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderSummary } from 'faststats';",
                "parameters": [],
                "returnType": "CanvasRenderSummary"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CanvasRenderSummary",
                "fields": [
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "drawCalls",
                    "type": "number"
                  },
                  {
                    "name": "layersRendered",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderSummary } from 'faststats/canvas';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'faststats/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (json) bất biến."
            },
            {
              "id": "faststats-canvaslike",
              "groupId": "faststats-sdk-types",
              "name": "CanvasLike",
              "title": "CanvasLike (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/canvas",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "CanvasLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/canvas",
                  "purpose": "Subpath export faststats/canvas"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasLike } from 'faststats';",
                "parameters": [],
                "returnType": "CanvasLike"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CanvasLike",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasLike } from 'faststats/canvas';\n\nreturn { exported: typeof CanvasLike, from: 'faststats/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasLike (json) bất biến."
            },
            {
              "id": "faststats-canvas2dcontextlike",
              "groupId": "faststats-sdk-types",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/canvas",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "Canvas2DContextLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/canvas",
                  "purpose": "Subpath export faststats/canvas"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Canvas2DContextLike } from 'faststats';",
                "parameters": [],
                "returnType": "Canvas2DContextLike"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Canvas2DContextLike",
                "fields": [
                  {
                    "name": "fillStyle",
                    "type": "string"
                  },
                  {
                    "name": "strokeStyle",
                    "type": "string"
                  },
                  {
                    "name": "lineWidth",
                    "type": "number"
                  },
                  {
                    "name": "lineCap",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "lineJoin",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "globalAlpha",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "font",
                    "type": "string"
                  },
                  {
                    "name": "textAlign",
                    "type": "string"
                  },
                  {
                    "name": "textBaseline",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Canvas2DContextLike } from 'faststats/canvas';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'faststats/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Canvas2DContextLike (json) bất biến."
            },
            {
              "id": "faststats-renderoptions",
              "groupId": "faststats-sdk-types",
              "name": "RenderOptions",
              "title": "RenderOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/canvas",
                "faststats/svg",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "RenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/canvas",
                  "purpose": "Subpath export faststats/canvas"
                },
                {
                  "name": "faststats/svg",
                  "purpose": "Subpath export faststats/svg"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderOptions } from 'faststats';",
                "parameters": [],
                "returnType": "RenderOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RenderOptions",
                "fields": [
                  {
                    "name": "themeId",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "background",
                    "type": "string | null | undefined",
                    "optional": true
                  },
                  {
                    "name": "scale",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderOptions } from 'faststats/canvas';\n\nreturn { exported: typeof RenderOptions, from: 'faststats/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderOptions (json) bất biến."
            },
            {
              "id": "faststats-packageid",
              "groupId": "faststats-sdk-types",
              "name": "PackageId",
              "title": "PackageId (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "PackageId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PackageId } from 'faststats';",
                "parameters": [],
                "returnType": "PackageId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PackageId } from 'faststats/ir';\n\nreturn { exported: typeof PackageId, from: 'faststats/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PackageId (json) bất biến."
            },
            {
              "id": "faststats-sceneir",
              "groupId": "faststats-sdk-types",
              "name": "SceneIR",
              "title": "SceneIR (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "SceneIR"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneIR } from 'faststats';",
                "parameters": [],
                "returnType": "SceneIR"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneIR",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'scene-ir'"
                  },
                  {
                    "name": "schemaVersion",
                    "type": "1"
                  },
                  {
                    "name": "packageId",
                    "type": "PackageId"
                  },
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "themeId",
                    "type": "string"
                  },
                  {
                    "name": "viewport",
                    "type": "SceneViewport"
                  },
                  {
                    "name": "layers",
                    "type": "readonly SceneLayer[]"
                  },
                  {
                    "name": "title",
                    "type": "string | null"
                  },
                  {
                    "name": "metadata",
                    "type": "Readonly<Record<string, SceneMetadataValue>>"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneIR } from 'faststats/ir';\n\nreturn { exported: typeof SceneIR, from: 'faststats/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-sceneviewport",
              "groupId": "faststats-sdk-types",
              "name": "SceneViewport",
              "title": "SceneViewport (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "SceneViewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneViewport } from 'faststats';",
                "parameters": [],
                "returnType": "SceneViewport"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneViewport",
                "fields": [
                  {
                    "name": "x",
                    "type": "readonly [min: number, max: number]"
                  },
                  {
                    "name": "y",
                    "type": "readonly [min: number, max: number]"
                  },
                  {
                    "name": "padding",
                    "type": "readonly [top: number, right: number, bottom: number, left: number]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneViewport } from 'faststats/ir';\n\nreturn { exported: typeof SceneViewport, from: 'faststats/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneViewport (json) bất biến."
            },
            {
              "id": "faststats-scenelayer",
              "groupId": "faststats-sdk-types",
              "name": "SceneLayer",
              "title": "SceneLayer (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "SceneLayer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneLayer } from 'faststats';",
                "parameters": [],
                "returnType": "SceneLayer"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneLayer",
                "fields": [
                  {
                    "name": "version",
                    "type": "string"
                  },
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "theme",
                    "type": "ThemeId"
                  },
                  {
                    "name": "viewport",
                    "type": "Viewport"
                  },
                  {
                    "name": "layers",
                    "type": "readonly SceneLayer[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneLayer } from 'faststats/ir';\n\nreturn { exported: typeof SceneLayer, from: 'faststats/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-scenelayerbase",
              "groupId": "faststats-sdk-types",
              "name": "SceneLayerBase",
              "title": "SceneLayerBase (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "SceneLayerBase"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneLayerBase } from 'faststats';",
                "parameters": [],
                "returnType": "SceneLayerBase"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneLayerBase",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "kind",
                    "type": "string"
                  },
                  {
                    "name": "visible",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneLayerBase } from 'faststats/ir';\n\nreturn { exported: typeof SceneLayerBase, from: 'faststats/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-scenemetadatavalue",
              "groupId": "faststats-sdk-types",
              "name": "SceneMetadataValue",
              "title": "SceneMetadataValue (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "SceneMetadataValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneMetadataValue } from 'faststats';",
                "parameters": [],
                "returnType": "SceneMetadataValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneMetadataValue } from 'faststats/ir';\n\nreturn { exported: typeof SceneMetadataValue, from: 'faststats/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneMetadataValue (json) bất biến."
            },
            {
              "id": "faststats-buildsceneinput",
              "groupId": "faststats-sdk-types",
              "name": "BuildSceneInput",
              "title": "BuildSceneInput (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "BuildSceneInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BuildSceneInput } from 'faststats';",
                "parameters": [],
                "returnType": "BuildSceneInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BuildSceneInput",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BuildSceneInput } from 'faststats/ir';\n\nreturn { exported: typeof BuildSceneInput, from: 'faststats/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BuildSceneInput (json) bất biến."
            },
            {
              "id": "faststats-scenebuilder",
              "groupId": "faststats-sdk-types",
              "name": "SceneBuilder",
              "title": "SceneBuilder (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneBuilder } from 'faststats';",
                "parameters": [],
                "returnType": "SceneBuilder"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "version",
                    "type": "string"
                  },
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "theme",
                    "type": "ThemeId"
                  },
                  {
                    "name": "viewport",
                    "type": "Viewport"
                  },
                  {
                    "name": "layers",
                    "type": "readonly SceneLayer[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilder } from 'faststats/ir';\n\nreturn { exported: typeof SceneBuilder, from: 'faststats/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "faststats-chartkind",
              "groupId": "faststats-sdk-types",
              "name": "ChartKind",
              "title": "ChartKind (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ChartKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export faststats/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ChartKind } from 'faststats';",
                "parameters": [],
                "returnType": "ChartKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ChartKind",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ChartKind } from 'faststats/ir';\n\nreturn { exported: typeof ChartKind, from: 'faststats/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ChartKind (json) bất biến."
            },
            {
              "id": "faststats-plotengineexportoptions",
              "groupId": "faststats-sdk-types",
              "name": "PlotEngineExportOptions",
              "title": "PlotEngineExportOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "PlotEngineExportOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export faststats/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PlotEngineExportOptions } from 'faststats';",
                "parameters": [],
                "returnType": "PlotEngineExportOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PlotEngineExportOptions",
                "fields": [
                  {
                    "name": "theme",
                    "type": "string | ThemeSpec | undefined",
                    "optional": true
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "height",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "title",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "grid",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "showAxes",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PlotEngineExportOptions } from 'faststats/serialization';\n\nreturn { exported: typeof PlotEngineExportOptions, from: 'faststats/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PlotEngineExportOptions (json) bất biến."
            },
            {
              "id": "faststats-plotenginepayload",
              "groupId": "faststats-sdk-types",
              "name": "PlotEnginePayload",
              "title": "PlotEnginePayload (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "PlotEnginePayload"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export faststats/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PlotEnginePayload } from 'faststats';",
                "parameters": [],
                "returnType": "PlotEnginePayload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PlotEnginePayload",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'plot-engine-export'"
                  },
                  {
                    "name": "chartKind",
                    "type": "ChartKind"
                  },
                  {
                    "name": "datasetId",
                    "type": "string"
                  },
                  {
                    "name": "datasetKind",
                    "type": "Dataset['kind']"
                  },
                  {
                    "name": "scene",
                    "type": "SceneIR"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PlotEnginePayload } from 'faststats/serialization';\n\nreturn { exported: typeof PlotEnginePayload, from: 'faststats/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PlotEnginePayload (json) bất biến."
            },
            {
              "id": "faststats-svgrenderoptions",
              "groupId": "faststats-sdk-types",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/svg",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "SvgRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/svg",
                  "purpose": "Subpath export faststats/svg"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgRenderOptions } from 'faststats';",
                "parameters": [],
                "returnType": "SvgRenderOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SvgRenderOptions",
                "fields": [
                  {
                    "name": "title",
                    "type": "string | null | undefined",
                    "optional": true
                  },
                  {
                    "name": "description",
                    "type": "string | null | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SvgRenderOptions } from 'faststats/svg';\n\nreturn { exported: typeof SvgRenderOptions, from: 'faststats/svg' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SvgRenderOptions (json) bất biến."
            },
            {
              "id": "faststats-identifier",
              "groupId": "faststats-sdk-types",
              "name": "Identifier",
              "title": "Identifier (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "Identifier"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Identifier } from 'faststats';",
                "parameters": [],
                "returnType": "Identifier"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Identifier } from 'faststats/types';\n\nreturn { exported: typeof Identifier, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Identifier (json) bất biến."
            },
            {
              "id": "faststats-coreentitykind",
              "groupId": "faststats-sdk-types",
              "name": "CoreEntityKind",
              "title": "CoreEntityKind (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "CoreEntityKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CoreEntityKind } from 'faststats';",
                "parameters": [],
                "returnType": "CoreEntityKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CoreEntityKind",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CoreEntityKind } from 'faststats/types';\n\nreturn { exported: typeof CoreEntityKind, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoreEntityKind (json) bất biến."
            },
            {
              "id": "faststats-baseentity",
              "groupId": "faststats-sdk-types",
              "name": "BaseEntity",
              "title": "BaseEntity (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "BaseEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BaseEntity } from 'faststats';",
                "parameters": [],
                "returnType": "BaseEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BaseEntity",
                "fields": [
                  {
                    "name": "kind",
                    "type": "K"
                  },
                  {
                    "name": "id",
                    "type": "Identifier"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BaseEntity } from 'faststats/types';\n\nreturn { exported: typeof BaseEntity, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BaseEntity (json) bất biến."
            },
            {
              "id": "faststats-payload",
              "groupId": "faststats-sdk-types",
              "name": "Payload",
              "title": "Payload (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "Payload"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Payload } from 'faststats';",
                "parameters": [],
                "returnType": "Payload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Payload",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Payload } from 'faststats/types';\n\nreturn { exported: typeof Payload, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Payload (json) bất biến."
            },
            {
              "id": "faststats-mathvalue",
              "groupId": "faststats-sdk-types",
              "name": "MathValue",
              "title": "MathValue (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "MathValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MathValue } from 'faststats';",
                "parameters": [],
                "returnType": "MathValue"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "MathValue",
                "fields": [
                  {
                    "name": "value",
                    "type": "number | null"
                  },
                  {
                    "name": "exact",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "display",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { MathValue } from 'faststats/types';\n\nreturn { exported: typeof MathValue, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "faststats-bigrat",
              "groupId": "faststats-sdk-types",
              "name": "BigRat",
              "title": "BigRat (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "BigRat"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BigRat } from 'faststats';",
                "parameters": [],
                "returnType": "BigRat"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "BigRat",
                "fields": [
                  {
                    "name": "num",
                    "type": "bigint"
                  },
                  {
                    "name": "den",
                    "type": "bigint"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { BigRat } from 'faststats/types';\n\nreturn { exported: typeof BigRat, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BigRat (math-value) bất biến."
            },
            {
              "id": "faststats-abortsignallike",
              "groupId": "faststats-sdk-types",
              "name": "AbortSignalLike",
              "title": "AbortSignalLike (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "AbortSignalLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AbortSignalLike } from 'faststats';",
                "parameters": [],
                "returnType": "AbortSignalLike"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AbortSignalLike",
                "fields": [
                  {
                    "name": "aborted",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AbortSignalLike } from 'faststats/types';\n\nreturn { exported: typeof AbortSignalLike, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AbortSignalLike (json) bất biến."
            },
            {
              "id": "faststats-errorcode",
              "groupId": "faststats-sdk-types",
              "name": "ErrorCode",
              "title": "ErrorCode (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ErrorCode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorCode } from 'faststats';",
                "parameters": [],
                "returnType": "ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorCode } from 'faststats/types';\n\nreturn { exported: typeof ErrorCode, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "faststats-errordetails",
              "groupId": "faststats-sdk-types",
              "name": "ErrorDetails",
              "title": "ErrorDetails (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ErrorDetails"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorDetails } from 'faststats';",
                "parameters": [],
                "returnType": "ErrorDetails"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorDetails",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorDetails } from 'faststats/types';\n\nreturn { exported: typeof ErrorDetails, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "faststats-globalsetupoptions",
              "groupId": "faststats-sdk-types",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "GlobalSetupOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GlobalSetupOptions } from 'faststats';",
                "parameters": [],
                "returnType": "GlobalSetupOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetupOptions",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en' | undefined",
                    "optional": true
                  },
                  {
                    "name": "theme",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "tolerance",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetupOptions } from 'faststats/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupOptions (json) bất biến."
            },
            {
              "id": "faststats-contextoptions",
              "groupId": "faststats-sdk-types",
              "name": "ContextOptions",
              "title": "ContextOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ContextOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextOptions } from 'faststats';",
                "parameters": [],
                "returnType": "ContextOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextOptions",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en' | undefined",
                    "optional": true
                  },
                  {
                    "name": "theme",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "tolerance",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContextOptions } from 'faststats/types';\n\nreturn { exported: typeof ContextOptions, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextOptions (json) bất biến."
            },
            {
              "id": "faststats-contextsettings",
              "groupId": "faststats-sdk-types",
              "name": "ContextSettings",
              "title": "ContextSettings (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ContextSettings"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextSettings } from 'faststats';",
                "parameters": [],
                "returnType": "ContextSettings"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextSettings",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en'"
                  },
                  {
                    "name": "theme",
                    "type": "string"
                  },
                  {
                    "name": "tolerance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContextSettings } from 'faststats/types';\n\nreturn { exported: typeof ContextSettings, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextSettings (json) bất biến."
            },
            {
              "id": "faststats-contextstore",
              "groupId": "faststats-sdk-types",
              "name": "ContextStore",
              "title": "ContextStore (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ContextStore"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextStore } from 'faststats';",
                "parameters": [],
                "returnType": "ContextStore"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextStore",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContextStore } from 'faststats/types';\n\nreturn { exported: typeof ContextStore, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextStore (json) bất biến."
            },
            {
              "id": "faststats-stroke",
              "groupId": "faststats-sdk-types",
              "name": "Stroke",
              "title": "Stroke (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "Stroke"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Stroke } from 'faststats';",
                "parameters": [],
                "returnType": "Stroke"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Stroke",
                "fields": [
                  {
                    "name": "stroke",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "fill",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Stroke } from 'faststats/types';\n\nreturn { exported: typeof Stroke, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Stroke (json) bất biến."
            },
            {
              "id": "faststats-themeslot",
              "groupId": "faststats-sdk-types",
              "name": "ThemeSlot",
              "title": "ThemeSlot (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ThemeSlot"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlot } from 'faststats';",
                "parameters": [],
                "returnType": "ThemeSlot"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeSlot",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeSlot } from 'faststats/types';\n\nreturn { exported: typeof ThemeSlot, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-thememeta",
              "groupId": "faststats-sdk-types",
              "name": "ThemeMeta",
              "title": "ThemeMeta (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ThemeMeta"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeMeta } from 'faststats';",
                "parameters": [],
                "returnType": "ThemeMeta"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeMeta",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "mode",
                    "type": "'light' | 'dark'"
                  },
                  {
                    "name": "printSafe",
                    "type": "boolean"
                  },
                  {
                    "name": "colorblindSafe",
                    "type": "boolean"
                  },
                  {
                    "name": "category",
                    "type": "'editorial' | 'textbook' | 'technical' | 'presentation'"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMeta } from 'faststats/types';\n\nreturn { exported: typeof ThemeMeta, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-themeslots",
              "groupId": "faststats-sdk-types",
              "name": "ThemeSlots",
              "title": "ThemeSlots (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ThemeSlots"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlots } from 'faststats';",
                "parameters": [],
                "returnType": "ThemeSlots"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeSlots",
                "fields": [
                  {
                    "name": "canvas",
                    "type": "string"
                  },
                  {
                    "name": "grid",
                    "type": "string"
                  },
                  {
                    "name": "axis",
                    "type": "string"
                  },
                  {
                    "name": "ink",
                    "type": "string"
                  },
                  {
                    "name": "primary",
                    "type": "string"
                  },
                  {
                    "name": "secondary",
                    "type": "string"
                  },
                  {
                    "name": "accent",
                    "type": "string"
                  },
                  {
                    "name": "highlight",
                    "type": "string"
                  },
                  {
                    "name": "muted",
                    "type": "string"
                  },
                  {
                    "name": "series",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeSlots } from 'faststats/types';\n\nreturn { exported: typeof ThemeSlots, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-themespec",
              "groupId": "faststats-sdk-types",
              "name": "ThemeSpec",
              "title": "ThemeSpec (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ThemeSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSpec } from 'faststats';",
                "parameters": [],
                "returnType": "ThemeSpec"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeSpec",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "ThemeMeta"
                  },
                  {
                    "name": "showBackground",
                    "type": "boolean"
                  },
                  {
                    "name": "slots",
                    "type": "ThemeSlots"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeSpec } from 'faststats/types';\n\nreturn { exported: typeof ThemeSpec, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-themeid",
              "groupId": "faststats-sdk-types",
              "name": "ThemeId",
              "title": "ThemeId (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ThemeId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeId } from 'faststats';",
                "parameters": [],
                "returnType": "ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeId } from 'faststats/types';\n\nreturn { exported: typeof ThemeId, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "faststats-point2d",
              "groupId": "faststats-sdk-types",
              "name": "Point2D",
              "title": "Point2D (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "Point2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Point2D } from 'faststats';",
                "parameters": [],
                "returnType": "Point2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Point2D } from 'faststats/types';\n\nreturn { exported: typeof Point2D, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Point2D (json) bất biến."
            },
            {
              "id": "faststats-bounds",
              "groupId": "faststats-sdk-types",
              "name": "Bounds",
              "title": "Bounds (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "Bounds"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Bounds } from 'faststats';",
                "parameters": [],
                "returnType": "Bounds"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Bounds",
                "fields": [
                  {
                    "name": "x",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "y",
                    "type": "readonly [number, number]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Bounds } from 'faststats/types';\n\nreturn { exported: typeof Bounds, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Bounds (json) bất biến."
            },
            {
              "id": "faststats-tickset",
              "groupId": "faststats-sdk-types",
              "name": "TickSet",
              "title": "TickSet (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "TickSet"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TickSet } from 'faststats';",
                "parameters": [],
                "returnType": "TickSet"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TickSet",
                "fields": [
                  {
                    "name": "step",
                    "type": "number"
                  },
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TickSet } from 'faststats/types';\n\nreturn { exported: typeof TickSet, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TickSet (json) bất biến."
            },
            {
              "id": "faststats-viewportoptions",
              "groupId": "faststats-sdk-types",
              "name": "ViewportOptions",
              "title": "ViewportOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ViewportOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ViewportOptions } from 'faststats';",
                "parameters": [],
                "returnType": "ViewportOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ViewportOptions",
                "fields": [
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "height",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "padding",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "xMin",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "xMax",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "yMin",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "yMax",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "grid",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ViewportOptions } from 'faststats/types';\n\nreturn { exported: typeof ViewportOptions, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ViewportOptions (json) bất biến."
            },
            {
              "id": "faststats-viewport",
              "groupId": "faststats-sdk-types",
              "name": "Viewport",
              "title": "Viewport (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "Viewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Viewport } from 'faststats';",
                "parameters": [],
                "returnType": "Viewport"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Viewport",
                "fields": [
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "padding",
                    "type": "number"
                  },
                  {
                    "name": "bounds",
                    "type": "Bounds"
                  },
                  {
                    "name": "grid",
                    "type": "boolean"
                  },
                  {
                    "name": "xTicks",
                    "type": "TickSet"
                  },
                  {
                    "name": "yTicks",
                    "type": "TickSet"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Viewport } from 'faststats/types';\n\nreturn { exported: typeof Viewport, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Viewport (json) bất biến."
            },
            {
              "id": "faststats-lineprimitive",
              "groupId": "faststats-sdk-types",
              "name": "LinePrimitive",
              "title": "LinePrimitive (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "LinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinePrimitive } from 'faststats';",
                "parameters": [],
                "returnType": "LinePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LinePrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'line'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "from",
                    "type": "Point2D"
                  },
                  {
                    "name": "to",
                    "type": "Point2D"
                  },
                  {
                    "name": "stroke",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinePrimitive } from 'faststats/types';\n\nreturn { exported: typeof LinePrimitive, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinePrimitive (json) bất biến."
            },
            {
              "id": "faststats-polylineprimitive",
              "groupId": "faststats-sdk-types",
              "name": "PolylinePrimitive",
              "title": "PolylinePrimitive (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "PolylinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolylinePrimitive } from 'faststats';",
                "parameters": [],
                "returnType": "PolylinePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PolylinePrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'polyline'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "points",
                    "type": "readonly Point2D[]"
                  },
                  {
                    "name": "closed",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "stroke",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "fill",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolylinePrimitive } from 'faststats/types';\n\nreturn { exported: typeof PolylinePrimitive, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolylinePrimitive (json) bất biến."
            },
            {
              "id": "faststats-circleprimitive",
              "groupId": "faststats-sdk-types",
              "name": "CirclePrimitive",
              "title": "CirclePrimitive (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "CirclePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CirclePrimitive } from 'faststats';",
                "parameters": [],
                "returnType": "CirclePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CirclePrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'circle'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "center",
                    "type": "Point2D"
                  },
                  {
                    "name": "radiusPx",
                    "type": "number"
                  },
                  {
                    "name": "stroke",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "fill",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CirclePrimitive } from 'faststats/types';\n\nreturn { exported: typeof CirclePrimitive, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CirclePrimitive (json) bất biến."
            },
            {
              "id": "faststats-rectprimitive",
              "groupId": "faststats-sdk-types",
              "name": "RectPrimitive",
              "title": "RectPrimitive (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "RectPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RectPrimitive } from 'faststats';",
                "parameters": [],
                "returnType": "RectPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RectPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'rect'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "y",
                    "type": "number"
                  },
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "isPixelSpace",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "stroke",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "fill",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "strokeWidth",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RectPrimitive } from 'faststats/types';\n\nreturn { exported: typeof RectPrimitive, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RectPrimitive (json) bất biến."
            },
            {
              "id": "faststats-textprimitive",
              "groupId": "faststats-sdk-types",
              "name": "TextPrimitive",
              "title": "TextPrimitive (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "TextPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TextPrimitive } from 'faststats';",
                "parameters": [],
                "returnType": "TextPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TextPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'text'"
                  },
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "at",
                    "type": "Point2D"
                  },
                  {
                    "name": "text",
                    "type": "string"
                  },
                  {
                    "name": "latex",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "fill",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "fontSize",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "align",
                    "type": "'start' | 'middle' | 'end' | undefined",
                    "optional": true
                  },
                  {
                    "name": "dx",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dy",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TextPrimitive } from 'faststats/types';\n\nreturn { exported: typeof TextPrimitive, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TextPrimitive (json) bất biến."
            },
            {
              "id": "faststats-sceneprimitive",
              "groupId": "faststats-sdk-types",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ScenePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ScenePrimitive } from 'faststats';",
                "parameters": [],
                "returnType": "ScenePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ScenePrimitive } from 'faststats/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScenePrimitive (json) bất biến."
            },
            {
              "id": "faststats-layer",
              "groupId": "faststats-sdk-types",
              "name": "Layer",
              "title": "Layer (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "Layer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Layer } from 'faststats';",
                "parameters": [],
                "returnType": "Layer"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Layer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'layer'"
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "primitives",
                    "type": "readonly ScenePrimitive[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Layer } from 'faststats/types';\n\nreturn { exported: typeof Layer, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Layer (json) bất biến."
            },
            {
              "id": "faststats-legenditem",
              "groupId": "faststats-sdk-types",
              "name": "LegendItem",
              "title": "LegendItem (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "LegendItem"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LegendItem } from 'faststats';",
                "parameters": [],
                "returnType": "LegendItem"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LegendItem",
                "fields": [
                  {
                    "name": "label",
                    "type": "string"
                  },
                  {
                    "name": "color",
                    "type": "string"
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LegendItem } from 'faststats/types';\n\nreturn { exported: typeof LegendItem, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LegendItem (json) bất biến."
            },
            {
              "id": "faststats-sceneoptions",
              "groupId": "faststats-sdk-types",
              "name": "SceneOptions",
              "title": "SceneOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "SceneOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneOptions } from 'faststats';",
                "parameters": [],
                "returnType": "SceneOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneOptions",
                "fields": [
                  {
                    "name": "theme",
                    "type": "string | ThemeSpec | undefined",
                    "optional": true
                  },
                  {
                    "name": "title",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "height",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "bounds",
                    "type": "Bounds | undefined",
                    "optional": true
                  },
                  {
                    "name": "grid",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "showAxes",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneOptions } from 'faststats/types';\n\nreturn { exported: typeof SceneOptions, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneOptions (json) bất biến."
            },
            {
              "id": "faststats-hittestresult",
              "groupId": "faststats-sdk-types",
              "name": "HitTestResult",
              "title": "HitTestResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "HitTestResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HitTestResult } from 'faststats';",
                "parameters": [],
                "returnType": "HitTestResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HitTestResult",
                "fields": [
                  {
                    "name": "hit",
                    "type": "boolean"
                  },
                  {
                    "name": "layerId",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "targetId",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "primitiveKind",
                    "type": "ScenePrimitive['kind'] | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HitTestResult } from 'faststats/types';\n\nreturn { exported: typeof HitTestResult, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HitTestResult (json) bất biến."
            },
            {
              "id": "faststats-latexlabel",
              "groupId": "faststats-sdk-types",
              "name": "LatexLabel",
              "title": "LatexLabel (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "LatexLabel"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatexLabel } from 'faststats';",
                "parameters": [],
                "returnType": "LatexLabel"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LatexLabel",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "layerId",
                    "type": "string"
                  },
                  {
                    "name": "latex",
                    "type": "string"
                  },
                  {
                    "name": "text",
                    "type": "string"
                  },
                  {
                    "name": "pixel",
                    "type": "Point2D"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LatexLabel } from 'faststats/types';\n\nreturn { exported: typeof LatexLabel, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatexLabel (json) bất biến."
            },
            {
              "id": "faststats-table",
              "groupId": "faststats-sdk-types",
              "name": "Table",
              "title": "Table (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "Table"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Table } from 'faststats';",
                "parameters": [],
                "returnType": "Table"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "Table",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'table'"
                  },
                  {
                    "name": "headers",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "rows",
                    "type": "readonly (readonly (string | number | boolean | null)[])[]"
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { Table } from 'faststats/types';\n\nreturn { exported: typeof Table, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "faststats-tableoptions",
              "groupId": "faststats-sdk-types",
              "name": "TableOptions",
              "title": "TableOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "TableOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TableOptions } from 'faststats';",
                "parameters": [],
                "returnType": "TableOptions"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "TableOptions",
                "fields": [
                  {
                    "name": "columns",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "headers",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { TableOptions } from 'faststats/types';\n\nreturn { exported: typeof TableOptions, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "faststats-delimitedoptions",
              "groupId": "faststats-sdk-types",
              "name": "DelimitedOptions",
              "title": "DelimitedOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats",
                "faststats/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "DelimitedOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                },
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export faststats/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DelimitedOptions } from 'faststats';",
                "parameters": [],
                "returnType": "DelimitedOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DelimitedOptions",
                "fields": [
                  {
                    "name": "delimiter",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "includeHeader",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DelimitedOptions } from 'faststats/types';\n\nreturn { exported: typeof DelimitedOptions, from: 'faststats/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DelimitedOptions (json) bất biến."
            },
            {
              "id": "faststats-datasetmeta",
              "groupId": "faststats-sdk-types",
              "name": "DatasetMeta",
              "title": "DatasetMeta (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "DatasetMeta"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DatasetMeta } from 'faststats';",
                "parameters": [],
                "returnType": "DatasetMeta"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DatasetMeta",
                "fields": [
                  {
                    "name": "title",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "unit",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "source",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "locale",
                    "type": "'vi' | 'en' | undefined",
                    "optional": true
                  },
                  {
                    "name": "precision",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DatasetMeta } from 'faststats';\n\nreturn { exported: typeof DatasetMeta, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DatasetMeta (json) bất biến."
            },
            {
              "id": "faststats-datasetoptions",
              "groupId": "faststats-sdk-types",
              "name": "DatasetOptions",
              "title": "DatasetOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "DatasetOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DatasetOptions } from 'faststats';",
                "parameters": [],
                "returnType": "DatasetOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DatasetOptions",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "DatasetMeta | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DatasetOptions } from 'faststats';\n\nreturn { exported: typeof DatasetOptions, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DatasetOptions (json) bất biến."
            },
            {
              "id": "faststats-rawdataset",
              "groupId": "faststats-sdk-types",
              "name": "RawDataset",
              "title": "RawDataset (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "RawDataset"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RawDataset } from 'faststats';",
                "parameters": [],
                "returnType": "RawDataset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RawDataset",
                "fields": [
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RawDataset } from 'faststats';\n\nreturn { exported: typeof RawDataset, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RawDataset (json) bất biến."
            },
            {
              "id": "faststats-freqentry",
              "groupId": "faststats-sdk-types",
              "name": "FreqEntry",
              "title": "FreqEntry (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "FreqEntry"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FreqEntry } from 'faststats';",
                "parameters": [],
                "returnType": "FreqEntry"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FreqEntry",
                "fields": [
                  {
                    "name": "value",
                    "type": "number"
                  },
                  {
                    "name": "freq",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FreqEntry } from 'faststats';\n\nreturn { exported: typeof FreqEntry, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FreqEntry (json) bất biến."
            },
            {
              "id": "faststats-freqdataset",
              "groupId": "faststats-sdk-types",
              "name": "FreqDataset",
              "title": "FreqDataset (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "FreqDataset"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FreqDataset } from 'faststats';",
                "parameters": [],
                "returnType": "FreqDataset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FreqDataset",
                "fields": [
                  {
                    "name": "entries",
                    "type": "readonly FreqEntry[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FreqDataset } from 'faststats';\n\nreturn { exported: typeof FreqDataset, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FreqDataset (json) bất biến."
            },
            {
              "id": "faststats-groupedbin",
              "groupId": "faststats-sdk-types",
              "name": "GroupedBin",
              "title": "GroupedBin (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "GroupedBin"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GroupedBin } from 'faststats';",
                "parameters": [],
                "returnType": "GroupedBin"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GroupedBin",
                "fields": [
                  {
                    "name": "min",
                    "type": "number"
                  },
                  {
                    "name": "max",
                    "type": "number"
                  },
                  {
                    "name": "freq",
                    "type": "number"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GroupedBin } from 'faststats';\n\nreturn { exported: typeof GroupedBin, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GroupedBin (json) bất biến."
            },
            {
              "id": "faststats-groupeddataset",
              "groupId": "faststats-sdk-types",
              "name": "GroupedDataset",
              "title": "GroupedDataset (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "GroupedDataset"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GroupedDataset } from 'faststats';",
                "parameters": [],
                "returnType": "GroupedDataset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GroupedDataset",
                "fields": [
                  {
                    "name": "bins",
                    "type": "readonly GroupedBin[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GroupedDataset } from 'faststats';\n\nreturn { exported: typeof GroupedDataset, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GroupedDataset (json) bất biến."
            },
            {
              "id": "faststats-categoryentry",
              "groupId": "faststats-sdk-types",
              "name": "CategoryEntry",
              "title": "CategoryEntry (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "CategoryEntry"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CategoryEntry } from 'faststats';",
                "parameters": [],
                "returnType": "CategoryEntry"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CategoryEntry",
                "fields": [
                  {
                    "name": "label",
                    "type": "string"
                  },
                  {
                    "name": "count",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CategoryEntry } from 'faststats';\n\nreturn { exported: typeof CategoryEntry, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CategoryEntry (json) bất biến."
            },
            {
              "id": "faststats-categoricaldataset",
              "groupId": "faststats-sdk-types",
              "name": "CategoricalDataset",
              "title": "CategoricalDataset (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "CategoricalDataset"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CategoricalDataset } from 'faststats';",
                "parameters": [],
                "returnType": "CategoricalDataset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CategoricalDataset",
                "fields": [
                  {
                    "name": "categories",
                    "type": "readonly CategoryEntry[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CategoricalDataset } from 'faststats';\n\nreturn { exported: typeof CategoricalDataset, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CategoricalDataset (json) bất biến."
            },
            {
              "id": "faststats-bivariatepoint",
              "groupId": "faststats-sdk-types",
              "name": "BivariatePoint",
              "title": "BivariatePoint (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "BivariatePoint"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BivariatePoint } from 'faststats';",
                "parameters": [],
                "returnType": "BivariatePoint"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BivariatePoint",
                "fields": [
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "y",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BivariatePoint } from 'faststats';\n\nreturn { exported: typeof BivariatePoint, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BivariatePoint (json) bất biến."
            },
            {
              "id": "faststats-bivariatedataset",
              "groupId": "faststats-sdk-types",
              "name": "BivariateDataset",
              "title": "BivariateDataset (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "BivariateDataset"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BivariateDataset } from 'faststats';",
                "parameters": [],
                "returnType": "BivariateDataset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BivariateDataset",
                "fields": [
                  {
                    "name": "points",
                    "type": "readonly BivariatePoint[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BivariateDataset } from 'faststats';\n\nreturn { exported: typeof BivariateDataset, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BivariateDataset (json) bất biến."
            },
            {
              "id": "faststats-contingencyinput",
              "groupId": "faststats-sdk-types",
              "name": "ContingencyInput",
              "title": "ContingencyInput (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ContingencyInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContingencyInput } from 'faststats';",
                "parameters": [],
                "returnType": "ContingencyInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContingencyInput",
                "fields": [
                  {
                    "name": "rowLabels",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "colLabels",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "matrix",
                    "type": "readonly (readonly number[])[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContingencyInput } from 'faststats';\n\nreturn { exported: typeof ContingencyInput, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContingencyInput (json) bất biến."
            },
            {
              "id": "faststats-contingencydataset",
              "groupId": "faststats-sdk-types",
              "name": "ContingencyDataset",
              "title": "ContingencyDataset (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ContingencyDataset"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContingencyDataset } from 'faststats';",
                "parameters": [],
                "returnType": "ContingencyDataset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContingencyDataset",
                "fields": [
                  {
                    "name": "rowLabels",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "colLabels",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "matrix",
                    "type": "readonly (readonly number[])[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContingencyDataset } from 'faststats';\n\nreturn { exported: typeof ContingencyDataset, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContingencyDataset (json) bất biến."
            },
            {
              "id": "faststats-seriespoint",
              "groupId": "faststats-sdk-types",
              "name": "SeriesPoint",
              "title": "SeriesPoint (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "SeriesPoint"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SeriesPoint } from 'faststats';",
                "parameters": [],
                "returnType": "SeriesPoint"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SeriesPoint",
                "fields": [
                  {
                    "name": "t",
                    "type": "number"
                  },
                  {
                    "name": "y",
                    "type": "number"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SeriesPoint } from 'faststats';\n\nreturn { exported: typeof SeriesPoint, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SeriesPoint (json) bất biến."
            },
            {
              "id": "faststats-seriesdataset",
              "groupId": "faststats-sdk-types",
              "name": "SeriesDataset",
              "title": "SeriesDataset (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "SeriesDataset"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SeriesDataset } from 'faststats';",
                "parameters": [],
                "returnType": "SeriesDataset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SeriesDataset",
                "fields": [
                  {
                    "name": "points",
                    "type": "readonly SeriesPoint[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SeriesDataset } from 'faststats';\n\nreturn { exported: typeof SeriesDataset, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SeriesDataset (json) bất biến."
            },
            {
              "id": "faststats-namedseries",
              "groupId": "faststats-sdk-types",
              "name": "NamedSeries",
              "title": "NamedSeries (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "NamedSeries"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NamedSeries } from 'faststats';",
                "parameters": [],
                "returnType": "NamedSeries"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NamedSeries",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "points",
                    "type": "readonly SeriesPoint[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NamedSeries } from 'faststats';\n\nreturn { exported: typeof NamedSeries, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NamedSeries (json) bất biến."
            },
            {
              "id": "faststats-multiseriesdataset",
              "groupId": "faststats-sdk-types",
              "name": "MultiSeriesDataset",
              "title": "MultiSeriesDataset (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "MultiSeriesDataset"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MultiSeriesDataset } from 'faststats';",
                "parameters": [],
                "returnType": "MultiSeriesDataset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MultiSeriesDataset",
                "fields": [
                  {
                    "name": "series",
                    "type": "readonly NamedSeries[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MultiSeriesDataset } from 'faststats';\n\nreturn { exported: typeof MultiSeriesDataset, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MultiSeriesDataset (json) bất biến."
            },
            {
              "id": "faststats-rvoutcome",
              "groupId": "faststats-sdk-types",
              "name": "RVOutcome",
              "title": "RVOutcome (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "RVOutcome"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RVOutcome } from 'faststats';",
                "parameters": [],
                "returnType": "RVOutcome"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RVOutcome",
                "fields": [
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "p",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RVOutcome } from 'faststats';\n\nreturn { exported: typeof RVOutcome, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RVOutcome (json) bất biến."
            },
            {
              "id": "faststats-rvdataset",
              "groupId": "faststats-sdk-types",
              "name": "RVDataset",
              "title": "RVDataset (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "RVDataset"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RVDataset } from 'faststats';",
                "parameters": [],
                "returnType": "RVDataset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RVDataset",
                "fields": [
                  {
                    "name": "outcomes",
                    "type": "readonly RVOutcome[]"
                  },
                  {
                    "name": "distribution",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "params",
                    "type": "Readonly<Record<string, number>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RVDataset } from 'faststats';\n\nreturn { exported: typeof RVDataset, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RVDataset (json) bất biến."
            },
            {
              "id": "faststats-dataset",
              "groupId": "faststats-sdk-types",
              "name": "Dataset",
              "title": "Dataset (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "Dataset"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Dataset } from 'faststats';",
                "parameters": [],
                "returnType": "Dataset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Dataset",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Dataset } from 'faststats';\n\nreturn { exported: typeof Dataset, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Dataset (json) bất biến."
            },
            {
              "id": "faststats-distributionkind",
              "groupId": "faststats-sdk-types",
              "name": "DistributionKind",
              "title": "DistributionKind (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "DistributionKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DistributionKind } from 'faststats';",
                "parameters": [],
                "returnType": "DistributionKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DistributionKind",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DistributionKind } from 'faststats';\n\nreturn { exported: typeof DistributionKind, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DistributionKind (json) bất biến."
            },
            {
              "id": "faststats-formatnumberoptions",
              "groupId": "faststats-sdk-types",
              "name": "FormatNumberOptions",
              "title": "FormatNumberOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "FormatNumberOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FormatNumberOptions } from 'faststats';",
                "parameters": [],
                "returnType": "FormatNumberOptions"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FormatNumberOptions",
                "fields": [
                  {
                    "name": "precision",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "trimTrailingZeros",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "locale",
                    "type": "'vi' | 'en' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FormatNumberOptions } from 'faststats';\n\nreturn { exported: typeof FormatNumberOptions, from: 'faststats' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "faststats-computeoptions",
              "groupId": "faststats-sdk-types",
              "name": "ComputeOptions",
              "title": "ComputeOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ComputeOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeOptions } from 'faststats';",
                "parameters": [],
                "returnType": "ComputeOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ComputeOptions",
                "fields": [
                  {
                    "name": "signal",
                    "type": "AbortSignalLike | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ComputeOptions } from 'faststats';\n\nreturn { exported: typeof ComputeOptions, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComputeOptions (json) bất biến."
            },
            {
              "id": "faststats-varianceoptions",
              "groupId": "faststats-sdk-types",
              "name": "VarianceOptions",
              "title": "VarianceOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "VarianceOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VarianceOptions } from 'faststats';",
                "parameters": [],
                "returnType": "VarianceOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "VarianceOptions",
                "fields": [
                  {
                    "name": "population",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VarianceOptions } from 'faststats';\n\nreturn { exported: typeof VarianceOptions, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: VarianceOptions (json) bất biến."
            },
            {
              "id": "faststats-madoptions",
              "groupId": "faststats-sdk-types",
              "name": "MADOptions",
              "title": "MADOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "MADOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MADOptions } from 'faststats';",
                "parameters": [],
                "returnType": "MADOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MADOptions",
                "fields": [
                  {
                    "name": "scale",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MADOptions } from 'faststats';\n\nreturn { exported: typeof MADOptions, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MADOptions (json) bất biến."
            },
            {
              "id": "faststats-outlieroptions",
              "groupId": "faststats-sdk-types",
              "name": "OutlierOptions",
              "title": "OutlierOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "OutlierOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { OutlierOptions } from 'faststats';",
                "parameters": [],
                "returnType": "OutlierOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "OutlierOptions",
                "fields": [
                  {
                    "name": "method",
                    "type": "'iqr' | 'zscore' | undefined",
                    "optional": true
                  },
                  {
                    "name": "k",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OutlierOptions } from 'faststats';\n\nreturn { exported: typeof OutlierOptions, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OutlierOptions (json) bất biến."
            },
            {
              "id": "faststats-correlationoptions",
              "groupId": "faststats-sdk-types",
              "name": "CorrelationOptions",
              "title": "CorrelationOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "CorrelationOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CorrelationOptions } from 'faststats';",
                "parameters": [],
                "returnType": "CorrelationOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CorrelationOptions",
                "fields": [
                  {
                    "name": "method",
                    "type": "'pearson' | 'spearman' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CorrelationOptions } from 'faststats';\n\nreturn { exported: typeof CorrelationOptions, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CorrelationOptions (json) bất biến."
            },
            {
              "id": "faststats-statsummaryresult",
              "groupId": "faststats-sdk-types",
              "name": "StatSummaryResult",
              "title": "StatSummaryResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "StatSummaryResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { StatSummaryResult } from 'faststats';",
                "parameters": [],
                "returnType": "StatSummaryResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "StatSummaryResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'summary'"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "min",
                    "type": "number"
                  },
                  {
                    "name": "q1",
                    "type": "number"
                  },
                  {
                    "name": "median",
                    "type": "number"
                  },
                  {
                    "name": "q3",
                    "type": "number"
                  },
                  {
                    "name": "max",
                    "type": "number"
                  },
                  {
                    "name": "mean",
                    "type": "number"
                  },
                  {
                    "name": "variance",
                    "type": "number"
                  },
                  {
                    "name": "stdDev",
                    "type": "number"
                  },
                  {
                    "name": "sem",
                    "type": "number"
                  },
                  {
                    "name": "iqr",
                    "type": "number"
                  },
                  {
                    "name": "range",
                    "type": "number"
                  },
                  {
                    "name": "skewness",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { StatSummaryResult } from 'faststats';\n\nreturn { exported: typeof StatSummaryResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StatSummaryResult (json) bất biến."
            },
            {
              "id": "faststats-binmatch",
              "groupId": "faststats-sdk-types",
              "name": "BinMatch",
              "title": "BinMatch (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "BinMatch"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BinMatch } from 'faststats';",
                "parameters": [],
                "returnType": "BinMatch"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BinMatch",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'bin-match'"
                  },
                  {
                    "name": "index",
                    "type": "number"
                  },
                  {
                    "name": "bin",
                    "type": "GroupedBin"
                  },
                  {
                    "name": "relativeFreq",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BinMatch } from 'faststats';\n\nreturn { exported: typeof BinMatch, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BinMatch (json) bất biến."
            },
            {
              "id": "faststats-symbolicstepsresult",
              "groupId": "faststats-sdk-types",
              "name": "SymbolicStepsResult",
              "title": "SymbolicStepsResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "SymbolicStepsResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SymbolicStepsResult } from 'faststats';",
                "parameters": [],
                "returnType": "SymbolicStepsResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SymbolicStepsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'symbolic-steps'"
                  },
                  {
                    "name": "operation",
                    "type": "string"
                  },
                  {
                    "name": "steps",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "result",
                    "type": "number | string"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SymbolicStepsResult } from 'faststats';\n\nreturn { exported: typeof SymbolicStepsResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SymbolicStepsResult (json) bất biến."
            },
            {
              "id": "faststats-outliersresult",
              "groupId": "faststats-sdk-types",
              "name": "OutliersResult",
              "title": "OutliersResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "OutliersResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { OutliersResult } from 'faststats';",
                "parameters": [],
                "returnType": "OutliersResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "OutliersResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'outliers'"
                  },
                  {
                    "name": "method",
                    "type": "'iqr' | 'zscore'"
                  },
                  {
                    "name": "lowerFence",
                    "type": "number"
                  },
                  {
                    "name": "upperFence",
                    "type": "number"
                  },
                  {
                    "name": "outliers",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "indices",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "inliers",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OutliersResult } from 'faststats';\n\nreturn { exported: typeof OutliersResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OutliersResult (json) bất biến."
            },
            {
              "id": "faststats-regressionresult",
              "groupId": "faststats-sdk-types",
              "name": "RegressionResult",
              "title": "RegressionResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "RegressionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RegressionResult } from 'faststats';",
                "parameters": [],
                "returnType": "RegressionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RegressionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'regression'"
                  },
                  {
                    "name": "slope",
                    "type": "number"
                  },
                  {
                    "name": "intercept",
                    "type": "number"
                  },
                  {
                    "name": "r",
                    "type": "number"
                  },
                  {
                    "name": "rSquared",
                    "type": "number"
                  },
                  {
                    "name": "seEstimate",
                    "type": "number"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "residuals",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RegressionResult } from 'faststats';\n\nreturn { exported: typeof RegressionResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RegressionResult (json) bất biến."
            },
            {
              "id": "faststats-chisquareresult",
              "groupId": "faststats-sdk-types",
              "name": "ChiSquareResult",
              "title": "ChiSquareResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ChiSquareResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ChiSquareResult } from 'faststats';",
                "parameters": [],
                "returnType": "ChiSquareResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ChiSquareResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'chi-square'"
                  },
                  {
                    "name": "chiSquare",
                    "type": "number"
                  },
                  {
                    "name": "df",
                    "type": "number"
                  },
                  {
                    "name": "cramersV",
                    "type": "number"
                  },
                  {
                    "name": "pValue",
                    "type": "number"
                  },
                  {
                    "name": "expected",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ChiSquareResult } from 'faststats';\n\nreturn { exported: typeof ChiSquareResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ChiSquareResult (json) bất biến."
            },
            {
              "id": "faststats-probcondition",
              "groupId": "faststats-sdk-types",
              "name": "ProbCondition",
              "title": "ProbCondition (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ProbCondition"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProbCondition } from 'faststats';",
                "parameters": [],
                "returnType": "ProbCondition"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ProbCondition",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ProbCondition } from 'faststats';\n\nreturn { exported: typeof ProbCondition, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProbCondition (json) bất biến."
            },
            {
              "id": "faststats-classicaleventinput",
              "groupId": "faststats-sdk-types",
              "name": "ClassicalEventInput",
              "title": "ClassicalEventInput (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ClassicalEventInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ClassicalEventInput } from 'faststats';",
                "parameters": [],
                "returnType": "ClassicalEventInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ClassicalEventInput",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ClassicalEventInput } from 'faststats';\n\nreturn { exported: typeof ClassicalEventInput, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ClassicalEventInput (json) bất biến."
            },
            {
              "id": "faststats-classicalprobresult",
              "groupId": "faststats-sdk-types",
              "name": "ClassicalProbResult",
              "title": "ClassicalProbResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ClassicalProbResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ClassicalProbResult } from 'faststats';",
                "parameters": [],
                "returnType": "ClassicalProbResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ClassicalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'classical-prob'"
                  },
                  {
                    "name": "omegaSize",
                    "type": "number"
                  },
                  {
                    "name": "eventSize",
                    "type": "number"
                  },
                  {
                    "name": "probability",
                    "type": "number"
                  },
                  {
                    "name": "exact",
                    "type": "string"
                  },
                  {
                    "name": "outcomes",
                    "type": "readonly (string | number)[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ClassicalProbResult } from 'faststats';\n\nreturn { exported: typeof ClassicalProbResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ClassicalProbResult (json) bất biến."
            },
            {
              "id": "faststats-combinatoricsop",
              "groupId": "faststats-sdk-types",
              "name": "CombinatoricsOp",
              "title": "CombinatoricsOp (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "CombinatoricsOp"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CombinatoricsOp } from 'faststats';",
                "parameters": [],
                "returnType": "CombinatoricsOp"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CombinatoricsOp",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CombinatoricsOp } from 'faststats';\n\nreturn { exported: typeof CombinatoricsOp, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CombinatoricsOp (json) bất biến."
            },
            {
              "id": "faststats-combinatoricsresult",
              "groupId": "faststats-sdk-types",
              "name": "CombinatoricsResult",
              "title": "CombinatoricsResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "CombinatoricsResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CombinatoricsResult } from 'faststats';",
                "parameters": [],
                "returnType": "CombinatoricsResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CombinatoricsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'combinatorics'"
                  },
                  {
                    "name": "op",
                    "type": "CombinatoricsOp"
                  },
                  {
                    "name": "value",
                    "type": "number"
                  },
                  {
                    "name": "exact",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CombinatoricsResult } from 'faststats';\n\nreturn { exported: typeof CombinatoricsResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CombinatoricsResult (json) bất biến."
            },
            {
              "id": "faststats-conditionalprobinput",
              "groupId": "faststats-sdk-types",
              "name": "ConditionalProbInput",
              "title": "ConditionalProbInput (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ConditionalProbInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConditionalProbInput } from 'faststats';",
                "parameters": [],
                "returnType": "ConditionalProbInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConditionalProbInput",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConditionalProbInput } from 'faststats';\n\nreturn { exported: typeof ConditionalProbInput, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConditionalProbInput (json) bất biến."
            },
            {
              "id": "faststats-conditionalprobresult",
              "groupId": "faststats-sdk-types",
              "name": "ConditionalProbResult",
              "title": "ConditionalProbResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ConditionalProbResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConditionalProbResult } from 'faststats';",
                "parameters": [],
                "returnType": "ConditionalProbResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConditionalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'conditional-prob'"
                  },
                  {
                    "name": "mode",
                    "type": "'events' | 'contingency' | 'bayes'"
                  },
                  {
                    "name": "pA",
                    "type": "number | null"
                  },
                  {
                    "name": "pB",
                    "type": "number | null"
                  },
                  {
                    "name": "pAAndB",
                    "type": "number | null"
                  },
                  {
                    "name": "pAUnionB",
                    "type": "number | null"
                  },
                  {
                    "name": "pAGivenB",
                    "type": "number | null"
                  },
                  {
                    "name": "pBGivenA",
                    "type": "number | null"
                  },
                  {
                    "name": "isMutuallyExclusive",
                    "type": "boolean | null"
                  },
                  {
                    "name": "isIndependent",
                    "type": "boolean | null"
                  },
                  {
                    "name": "totalProbability",
                    "type": "number | null"
                  },
                  {
                    "name": "posteriors",
                    "type": "readonly {"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  },
                  {
                    "name": "prior",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConditionalProbResult } from 'faststats';\n\nreturn { exported: typeof ConditionalProbResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConditionalProbResult (json) bất biến."
            },
            {
              "id": "faststats-continuousdistkind",
              "groupId": "faststats-sdk-types",
              "name": "ContinuousDistKind",
              "title": "ContinuousDistKind (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ContinuousDistKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContinuousDistKind } from 'faststats';",
                "parameters": [],
                "returnType": "ContinuousDistKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContinuousDistKind",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContinuousDistKind } from 'faststats';\n\nreturn { exported: typeof ContinuousDistKind, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContinuousDistKind (json) bất biến."
            },
            {
              "id": "faststats-continuousdistquery",
              "groupId": "faststats-sdk-types",
              "name": "ContinuousDistQuery",
              "title": "ContinuousDistQuery (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ContinuousDistQuery"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContinuousDistQuery } from 'faststats';",
                "parameters": [],
                "returnType": "ContinuousDistQuery"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContinuousDistQuery",
                "fields": [
                  {
                    "name": "pdf",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "cdf",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "quantile",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "between",
                    "type": "readonly [number, number] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContinuousDistQuery } from 'faststats';\n\nreturn { exported: typeof ContinuousDistQuery, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContinuousDistQuery (json) bất biến."
            },
            {
              "id": "faststats-continuousdistresult",
              "groupId": "faststats-sdk-types",
              "name": "ContinuousDistResult",
              "title": "ContinuousDistResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ContinuousDistResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContinuousDistResult } from 'faststats';",
                "parameters": [],
                "returnType": "ContinuousDistResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContinuousDistResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'continuous-dist'"
                  },
                  {
                    "name": "dist",
                    "type": "ContinuousDistKind"
                  },
                  {
                    "name": "params",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "mean",
                    "type": "number"
                  },
                  {
                    "name": "variance",
                    "type": "number"
                  },
                  {
                    "name": "stdDev",
                    "type": "number"
                  },
                  {
                    "name": "pdf",
                    "type": "number | null"
                  },
                  {
                    "name": "cdf",
                    "type": "number | null"
                  },
                  {
                    "name": "quantile",
                    "type": "number | null"
                  },
                  {
                    "name": "betweenProb",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContinuousDistResult } from 'faststats';\n\nreturn { exported: typeof ContinuousDistResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContinuousDistResult (json) bất biến."
            },
            {
              "id": "faststats-empiricalsimulationinput",
              "groupId": "faststats-sdk-types",
              "name": "EmpiricalSimulationInput",
              "title": "EmpiricalSimulationInput (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "EmpiricalSimulationInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EmpiricalSimulationInput } from 'faststats';",
                "parameters": [],
                "returnType": "EmpiricalSimulationInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EmpiricalSimulationInput",
                "fields": [
                  {
                    "name": "simulate",
                    "type": "{"
                  },
                  {
                    "name": "outcomes",
                    "type": "readonly (string | number)[]"
                  },
                  {
                    "name": "weights",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "trials",
                    "type": "number"
                  },
                  {
                    "name": "seed",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EmpiricalSimulationInput } from 'faststats';\n\nreturn { exported: typeof EmpiricalSimulationInput, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EmpiricalSimulationInput (json) bất biến."
            },
            {
              "id": "faststats-empiricalprobresult",
              "groupId": "faststats-sdk-types",
              "name": "EmpiricalProbResult",
              "title": "EmpiricalProbResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "EmpiricalProbResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EmpiricalProbResult } from 'faststats';",
                "parameters": [],
                "returnType": "EmpiricalProbResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EmpiricalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'empirical-prob'"
                  },
                  {
                    "name": "trials",
                    "type": "number"
                  },
                  {
                    "name": "successes",
                    "type": "number"
                  },
                  {
                    "name": "probability",
                    "type": "number"
                  },
                  {
                    "name": "frequencies",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "relativeFrequencies",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EmpiricalProbResult } from 'faststats';\n\nreturn { exported: typeof EmpiricalProbResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EmpiricalProbResult (json) bất biến."
            },
            {
              "id": "faststats-growthresult",
              "groupId": "faststats-sdk-types",
              "name": "GrowthResult",
              "title": "GrowthResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "GrowthResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GrowthResult } from 'faststats';",
                "parameters": [],
                "returnType": "GrowthResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GrowthResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'growth'"
                  },
                  {
                    "name": "absoluteChanges",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "relativeRates",
                    "type": "readonly (number | null)[]"
                  },
                  {
                    "name": "meanRate",
                    "type": "number | null"
                  },
                  {
                    "name": "cagr",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GrowthResult } from 'faststats';\n\nreturn { exported: typeof GrowthResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GrowthResult (json) bất biến."
            },
            {
              "id": "faststats-hypothesistestkind",
              "groupId": "faststats-sdk-types",
              "name": "HypothesisTestKind",
              "title": "HypothesisTestKind (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "HypothesisTestKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HypothesisTestKind } from 'faststats';",
                "parameters": [],
                "returnType": "HypothesisTestKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HypothesisTestKind",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HypothesisTestKind } from 'faststats';\n\nreturn { exported: typeof HypothesisTestKind, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HypothesisTestKind (json) bất biến."
            },
            {
              "id": "faststats-hypothesistestoptions",
              "groupId": "faststats-sdk-types",
              "name": "HypothesisTestOptions",
              "title": "HypothesisTestOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "HypothesisTestOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HypothesisTestOptions } from 'faststats';",
                "parameters": [],
                "returnType": "HypothesisTestOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HypothesisTestOptions",
                "fields": [
                  {
                    "name": "alpha",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HypothesisTestOptions } from 'faststats';\n\nreturn { exported: typeof HypothesisTestOptions, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HypothesisTestOptions (json) bất biến."
            },
            {
              "id": "faststats-inferencemode",
              "groupId": "faststats-sdk-types",
              "name": "InferenceMode",
              "title": "InferenceMode (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "InferenceMode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { InferenceMode } from 'faststats';",
                "parameters": [],
                "returnType": "InferenceMode"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InferenceMode",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { InferenceMode } from 'faststats';\n\nreturn { exported: typeof InferenceMode, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InferenceMode (json) bất biến."
            },
            {
              "id": "faststats-inferenceresult",
              "groupId": "faststats-sdk-types",
              "name": "InferenceResult",
              "title": "InferenceResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "InferenceResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { InferenceResult } from 'faststats';",
                "parameters": [],
                "returnType": "InferenceResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InferenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'inference'"
                  },
                  {
                    "name": "mode",
                    "type": "InferenceMode"
                  },
                  {
                    "name": "value",
                    "type": "number | null"
                  },
                  {
                    "name": "params",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { InferenceResult } from 'faststats';\n\nreturn { exported: typeof InferenceResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InferenceResult (json) bất biến."
            },
            {
              "id": "faststats-jointrvinput",
              "groupId": "faststats-sdk-types",
              "name": "JointRVInput",
              "title": "JointRVInput (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "JointRVInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { JointRVInput } from 'faststats';",
                "parameters": [],
                "returnType": "JointRVInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "JointRVInput",
                "fields": [
                  {
                    "name": "xs",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "ys",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "probs",
                    "type": "readonly (readonly number[])[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { JointRVInput } from 'faststats';\n\nreturn { exported: typeof JointRVInput, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: JointRVInput (json) bất biến."
            },
            {
              "id": "faststats-jointrvresult",
              "groupId": "faststats-sdk-types",
              "name": "JointRVResult",
              "title": "JointRVResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "JointRVResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { JointRVResult } from 'faststats';",
                "parameters": [],
                "returnType": "JointRVResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "JointRVResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'joint-rv'"
                  },
                  {
                    "name": "marginalX",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "marginalY",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "meanX",
                    "type": "number"
                  },
                  {
                    "name": "meanY",
                    "type": "number"
                  },
                  {
                    "name": "varX",
                    "type": "number"
                  },
                  {
                    "name": "varY",
                    "type": "number"
                  },
                  {
                    "name": "covariance",
                    "type": "number"
                  },
                  {
                    "name": "correlation",
                    "type": "number"
                  },
                  {
                    "name": "conditionalMeanYGivenX",
                    "type": "readonly (number | null)[]"
                  },
                  {
                    "name": "conditionalMeanXGivenY",
                    "type": "readonly (number | null)[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { JointRVResult } from 'faststats';\n\nreturn { exported: typeof JointRVResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: JointRVResult (json) bất biến."
            },
            {
              "id": "faststats-markovchainoptions",
              "groupId": "faststats-sdk-types",
              "name": "MarkovChainOptions",
              "title": "MarkovChainOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "MarkovChainOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MarkovChainOptions } from 'faststats';",
                "parameters": [],
                "returnType": "MarkovChainOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MarkovChainOptions",
                "fields": [
                  {
                    "name": "initial",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "steps",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MarkovChainOptions } from 'faststats';\n\nreturn { exported: typeof MarkovChainOptions, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MarkovChainOptions (json) bất biến."
            },
            {
              "id": "faststats-markovchainresult",
              "groupId": "faststats-sdk-types",
              "name": "MarkovChainResult",
              "title": "MarkovChainResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "MarkovChainResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MarkovChainResult } from 'faststats';",
                "parameters": [],
                "returnType": "MarkovChainResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MarkovChainResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'markov-chain'"
                  },
                  {
                    "name": "stateCount",
                    "type": "number"
                  },
                  {
                    "name": "steps",
                    "type": "number"
                  },
                  {
                    "name": "transitionMatrixPower",
                    "type": "readonly (readonly number[])[]"
                  },
                  {
                    "name": "distributionAfterSteps",
                    "type": "readonly number[] | null"
                  },
                  {
                    "name": "stationaryDistribution",
                    "type": "readonly number[] | null"
                  },
                  {
                    "name": "isIrreducible",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MarkovChainResult } from 'faststats';\n\nreturn { exported: typeof MarkovChainResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MarkovChainResult (json) bất biến."
            },
            {
              "id": "faststats-montecarloinput",
              "groupId": "faststats-sdk-types",
              "name": "MonteCarloInput",
              "title": "MonteCarloInput (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "MonteCarloInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MonteCarloInput } from 'faststats';",
                "parameters": [],
                "returnType": "MonteCarloInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MonteCarloInput",
                "fields": [
                  {
                    "name": "fn",
                    "type": "(rng: () => number) => number"
                  },
                  {
                    "name": "trials",
                    "type": "number"
                  },
                  {
                    "name": "seed",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "trueMean",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MonteCarloInput } from 'faststats';\n\nreturn { exported: typeof MonteCarloInput, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MonteCarloInput (json) bất biến."
            },
            {
              "id": "faststats-montecarloresult",
              "groupId": "faststats-sdk-types",
              "name": "MonteCarloResult",
              "title": "MonteCarloResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "MonteCarloResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MonteCarloResult } from 'faststats';",
                "parameters": [],
                "returnType": "MonteCarloResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MonteCarloResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'monte-carlo'"
                  },
                  {
                    "name": "trials",
                    "type": "number"
                  },
                  {
                    "name": "estimateMean",
                    "type": "number"
                  },
                  {
                    "name": "sampleVariance",
                    "type": "number"
                  },
                  {
                    "name": "sampleStdDev",
                    "type": "number"
                  },
                  {
                    "name": "standardError",
                    "type": "number"
                  },
                  {
                    "name": "absError",
                    "type": "number | null"
                  },
                  {
                    "name": "checkpoints",
                    "type": "readonly {"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "mean",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MonteCarloResult } from 'faststats';\n\nreturn { exported: typeof MonteCarloResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MonteCarloResult (json) bất biến."
            },
            {
              "id": "faststats-probboundinput",
              "groupId": "faststats-sdk-types",
              "name": "ProbBoundInput",
              "title": "ProbBoundInput (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ProbBoundInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProbBoundInput } from 'faststats';",
                "parameters": [],
                "returnType": "ProbBoundInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ProbBoundInput",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ProbBoundInput } from 'faststats';\n\nreturn { exported: typeof ProbBoundInput, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProbBoundInput (json) bất biến."
            },
            {
              "id": "faststats-probboundresult",
              "groupId": "faststats-sdk-types",
              "name": "ProbBoundResult",
              "title": "ProbBoundResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ProbBoundResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProbBoundResult } from 'faststats';",
                "parameters": [],
                "returnType": "ProbBoundResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ProbBoundResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'prob-bound'"
                  },
                  {
                    "name": "inequality",
                    "type": "'markov' | 'chebyshev'"
                  },
                  {
                    "name": "upperTailBound",
                    "type": "number"
                  },
                  {
                    "name": "lowerInsideBound",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ProbBoundResult } from 'faststats';\n\nreturn { exported: typeof ProbBoundResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProbBoundResult (json) bất biến."
            },
            {
              "id": "faststats-probtreenode",
              "groupId": "faststats-sdk-types",
              "name": "ProbTreeNode",
              "title": "ProbTreeNode (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ProbTreeNode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProbTreeNode } from 'faststats';",
                "parameters": [],
                "returnType": "ProbTreeNode"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ProbTreeNode",
                "fields": [
                  {
                    "name": "label",
                    "type": "string"
                  },
                  {
                    "name": "p",
                    "type": "number"
                  },
                  {
                    "name": "children",
                    "type": "readonly ProbTreeNode[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ProbTreeNode } from 'faststats';\n\nreturn { exported: typeof ProbTreeNode, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProbTreeNode (json) bất biến."
            },
            {
              "id": "faststats-probtreepath",
              "groupId": "faststats-sdk-types",
              "name": "ProbTreePath",
              "title": "ProbTreePath (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ProbTreePath"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProbTreePath } from 'faststats';",
                "parameters": [],
                "returnType": "ProbTreePath"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ProbTreePath",
                "fields": [
                  {
                    "name": "path",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "leaf",
                    "type": "string"
                  },
                  {
                    "name": "probability",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ProbTreePath } from 'faststats';\n\nreturn { exported: typeof ProbTreePath, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProbTreePath (json) bất biến."
            },
            {
              "id": "faststats-probabilitytreeresult",
              "groupId": "faststats-sdk-types",
              "name": "ProbabilityTreeResult",
              "title": "ProbabilityTreeResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "ProbabilityTreeResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProbabilityTreeResult } from 'faststats';",
                "parameters": [],
                "returnType": "ProbabilityTreeResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ProbabilityTreeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'probability-tree'"
                  },
                  {
                    "name": "leaves",
                    "type": "readonly ProbTreePath[]"
                  },
                  {
                    "name": "totalProbability",
                    "type": "number"
                  },
                  {
                    "name": "marginalProbabilities",
                    "type": "Readonly<Record<string, number>>"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ProbabilityTreeResult } from 'faststats';\n\nreturn { exported: typeof ProbabilityTreeResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProbabilityTreeResult (json) bất biến."
            },
            {
              "id": "faststats-regressionoptions",
              "groupId": "faststats-sdk-types",
              "name": "RegressionOptions",
              "title": "RegressionOptions (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "RegressionOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RegressionOptions } from 'faststats';",
                "parameters": [],
                "returnType": "RegressionOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RegressionOptions",
                "fields": [
                  {
                    "name": "type",
                    "type": "'linear' | 'polynomial' | 'multiple' | 'logistic' | undefined",
                    "optional": true
                  },
                  {
                    "name": "degree",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RegressionOptions } from 'faststats';\n\nreturn { exported: typeof RegressionOptions, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RegressionOptions (json) bất biến."
            },
            {
              "id": "faststats-stochasticmode",
              "groupId": "faststats-sdk-types",
              "name": "StochasticMode",
              "title": "StochasticMode (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "StochasticMode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { StochasticMode } from 'faststats';",
                "parameters": [],
                "returnType": "StochasticMode"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "StochasticMode",
                "fields": [],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { StochasticMode } from 'faststats';\n\nreturn { exported: typeof StochasticMode, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StochasticMode (json) bất biến."
            },
            {
              "id": "faststats-stochasticresult",
              "groupId": "faststats-sdk-types",
              "name": "StochasticResult",
              "title": "StochasticResult (faststats)",
              "kind": "type",
              "subpath": "faststats",
              "exportSubpaths": [
                "faststats"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "type",
                "targetObject": "StochasticResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export faststats"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { StochasticResult } from 'faststats';",
                "parameters": [],
                "returnType": "StochasticResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "StochasticResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'stochastic'"
                  },
                  {
                    "name": "mode",
                    "type": "StochasticMode"
                  },
                  {
                    "name": "poisson",
                    "type": "{",
                    "optional": true
                  },
                  {
                    "name": "lambda",
                    "type": "number"
                  },
                  {
                    "name": "t",
                    "type": "number"
                  },
                  {
                    "name": "meanEvents",
                    "type": "number"
                  },
                  {
                    "name": "probExactK",
                    "type": "number | null"
                  },
                  {
                    "name": "interArrivalMean",
                    "type": "number"
                  },
                  {
                    "name": "randomWalk",
                    "type": "{",
                    "optional": true
                  },
                  {
                    "name": "trajectory",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "finalPosition",
                    "type": "number"
                  },
                  {
                    "name": "stoppingTime",
                    "type": "number | null"
                  },
                  {
                    "name": "timeSeries",
                    "type": "{",
                    "optional": true
                  },
                  {
                    "name": "acf",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Import từ 'faststats' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { StochasticResult } from 'faststats';\n\nreturn { exported: typeof StochasticResult, from: 'faststats' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StochasticResult (json) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "faststats-internal",
      "scope": "internal",
      "pillarKind": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "faststats-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "faststats-internal-math-continuous-ts",
              "groupId": "faststats-internal-modules",
              "name": "internal/math/continuous.ts",
              "title": "Module nội bộ math/continuous.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/continuous.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của faststats.",
              "modules": [
                {
                  "name": "src/internal/math/continuous.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/math/continuous.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/math/continuous.ts"
            },
            {
              "id": "faststats-internal-math-index-ts",
              "groupId": "faststats-internal-modules",
              "name": "internal/math/index.ts",
              "title": "Module nội bộ math/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của faststats.",
              "modules": [
                {
                  "name": "src/internal/math/index.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/math/index.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/math/index.ts"
            },
            {
              "id": "faststats-internal-math-olympiad-ts",
              "groupId": "faststats-internal-modules",
              "name": "internal/math/olympiad.ts",
              "title": "Module nội bộ math/olympiad.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/math/olympiad.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của faststats.",
              "modules": [
                {
                  "name": "src/internal/math/olympiad.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/math/olympiad.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/math/olympiad.ts"
            },
            {
              "id": "faststats-internal-scene-viewport-ts",
              "groupId": "faststats-internal-modules",
              "name": "internal/scene-viewport.ts",
              "title": "Module nội bộ scene-viewport.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/scene-viewport.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của faststats.",
              "modules": [
                {
                  "name": "src/internal/scene-viewport.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/scene-viewport.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/scene-viewport.ts"
            },
            {
              "id": "faststats-internal-utils-freeze-ts",
              "groupId": "faststats-internal-modules",
              "name": "internal/utils/freeze.ts",
              "title": "Module nội bộ utils/freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của faststats.",
              "modules": [
                {
                  "name": "src/internal/utils/freeze.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/utils/freeze.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/utils/freeze.ts"
            },
            {
              "id": "faststats-internal-validation-index-ts",
              "groupId": "faststats-internal-modules",
              "name": "internal/validation/index.ts",
              "title": "Module nội bộ validation/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của faststats.",
              "modules": [
                {
                  "name": "src/internal/validation/index.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/validation/index.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/validation/index.ts"
            }
          ]
        }
      ]
    }
  ]
};
