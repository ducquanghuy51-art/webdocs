import type { JsLibrary } from '../../types/atlas';

export const faststatsLibrary: JsLibrary = {
  "id": "faststats",
  "name": "FastStats",
  "packageName": "faststats",
  "version": "2.0.0",
  "description": "Engine tính toán thống kê xác định với SceneIR, driver SVG/Canvas, bộ theme WCAG và xuất dữ liệu biểu đồ.",
  "stats": {
    "computeCount": 65,
    "sceneBuilderCount": 3,
    "typeCount": 119,
    "internalCount": 6,
    "visualExampleCount": 5,
    "handwrittenMweCount": 7,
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
        "importsLib": "import {\n  createDistribution,\n  statContinuousDist,\n  statExpected,\n  statStdDev,\n  statVariance,\n} from 'faststats';\nimport { axesLayer, createSceneBuilder, fitViewport } from 'faststats/ir';\nimport { renderSvg } from 'faststats/svg';",
        "computeWithLib": "// 1. Phân phối chuẩn tắc N(mu = 0, sigma = 1)\nconst normalSummary = statContinuousDist(\n  'normal',\n  { mu: 0, sigma: 1 },\n  { pdf: 0, cdf: 1, between: [-1, 1] }\n);\n\n// Lấy mẫu mật độ chuẩn trên [-3.2, 3.2]\nconst normalSamples = [];\nfor (let i = 0; i <= 64; i += 1) {\n  const x = -3.2 + (6.4 * i) / 64;\n  const res = statContinuousDist('normal', { mu: 0, sigma: 1 }, { pdf: x });\n  normalSamples.push([x, res.pdf ?? 0]);\n}\n\n// 2. Phân phối Bernoulli(p = 0.7)\nconst bernoulliDist = createDistribution('bern', 'bernoulli', { p: 0.7 });\nconst bernoulliMean = statExpected(bernoulliDist);\nconst bernoulliVariance = statVariance(bernoulliDist);\nconst bernoulliStdDev = statStdDev(bernoulliDist);\n\nreturn {\n  normal: {\n    mean: normalSummary.mean,\n    stdDev: normalSummary.stdDev,\n    pdfAt0: Number((normalSummary.pdf ?? 0).toFixed(6)),\n    cdfAt1: Number((normalSummary.cdf ?? 0).toFixed(6)),\n    probBetweenMinus1And1: Number((normalSummary.betweenProb ?? 0).toFixed(6)),\n  },\n  bernoulli: {\n    outcomes: bernoulliDist.outcomes,\n    mean: Number(bernoulliMean.toFixed(6)),\n    variance: Number(bernoulliVariance.toFixed(6)),\n    stdDev: Number(bernoulliStdDev.toFixed(6)),\n  },\n};",
        "computeWithoutLib": "// Tính Phân phối Chuẩn N(0, 1) và Bernoulli(p = 0.7) bằng JavaScript thuần (0 import)\nfunction normalPdf(x, mu = 0, sigma = 1) {\n  const z = (x - mu) / sigma;\n  return Math.exp(-0.5 * z * z) / (sigma * Math.sqrt(2 * Math.PI));\n}\n\n// Tính P(a <= X <= b) bằng quy tắc Simpson ghép\nfunction integrateNormal(a, b, mu = 0, sigma = 1, steps = 200) {\n  const h = (b - a) / steps;\n  let sum = normalPdf(a, mu, sigma) + normalPdf(b, mu, sigma);\n  for (let i = 1; i < steps; i += 1) {\n    const x = a + i * h;\n    sum += (i % 2 === 0 ? 2 : 4) * normalPdf(x, mu, sigma);\n  }\n  return (h / 3) * sum;\n}\n\nconst p = 0.7;\nconst bernoulliOutcomes = [\n  { x: 0, p: Number((1 - p).toFixed(6)) },\n  { x: 1, p: p },\n];\nconst bernoulliMean = p;\nconst bernoulliVariance = p * (1 - p);\n\nconst pdfAt0 = normalPdf(0, 0, 1);\nconst probBetweenMinus1And1 = integrateNormal(-1, 1, 0, 1);\nconst cdfAt1 = 0.5 + integrateNormal(0, 1, 0, 1);\n\nreturn {\n  normal: {\n    mean: 0,\n    stdDev: 1,\n    pdfAt0: Number(pdfAt0.toFixed(6)),\n    cdfAt1: Number(cdfAt1.toFixed(6)),\n    probBetweenMinus1And1: Number(probBetweenMinus1And1.toFixed(6)),\n  },\n  bernoulli: {\n    outcomes: bernoulliOutcomes,\n    mean: Number(bernoulliMean.toFixed(6)),\n    variance: Number(bernoulliVariance.toFixed(6)),\n    stdDev: Number(Math.sqrt(bernoulliVariance).toFixed(6)),\n  },\n};",
        "renderBrowser": "// Dựng SceneIR kết hợp đường cong mật độ chuẩn N(0,1), vùng P(-1 <= X <= 1) và 2 cột PMF Bernoulli(0.7)\nconst shadedAreaPts = [\n  [-1, 0],\n  ...normalSamples.filter(([x]) => x >= -1 && x <= 1),\n  [1, 0],\n];\n\nconst barWidth = 0.34;\nconst bernoulliBars = bernoulliDist.outcomes.map((o) => {\n  const half = barWidth / 2;\n  return {\n    id: `bern-bar-${o.x}`,\n    points: [\n      [o.x - half, 0],\n      [o.x - half, o.p],\n      [o.x + half, o.p],\n      [o.x + half, 0],\n    ],\n  };\n});\n\nconst bounds = { x: [-3.5, 3.5], y: [-0.05, 0.85] };\nconst builder = createSceneBuilder({\n  width: 680,\n  height: 440,\n  theme: 'sgk-vietnam',\n});\nbuilder.setViewport(bounds, { padding: 44 });\nconst vp = fitViewport(bounds, { width: 680, height: 440, padding: 44 });\n\nbuilder\n  .addLayer(axesLayer(vp, 'sgk-vietnam'))\n  .addPolyline({\n    id: 'normal-shaded',\n    points: shadedAreaPts,\n    closed: true,\n    fill: 'rgba(37, 99, 235, 0.18)',\n    stroke: 'none',\n  });\n\nfor (const bar of bernoulliBars) {\n  builder.addPolyline({\n    id: bar.id,\n    points: bar.points,\n    closed: true,\n    fill: 'rgba(220, 38, 38, 0.22)',\n    stroke: '#DC2626',\n    width: 2,\n  });\n}\n\nbuilder\n  .addPolyline({\n    id: 'normal-pdf-curve',\n    points: normalSamples,\n    stroke: '#2563EB',\n    width: 2.4,\n  })\n  .addText({\n    id: 'bern-0-label',\n    at: [0, 0.3],\n    text: 'P(X=0)=0.30',\n    fill: '#DC2626',\n    fontSize: 11,\n    align: 'middle',\n    dy: -8,\n  })\n  .addText({\n    id: 'bern-1-label',\n    at: [1, 0.7],\n    text: 'P(X=1)=0.70',\n    fill: '#DC2626',\n    fontSize: 11,\n    align: 'middle',\n    dy: -8,\n  })\n  .addLegend([\n    { label: 'Chuẩn N(0, 1) — P(|Z|≤1) ≈ 68.27%', color: '#2563EB' },\n    { label: 'Bernoulli(p = 0.7) — PMF', color: '#DC2626' },\n  ]);\n\nconst scene = builder.build();\nconst svg = renderSvg(scene, { themeId: 'sgk-vietnam' });\n\nreturn {\n  normalMean: normalSummary.mean,\n  normalProbBetweenMinus1And1: Number((normalSummary.betweenProb ?? 0).toFixed(6)),\n  bernoulliMean: Number(bernoulliMean.toFixed(6)),\n  bernoulliVariance: Number(bernoulliVariance.toFixed(6)),\n  scene,\n  svg,\n};",
        "fullCode": "import {\n  createDistribution,\n  statContinuousDist,\n  statExpected,\n  statStdDev,\n  statVariance,\n} from 'faststats';\nimport { axesLayer, createSceneBuilder, fitViewport } from 'faststats/ir';\nimport { renderSvg } from 'faststats/svg';\n\n// 1. Phân phối chuẩn tắc N(mu = 0, sigma = 1)\nconst normalSummary = statContinuousDist(\n  'normal',\n  { mu: 0, sigma: 1 },\n  { pdf: 0, cdf: 1, between: [-1, 1] }\n);\n\n// Lấy mẫu mật độ chuẩn trên [-3.2, 3.2]\nconst normalSamples = [];\nfor (let i = 0; i <= 64; i += 1) {\n  const x = -3.2 + (6.4 * i) / 64;\n  const res = statContinuousDist('normal', { mu: 0, sigma: 1 }, { pdf: x });\n  normalSamples.push([x, res.pdf ?? 0]);\n}\n\n// 2. Phân phối Bernoulli(p = 0.7)\nconst bernoulliDist = createDistribution('bern', 'bernoulli', { p: 0.7 });\nconst bernoulliMean = statExpected(bernoulliDist);\nconst bernoulliVariance = statVariance(bernoulliDist);\nconst bernoulliStdDev = statStdDev(bernoulliDist);\n\n// Dựng SceneIR kết hợp đường cong mật độ chuẩn N(0,1), vùng P(-1 <= X <= 1) và 2 cột PMF Bernoulli(0.7)\nconst shadedAreaPts = [\n  [-1, 0],\n  ...normalSamples.filter(([x]) => x >= -1 && x <= 1),\n  [1, 0],\n];\n\nconst barWidth = 0.34;\nconst bernoulliBars = bernoulliDist.outcomes.map((o) => {\n  const half = barWidth / 2;\n  return {\n    id: `bern-bar-${o.x}`,\n    points: [\n      [o.x - half, 0],\n      [o.x - half, o.p],\n      [o.x + half, o.p],\n      [o.x + half, 0],\n    ],\n  };\n});\n\nconst bounds = { x: [-3.5, 3.5], y: [-0.05, 0.85] };\nconst builder = createSceneBuilder({\n  width: 680,\n  height: 440,\n  theme: 'sgk-vietnam',\n});\nbuilder.setViewport(bounds, { padding: 44 });\nconst vp = fitViewport(bounds, { width: 680, height: 440, padding: 44 });\n\nbuilder\n  .addLayer(axesLayer(vp, 'sgk-vietnam'))\n  .addPolyline({\n    id: 'normal-shaded',\n    points: shadedAreaPts,\n    closed: true,\n    fill: 'rgba(37, 99, 235, 0.18)',\n    stroke: 'none',\n  });\n\nfor (const bar of bernoulliBars) {\n  builder.addPolyline({\n    id: bar.id,\n    points: bar.points,\n    closed: true,\n    fill: 'rgba(220, 38, 38, 0.22)',\n    stroke: '#DC2626',\n    width: 2,\n  });\n}\n\nbuilder\n  .addPolyline({\n    id: 'normal-pdf-curve',\n    points: normalSamples,\n    stroke: '#2563EB',\n    width: 2.4,\n  })\n  .addText({\n    id: 'bern-0-label',\n    at: [0, 0.3],\n    text: 'P(X=0)=0.30',\n    fill: '#DC2626',\n    fontSize: 11,\n    align: 'middle',\n    dy: -8,\n  })\n  .addText({\n    id: 'bern-1-label',\n    at: [1, 0.7],\n    text: 'P(X=1)=0.70',\n    fill: '#DC2626',\n    fontSize: 11,\n    align: 'middle',\n    dy: -8,\n  })\n  .addLegend([\n    { label: 'Chuẩn N(0, 1) — P(|Z|≤1) ≈ 68.27%', color: '#2563EB' },\n    { label: 'Bernoulli(p = 0.7) — PMF', color: '#DC2626' },\n  ]);\n\nconst scene = builder.build();\nconst svg = renderSvg(scene, { themeId: 'sgk-vietnam' });\n\nreturn {\n  normalMean: normalSummary.mean,\n  normalProbBetweenMinus1And1: Number((normalSummary.betweenProb ?? 0).toFixed(6)),\n  bernoulliMean: Number(bernoulliMean.toFixed(6)),\n  bernoulliVariance: Number(bernoulliVariance.toFixed(6)),\n  scene,\n  svg,\n};"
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
              "importSource": "package",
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
                "signature": "createRaw(id: Identifier, values: readonly number[], options?: DatasetOptions): RawDataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "values",
                    "type": "readonly number[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "RawDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "RawDataset",
                "fields": [
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"raw\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "values",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statMean, statMedian, statStdDev } from 'faststats';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30], { id: 'Scores' });\nreturn {\n  mean: statMean(ds),\n  median: statMedian(ds),\n  stdDev: Number(statStdDev(ds).toFixed(4)),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RawDataset.",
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
              "importSource": "package",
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
                "signature": "createGrouped(id: Identifier, bins: readonly GroupedBin[], options?: DatasetOptions): GroupedDataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "bins",
                    "type": "readonly GroupedBin[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "GroupedDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "GroupedDataset",
                "fields": [
                  {
                    "name": "bins",
                    "type": "readonly GroupedBin[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"grouped\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "bins",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGrouped, statMean, statN } from 'faststats';\nconst commuteMins = createGrouped('commute_bins', [\n  { min: 0, max: 15, freq: 14 },\n  { min: 15, max: 30, freq: 38 },\n  { min: 30, max: 45, freq: 22 },\n  { min: 45, max: 60, freq: 6 },\n]);\nreturn { n: statN(commuteMins), approxMean: statMean(commuteMins) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GroupedDataset."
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
              "importSource": "package",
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
                "signature": "createFreq(id: Identifier, entries: readonly FreqEntry[], options?: DatasetOptions): FreqDataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "entries",
                    "type": "readonly FreqEntry[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FreqDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "FreqDataset",
                "fields": [
                  {
                    "name": "entries",
                    "type": "readonly FreqEntry[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"freq\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "entries",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createFreq, statMean, statN } from 'faststats';\nconst householdSize = createFreq('household_size', [\n  { value: 1, freq: 18 },\n  { value: 2, freq: 34 },\n  { value: 3, freq: 27 },\n  { value: 4, freq: 15 },\n]);\nreturn { n: statN(householdSize), mean: statMean(householdSize) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FreqDataset."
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
              "importSource": "package",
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
                "signature": "createDataset(kind: CoreEntityKind, id: Identifier, data: unknown, options?: DatasetOptions): Dataset",
                "parameters": [
                  {
                    "name": "kind",
                    "type": "CoreEntityKind",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "data",
                    "type": "unknown",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Dataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "Dataset",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createDataset, statMean } from 'faststats';\nconst latency = createDataset('raw', 'api_latency_ms', [18, 24, 19, 31, 22]);\nreturn { kind: latency.kind, meanMs: statMean(latency) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Dataset."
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
              "importSource": "package",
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
                "signature": "createEmptyDataset(id: Identifier, kind?: CoreEntityKind, options?: DatasetOptions): Dataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "kind",
                    "type": "CoreEntityKind",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Dataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "Dataset",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createEmptyDataset, isValidDataset } from 'faststats';\nconst emptySeries = createEmptyDataset('sensor_buffer', 'series');\nreturn { kind: emptySeries.kind, valid: isValidDataset(emptySeries) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Dataset."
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
              "importSource": "package",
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
                "signature": "createBivariate(id: Identifier, points: readonly BivariatePoint[], options?: DatasetOptions): BivariateDataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "points",
                    "type": "readonly BivariatePoint[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "BivariateDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "BivariateDataset",
                "fields": [
                  {
                    "name": "points",
                    "type": "readonly BivariatePoint[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"bivariate\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "points",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createBivariate, statCorrelation } from 'faststats';\nconst studyHoursVsScore = createBivariate('study_scores', [\n  { x: 2, y: 58 }, { x: 4, y: 69 }, { x: 6, y: 78 }, { x: 8, y: 91 },\n]);\nreturn { count: studyHoursVsScore.points.length, r: statCorrelation(studyHoursVsScore) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả BivariateDataset."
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
              "importSource": "package",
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
                "signature": "createCategorical(id: Identifier, categories: readonly CategoryEntry[], options?: DatasetOptions): CategoricalDataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "categories",
                    "type": "readonly CategoryEntry[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "CategoricalDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "CategoricalDataset",
                "fields": [
                  {
                    "name": "categories",
                    "type": "readonly CategoryEntry[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"categorical\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "categories",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCategorical, statN } from 'faststats';\nconst transportMode = createCategorical('commute_modes', [\n  { label: 'Bus', count: 42 },\n  { label: 'Train', count: 65 },\n  { label: 'Bike', count: 23 },\n]);\nreturn { total: statN(transportMode), categories: transportMode.categories.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CategoricalDataset."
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
              "importSource": "package",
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
                "signature": "createContingency(id: Identifier, rowLabels: readonly string[], colLabels: readonly string[], matrix: readonly (readonly number[])[], options?: DatasetOptions): ContingencyDataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "rowLabels",
                    "type": "readonly string[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "colLabels",
                    "type": "readonly string[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "matrix",
                    "type": "readonly (readonly number[])[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"contingency\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "rowLabels",
                    "colLabels",
                    "matrix",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createContingency, statChiSquare } from 'faststats';\nconst survey = createContingency(\n  'shift_quality',\n  ['Day', 'Night'],\n  ['Pass', 'Rework'],\n  [[110, 10], [88, 22]],\n);\nconst res = statChiSquare(survey);\nreturn { n: res.n, chiSquare: res.chiSquare };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ContingencyDataset."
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
              "importSource": "package",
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
                "signature": "createSeries(id: Identifier, points: readonly SeriesPoint[], options?: DatasetOptions): SeriesDataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "points",
                    "type": "readonly SeriesPoint[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "SeriesDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "SeriesDataset",
                "fields": [
                  {
                    "name": "points",
                    "type": "readonly SeriesPoint[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"series\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "points",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createSeries, statGrowth } from 'faststats';\nconst activeUsers = createSeries('dau_q1', [\n  { t: 1, y: 1200 },\n  { t: 2, y: 1380 },\n  { t: 3, y: 1587 },\n  { t: 4, y: 1825 },\n]);\nconst growth = statGrowth(activeUsers);\nreturn { points: activeUsers.points.length, cagr: growth.cagr };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SeriesDataset."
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
              "importSource": "package",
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
                "signature": "createMultiSeries(id: Identifier, series: readonly NamedSeries[], options?: DatasetOptions): MultiSeriesDataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "series",
                    "type": "readonly NamedSeries[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MultiSeriesDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "MultiSeriesDataset",
                "fields": [
                  {
                    "name": "series",
                    "type": "readonly NamedSeries[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"multi-series\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "series",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createMultiSeries, extractSlice, statMean } from 'faststats';\nconst temps = createMultiSeries('city_temps', [\n  { name: 'Hanoi', points: [{ t: 1, y: 19 }, { t: 2, y: 21 }, { t: 3, y: 24 }] },\n  { name: 'Saigon', points: [{ t: 1, y: 27 }, { t: 2, y: 28 }, { t: 3, y: 30 }] },\n]);\nconst hanoi = extractSlice(temps, 'Hanoi');\nreturn { seriesCount: temps.series.length, hanoiMean: statMean(hanoi) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MultiSeriesDataset."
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
              "importSource": "package",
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
                "signature": "isCompatible(a: Dataset, b: Dataset): boolean",
                "parameters": [
                  {
                    "name": "a",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "b",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "runtime": {
                  "types": [
                    "boolean"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị đúng/sai dùng trực tiếp trong điều kiện."
              },
              "exampleCode": "import { createRaw, createSeries, isCompatible } from 'faststats';\nconst batchA = createRaw('batch_a', [10.1, 10.3, 9.9]);\nconst batchB = createRaw('batch_b', [10.0, 10.2, 10.4]);\nconst trend = createSeries('batch_trend', [{ t: 1, y: 10.1 }, { t: 2, y: 10.3 }]);\nreturn { sameKind: isCompatible(batchA, batchB), diffKind: isCompatible(batchA, trend) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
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
                "signature": "isDatasetType(value: unknown, kind: K): boolean",
                "parameters": [
                  {
                    "name": "value",
                    "type": "unknown",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "kind",
                    "type": "K",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "runtime": {
                  "types": [
                    "boolean"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị đúng/sai dùng trực tiếp trong điều kiện."
              },
              "exampleCode": "import { createGrouped, isDatasetType } from 'faststats';\nconst ageBins = createGrouped('age_brackets', [\n  { min: 18, max: 30, freq: 25 },\n  { min: 30, max: 45, freq: 40 },\n]);\nreturn { isGrouped: isDatasetType(ageBins, 'grouped'), isRaw: isDatasetType(ageBins, 'raw') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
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
                "signature": "isValidDataset(value: unknown): boolean",
                "parameters": [
                  {
                    "name": "value",
                    "type": "unknown",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "runtime": {
                  "types": [
                    "boolean"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị đúng/sai dùng trực tiếp trong điều kiện."
              },
              "exampleCode": "import { createRaw, isValidDataset } from 'faststats';\nconst heartRates = createRaw('resting_hr', [62, 68, 65, 71, 64]);\nreturn { validDataset: isValidDataset(heartRates), invalidPlainObj: isValidDataset({ foo: 1 }) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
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
                "signature": "filterDataset(ds: T, predicate: (item: never, index: number) => boolean, options?: DatasetOptions & { readonly renormalize?: boolean; }): T",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "T",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "predicate",
                    "type": "(item: never, index: number) => boolean",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions & { readonly renormalize?: boolean; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, filterDataset, statMean } from 'faststats';\nconst voltages = createRaw('sensor_mv', [3290, 3310, 120, 3305, 3295]);\nconst valid = filterDataset(voltages, (v) => v > 1000);\nreturn { kept: valid.values.length, cleanMean: statMean(valid) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "package",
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
                "signature": "sortDataset(ds: T, order?: 'asc' | 'desc', options?: DatasetOptions): T",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "T",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "order",
                    "type": "'asc' | 'desc'",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, sortDataset } from 'faststats';\nconst sprintTimes = createRaw('sprint_100m', [11.4, 10.9, 11.8, 10.7, 11.2]);\nconst fastestFirst = sortDataset(sprintTimes, 'asc');\nreturn { fastest: fastestFirst.values[0], slowest: fastestFirst.values[4] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "package",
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
                "signature": "sliceDataset(ds: T, start: number, end?: number, options?: DatasetOptions): T",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "T",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "start",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "end",
                    "type": "number",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, sliceDataset, statMean } from 'faststats';\nconst dailySteps = createRaw('weekly_steps', [6200, 7400, 8100, 5900, 9300, 10200, 8800]);\nconst midweek = sliceDataset(dailySteps, 1, 4);\nreturn { slicedCount: midweek.values.length, midweekMean: statMean(midweek) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "package",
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
                "signature": "trimDataset(ds: RawDataset | FreqDataset, proportion?: number, options?: DatasetOptions): RawDataset",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "RawDataset | FreqDataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "proportion",
                    "type": "number",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "RawDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "RawDataset",
                "fields": [
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"raw\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "values",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, trimDataset, statMean } from 'faststats';\nconst lapTimes = createRaw('track_laps_s', [58.2, 59.1, 58.7, 58.9, 59.0, 74.5, 41.0, 58.8, 59.2, 58.6]);\nconst trimmed = trimDataset(lapTimes, 0.1);\nreturn { trimmedCount: trimmed.values.length, trimmedMean: statMean(trimmed) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RawDataset."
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
              "importSource": "package",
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
                "signature": "mergeDatasets(id: Identifier, a: T, b: T, options?: DatasetOptions): T",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "a",
                    "type": "T",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "b",
                    "type": "T",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, mergeDatasets, statN } from 'faststats';\nconst morning = createRaw('morning_orders', [14, 18, 21]);\nconst afternoon = createRaw('afternoon_orders', [25, 19, 22]);\nconst fullDay = mergeDatasets('full_day_orders', morning, afternoon);\nreturn { mergedId: fullDay.id, totalObs: statN(fullDay) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "package",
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
                "signature": "rebinDataset(ds: RawDataset | FreqDataset | GroupedDataset, binCountOrEdges: number | readonly number[], options?: DatasetOptions): GroupedDataset",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "RawDataset | FreqDataset | GroupedDataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "binCountOrEdges",
                    "type": "number | readonly number[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "GroupedDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "GroupedDataset",
                "fields": [
                  {
                    "name": "bins",
                    "type": "readonly GroupedBin[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"grouped\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "bins",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, rebinDataset } from 'faststats';\nconst examScores = createRaw('physics_midterm', [48, 55, 62, 67, 71, 74, 79, 83, 88, 94]);\nconst binned = rebinDataset(examScores, 5);\nreturn { kind: binned.kind, binCount: binned.bins.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GroupedDataset."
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
              "importSource": "package",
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
                "signature": "expandToRaw(ds: RawDataset | FreqDataset | GroupedDataset, options?: DatasetOptions): RawDataset",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "RawDataset | FreqDataset | GroupedDataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "RawDataset"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "RawDataset",
                "fields": [
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"raw\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "values",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createFreq, expandToRaw, statMedian } from 'faststats';\nconst ratings = createFreq('app_stars', [\n  { value: 3, freq: 2 },\n  { value: 4, freq: 5 },\n  { value: 5, freq: 8 },\n]);\nconst expanded = expandToRaw(ratings);\nreturn { rawLength: expanded.values.length, median: statMedian(expanded) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RawDataset."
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
              "importSource": "package",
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
                "signature": "extractSlice(ds: Dataset, selector: string | number, options?: DatasetOptions): RawDataset",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "selector",
                    "type": "string | number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "RawDataset"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RawDataset",
                "fields": [
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"raw\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "values",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createBivariate, extractSlice, statMean } from 'faststats';\nconst heightsWeights = createBivariate('athlete_hw', [\n  { x: 170, y: 65 },\n  { x: 176, y: 72 },\n  { x: 182, y: 79 },\n]);\nconst weightsOnly = extractSlice(heightsWeights, 'y');\nreturn { count: weightsOnly.values.length, meanWeight: statMean(weightsOnly) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RawDataset."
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
              "importSource": "package",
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
                "signature": "transformDataset(ds: T, fn: (value: number, index: number) => number, options?: DatasetOptions): T",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "T",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "fn",
                    "type": "(value: number, index: number) => number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, transformDataset, statMean } from 'faststats';\nconst celsius = createRaw('oven_c', [180, 190, 200, 210]);\nconst fahrenheit = transformDataset(celsius, (c) => (c * 9) / 5 + 32, { id: 'oven_f' });\nreturn { meanF: statMean(fahrenheit) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "package",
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
                "signature": "getMeta(ds: Dataset): Readonly<DatasetMeta> | string | number | bigint | boolean | object | null | undefined",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<DatasetMeta> | string | number | bigint | boolean | object | null | undefined"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "Readonly<DatasetMeta> | string | number | bigint | boolean | object | null | undefined",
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
                    "type": "\"vi\" | \"en\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "precision",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "bigint",
                    "boolean",
                    "null",
                    "number",
                    "object",
                    "string",
                    "undefined"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, getMeta } from 'faststats';\nconst rainfall = createRaw('monsoon_mm', [12.4, 45.2, 31.0], {\n  meta: { title: 'Monsoon Rainfall', unit: 'mm', source: 'Station A' },\n});\nreturn { title: getMeta(rainfall, 'title'), unit: getMeta(rainfall, 'unit') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<DatasetMeta> | string | number | bigint | boolean | object | null | undefined."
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
              "importSource": "package",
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
                "signature": "setMeta(ds: T, patch: DatasetMeta): T",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "T",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "patch",
                    "type": "DatasetMeta",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "T",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, setMeta, getMeta } from 'faststats';\nconst base = createRaw('wind_knots', [12, 15, 18, 14]);\nconst tagged = setMeta(base, { title: 'Coastal Wind Speed', unit: 'knots' });\nreturn { title: getMeta(tagged, 'title'), unit: getMeta(tagged, 'unit') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "package",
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
                "signature": "evalMathExpr(expr: string, scope?: Readonly<Record<string, number>>): number",
                "parameters": [
                  {
                    "name": "expr",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "scope",
                    "type": "Readonly<Record<string, number>>",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { evalMathExpr } from 'faststats';\nconst zScore = evalMathExpr('(x - mu) / sigma', { x: 84, mu: 72, sigma: 6 });\nreturn { zScore };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statMean(ds: Dataset, options?: ComputeOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statMean } from 'faststats';\nconst quizScores = createRaw('calculus_quiz', [78, 84, 91, 67, 88, 76]);\nreturn { meanScore: statMean(quizScores) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statMedian(ds: Dataset, options?: ComputeOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statMedian } from 'faststats';\nconst responseTimes = createRaw('checkout_ms', [142, 158, 139, 890, 151, 147]);\nreturn { medianMs: statMedian(responseTimes) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statMode(ds: Dataset, options?: ComputeOptions): readonly number[]",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "readonly number[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly number[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statMode } from 'faststats';\nconst shoeSizes = createRaw('shoe_sizes_eu', [40, 41, 42, 42, 43, 42, 41, 44]);\nreturn { modes: statMode(shoeSizes) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly number[]."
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
              "importSource": "package",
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
                "signature": "statVariance(ds: Dataset, options?: VarianceOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "VarianceOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statVariance } from 'faststats';\nconst machineNoiseDb = createRaw('fan_noise_db', [41.2, 42.0, 41.6, 42.4, 41.8]);\nreturn { variance: statVariance(machineNoiseDb) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statStdDev(ds: Dataset, options?: VarianceOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "VarianceOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statStdDev } from 'faststats';\nconst fillWeights = createRaw('coffee_bag_g', [249, 251, 250, 248, 252, 250]);\nreturn { sampleStdDev: statStdDev(fillWeights, { population: false }) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statCV(ds: Dataset, options?: VarianceOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "VarianceOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statCV } from 'faststats';\nconst boltDiameters = createRaw('m6_bolts_mm', [5.98, 6.01, 6.00, 5.99, 6.02]);\nreturn { cv: statCV(boltDiameters) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statIQR(ds: Dataset, options?: ComputeOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statIQR } from 'faststats';\nconst housePricesK = createRaw('suburb_prices', [310, 345, 360, 380, 410, 425, 490, 520]);\nreturn { iqr: statIQR(housePricesK) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statMAD(ds: Dataset, options?: MADOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "MADOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statMAD } from 'faststats';\nconst assay = createRaw('assay_ppm', [14.2, 14.5, 14.1, 14.4, 29.8, 14.3]);\nreturn { mad: statMAD(assay) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statRange(ds: Dataset, options?: ComputeOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statRange } from 'faststats';\nconst altitudesM = createRaw('trail_altitudes', [420, 680, 1150, 940, 1310]);\nreturn { elevationSpan: statRange(altitudesM) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statSEM(ds: Dataset, options?: VarianceOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "VarianceOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statSEM } from 'faststats';\nconst sampleHeights = createRaw('seedling_cm', [14.1, 14.8, 13.9, 15.2, 14.5, 14.7]);\nreturn { sem: statSEM(sampleHeights) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statSkewness(ds: Dataset, options?: VarianceOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "VarianceOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statSkewness } from 'faststats';\nconst waitTimes = createRaw('clinic_wait_min', [4, 6, 7, 8, 9, 12, 18, 34]);\nreturn { skewness: statSkewness(waitTimes) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statKurtosis(ds: Dataset, options?: VarianceOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "VarianceOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statKurtosis } from 'faststats';\nconst logReturns = createRaw('fx_returns_bps', [-18, -4, 1, 2, -1, 3, 21, 0, -2, 4]);\nreturn { excessKurtosis: statKurtosis(logReturns) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statQuantile(ds: Dataset, p: number, options?: ComputeOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "p",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statQuantile } from 'faststats';\nconst cpuLoad = createRaw('cpu_pct', [18, 22, 29, 35, 44, 52, 61, 74, 83, 95]);\nreturn { p90: statQuantile(cpuLoad, 0.9) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statN(ds: Dataset, options?: ComputeOptions): number",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createFreq, statN } from 'faststats';\nconst defectsPerShift = createFreq('shift_defects', [\n  { value: 0, freq: 44 },\n  { value: 1, freq: 11 },\n  { value: 2, freq: 5 },\n]);\nreturn { totalShifts: statN(defectsPerShift) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statSummary(ds: Dataset, options?: VarianceOptions): StatSummaryResult",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "VarianceOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "StatSummaryResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "StatSummaryResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"summary\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "n",
                    "min",
                    "q1",
                    "median",
                    "q3",
                    "max",
                    "mean",
                    "variance",
                    "stdDev",
                    "sem",
                    "iqr",
                    "range",
                    "skewness",
                    "kurtosis"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statSummary } from 'faststats';\nconst examGrades = createRaw('chem_final', [61, 68, 72, 75, 79, 82, 86, 91]);\nconst summary = statSummary(examGrades);\nreturn { q1: summary.q1, median: summary.median, q3: summary.q3, mean: summary.mean };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả StatSummaryResult."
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
              "importSource": "package",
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
                "signature": "statCorrelation(dsOrX: BivariateDataset | SeriesDataset | RawDataset | readonly number[], yOrOpts?: RawDataset | readonly number[] | CorrelationOptions, options?: CorrelationOptions): number",
                "parameters": [
                  {
                    "name": "dsOrX",
                    "type": "BivariateDataset | SeriesDataset | RawDataset | readonly number[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "yOrOpts",
                    "type": "RawDataset | readonly number[] | CorrelationOptions",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CorrelationOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createBivariate, statCorrelation } from 'faststats';\nconst tempVsIceCream = createBivariate('ice_cream_sales', [\n  { x: 22, y: 140 },\n  { x: 26, y: 210 },\n  { x: 30, y: 295 },\n  { x: 34, y: 360 },\n]);\nreturn { pearsonR: statCorrelation(tempVsIceCream, { method: 'pearson' }) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statCovariance(dsOrX: BivariateDataset | SeriesDataset | RawDataset | readonly number[], yOrOpts?: RawDataset | readonly number[] | VarianceOptions, options?: VarianceOptions): number",
                "parameters": [
                  {
                    "name": "dsOrX",
                    "type": "BivariateDataset | SeriesDataset | RawDataset | readonly number[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "yOrOpts",
                    "type": "RawDataset | readonly number[] | VarianceOptions",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "VarianceOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createBivariate, statCovariance } from 'faststats';\nconst portfolio = createBivariate('asset_ab_returns', [\n  { x: 0.04, y: 0.03 },\n  { x: -0.02, y: -0.01 },\n  { x: 0.06, y: 0.05 },\n  { x: 0.01, y: 0.02 },\n]);\nreturn { cov: statCovariance(portfolio) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statRegression(ds: BivariateDataset | SeriesDataset, options?: ComputeOptions): RegressionResult | RegressionResult | ExtendedRegressionResult",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "BivariateDataset | SeriesDataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "RegressionResult | RegressionResult | ExtendedRegressionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RegressionResult | RegressionResult | ExtendedRegressionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"regression\""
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
                  },
                  {
                    "name": "predict",
                    "type": "(x: number) => number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "intercept",
                    "rSquared",
                    "residuals"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createBivariate, statRegression } from 'faststats';\nconst calibration = createBivariate('thermistor_calib', [\n  { x: 10, y: 20.5 },\n  { x: 20, y: 40.2 },\n  { x: 30, y: 60.8 },\n  { x: 40, y: 80.1 },\n]);\nconst fit = statRegression(calibration);\nreturn { slope: fit.slope, rSquared: fit.rSquared, at25: fit.predict(25) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RegressionResult | RegressionResult | ExtendedRegressionResult."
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
              "importSource": "package",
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
                "signature": "statChiSquare(ds: ContingencyDataset, options?: ComputeOptions): ChiSquareResult",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "ContingencyDataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ChiSquareResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ChiSquareResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"chi-square\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "chiSquare",
                    "df",
                    "cramersV",
                    "pValue",
                    "expected",
                    "n"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createContingency, statChiSquare } from 'faststats';\nconst abTest = createContingency('checkout_ab', {\n  rowLabels: ['Control', 'VariantB'],\n  colLabels: ['Converted', 'Bounced'],\n  matrix: [[120, 380], [165, 335]],\n});\nconst test = statChiSquare(abTest);\nreturn { chiSquare: test.chiSquare, pValue: test.pValue, cramersV: test.cramersV };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ChiSquareResult."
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
              "importSource": "package",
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
                "signature": "statHypothesisTest(testKind: HypothesisTestKind, input: Readonly<Record<string, unknown>>, options?: HypothesisTestOptions): HypothesisTestOutput",
                "parameters": [
                  {
                    "name": "testKind",
                    "type": "HypothesisTestKind",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "Readonly<Record<string, unknown>>",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "HypothesisTestOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "HypothesisTestOutput"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HypothesisTestOutput",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"hypothesis-test\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "test",
                    "statistic",
                    "df",
                    "pValue",
                    "alpha",
                    "reject",
                    "confidenceInterval"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statHypothesisTest } from 'faststats';\nconst res = statHypothesisTest('t-test-1', { sample: [51.2, 49.8, 52.1, 50.5, 51.4], mu0: 50 }, { alpha: 0.05 });\nreturn { tStat: Number(res.statistic.toFixed(4)), pValue: Number(res.pValue.toFixed(4)), reject: res.reject };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HypothesisTestOutput."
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
              "importSource": "package",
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
                "signature": "statInference(mode: InferenceMode, input: Readonly<Record<string, unknown>>, options?: ComputeOptions): InferenceResult",
                "parameters": [
                  {
                    "name": "mode",
                    "type": "InferenceMode",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "Readonly<Record<string, unknown>>",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "InferenceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "InferenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"inference\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mode",
                    "value",
                    "params"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statInference } from 'faststats';\nconst post = statInference('bayes-conjugate', { family: 'beta-binomial', alpha: 2, beta: 2, successes: 7, trials: 10 });\nconst kl = statInference('kl', { p: [0.6, 0.4], q: [0.5, 0.5], base: 2 });\nreturn { posteriorMean: Number((post.value ?? 0).toFixed(4)), klBits: Number((kl.value ?? 0).toFixed(4)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InferenceResult."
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
              "importSource": "package",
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
                "signature": "statGrowth(ds: SeriesDataset | RawDataset, options?: ComputeOptions): GrowthResult",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "SeriesDataset | RawDataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "GrowthResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GrowthResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"growth\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "absoluteChanges",
                    "relativeRates",
                    "meanRate",
                    "cagr"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createSeries, statGrowth } from 'faststats';\nconst revenue = createSeries('annual_arr_k', [\n  { t: 2022, y: 100 },\n  { t: 2023, y: 125 },\n  { t: 2024, y: 150 },\n  { t: 2025, y: 195 },\n]);\nconst g = statGrowth(revenue);\nreturn { meanRate: g.meanRate, cagr: g.cagr };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GrowthResult."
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
              "importSource": "package",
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
                "signature": "statOutliers(ds: Dataset, options?: OutlierOptions): OutliersResult",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "OutlierOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "OutliersResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "OutliersResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"outliers\""
                  },
                  {
                    "name": "method",
                    "type": "\"iqr\" | \"zscore\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "method",
                    "lowerFence",
                    "upperFence",
                    "outliers",
                    "indices",
                    "inliers"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw, statOutliers } from 'faststats';\nconst powerDrawW = createRaw('rack_watts', [410, 418, 415, 422, 419, 980, 414]);\nconst res = statOutliers(powerDrawW, { method: 'iqr', k: 1.5 });\nreturn { outliers: res.outliers, upperFence: res.upperFence };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả OutliersResult."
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
              "importSource": "package",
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
                "signature": "statProb(rv: RVDataset, condition: ProbCondition, options?: ComputeOptions): number",
                "parameters": [
                  {
                    "name": "rv",
                    "type": "RVDataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "condition",
                    "type": "ProbCondition",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createDistribution, statProb } from 'faststats';\nconst arrivals = createDistribution('hourly_calls', 'poisson', { lambda: 3 });\nreturn { pBetween2And4: statProb(arrivals, { between: [2, 4] }) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statClassicalProb(sampleSpace: readonly (string | number)[] | RVDataset | number, event: ClassicalEventInput, options?: ComputeOptions): ClassicalProbResult",
                "parameters": [
                  {
                    "name": "sampleSpace",
                    "type": "readonly (string | number)[] | RVDataset | number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "event",
                    "type": "ClassicalEventInput",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ClassicalProbResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ClassicalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"classical-prob\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "omegaSize",
                    "eventSize",
                    "probability",
                    "exact",
                    "outcomes"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statClassicalProb } from 'faststats';\nconst dice = [1, 2, 3, 4, 5, 6];\nconst res = statClassicalProb(dice, { union: [[1, 2], (x) => Number(x) >= 5] });\nreturn { exact: res.exact, probability: res.probability, outcomes: res.outcomes };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ClassicalProbResult."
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
              "importSource": "package",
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
                "signature": "statEmpiricalProb(source: FreqDataset | CategoricalDataset | RawDataset | readonly (string | number | boolean)[] | EmpiricalSimulationInput, target: string | number | boolean | ((outcome: string | number | boolean) => boolean), options?: ComputeOptions): EmpiricalProbResult",
                "parameters": [
                  {
                    "name": "source",
                    "type": "FreqDataset | CategoricalDataset | RawDataset | readonly (string | number | boolean)[] | EmpiricalSimulationInput",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "target",
                    "type": "string | number | boolean | ((outcome: string | number | boolean) => boolean)",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "EmpiricalProbResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EmpiricalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"empirical-prob\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "trials",
                    "successes",
                    "probability",
                    "frequencies",
                    "relativeFrequencies"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statEmpiricalProb } from 'faststats';\nconst tosses = statEmpiricalProb({ simulate: { outcomes: ['Heads', 'Tails'], trials: 500, seed: 11 } }, 'Heads');\nreturn { trials: tosses.trials, successes: tosses.successes, empiricalP: tosses.probability };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả EmpiricalProbResult."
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
              "importSource": "package",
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
                "signature": "statConditionalProb(input: ConditionalProbInput, options?: ComputeOptions): ConditionalProbResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ConditionalProbInput",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ConditionalProbResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ConditionalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"conditional-prob\""
                  },
                  {
                    "name": "mode",
                    "type": "\"contingency\" | \"events\" | \"bayes\""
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
                    "type": "readonly { readonly label: string; readonly prior: number; readonly likelihood: number; readonly posterior: number; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mode",
                    "pA",
                    "pB",
                    "pAAndB",
                    "pAUnionB",
                    "pAGivenB",
                    "pBGivenA",
                    "isMutuallyExclusive",
                    "isIndependent",
                    "totalProbability",
                    "posteriors"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statConditionalProb } from 'faststats';\nconst bayes = statConditionalProb({\n  priors: [0.3, 0.7],\n  likelihoods: [0.85, 0.12],\n  labels: ['Factory_A', 'Factory_B'],\n});\nreturn { totalProb: Number((bayes.totalProbability ?? 0).toFixed(4)), posteriorA: Number((bayes.posteriors[0]?.posterior ?? 0).toFixed(4)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ConditionalProbResult."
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
              "importSource": "package",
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
                "signature": "statCombinatorics(op: CombinatoricsOp, nOrCounts: number | readonly number[], k?: number): CombinatoricsResult",
                "parameters": [
                  {
                    "name": "op",
                    "type": "CombinatoricsOp",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "nOrCounts",
                    "type": "number | readonly number[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "k",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "CombinatoricsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CombinatoricsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"combinatorics\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "op",
                    "value",
                    "exact"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statCombinatorics } from 'faststats';\nconst committees = statCombinatorics('comb', 12, 4);\nconst passwords = statCombinatorics('perm', 10, 3);\nreturn { committees: committees.value, passwords: passwords.value };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CombinatoricsResult."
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
              "importSource": "package",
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
                "signature": "statProbabilityTree(branches: readonly ProbTreeNode[], options?: ComputeOptions): ProbabilityTreeResult",
                "parameters": [
                  {
                    "name": "branches",
                    "type": "readonly ProbTreeNode[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ProbabilityTreeResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ProbabilityTreeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"probability-tree\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "leaves",
                    "totalProbability",
                    "marginalProbabilities"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statProbabilityTree } from 'faststats';\nconst tree = statProbabilityTree([\n  { label: 'Rain', p: 0.3, children: [{ label: 'Late', p: 0.6 }, { label: 'OnTime', p: 0.4 }] },\n  { label: 'Dry', p: 0.7, children: [{ label: 'Late', p: 0.1 }, { label: 'OnTime', p: 0.9 }] },\n]);\nreturn { totalProb: tree.totalProbability, probLate: Number((tree.marginalProbabilities.Late ?? 0).toFixed(4)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ProbabilityTreeResult."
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
              "importSource": "package",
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
                "signature": "statProbBound(input: ProbBoundInput, options?: ComputeOptions): ProbBoundResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ProbBoundInput",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ProbBoundResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ProbBoundResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"prob-bound\""
                  },
                  {
                    "name": "inequality",
                    "type": "\"markov\" | \"chebyshev\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "inequality",
                    "upperTailBound",
                    "lowerInsideBound"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statProbBound } from 'faststats';\nconst cheb = statProbBound({ inequality: 'chebyshev', stdDev: 4, epsilon: 10 });\nreturn { upperTailBound: cheb.upperTailBound, lowerInsideBound: cheb.lowerInsideBound };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ProbBoundResult."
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
              "importSource": "package",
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
                "signature": "statBinAt(ds: GroupedDataset, value: number, options?: ComputeOptions): BinMatch | null",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "GroupedDataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "BinMatch | null"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BinMatch | null",
                "fields": [],
                "runtime": {
                  "types": [
                    "null",
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "index",
                    "bin",
                    "relativeFreq"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGrouped, statBinAt } from 'faststats';\nconst deliveryTimes = createGrouped('delivery_min', [\n  { min: 10, max: 20, freq: 12 },\n  { min: 20, max: 30, freq: 28 },\n  { min: 30, max: 40, freq: 10 },\n]);\nconst match = statBinAt(deliveryTimes, 24);\nreturn { index: match?.index, relativeFreq: match?.relativeFreq };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả BinMatch | null."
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
              "importSource": "package",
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
                "signature": "createDistribution(id: Identifier, dist: DistributionKind, params: Readonly<Record<string, number>>, options?: DatasetOptions): RVDataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "dist",
                    "type": "DistributionKind",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "params",
                    "type": "Readonly<Record<string, number>>",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"rv\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "outcomes",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createDistribution, statExpected, statProb } from 'faststats';\nconst clicks = createDistribution('ad_clicks', 'binomial', { n: 8, p: 0.25 });\nreturn { expected: statExpected(clicks), pAtLeast2: statProb(clicks, { gte: 2 }) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RVDataset."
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
              "importSource": "package",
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
                "signature": "createRV(id: Identifier, outcomes: readonly RVOutcome[], options?: DatasetOptions): RVDataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "outcomes",
                    "type": "readonly RVOutcome[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"rv\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "outcomes",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRV, statExpected, statVariance } from 'faststats';\nconst payout = createRV('game_payout', [\n  { x: 0, p: 0.5 },\n  { x: 10, p: 0.35 },\n  { x: 50, p: 0.15 },\n]);\nreturn { expected: statExpected(payout), variance: statVariance(payout) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RVDataset."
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
              "importSource": "package",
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
                "signature": "convolveRV(id: Identifier, a: RVDataset, b: RVDataset, options?: DatasetOptions): RVDataset",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "a",
                    "type": "RVDataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "b",
                    "type": "RVDataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DatasetOptions",
                    "required": false,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"rv\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "outcomes",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { convolveRV, createRV, statExpected } from 'faststats';\nconst dieA = createRV('die_a', [\n  { x: 1, p: 1 / 6 }, { x: 2, p: 1 / 6 }, { x: 3, p: 1 / 6 },\n  { x: 4, p: 1 / 6 }, { x: 5, p: 1 / 6 }, { x: 6, p: 1 / 6 },\n]);\nconst dieB = createRV('die_b', [\n  { x: 1, p: 1 / 6 }, { x: 2, p: 1 / 6 }, { x: 3, p: 1 / 6 },\n  { x: 4, p: 1 / 6 }, { x: 5, p: 1 / 6 }, { x: 6, p: 1 / 6 },\n]);\nconst sumDice = convolveRV('two_dice_sum', dieA, dieB);\nreturn { outcomes: sumDice.outcomes.length, expectedSum: statExpected(sumDice) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RVDataset."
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
              "importSource": "package",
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
                "signature": "statContinuousDist(dist: ContinuousDistKind, params?: Readonly<Record<string, number>>, query?: ContinuousDistQuery, options?: ComputeOptions): ContinuousDistResult",
                "parameters": [
                  {
                    "name": "dist",
                    "type": "ContinuousDistKind",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "params",
                    "type": "Readonly<Record<string, number>>",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "query",
                    "type": "ContinuousDistQuery",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ContinuousDistResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ContinuousDistResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"continuous-dist\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "dist",
                    "params",
                    "mean",
                    "variance",
                    "stdDev",
                    "pdf",
                    "cdf",
                    "quantile",
                    "betweenProb"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statContinuousDist } from 'faststats';\nconst iq = statContinuousDist('normal', { mu: 100, sigma: 15 }, { cdf: 130, quantile: 0.95, between: [85, 115] });\nreturn { cdf130: Number((iq.cdf ?? 0).toFixed(4)), p95: Number((iq.quantile ?? 0).toFixed(2)), within1SD: Number((iq.betweenProb ?? 0).toFixed(4)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ContinuousDistResult."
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
              "importSource": "package",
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
                "signature": "statExpected(rv: RVDataset, fn?: (x: number) => number, options?: ComputeOptions): number",
                "parameters": [
                  {
                    "name": "rv",
                    "type": "RVDataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "fn",
                    "type": "(x: number) => number",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRV, statExpected } from 'faststats';\nconst insuranceClaim = createRV('claim_severity', [\n  { x: 0, p: 0.85 },\n  { x: 500, p: 0.10 },\n  { x: 2000, p: 0.05 },\n]);\nreturn { expectedClaim: statExpected(insuranceClaim) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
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
                "signature": "statJointRV(input: JointRVInput, options?: ComputeOptions): JointRVResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "JointRVInput",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "JointRVResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "JointRVResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"joint-rv\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "marginalX",
                    "marginalY",
                    "meanX",
                    "meanY",
                    "varX",
                    "varY",
                    "covariance",
                    "correlation",
                    "conditionalMeanYGivenX",
                    "conditionalMeanXGivenY"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statJointRV } from 'faststats';\nconst joint = statJointRV({\n  xs: [0, 1],\n  ys: [1, 2],\n  probs: [[0.3, 0.2], [0.1, 0.4]],\n});\nreturn { covariance: Number(joint.covariance.toFixed(4)), correlation: Number(joint.correlation.toFixed(4)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả JointRVResult."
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
              "importSource": "package",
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
                "signature": "statMarkovChain(transitionMatrix: readonly (readonly number[])[], options?: MarkovChainOptions): MarkovChainResult",
                "parameters": [
                  {
                    "name": "transitionMatrix",
                    "type": "readonly (readonly number[])[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "MarkovChainOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MarkovChainResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MarkovChainResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"markov-chain\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "stateCount",
                    "steps",
                    "transitionMatrixPower",
                    "distributionAfterSteps",
                    "stationaryDistribution",
                    "isIrreducible"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statMarkovChain } from 'faststats';\nconst weather = statMarkovChain([[0.8, 0.2], [0.3, 0.7]], { initial: [1, 0], steps: 3 });\nreturn { after3Steps: weather.distributionAfterSteps, stationary: weather.stationaryDistribution };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MarkovChainResult."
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
              "importSource": "package",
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
                "signature": "statMonteCarlo(input: MonteCarloInput, options?: ComputeOptions): MonteCarloResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "MonteCarloInput",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MonteCarloResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MonteCarloResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"monte-carlo\""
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
                    "type": "readonly { readonly n: number; readonly mean: number; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "trials",
                    "estimateMean",
                    "sampleVariance",
                    "sampleStdDev",
                    "standardError",
                    "absError",
                    "checkpoints"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statMonteCarlo } from 'faststats';\nconst piEst = statMonteCarlo({\n  fn: (rng) => (rng() ** 2 + rng() ** 2 <= 1 ? 4 : 0),\n  trials: 4000,\n  seed: 99,\n  trueMean: Math.PI,\n});\nreturn { estimatePi: Number(piEst.estimateMean.toFixed(4)), absError: Number((piEst.absError ?? 0).toFixed(4)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MonteCarloResult."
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
              "importSource": "package",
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
                "signature": "statStochastic(mode: StochasticMode, input: Readonly<Record<string, unknown>>, options?: ComputeOptions): StochasticResult",
                "parameters": [
                  {
                    "name": "mode",
                    "type": "StochasticMode",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "Readonly<Record<string, unknown>>",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ComputeOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "StochasticResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "StochasticResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"stochastic\""
                  },
                  {
                    "name": "mode",
                    "type": "StochasticMode"
                  },
                  {
                    "name": "poisson",
                    "type": "{ readonly lambda: number; readonly t: number; readonly meanEvents: number; readonly probExactK: number | null; readonly interArrivalMean: number; } | undefined",
                    "optional": true
                  },
                  {
                    "name": "randomWalk",
                    "type": "{ readonly trajectory: readonly number[]; readonly finalPosition: number; readonly stoppingTime: number | null; } | undefined",
                    "optional": true
                  },
                  {
                    "name": "timeSeries",
                    "type": "{ readonly acf: readonly number[]; readonly pacf: readonly number[]; readonly movingAverage: readonly (number | null)[]; } | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mode"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { statStochastic } from 'faststats';\nconst ts = statStochastic('time-series', { data: [10, 12, 15, 14, 18, 20], maxLag: 2, maWindow: 3 });\nreturn { acf: ts.timeSeries?.acf.map((v) => Number(v.toFixed(4))), pacf: ts.timeSeries?.pacf.map((v) => Number(v.toFixed(4))) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả StochasticResult."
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
              "importSource": "/ir",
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
                "signature": "axesLayer(viewport: Viewport, themeOrId?: string | ThemeSpec): Layer",
                "parameters": [
                  {
                    "name": "viewport",
                    "type": "Viewport",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "themeOrId",
                    "type": "string | ThemeSpec",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Layer"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Layer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"layer\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id",
                    "primitives"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { axesLayer, fitViewport } from 'faststats/ir';\nconst vp = fitViewport({ x: [0, 100], y: [0, 50] }, { width: 640, height: 360 });\nconst layer = axesLayer(vp, 'nordic-textbook');\nreturn { layerId: layer.id, primitiveCount: layer.primitives.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Layer."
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
              "importSource": "/ir",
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
                "signature": "legendLayer(items: readonly LegendItem[], viewport: Viewport, themeOrId?: string | ThemeSpec): Layer",
                "parameters": [
                  {
                    "name": "items",
                    "type": "readonly LegendItem[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "viewport",
                    "type": "Viewport",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "themeOrId",
                    "type": "string | ThemeSpec",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Layer"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Layer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"layer\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id",
                    "primitives"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { fitViewport, legendLayer } from 'faststats/ir';\nconst vp = fitViewport({ x: [0, 12], y: [0, 100] }, { width: 600, height: 360 });\nconst layer = legendLayer(\n  [\n    { label: 'Control Group', color: '#2563eb' },\n    { label: 'Treatment Group', color: '#ea580c', dash: [5, 3] },\n  ],\n  vp,\n  'ams-classic',\n);\nreturn { layerId: layer.id, primitives: layer.primitives.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Layer."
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
              "importSource": "/ir",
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
                "parameters": [
                  {
                    "name": "input",
                    "type": "BuildSceneInput",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "SceneOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "SceneIR"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneIR",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"scene-ir\""
                  },
                  {
                    "name": "schemaVersion",
                    "type": "1"
                  },
                  {
                    "name": "packageId",
                    "type": "\"faststats\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "schemaVersion",
                    "packageId",
                    "width",
                    "height",
                    "themeId",
                    "viewport",
                    "layers",
                    "title",
                    "metadata"
                  ]
                },
                "consumerHint": "Truyền SceneIR vào renderSvg()/renderCanvas() của cùng package."
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { SvgDriver } from 'faststats/svg';\n\nconst ds = createRaw([4, 7, 9, 11, 12, 15, 18, 21], { id: 'HistData' });\nconst vp = fitViewport({ x: [0, 25], y: [0, 5] });\nconst layer = chartLayer(ds, 'histogram', vp);\nconst scene = buildScene([layer], { bounds: vp.bounds });\nreturn { svg: new SvgDriver().renderToString(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG).",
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
                  "code": "import { createRaw } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nconst scores = createRaw([4, 7, 9, 11, 12], { id: 'IrCheck' });\nconst viewport = fitViewport({ x: [0, 15], y: [0, 5] });\nreturn buildScene([chartLayer(scores, 'histogram', viewport)], { bounds: viewport.bounds });",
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
              "importSource": "/ir",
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
                "signature": "createSceneBuilder(options?: SceneOptions): SceneBuilder",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SceneOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "SceneBuilder"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "setViewport",
                    "type": "(boundsOrPoints: Bounds | readonly Point2D[], options?: ViewportOptions | undefined) => SceneBuilder"
                  },
                  {
                    "name": "addLayer",
                    "type": "(layer: Layer) => SceneBuilder"
                  },
                  {
                    "name": "addLine",
                    "type": "(line: Omit<LinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(polyline: Omit<PolylinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(circle: Omit<CirclePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(rect: Omit<RectPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(text: Omit<TextPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addLegend",
                    "type": "(items: readonly LegendItem[]) => SceneBuilder"
                  },
                  {
                    "name": "build",
                    "type": "() => SceneIR"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createSceneBuilder } from 'faststats/ir';\nconst scene = createSceneBuilder({ title: 'Regression Residual Plot', width: 560, height: 340 })\n  .setViewport({ x: [0, 10], y: [-2, 2] })\n  .addLine({ id: 'zero_line', from: [0, 0], to: [10, 0], stroke: '#64748b', dash: [4, 4] })\n  .addCircle({ id: 'res_1', center: [3, 0.4], radiusPx: 5, fill: '#2563eb' })\n  .build();\nreturn { layers: scene.layers.length, width: scene.width };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SceneBuilder."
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
              "importSource": "/ir",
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
                "signature": "chartLayer(ds: Dataset, kind: ChartKind, viewport: Viewport, themeOrId?: string | ThemeSpec): Layer",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "kind",
                    "type": "ChartKind",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "viewport",
                    "type": "Viewport",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "themeOrId",
                    "type": "string | ThemeSpec",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Layer"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Layer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"layer\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id",
                    "primitives"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCategorical } from 'faststats';\nimport { chartLayer, fitViewport } from 'faststats/ir';\nconst browserShare = createCategorical('browser_share', [\n  { label: 'Chrome', count: 64 },\n  { label: 'Safari', count: 19 },\n  { label: 'Firefox', count: 11 },\n]);\nconst vp = fitViewport({ x: [0, 3], y: [0, 70] }, { width: 520, height: 320 });\nconst layer = chartLayer(browserShare, 'bar', vp, 'swiss-editorial');\nreturn { layerId: layer.id, primitives: layer.primitives.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Layer."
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
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Vẽ SceneIR lên Canvas 2D.",
              "definition": "Thuộc hợp đồng công khai (faststats/canvas) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/canvas",
                  "purpose": "Subpath export faststats/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "renderCanvas(scene: SceneIR, target: CanvasLike | Canvas2DContextLike, options?: CanvasRenderOptions): CanvasRenderSummary",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "target",
                    "type": "CanvasLike | Canvas2DContextLike",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CanvasRenderOptions",
                    "required": false,
                    "description": ""
                  }
                ],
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "width",
                    "height",
                    "drawCalls",
                    "layersRendered"
                  ]
                },
                "consumerHint": "Canvas 2D được vẽ lên target truyền vào; giá trị trả về là CanvasRenderSummary."
              },
              "exampleCode": "import { createSeries } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { renderCanvas } from 'faststats/canvas';\nconst pressure = createSeries('barometer_hpa', [{ t: 1, y: 1012 }, { t: 2, y: 1015 }, { t: 3, y: 1009 }]);\nconst viewport = fitViewport({ x: [0, 4], y: [1005, 1018] }, { width: 480, height: 300 });\nconst scene = buildScene([chartLayer(pressure, 'line', viewport)], { width: 480, height: 300, bounds: viewport.bounds });\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nreturn { summary: renderCanvas(scene, ctx, { themeId: 'nordic-textbook' }), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Dùng CanvasDriver vẽ SceneIR.",
              "definition": "Thuộc hợp đồng công khai (faststats/canvas) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/canvas",
                  "purpose": "Subpath export faststats/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "new CanvasDriver(defaultOptions?: CanvasRenderOptions)",
                "parameters": [
                  {
                    "name": "defaultOptions",
                    "type": "CanvasRenderOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "CanvasDriver"
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "CanvasDriver",
                "fields": [
                  {
                    "name": "render",
                    "type": "(scene: SceneIR, target: Canvas2DContextLike | CanvasLike, options?: CanvasRenderOptions | undefined) => CanvasRenderSummary"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Canvas 2D được vẽ lên target truyền vào; giá trị trả về là CanvasRenderSummary."
              },
              "exampleCode": "import { createSeries } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { CanvasDriver } from 'faststats/canvas';\nconst pressure = createSeries('barometer_hpa', [{ t: 1, y: 1012 }, { t: 2, y: 1015 }, { t: 3, y: 1009 }]);\nconst viewport = fitViewport({ x: [0, 4], y: [1005, 1018] }, { width: 480, height: 300 });\nconst scene = buildScene([chartLayer(pressure, 'line', viewport)], { width: 480, height: 300, bounds: viewport.bounds });\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst driver = new CanvasDriver({ scale: 2 });\nreturn { summary: driver.render(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/ir",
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
                "signature": "niceTicks(span: readonly [number, number], count?: number): TickSet",
                "parameters": [
                  {
                    "name": "span",
                    "type": "readonly [number, number]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "count",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "step",
                    "values"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { niceTicks } from 'faststats/ir';\nconst ticks = niceTicks([13, 87], 5);\nreturn { step: ticks.step, values: ticks.values };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TickSet."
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
              "importSource": "/ir",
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
                "signature": "fitViewport(boundsOrPoints: Bounds | readonly Point2D[], options?: ViewportOptions): Viewport",
                "parameters": [
                  {
                    "name": "boundsOrPoints",
                    "type": "Bounds | readonly Point2D[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ViewportOptions",
                    "required": false,
                    "description": ""
                  }
                ],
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "width",
                    "height",
                    "padding",
                    "bounds",
                    "grid",
                    "xTicks",
                    "yTicks"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { fitViewport } from 'faststats/ir';\nconst vp = fitViewport([[0, 12], [5, 28], [10, 44]], { width: 700, height: 420, padding: 48 });\nreturn { xTicks: vp.xTicks.values.length, yTicks: vp.yTicks.values.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Viewport."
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
              "importSource": "/ir",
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
                "signature": "toViewportPoint(viewport: Viewport, pt: Point2D): Point2D",
                "parameters": [
                  {
                    "name": "viewport",
                    "type": "Viewport",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "pt",
                    "type": "Point2D",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Point2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Point2D",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { fitViewport, toViewportPoint } from 'faststats/ir';\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 600, height: 400, padding: 40 });\nconst [px, py] = toViewportPoint(vp, [5, 50]);\nreturn { px, py };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Point2D."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Tìm primitive dưới con trỏ trên SceneIR.",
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
                "signature": "hitTestScene(scene: SceneIR, pixelPoint: Point2D, tolerance?: number): HitTestResult",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "pixelPoint",
                    "type": "Point2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "tolerance",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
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
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "primitiveKind",
                    "type": "\"text\" | \"line\" | \"polyline\" | \"circle\" | \"rect\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "hit",
                    "distance"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createSceneBuilder, fitViewport, toViewportPoint, hitTestScene } from 'faststats/ir';\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .setViewport({ x: [0, 4], y: [0, 4] })\n  .addCircle({ id: 'peak', center: [2, 2], radiusPx: 6 })\n  .build();\nconst { x, y, padding } = scene.viewport;\nconst viewport = fitViewport({ x, y }, { width: scene.width, height: scene.height, padding: padding[0] });\nreturn hitTestScene(scene, toViewportPoint(viewport, [2, 2]), 10);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HitTestResult."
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
              "importSource": "/ir",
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
                "signature": "getSceneLatexLabels(scene: SceneIR): readonly LatexLabel[]",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "readonly LatexLabel[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly LatexLabel[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createSceneBuilder, getSceneLatexLabels } from 'faststats/ir';\nconst scene = createSceneBuilder({ width: 500, height: 300 })\n  .setViewport({ x: [0, 10], y: [0, 10] })\n  .addText({ id: 'mu_lbl', at: [5, 8], text: 'mu = 5.0', latex: '\\\\mu = 5.0' })\n  .build();\nconst labels = getSceneLatexLabels(scene);\nreturn { labelCount: labels.length, latex: labels[0]?.latex };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly LatexLabel[]."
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
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Dựng SceneIR rồi xuất SVG bằng renderSvg.",
              "definition": "Thuộc hợp đồng công khai (faststats/svg) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/svg",
                  "purpose": "Subpath export faststats/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "renderSvg(scene: SceneIR, options?: SvgRenderOptions): string",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "SvgRenderOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "runtime": {
                  "types": [
                    "string"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Chuỗi <svg> hoàn chỉnh; nhúng trực tiếp hoặc ghi ra tệp."
              },
              "exampleCode": "import { createSeries } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { renderSvg } from 'faststats/svg';\nconst pressure = createSeries('barometer_hpa', [{ t: 1, y: 1012 }, { t: 2, y: 1015 }, { t: 3, y: 1009 }]);\nconst viewport = fitViewport({ x: [0, 4], y: [1005, 1018] }, { width: 480, height: 300 });\nconst scene = buildScene([chartLayer(pressure, 'line', viewport)], { width: 480, height: 300, bounds: viewport.bounds });\nreturn renderSvg(scene, { themeId: 'swiss-editorial' });",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Dùng SvgDriver với tùy chọn mặc định cho SceneIR.",
              "definition": "Thuộc hợp đồng công khai (faststats/svg) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/svg",
                  "purpose": "Subpath export faststats/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "new SvgDriver(defaultOptions?: SvgRenderOptions)",
                "parameters": [
                  {
                    "name": "defaultOptions",
                    "type": "SvgRenderOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "SvgDriver"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "SvgDriver",
                "fields": [
                  {
                    "name": "renderToString",
                    "type": "(scene: SceneIR, options?: SvgRenderOptions | undefined) => string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Chuỗi <svg> hoàn chỉnh; nhúng trực tiếp hoặc ghi ra tệp."
              },
              "exampleCode": "import { createSeries } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { SvgDriver } from 'faststats/svg';\nconst pressure = createSeries('barometer_hpa', [{ t: 1, y: 1012 }, { t: 2, y: 1015 }, { t: 3, y: 1009 }]);\nconst viewport = fitViewport({ x: [0, 4], y: [1005, 1018] }, { width: 480, height: 300 });\nconst scene = buildScene([chartLayer(pressure, 'line', viewport)], { width: 480, height: 300, bounds: viewport.bounds });\nconst driver = new SvgDriver({ background: '#ffffff' });\nreturn driver.renderToString(scene, { description: 'Kết xuất từ SvgDriver' });",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/serialization",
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
                "signature": "encodeJson(target: unknown): string",
                "parameters": [
                  {
                    "name": "target",
                    "type": "unknown",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "string",
                "typeName": "string",
                "fields": [],
                "runtime": {
                  "types": [
                    "string"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createFreq } from 'faststats';\nimport { encodeJson } from 'faststats/serialization';\nconst freq = createFreq('dice_rolls', [{ value: 1, freq: 4 }, { value: 6, freq: 7 }]);\nconst json = encodeJson(freq);\nreturn { length: json.length, hasId: json.includes('dice_rolls') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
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
                "signature": "decodeJson(json: string): Readonly<T>",
                "parameters": [
                  {
                    "name": "json",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<T>",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { encodeJson, decodeJson } from 'faststats/serialization';\nconst original = createRaw('wind_gusts', [24, 31, 28, 35]);\nconst decoded = decodeJson(encodeJson(original));\nreturn { id: decoded.id, count: decoded.values.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<T>."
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
              "importSource": "/serialization",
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
                "signature": "exportTable(records: readonly Record<string, string | number | boolean | null>[], options?: TableOptions): Table",
                "parameters": [
                  {
                    "name": "records",
                    "type": "readonly Record<string, string | number | boolean | null>[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "TableOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Table"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "Table",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"table\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "headers",
                    "rows"
                  ]
                },
                "consumerHint": "Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown."
              },
              "exampleCode": "import { exportTable } from 'faststats/serialization';\nconst table = exportTable(\n  [\n    { metric: 'Mean', value: 74.5 },\n    { metric: 'Median', value: 76.0 },\n  ],\n  { columns: ['metric', 'value'], headers: ['Statistic', 'Score'] },\n);\nreturn { kind: table.kind, rows: table.rows.length, headers: table.headers };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Table."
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
              "importSource": "/serialization",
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
                "signature": "exportDelimited(tableOrRecords: Table | readonly Record<string, string | number | boolean | null>[], options?: DelimitedOptions): string",
                "parameters": [
                  {
                    "name": "tableOrRecords",
                    "type": "Table | readonly Record<string, string | number | boolean | null>[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DelimitedOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "string",
                "typeName": "string",
                "fields": [],
                "runtime": {
                  "types": [
                    "string"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { exportDelimited } from 'faststats/serialization';\nconst csv = exportDelimited(\n  [\n    { city: 'Hanoi', meanTemp: 23.6, humidity: 78 },\n    { city: 'Danang', meanTemp: 25.8, humidity: 81 },\n  ],\n  { delimiter: ',', includeHeader: true },\n);\nreturn { lines: csv.trim().split('\\n').length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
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
                "signature": "exportForPlotEngine(ds: Dataset, kind: ChartKind, opts?: PlotEngineExportOptions): PlotEnginePayload",
                "parameters": [
                  {
                    "name": "ds",
                    "type": "Dataset",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "kind",
                    "type": "ChartKind",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "opts",
                    "type": "PlotEngineExportOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "PlotEnginePayload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PlotEnginePayload",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"plot-engine-export\""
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
                    "type": "\"raw\" | \"freq\" | \"grouped\" | \"categorical\" | \"bivariate\" | \"contingency\" | \"series\" | \"multi-series\" | \"rv\""
                  },
                  {
                    "name": "scene",
                    "type": "SceneIR"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "chartKind",
                    "datasetId",
                    "datasetKind",
                    "scene"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { exportForPlotEngine } from 'faststats/serialization';\nconst heights = createRaw('pine_heights_m', [12.1, 14.4, 15.8, 13.5, 16.2, 14.9]);\nconst payload = exportForPlotEngine(heights, 'histogram', { title: 'Pine Stand Heights' });\nreturn { kind: payload.kind, chartKind: payload.chartKind, layers: payload.scene.layers.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PlotEnginePayload."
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
              "importSource": "package",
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
                "signature": "formatNumber(value: number, options?: FormatNumberOptions): string",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "FormatNumberOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "string",
                "typeName": "string",
                "fields": [],
                "runtime": {
                  "types": [
                    "string"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { formatNumber } from 'faststats';\nconst formatted = formatNumber(3.1415926, { precision: 3, locale: 'en', trimTrailingZeros: true });\nreturn { formatted };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "package",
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
                "signature": "formatSymbolicSteps(operation: string, inputs: Readonly<Record<string, unknown>>, result: number | string): SymbolicStepsResult",
                "parameters": [
                  {
                    "name": "operation",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "inputs",
                    "type": "Readonly<Record<string, unknown>>",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "result",
                    "type": "number | string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "SymbolicStepsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SymbolicStepsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"symbolic-steps\""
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
                    "type": "string | number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "operation",
                    "steps",
                    "result"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { formatSymbolicSteps } from 'faststats';\nconst steps = formatSymbolicSteps('sample_mean', { sum: 245, n: 5 }, 49);\nreturn { kind: steps.kind, stepCount: steps.steps.length, result: steps.result };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SymbolicStepsResult."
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
              "importSource": "package",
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
                "signature": "const VERSION: \"2.0.0\"",
                "parameters": [],
                "returnType": "\"2.0.0\""
              },
              "outputContract": {
                "kind": "string",
                "typeName": "\"2.0.0\"",
                "fields": [],
                "runtime": {
                  "types": [
                    "string"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { VERSION, requireVersion } from 'faststats';\nconst major = Number(VERSION.split('.')[0]);\nrequireVersion(VERSION);\nreturn { version: VERSION, major };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2.0.0\"."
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
              "importSource": "package",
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
                "signature": "const VERSION_DATE: \"2026-12-05\"",
                "parameters": [],
                "returnType": "\"2026-12-05\""
              },
              "outputContract": {
                "kind": "string",
                "typeName": "\"2026-12-05\"",
                "fields": [],
                "runtime": {
                  "types": [
                    "string"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { VERSION_DATE } from 'faststats';\nconst [year, month, day] = VERSION_DATE.split('-').map(Number);\nreturn { versionDate: VERSION_DATE, year, month, day };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2026-12-05\"."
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
              "importSource": "package",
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
                "signature": "requireVersion(minVersion: string): void",
                "parameters": [
                  {
                    "name": "minVersion",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "void"
              },
              "outputContract": {
                "kind": "void",
                "typeName": "void",
                "fields": [],
                "runtime": {
                  "types": [
                    "undefined"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { requireVersion, VERSION } from 'faststats';\nrequireVersion('2.0.0');\nreturn { verifiedMin: '2.0.0', current: VERSION };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả void."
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
              "importSource": "package",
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
                "signature": "configureGlobal(options: GlobalSetupOptions): ContextSettings",
                "parameters": [
                  {
                    "name": "options",
                    "type": "GlobalSetupOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ContextSettings"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextSettings",
                "fields": [
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "locale",
                    "theme",
                    "tolerance"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'faststats';\nconst updated = configureGlobal({ locale: 'en', tolerance: 1e-9 });\nconst current = getGlobalSetup();\nreturn { locale: updated.locale, tolerance: current.tolerance };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ContextSettings."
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
              "importSource": "package",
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
                "signature": "getGlobalSetup(): ContextSettings",
                "parameters": [],
                "returnType": "ContextSettings"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ContextSettings",
                "fields": [
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "locale",
                    "theme",
                    "tolerance"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { getGlobalSetup } from 'faststats';\nconst setup = getGlobalSetup();\nreturn { locale: setup.locale, theme: setup.theme, tolerance: setup.tolerance };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ContextSettings."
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
              "importSource": "package",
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
                "signature": "new FastStatsContext(options?: ContextOptions)",
                "parameters": [
                  {
                    "name": "options",
                    "type": "ContextOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastStatsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastStatsContext",
                "fields": [
                  {
                    "name": "register",
                    "type": "(entity: T) => T"
                  },
                  {
                    "name": "set",
                    "type": "(id: string, entity: T) => T"
                  },
                  {
                    "name": "get",
                    "type": "(id: string) => T | undefined"
                  },
                  {
                    "name": "has",
                    "type": "(id: string) => boolean"
                  },
                  {
                    "name": "delete",
                    "type": "(id: string) => boolean"
                  },
                  {
                    "name": "list",
                    "type": "() => readonly string[]"
                  },
                  {
                    "name": "clear",
                    "type": "() => void"
                  },
                  {
                    "name": "clone",
                    "type": "() => FastStatsContext<T>"
                  },
                  {
                    "name": "configure",
                    "type": "(options: ContextOptions) => ContextSettings"
                  },
                  {
                    "name": "getSettings",
                    "type": "() => ContextSettings"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FastStatsContext, createRaw } from 'faststats';\nconst ctx = new FastStatsContext({ locale: 'en', theme: 'nordic-textbook' });\nconst ds = createRaw('soil_ph', [6.4, 6.8, 6.5, 7.1]);\nctx.register(ds);\nreturn { hasDs: ctx.has('soil_ph'), ids: ctx.list() };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastStatsContext."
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
              "importSource": "package",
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
                "signature": "createContext(options?: ContextOptions): FastStatsContext<T>",
                "parameters": [
                  {
                    "name": "options",
                    "type": "ContextOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastStatsContext<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastStatsContext<T>",
                "fields": [
                  {
                    "name": "register",
                    "type": "(entity: T) => T"
                  },
                  {
                    "name": "set",
                    "type": "(id: string, entity: T) => T"
                  },
                  {
                    "name": "get",
                    "type": "(id: string) => T | undefined"
                  },
                  {
                    "name": "has",
                    "type": "(id: string) => boolean"
                  },
                  {
                    "name": "delete",
                    "type": "(id: string) => boolean"
                  },
                  {
                    "name": "list",
                    "type": "() => readonly string[]"
                  },
                  {
                    "name": "clear",
                    "type": "() => void"
                  },
                  {
                    "name": "clone",
                    "type": "() => FastStatsContext<T>"
                  },
                  {
                    "name": "configure",
                    "type": "(options: ContextOptions) => ContextSettings"
                  },
                  {
                    "name": "getSettings",
                    "type": "() => ContextSettings"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createContext, createFreq } from 'faststats';\nconst labCtx = createContext({ theme: 'swiss-editorial', locale: 'en' });\nconst defects = createFreq('pcb_defects', [{ value: 0, freq: 85 }, { value: 1, freq: 12 }, { value: 2, freq: 3 }]);\nlabCtx.register(defects);\nreturn { stored: labCtx.get('pcb_defects')?.id, theme: labCtx.getSettings().theme };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastStatsContext<T>."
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
              "importSource": "package",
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
                "signature": "const defaultContext: FastStatsContext<BaseEntity<CoreEntityKind>>",
                "parameters": [],
                "returnType": "FastStatsContext<BaseEntity<CoreEntityKind>>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastStatsContext<BaseEntity<CoreEntityKind>>",
                "fields": [
                  {
                    "name": "register",
                    "type": "(entity: BaseEntity<CoreEntityKind>) => BaseEntity<CoreEntityKind>"
                  },
                  {
                    "name": "set",
                    "type": "(id: string, entity: BaseEntity<CoreEntityKind>) => BaseEntity<CoreEntityKind>"
                  },
                  {
                    "name": "get",
                    "type": "(id: string) => BaseEntity<CoreEntityKind> | undefined"
                  },
                  {
                    "name": "has",
                    "type": "(id: string) => boolean"
                  },
                  {
                    "name": "delete",
                    "type": "(id: string) => boolean"
                  },
                  {
                    "name": "list",
                    "type": "() => readonly string[]"
                  },
                  {
                    "name": "clear",
                    "type": "() => void"
                  },
                  {
                    "name": "clone",
                    "type": "() => FastStatsContext<BaseEntity<CoreEntityKind>>"
                  },
                  {
                    "name": "configure",
                    "type": "(options: ContextOptions) => ContextSettings"
                  },
                  {
                    "name": "getSettings",
                    "type": "() => ContextSettings"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { defaultContext, createRaw } from 'faststats';\nconst weights = createRaw('package_weights_g', [498, 502, 500, 499, 501]);\ndefaultContext.set('package_weights_g', weights);\nconst exists = defaultContext.has('package_weights_g');\ndefaultContext.delete('package_weights_g');\nreturn { registeredAndCleaned: exists && !defaultContext.has('package_weights_g') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastStatsContext<BaseEntity<CoreEntityKind>>."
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
              "importSource": "package",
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
                "signature": "const DEFAULT_META: Readonly<{ title: string; unit: string; source: string; locale: \"vi\" | \"en\"; precision: number; }>",
                "parameters": [],
                "returnType": "Readonly<{ title: string; unit: string; source: string; locale: \"vi\" | \"en\"; precision: number; }>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<{ title: string; unit: string; source: string; locale: \"vi\" | \"en\"; precision: number; }>",
                "fields": [
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "unit",
                    "type": "string"
                  },
                  {
                    "name": "source",
                    "type": "string"
                  },
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\""
                  },
                  {
                    "name": "precision",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "title",
                    "unit",
                    "source",
                    "locale",
                    "precision"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { DEFAULT_META, createRaw } from 'faststats';\nconst temps = createRaw('ambient_temps', [21.4, 22.1, 20.8, 23.0], {\n  meta: { ...DEFAULT_META, title: 'Lab Temperatures', unit: 'C' },\n});\nreturn { precision: DEFAULT_META.precision, title: temps.meta.title };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ title: string; unit: string; source: string; locale: \"vi\" | \"en\"; precision: number; }>."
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
              "importSource": "package",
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
                "signature": "const EPSILON: 1e-12",
                "parameters": [],
                "returnType": "1e-12"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "1e-12",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { EPSILON, createRaw, statMean } from 'faststats';\nconst readings = createRaw('scale_zero', [0.0000000000001, -0.0000000000001, 0]);\nconst mean = statMean(readings);\nreturn { isZeroWithinEps: Math.abs(mean) < EPSILON, epsilon: EPSILON };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả 1e-12."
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
              "importSource": "/themes",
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
                "signature": "relativeLuminance(hex: string): number",
                "parameters": [
                  {
                    "name": "hex",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { relativeLuminance } from 'faststats/themes';\nconst lumWhite = relativeLuminance('#ffffff');\nconst lumNavy = relativeLuminance('#1e3a8a');\nreturn { lumWhite, lumNavy };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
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
                "signature": "contrastRatio(fg: string, bg: string): number",
                "parameters": [
                  {
                    "name": "fg",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "bg",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "number",
                "typeName": "number",
                "fields": [],
                "runtime": {
                  "types": [
                    "number"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { contrastRatio } from 'faststats/themes';\nconst ratio = contrastRatio('#0f172a', '#ffffff');\nreturn { ratio, meetsWCAG_AA: ratio >= 4.5 };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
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
                "signature": "resolveContrastSafeColor(preferred: string, fallback: string, background: string, minRatio?: number): string",
                "parameters": [
                  {
                    "name": "preferred",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "fallback",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "background",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "minRatio",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "string",
                "typeName": "string",
                "fields": [],
                "runtime": {
                  "types": [
                    "string"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { resolveContrastSafeColor } from 'faststats/themes';\nconst safeInk = resolveContrastSafeColor('#cbd5e1', '#0f172a', '#ffffff', 4.5);\nreturn { safeInk };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/themes",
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
                "signature": "getTheme(id: string): ThemeSpec",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "id",
                    "meta",
                    "showBackground",
                    "slots"
                  ]
                },
                "consumerHint": "Đặc tả theme; dùng id trong RenderOptions.themeId hoặc toThemeCssVars()."
              },
              "exampleCode": "import { getTheme } from 'faststats/themes';\nconst theme = getTheme('blueprint-cad');\nreturn { id: theme.id, mode: theme.meta.mode, primary: theme.slots.primary };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
                "signature": "defineTheme(id: string, spec: ThemeSpec): ThemeSpec",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "spec",
                    "type": "ThemeSpec",
                    "required": true,
                    "description": ""
                  }
                ],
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "id",
                    "meta",
                    "showBackground",
                    "slots"
                  ]
                },
                "consumerHint": "Đặc tả theme; dùng id trong RenderOptions.themeId hoặc toThemeCssVars()."
              },
              "exampleCode": "import { defineTheme, getTheme } from 'faststats/themes';\nconst base = getTheme('nordic-textbook');\nconst custom = defineTheme('ocean-observatory', {\n  ...base,\n  id: 'ocean-observatory',\n  meta: { ...base.meta, name: 'Ocean Observatory' },\n});\nreturn { id: custom.id, name: custom.meta.name };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
                "signature": "resolveTheme(themeOrId?: string | ThemeSpec, overrides?: Partial<Omit<ThemeSpec, 'slots'>> & { readonly slots?: Partial<ThemeSpec['slots']>; }): ThemeSpec",
                "parameters": [
                  {
                    "name": "themeOrId",
                    "type": "string | ThemeSpec",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "overrides",
                    "type": "Partial<Omit<ThemeSpec, 'slots'>> & { readonly slots?: Partial<ThemeSpec['slots']>; }",
                    "required": false,
                    "description": ""
                  }
                ],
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "id",
                    "meta",
                    "showBackground",
                    "slots"
                  ]
                },
                "consumerHint": "Đặc tả theme; dùng id trong RenderOptions.themeId hoặc toThemeCssVars()."
              },
              "exampleCode": "import { resolveTheme } from 'faststats/themes';\nconst customized = resolveTheme('swiss-editorial', {\n  showBackground: false,\n  slots: { primary: '#0369a1' },\n});\nreturn { id: customized.id, primary: customized.slots.primary, showBg: customized.showBackground };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
                "signature": "withTheme(themeOrId: string | ThemeSpec, fn: (active: ThemeSpec) => T): T",
                "parameters": [
                  {
                    "name": "themeOrId",
                    "type": "string | ThemeSpec",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "fn",
                    "type": "(active: ThemeSpec) => T",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "T",
                "fields": [],
                "runtime": {
                  "types": [
                    "any"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { withTheme } from 'faststats/themes';\nconst paletteSize = withTheme('risograph-studio', (active) => active.slots.series.length);\nreturn { paletteSize };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "/themes",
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
                "signature": "toThemeCssVars(themeOrId?: string | ThemeSpec): Readonly<Record<string, string>>",
                "parameters": [
                  {
                    "name": "themeOrId",
                    "type": "string | ThemeSpec",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<Record<string, string>>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<Record<string, string>>",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { toThemeCssVars } from 'faststats/themes';\nconst vars = toThemeCssVars('exam-universal');\nreturn { varCount: Object.keys(vars).length, inkVar: vars['--fs-ink'] ?? Object.values(vars)[0] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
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
              "importSource": "/themes",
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
                "signature": "const THEME_IDS: readonly ThemeId[]",
                "parameters": [],
                "returnType": "readonly ThemeId[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly ThemeId[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { THEME_IDS } from 'faststats/themes';\nreturn { count: THEME_IDS.length, firstThree: THEME_IDS.slice(0, 3) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeId[]."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "theme",
                "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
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
                "signature": "const THEMES: Readonly<Record<ThemeId, ThemeSpec>>",
                "parameters": [],
                "returnType": "Readonly<Record<ThemeId, ThemeSpec>>"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "Readonly<Record<ThemeId, ThemeSpec>>",
                "fields": [
                  {
                    "name": "sgk-vietnam",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "nordic-textbook",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "ams-classic",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "swiss-editorial",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "architect-sketch",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "blueprint-cad",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "chalkboard-atelier",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "cinema-dark",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "obsidian-glass",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "risograph-studio",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "manuscript-parchment",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "exam-universal",
                    "type": "ThemeSpec"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "sgk-vietnam",
                    "nordic-textbook",
                    "ams-classic",
                    "swiss-editorial",
                    "architect-sketch",
                    "blueprint-cad",
                    "chalkboard-atelier",
                    "cinema-dark",
                    "obsidian-glass",
                    "risograph-studio",
                    "manuscript-parchment",
                    "exam-universal"
                  ]
                },
                "consumerHint": "Đặc tả theme; dùng id trong RenderOptions.themeId hoặc toThemeCssVars()."
              },
              "exampleCode": "import { THEMES } from 'faststats/themes';\nconst darkThemes = Object.values(THEMES).filter((t) => t.meta.mode === 'dark').map((t) => t.id);\nreturn { totalThemes: Object.keys(THEMES).length, darkThemes };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastStatsError(value: unknown): boolean",
                "parameters": [
                  {
                    "name": "value",
                    "type": "unknown",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "runtime": {
                  "types": [
                    "boolean"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị đúng/sai dùng trực tiếp trong điều kiện."
              },
              "exampleCode": "import { FastStatsError, FASTSTATS_ERROR_CODES, isFastStatsError } from 'faststats/errors';\nconst err = new FastStatsError(FASTSTATS_ERROR_CODES.NOT_FOUND, 'get', 'Dataset not found.');\nreturn { isFsErr: isFastStatsError(err), isPlainErr: isFastStatsError(new Error('plain')) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "stat",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastStatsErrorCode(value: unknown): boolean",
                "parameters": [
                  {
                    "name": "value",
                    "type": "unknown",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "runtime": {
                  "types": [
                    "boolean"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị đúng/sai dùng trực tiếp trong điều kiện."
              },
              "exampleCode": "import { isFastStatsErrorCode } from 'faststats/errors';\nreturn { valid: isFastStatsErrorCode('WRONG_KIND'), invalid: isFastStatsErrorCode('UNKNOWN_99') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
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
                "signature": "const FASTSTATS_ERROR_CODES: Readonly<Record<ErrorCode, ErrorCode>>",
                "parameters": [],
                "returnType": "Readonly<Record<ErrorCode, ErrorCode>>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<Record<ErrorCode, ErrorCode>>",
                "fields": [
                  {
                    "name": "INVALID_OPTION",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "INVALID_ID",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "MISSING_FIELD",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "NOT_FOUND",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "DUPLICATE_ID",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "WRONG_KIND",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "INVALID_INPUT",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "PARSE_ERROR",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "COMPUTATION_FAILED",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "LIMIT_EXCEEDED",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "ABORTED",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "IO_ERROR",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "INVALID_SCENE",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "SCHEMA_VERSION_UNSUPPORTED",
                    "type": "ErrorCode"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "INVALID_OPTION",
                    "INVALID_ID",
                    "MISSING_FIELD",
                    "NOT_FOUND",
                    "DUPLICATE_ID",
                    "WRONG_KIND",
                    "INVALID_INPUT",
                    "PARSE_ERROR",
                    "COMPUTATION_FAILED",
                    "LIMIT_EXCEEDED",
                    "ABORTED",
                    "IO_ERROR",
                    "INVALID_SCENE",
                    "SCHEMA_VERSION_UNSUPPORTED",
                    "PACKAGE_ID_MISMATCH",
                    "INVALID_CANVAS_TARGET",
                    "UNSUPPORTED_LAYER",
                    "RENDER_FAILED"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FASTSTATS_ERROR_CODES } from 'faststats/errors';\nconst codes = Object.keys(FASTSTATS_ERROR_CODES);\nreturn { count: codes.length, sampleCode: FASTSTATS_ERROR_CODES.INVALID_INPUT };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ErrorCode, ErrorCode>>."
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
              "importSource": "/errors",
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
                "signature": "new FastStatsError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
                "parameters": [
                  {
                    "name": "code",
                    "type": "ErrorCode",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "operation",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "message",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "details",
                    "type": "ErrorDetails",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastStatsError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastStatsError",
                "fields": [
                  {
                    "name": "code",
                    "type": "ErrorCode"
                  },
                  {
                    "name": "operation",
                    "type": "string"
                  },
                  {
                    "name": "details",
                    "type": "Readonly<Record<string, unknown>> | undefined"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "code",
                    "operation",
                    "details"
                  ]
                },
                "consumerHint": "Bắt lỗi theo trường code của package."
              },
              "exampleCode": "import { FastStatsError, FASTSTATS_ERROR_CODES } from 'faststats/errors';\nconst err = new FastStatsError(\n  FASTSTATS_ERROR_CODES.INVALID_OPTION,\n  'statQuantile',\n  'Quantile probability p must be in [0, 1].',\n  { received: 1.4 },\n);\nreturn { code: err.code, operation: err.operation };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastStatsError."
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
              "importSource": "package",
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
                "signature": "import type { CanvasRenderOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CanvasRenderOptions",
                "fields": [
                  {
                    "name": "clear",
                    "type": "boolean | undefined",
                    "optional": true
                  },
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CanvasRenderOptions } from 'faststats/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CanvasRenderSummary } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CanvasRenderSummary } from 'faststats/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CanvasLike } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CanvasLike",
                "fields": [
                  {
                    "name": "getContext",
                    "type": "(contextId: \"2d\") => Canvas2DContextLike | null"
                  },
                  {
                    "name": "setAttribute",
                    "type": "((name: string, value: string) => void) | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CanvasLike } from 'faststats/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Canvas2DContextLike } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "save",
                    "type": "() => void"
                  },
                  {
                    "name": "restore",
                    "type": "() => void"
                  },
                  {
                    "name": "setTransform",
                    "type": "(a: number, b: number, c: number, d: number, e: number, f: number) => void"
                  },
                  {
                    "name": "clearRect",
                    "type": "(x: number, y: number, w: number, h: number) => void"
                  },
                  {
                    "name": "beginPath",
                    "type": "() => void"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Canvas2DContextLike } from 'faststats/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RenderOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RenderOptions } from 'faststats/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { PackageId } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PackageId } from 'faststats/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneIR } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneIR",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"scene-ir\""
                  },
                  {
                    "name": "schemaVersion",
                    "type": "1"
                  },
                  {
                    "name": "packageId",
                    "type": "\"faststats\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneIR } from 'faststats/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneViewport } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneViewport } from 'faststats/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneLayer } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneLayer",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "kind",
                    "type": "\"layer\""
                  },
                  {
                    "name": "visible",
                    "type": "boolean"
                  },
                  {
                    "name": "primitives",
                    "type": "readonly ScenePrimitive[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneLayer } from 'faststats/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneLayerBase } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneLayerBase } from 'faststats/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneMetadataValue } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneMetadataValue } from 'faststats/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BuildSceneInput } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BuildSceneInput",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BuildSceneInput } from 'faststats/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneBuilder } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "setViewport",
                    "type": "(boundsOrPoints: Bounds | readonly Point2D[], options?: ViewportOptions | undefined) => SceneBuilder"
                  },
                  {
                    "name": "addLayer",
                    "type": "(layer: Layer) => SceneBuilder"
                  },
                  {
                    "name": "addLine",
                    "type": "(line: Omit<LinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(polyline: Omit<PolylinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(circle: Omit<CirclePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(rect: Omit<RectPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(text: Omit<TextPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addLegend",
                    "type": "(items: readonly LegendItem[]) => SceneBuilder"
                  },
                  {
                    "name": "build",
                    "type": "() => SceneIR"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilder } from 'faststats/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ChartKind } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ChartKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ChartKind } from 'faststats/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { PlotEngineExportOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PlotEngineExportOptions } from 'faststats/serialization';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { PlotEnginePayload } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PlotEnginePayload",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"plot-engine-export\""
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
                    "type": "\"raw\" | \"freq\" | \"grouped\" | \"categorical\" | \"bivariate\" | \"contingency\" | \"series\" | \"multi-series\" | \"rv\""
                  },
                  {
                    "name": "scene",
                    "type": "SceneIR"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PlotEnginePayload } from 'faststats/serialization';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SvgRenderOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SvgRenderOptions } from 'faststats/svg';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Identifier } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Identifier } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CoreEntityKind } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CoreEntityKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CoreEntityKind } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BaseEntity } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BaseEntity",
                "fields": [
                  {
                    "name": "kind",
                    "type": "K"
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BaseEntity } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Payload } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Payload",
                "fields": [
                  {
                    "name": "kind",
                    "type": "({ readonly kind: K; } & T)[\"kind\"]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Payload } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MathValue } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MathValue } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BigRat } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BigRat } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { AbortSignalLike } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AbortSignalLike",
                "fields": [
                  {
                    "name": "aborted",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AbortSignalLike } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ErrorCode } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorCode } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ErrorDetails } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorDetails",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorDetails } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GlobalSetupOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GlobalSetupOptions",
                "fields": [
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\" | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GlobalSetupOptions } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ContextOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ContextOptions",
                "fields": [
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\" | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContextOptions } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ContextSettings } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ContextSettings",
                "fields": [
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContextSettings } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ContextStore } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ContextStore",
                "fields": [
                  {
                    "name": "register",
                    "type": "(entity: T) => T"
                  },
                  {
                    "name": "set",
                    "type": "(id: string, entity: T) => T"
                  },
                  {
                    "name": "get",
                    "type": "(id: string) => T | undefined"
                  },
                  {
                    "name": "has",
                    "type": "(id: string) => boolean"
                  },
                  {
                    "name": "delete",
                    "type": "(id: string) => boolean"
                  },
                  {
                    "name": "list",
                    "type": "() => readonly string[]"
                  },
                  {
                    "name": "clear",
                    "type": "() => void"
                  },
                  {
                    "name": "clone",
                    "type": "() => ContextStore<T>"
                  },
                  {
                    "name": "configure",
                    "type": "(options: ContextOptions) => ContextSettings"
                  },
                  {
                    "name": "getSettings",
                    "type": "() => ContextSettings"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContextStore } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Stroke } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Stroke } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ThemeSlot } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeSlot",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeSlot } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ThemeMeta } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeMeta",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "mode",
                    "type": "\"light\" | \"dark\""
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
                    "type": "\"editorial\" | \"textbook\" | \"technical\" | \"presentation\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeMeta } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ThemeSlots } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeSlots } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ThemeSpec } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeSpec } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ThemeId } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeId } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Point2D } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Point2D } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Bounds } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Bounds } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TickSet } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TickSet } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ViewportOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ViewportOptions } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Viewport } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Viewport } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { LinePrimitive } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LinePrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"line\""
                  },
                  {
                    "name": "id",
                    "type": "string | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LinePrimitive } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { PolylinePrimitive } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PolylinePrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"polyline\""
                  },
                  {
                    "name": "id",
                    "type": "string | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolylinePrimitive } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CirclePrimitive } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CirclePrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"circle\""
                  },
                  {
                    "name": "id",
                    "type": "string | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CirclePrimitive } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RectPrimitive } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RectPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"rect\""
                  },
                  {
                    "name": "id",
                    "type": "string | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RectPrimitive } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TextPrimitive } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TextPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"text\""
                  },
                  {
                    "name": "id",
                    "type": "string | undefined",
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
                    "type": "\"start\" | \"middle\" | \"end\" | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TextPrimitive } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ScenePrimitive } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ScenePrimitive } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Layer } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Layer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"layer\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Layer } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { LegendItem } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LegendItem } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SceneOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneOptions } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { HitTestResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "primitiveKind",
                    "type": "\"text\" | \"line\" | \"polyline\" | \"circle\" | \"rect\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HitTestResult } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { LatexLabel } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LatexLabel",
                "fields": [
                  {
                    "name": "id",
                    "type": "string | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LatexLabel } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Table } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Table",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"table\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Table } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { TableOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TableOptions } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DelimitedOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DelimitedOptions } from 'faststats/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DatasetMeta } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"vi\" | \"en\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "precision",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DatasetMeta } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DatasetOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DatasetOptions",
                "fields": [
                  {
                    "name": "id",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "DatasetMeta | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DatasetOptions } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RawDataset } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RawDataset",
                "fields": [
                  {
                    "name": "values",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"raw\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RawDataset } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { FreqEntry } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FreqEntry } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { FreqDataset } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FreqDataset",
                "fields": [
                  {
                    "name": "entries",
                    "type": "readonly FreqEntry[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"freq\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FreqDataset } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GroupedBin } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GroupedBin } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GroupedDataset } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GroupedDataset",
                "fields": [
                  {
                    "name": "bins",
                    "type": "readonly GroupedBin[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"grouped\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GroupedDataset } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CategoryEntry } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CategoryEntry } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CategoricalDataset } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CategoricalDataset",
                "fields": [
                  {
                    "name": "categories",
                    "type": "readonly CategoryEntry[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"categorical\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CategoricalDataset } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BivariatePoint } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BivariatePoint } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BivariateDataset } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BivariateDataset",
                "fields": [
                  {
                    "name": "points",
                    "type": "readonly BivariatePoint[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"bivariate\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BivariateDataset } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ContingencyInput } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContingencyInput } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ContingencyDataset } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"contingency\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContingencyDataset } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SeriesPoint } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SeriesPoint } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SeriesDataset } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SeriesDataset",
                "fields": [
                  {
                    "name": "points",
                    "type": "readonly SeriesPoint[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"series\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SeriesDataset } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { NamedSeries } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { NamedSeries } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MultiSeriesDataset } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MultiSeriesDataset",
                "fields": [
                  {
                    "name": "series",
                    "type": "readonly NamedSeries[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"multi-series\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MultiSeriesDataset } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RVOutcome } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RVOutcome } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RVDataset } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"rv\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RVDataset } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { Dataset } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Dataset",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Dataset } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DistributionKind } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DistributionKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DistributionKind } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { FormatNumberOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"vi\" | \"en\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FormatNumberOptions } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ComputeOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ComputeOptions",
                "fields": [
                  {
                    "name": "signal",
                    "type": "AbortSignalLike | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ComputeOptions } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { VarianceOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "VarianceOptions",
                "fields": [
                  {
                    "name": "population",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "signal",
                    "type": "AbortSignalLike | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { VarianceOptions } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MADOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MADOptions",
                "fields": [
                  {
                    "name": "scale",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "signal",
                    "type": "AbortSignalLike | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MADOptions } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { OutlierOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OutlierOptions",
                "fields": [
                  {
                    "name": "method",
                    "type": "\"iqr\" | \"zscore\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "k",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "signal",
                    "type": "AbortSignalLike | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { OutlierOptions } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CorrelationOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CorrelationOptions",
                "fields": [
                  {
                    "name": "method",
                    "type": "\"pearson\" | \"spearman\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "signal",
                    "type": "AbortSignalLike | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CorrelationOptions } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { StatSummaryResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "StatSummaryResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"summary\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { StatSummaryResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { BinMatch } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BinMatch",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"bin-match\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BinMatch } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SymbolicStepsResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SymbolicStepsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"symbolic-steps\""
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
                    "type": "string | number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SymbolicStepsResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { OutliersResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OutliersResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"outliers\""
                  },
                  {
                    "name": "method",
                    "type": "\"iqr\" | \"zscore\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { OutliersResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RegressionResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RegressionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"regression\""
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
                  },
                  {
                    "name": "predict",
                    "type": "(x: number) => number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RegressionResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ChiSquareResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ChiSquareResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"chi-square\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ChiSquareResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ProbCondition } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ProbCondition",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ProbCondition } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ClassicalEventInput } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ClassicalEventInput",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ClassicalEventInput } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ClassicalProbResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ClassicalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"classical-prob\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ClassicalProbResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CombinatoricsOp } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CombinatoricsOp",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CombinatoricsOp } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CombinatoricsResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CombinatoricsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"combinatorics\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CombinatoricsResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ConditionalProbInput } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ConditionalProbInput",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ConditionalProbInput } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ConditionalProbResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ConditionalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"conditional-prob\""
                  },
                  {
                    "name": "mode",
                    "type": "\"contingency\" | \"events\" | \"bayes\""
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
                    "type": "readonly { readonly label: string; readonly prior: number; readonly likelihood: number; readonly posterior: number; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ConditionalProbResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ContinuousDistKind } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ContinuousDistKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContinuousDistKind } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ContinuousDistQuery } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContinuousDistQuery } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ContinuousDistResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ContinuousDistResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"continuous-dist\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContinuousDistResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { EmpiricalSimulationInput } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EmpiricalSimulationInput",
                "fields": [
                  {
                    "name": "simulate",
                    "type": "{ readonly outcomes: readonly (string | number)[]; readonly weights?: readonly number[] | undefined; readonly trials: number; readonly seed?: number | undefined; }"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EmpiricalSimulationInput } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { EmpiricalProbResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EmpiricalProbResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"empirical-prob\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EmpiricalProbResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { GrowthResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GrowthResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"growth\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GrowthResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { HypothesisTestKind } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HypothesisTestKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HypothesisTestKind } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { HypothesisTestOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HypothesisTestOptions",
                "fields": [
                  {
                    "name": "alpha",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "signal",
                    "type": "AbortSignalLike | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HypothesisTestOptions } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { InferenceMode } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "InferenceMode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { InferenceMode } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { InferenceResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "InferenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"inference\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { InferenceResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { JointRVInput } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { JointRVInput } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { JointRVResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "JointRVResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"joint-rv\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { JointRVResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MarkovChainOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "signal",
                    "type": "AbortSignalLike | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MarkovChainOptions } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MarkovChainResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MarkovChainResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"markov-chain\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MarkovChainResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MonteCarloInput } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MonteCarloInput } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { MonteCarloResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MonteCarloResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"monte-carlo\""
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
                    "type": "readonly { readonly n: number; readonly mean: number; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MonteCarloResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ProbBoundInput } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ProbBoundInput",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ProbBoundInput } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ProbBoundResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ProbBoundResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"prob-bound\""
                  },
                  {
                    "name": "inequality",
                    "type": "\"markov\" | \"chebyshev\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ProbBoundResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ProbTreeNode } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ProbTreeNode } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ProbTreePath } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ProbTreePath } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ProbabilityTreeResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ProbabilityTreeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"probability-tree\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ProbabilityTreeResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { RegressionOptions } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RegressionOptions",
                "fields": [
                  {
                    "name": "type",
                    "type": "\"linear\" | \"polynomial\" | \"multiple\" | \"logistic\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "degree",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "signal",
                    "type": "AbortSignalLike | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RegressionOptions } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { StochasticMode } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "StochasticMode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { StochasticMode } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { StochasticResult } from 'faststats';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "StochasticResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"stochastic\""
                  },
                  {
                    "name": "mode",
                    "type": "StochasticMode"
                  },
                  {
                    "name": "poisson",
                    "type": "{ readonly lambda: number; readonly t: number; readonly meanEvents: number; readonly probExactK: number | null; readonly interArrivalMean: number; } | undefined",
                    "optional": true
                  },
                  {
                    "name": "randomWalk",
                    "type": "{ readonly trajectory: readonly number[]; readonly finalPosition: number; readonly stoppingTime: number | null; } | undefined",
                    "optional": true
                  },
                  {
                    "name": "timeSeries",
                    "type": "{ readonly acf: readonly number[]; readonly pacf: readonly number[]; readonly movingAverage: readonly (number | null)[]; } | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { StochasticResult } from 'faststats';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
