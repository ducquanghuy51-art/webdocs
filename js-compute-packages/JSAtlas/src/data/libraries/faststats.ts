import type { JsLibrary } from '../../types/atlas';

export const faststatsLibrary: JsLibrary = {
  "id": "faststats",
  "name": "FastStats",
  "packageName": "faststats",
  "version": "2.0.0",
  "description": "Engine tính toán thống kê xác định với SceneIR, driver SVG/Canvas, bộ theme WCAG và xuất dữ liệu biểu đồ.",
  "majorGroups": [
    {
      "id": "faststats-pillar-config",
      "scope": "public",
      "name": "1. Cấu hình, Phiên bản & Ngữ cảnh",
      "description": "Khởi tạo workspace/context/registry, phiên bản và cấu hình toàn cục.",
      "groups": [
        {
          "id": "faststats-config-context",
          "name": "1. Cấu hình, Phiên bản & Ngữ cảnh",
          "description": "Khởi tạo workspace/context/registry, phiên bản, cấu hình và metadata.",
          "items": [
            {
              "id": "faststats-configureglobal",
              "groupId": "faststats-config-context",
              "name": "configureGlobal",
              "title": "configureGlobal (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { configureGlobal } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'faststats';\nconst updated = configureGlobal({ locale: 'en', tolerance: 1e-9 });\nconst current = getGlobalSetup();\nreturn { locale: updated.locale, tolerance: current.tolerance };"
            },
            {
              "id": "faststats-createcontext",
              "groupId": "faststats-config-context",
              "name": "createContext",
              "title": "createContext (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContext } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createContext, createFreq } from 'faststats';\nconst labCtx = createContext({ theme: 'swiss-editorial', locale: 'en' });\nconst defects = createFreq('pcb_defects', [{ value: 0, freq: 85 }, { value: 1, freq: 12 }, { value: 2, freq: 3 }]);\nlabCtx.register(defects);\nreturn { stored: labCtx.get('pcb_defects')?.id, theme: labCtx.getSettings().theme };"
            },
            {
              "id": "faststats-default-meta",
              "groupId": "faststats-config-context",
              "name": "DEFAULT_META",
              "title": "DEFAULT_META (faststats)",
              "kind": "const",
              "subpath": "faststats",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DEFAULT_META } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { DEFAULT_META, createRaw } from 'faststats';\nconst temps = createRaw('ambient_temps', [21.4, 22.1, 20.8, 23.0], {\n  meta: { ...DEFAULT_META, title: 'Lab Temperatures', unit: 'C' },\n});\nreturn { precision: DEFAULT_META.precision, title: temps.meta.title };"
            },
            {
              "id": "faststats-defaultcontext",
              "groupId": "faststats-config-context",
              "name": "defaultContext",
              "title": "defaultContext (faststats)",
              "kind": "const",
              "subpath": "faststats",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defaultContext } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { defaultContext, createRaw } from 'faststats';\nconst weights = createRaw('package_weights_g', [498, 502, 500, 499, 501]);\ndefaultContext.set('package_weights_g', weights);\nconst exists = defaultContext.has('package_weights_g');\ndefaultContext.delete('package_weights_g');\nreturn { registeredAndCleaned: exists && !defaultContext.has('package_weights_g') };"
            },
            {
              "id": "faststats-epsilon",
              "groupId": "faststats-config-context",
              "name": "EPSILON",
              "title": "EPSILON (faststats)",
              "kind": "const",
              "subpath": "faststats",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EPSILON } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { EPSILON, createRaw, statMean } from 'faststats';\nconst readings = createRaw('scale_zero', [0.0000000000001, -0.0000000000001, 0]);\nconst mean = statMean(readings);\nreturn { isZeroWithinEps: Math.abs(mean) < EPSILON, epsilon: EPSILON };"
            },
            {
              "id": "faststats-getglobalsetup",
              "groupId": "faststats-config-context",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getGlobalSetup } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { getGlobalSetup } from 'faststats';\nconst setup = getGlobalSetup();\nreturn { locale: setup.locale, theme: setup.theme, tolerance: setup.tolerance };"
            },
            {
              "id": "faststats-requireversion",
              "groupId": "faststats-config-context",
              "name": "requireVersion",
              "title": "requireVersion (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { requireVersion } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { requireVersion, VERSION } from 'faststats';\nrequireVersion('2.0.0');\nreturn { verifiedMin: '2.0.0', current: VERSION };"
            },
            {
              "id": "faststats-version",
              "groupId": "faststats-config-context",
              "name": "VERSION",
              "title": "VERSION (faststats)",
              "kind": "const",
              "subpath": "faststats",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { VERSION, requireVersion } from 'faststats';\nconst major = Number(VERSION.split('.')[0]);\nrequireVersion(VERSION);\nreturn { version: VERSION, major };"
            },
            {
              "id": "faststats-version-date",
              "groupId": "faststats-config-context",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (faststats)",
              "kind": "const",
              "subpath": "faststats",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION_DATE } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { VERSION_DATE } from 'faststats';\nconst [year, month, day] = VERSION_DATE.split('-').map(Number);\nreturn { versionDate: VERSION_DATE, year, month, day };"
            }
          ]
        }
      ]
    },
    {
      "id": "faststats-pillar-data",
      "scope": "public",
      "name": "2. Khởi tạo & Biến đổi Dữ liệu",
      "description": "Tạo thực thể, phân phối đặc biệt, biến đổi, lọc và quản lý trạng thái.",
      "groups": [
        {
          "id": "faststats-data-create",
          "name": "2a. Khởi tạo Đối tượng & Dữ liệu",
          "description": "Tạo thực thể hình học, hàm số, đồ thị và tập dữ liệu gốc.",
          "items": [
            {
              "id": "faststats-createbivariate",
              "groupId": "faststats-data-create",
              "name": "createBivariate",
              "title": "createBivariate (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createBivariate } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createBivariate, statCorrelation } from 'faststats';\nconst studyHoursVsScore = createBivariate('study_scores', [\n  { x: 2, y: 58 }, { x: 4, y: 69 }, { x: 6, y: 78 }, { x: 8, y: 91 },\n]);\nreturn { count: studyHoursVsScore.points.length, r: statCorrelation(studyHoursVsScore) };"
            },
            {
              "id": "faststats-createcategorical",
              "groupId": "faststats-data-create",
              "name": "createCategorical",
              "title": "createCategorical (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createCategorical } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createCategorical, statN } from 'faststats';\nconst transportMode = createCategorical('commute_modes', [\n  { label: 'Bus', count: 42 },\n  { label: 'Train', count: 65 },\n  { label: 'Bike', count: 23 },\n]);\nreturn { total: statN(transportMode), categories: transportMode.categories.length };"
            },
            {
              "id": "faststats-createcontingency",
              "groupId": "faststats-data-create",
              "name": "createContingency",
              "title": "createContingency (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContingency } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createContingency, statChiSquare } from 'faststats';\nconst survey = createContingency(\n  'shift_quality',\n  ['Day', 'Night'],\n  ['Pass', 'Rework'],\n  [[110, 10], [88, 22]],\n);\nconst res = statChiSquare(survey);\nreturn { n: res.n, chiSquare: res.chiSquare };"
            },
            {
              "id": "faststats-createdataset",
              "groupId": "faststats-data-create",
              "name": "createDataset",
              "title": "createDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createDataset } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createDataset, statMean } from 'faststats';\nconst latency = createDataset('raw', 'api_latency_ms', [18, 24, 19, 31, 22]);\nreturn { kind: latency.kind, meanMs: statMean(latency) };"
            },
            {
              "id": "faststats-createdistribution",
              "groupId": "faststats-data-create",
              "name": "createDistribution",
              "title": "createDistribution (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createDistribution } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createDistribution, statExpected, statProb } from 'faststats';\nconst clicks = createDistribution('ad_clicks', 'binomial', { n: 8, p: 0.25 });\nreturn { expected: statExpected(clicks), pAtLeast2: statProb(clicks, { gte: 2 }) };"
            },
            {
              "id": "faststats-createemptydataset",
              "groupId": "faststats-data-create",
              "name": "createEmptyDataset",
              "title": "createEmptyDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createEmptyDataset } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createEmptyDataset, isValidDataset } from 'faststats';\nconst emptySeries = createEmptyDataset('sensor_buffer', 'series');\nreturn { kind: emptySeries.kind, valid: isValidDataset(emptySeries) };"
            },
            {
              "id": "faststats-createfreq",
              "groupId": "faststats-data-create",
              "name": "createFreq",
              "title": "createFreq (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createFreq } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createFreq, statMean, statN } from 'faststats';\nconst householdSize = createFreq('household_size', [\n  { value: 1, freq: 18 },\n  { value: 2, freq: 34 },\n  { value: 3, freq: 27 },\n  { value: 4, freq: 15 },\n]);\nreturn { n: statN(householdSize), mean: statMean(householdSize) };"
            },
            {
              "id": "faststats-creategrouped",
              "groupId": "faststats-data-create",
              "name": "createGrouped",
              "title": "createGrouped (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGrouped } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createGrouped, statMean, statN } from 'faststats';\nconst commuteMins = createGrouped('commute_bins', [\n  { min: 0, max: 15, freq: 14 },\n  { min: 15, max: 30, freq: 38 },\n  { min: 30, max: 45, freq: 22 },\n  { min: 45, max: 60, freq: 6 },\n]);\nreturn { n: statN(commuteMins), approxMean: statMean(commuteMins) };"
            },
            {
              "id": "faststats-createmultiseries",
              "groupId": "faststats-data-create",
              "name": "createMultiSeries",
              "title": "createMultiSeries (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createMultiSeries } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createMultiSeries, extractSlice, statMean } from 'faststats';\nconst temps = createMultiSeries('city_temps', [\n  { name: 'Hanoi', points: [{ t: 1, y: 19 }, { t: 2, y: 21 }, { t: 3, y: 24 }] },\n  { name: 'Saigon', points: [{ t: 1, y: 27 }, { t: 2, y: 28 }, { t: 3, y: 30 }] },\n]);\nconst hanoi = extractSlice(temps, 'Hanoi');\nreturn { seriesCount: temps.series.length, hanoiMean: statMean(hanoi) };"
            },
            {
              "id": "faststats-createraw",
              "groupId": "faststats-data-create",
              "name": "createRaw",
              "title": "Khởi tạo tập dữ liệu thô (RawDataset)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Tạo RawDataset bất biến từ mảng số liệu để tính thống kê mô tả.",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createRaw(values: readonly number[], options?: DatasetOptions): RawDataset",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, statStdDev } from 'faststats';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30], { id: 'Scores' });\nreturn {\n  mean: statMean(ds),\n  median: statMedian(ds),\n  stdDev: Number(statStdDev(ds).toFixed(4)),\n};"
            },
            {
              "id": "faststats-createseries",
              "groupId": "faststats-data-create",
              "name": "createSeries",
              "title": "createSeries (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSeries } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createSeries, statGrowth } from 'faststats';\nconst activeUsers = createSeries('dau_q1', [\n  { t: 1, y: 1200 },\n  { t: 2, y: 1380 },\n  { t: 3, y: 1587 },\n  { t: 4, y: 1825 },\n]);\nconst growth = statGrowth(activeUsers);\nreturn { points: activeUsers.points.length, cagr: growth.cagr };"
            }
          ]
        },
        {
          "id": "faststats-data-special",
          "name": "2b. Dựng Hình Đặc biệt & Phân phối",
          "description": "Đối tượng dẫn xuất chuyên sâu: điểm đặc biệt tam giác, phép biến hình, phân phối xác suất.",
          "items": [
            {
              "id": "faststats-createrv",
              "groupId": "faststats-data-special",
              "name": "createRV",
              "title": "createRV (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRV } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRV, statExpected, statVariance } from 'faststats';\nconst payout = createRV('game_payout', [\n  { x: 0, p: 0.5 },\n  { x: 10, p: 0.35 },\n  { x: 50, p: 0.15 },\n]);\nreturn { expected: statExpected(payout), variance: statVariance(payout) };"
            }
          ]
        },
        {
          "id": "faststats-data-transform",
          "name": "2c. Biến đổi, Lọc & Trạng thái",
          "description": "Biến đổi, lọc, chuẩn hóa dữ liệu, quản lý metadata và trạng thái Context.",
          "items": [
            {
              "id": "faststats-convolverv",
              "groupId": "faststats-data-transform",
              "name": "convolveRV",
              "title": "convolveRV (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convolveRV } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { convolveRV, createRV, statExpected } from 'faststats';\nconst dieA = createRV('die_a', [\n  { x: 1, p: 1 / 6 }, { x: 2, p: 1 / 6 }, { x: 3, p: 1 / 6 },\n  { x: 4, p: 1 / 6 }, { x: 5, p: 1 / 6 }, { x: 6, p: 1 / 6 },\n]);\nconst dieB = createRV('die_b', [\n  { x: 1, p: 1 / 6 }, { x: 2, p: 1 / 6 }, { x: 3, p: 1 / 6 },\n  { x: 4, p: 1 / 6 }, { x: 5, p: 1 / 6 }, { x: 6, p: 1 / 6 },\n]);\nconst sumDice = convolveRV('two_dice_sum', dieA, dieB);\nreturn { outcomes: sumDice.outcomes.length, expectedSum: statExpected(sumDice) };"
            },
            {
              "id": "faststats-expandtoraw",
              "groupId": "faststats-data-transform",
              "name": "expandToRaw",
              "title": "expandToRaw (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { expandToRaw } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createFreq, expandToRaw, statMedian } from 'faststats';\nconst ratings = createFreq('app_stars', [\n  { value: 3, freq: 2 },\n  { value: 4, freq: 5 },\n  { value: 5, freq: 8 },\n]);\nconst expanded = expandToRaw(ratings);\nreturn { rawLength: expanded.values.length, median: statMedian(expanded) };"
            },
            {
              "id": "faststats-filterdataset",
              "groupId": "faststats-data-transform",
              "name": "filterDataset",
              "title": "filterDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { filterDataset } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, filterDataset, statMean } from 'faststats';\nconst voltages = createRaw('sensor_mv', [3290, 3310, 120, 3305, 3295]);\nconst valid = filterDataset(voltages, (v) => v > 1000);\nreturn { kept: valid.values.length, cleanMean: statMean(valid) };"
            },
            {
              "id": "faststats-getmeta",
              "groupId": "faststats-data-transform",
              "name": "getMeta",
              "title": "getMeta (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getMeta } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, getMeta } from 'faststats';\nconst rainfall = createRaw('monsoon_mm', [12.4, 45.2, 31.0], {\n  meta: { title: 'Monsoon Rainfall', unit: 'mm', source: 'Station A' },\n});\nreturn { title: getMeta(rainfall, 'title'), unit: getMeta(rainfall, 'unit') };"
            },
            {
              "id": "faststats-mergedatasets",
              "groupId": "faststats-data-transform",
              "name": "mergeDatasets",
              "title": "mergeDatasets (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { mergeDatasets } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, mergeDatasets, statN } from 'faststats';\nconst morning = createRaw('morning_orders', [14, 18, 21]);\nconst afternoon = createRaw('afternoon_orders', [25, 19, 22]);\nconst fullDay = mergeDatasets('full_day_orders', morning, afternoon);\nreturn { mergedId: fullDay.id, totalObs: statN(fullDay) };"
            },
            {
              "id": "faststats-rebindataset",
              "groupId": "faststats-data-transform",
              "name": "rebinDataset",
              "title": "rebinDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { rebinDataset } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, rebinDataset } from 'faststats';\nconst examScores = createRaw('physics_midterm', [48, 55, 62, 67, 71, 74, 79, 83, 88, 94]);\nconst binned = rebinDataset(examScores, 5);\nreturn { kind: binned.kind, binCount: binned.bins.length };"
            },
            {
              "id": "faststats-setmeta",
              "groupId": "faststats-data-transform",
              "name": "setMeta",
              "title": "setMeta (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { setMeta } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, setMeta, getMeta } from 'faststats';\nconst base = createRaw('wind_knots', [12, 15, 18, 14]);\nconst tagged = setMeta(base, { title: 'Coastal Wind Speed', unit: 'knots' });\nreturn { title: getMeta(tagged, 'title'), unit: getMeta(tagged, 'unit') };"
            },
            {
              "id": "faststats-slicedataset",
              "groupId": "faststats-data-transform",
              "name": "sliceDataset",
              "title": "sliceDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { sliceDataset } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, sliceDataset, statMean } from 'faststats';\nconst dailySteps = createRaw('weekly_steps', [6200, 7400, 8100, 5900, 9300, 10200, 8800]);\nconst midweek = sliceDataset(dailySteps, 1, 4);\nreturn { slicedCount: midweek.values.length, midweekMean: statMean(midweek) };"
            },
            {
              "id": "faststats-sortdataset",
              "groupId": "faststats-data-transform",
              "name": "sortDataset",
              "title": "sortDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { sortDataset } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, sortDataset } from 'faststats';\nconst sprintTimes = createRaw('sprint_100m', [11.4, 10.9, 11.8, 10.7, 11.2]);\nconst fastestFirst = sortDataset(sprintTimes, 'asc');\nreturn { fastest: fastestFirst.values[0], slowest: fastestFirst.values[4] };"
            },
            {
              "id": "faststats-transformdataset",
              "groupId": "faststats-data-transform",
              "name": "transformDataset",
              "title": "transformDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { transformDataset } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, transformDataset, statMean } from 'faststats';\nconst celsius = createRaw('oven_c', [180, 190, 200, 210]);\nconst fahrenheit = transformDataset(celsius, (c) => (c * 9) / 5 + 32, { id: 'oven_f' });\nreturn { meanF: statMean(fahrenheit) };"
            },
            {
              "id": "faststats-trimdataset",
              "groupId": "faststats-data-transform",
              "name": "trimDataset",
              "title": "trimDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { trimDataset } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, trimDataset, statMean } from 'faststats';\nconst lapTimes = createRaw('track_laps_s', [58.2, 59.1, 58.7, 58.9, 59.0, 74.5, 41.0, 58.8, 59.2, 58.6]);\nconst trimmed = trimDataset(lapTimes, 0.1);\nreturn { trimmedCount: trimmed.values.length, trimmedMean: statMean(trimmed) };"
            }
          ]
        }
      ]
    },
    {
      "id": "faststats-pillar-compute",
      "scope": "public",
      "name": "3. Tính toán, Giải thuật & Kiểm tra",
      "description": "Chỉ số cơ bản, giải thuật lõi, giải tích, suy diễn và vị từ kiểm tra.",
      "groups": [
        {
          "id": "faststats-compute-metrics",
          "name": "3a. Chỉ số, Thuộc tính & Khảo sát Cơ bản",
          "description": "Tính đại lượng cơ bản, thống kê mô tả, khảo sát hàm sơ cấp và truy xuất thuộc tính.",
          "items": [
            {
              "id": "faststats-evalmathexpr",
              "groupId": "faststats-compute-metrics",
              "name": "evalMathExpr",
              "title": "evalMathExpr (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { evalMathExpr } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { evalMathExpr } from 'faststats';\nconst zScore = evalMathExpr('(x - mu) / sigma', { x: 84, mu: 72, sigma: 6 });\nreturn { zScore };"
            },
            {
              "id": "faststats-formatsymbolicsteps",
              "groupId": "faststats-compute-metrics",
              "name": "formatSymbolicSteps",
              "title": "formatSymbolicSteps (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatSymbolicSteps } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { formatSymbolicSteps } from 'faststats';\nconst steps = formatSymbolicSteps('sample_mean', { sum: 245, n: 5 }, 49);\nreturn { kind: steps.kind, stepCount: steps.steps.length, result: steps.result };"
            },
            {
              "id": "faststats-statcv",
              "groupId": "faststats-compute-metrics",
              "name": "statCV",
              "title": "statCV (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCV } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statCV } from 'faststats';\nconst boltDiameters = createRaw('m6_bolts_mm', [5.98, 6.01, 6.00, 5.99, 6.02]);\nreturn { cv: statCV(boltDiameters) };"
            },
            {
              "id": "faststats-statiqr",
              "groupId": "faststats-compute-metrics",
              "name": "statIQR",
              "title": "statIQR (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statIQR } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statIQR } from 'faststats';\nconst housePricesK = createRaw('suburb_prices', [310, 345, 360, 380, 410, 425, 490, 520]);\nreturn { iqr: statIQR(housePricesK) };"
            },
            {
              "id": "faststats-statkurtosis",
              "groupId": "faststats-compute-metrics",
              "name": "statKurtosis",
              "title": "statKurtosis (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statKurtosis } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statKurtosis } from 'faststats';\nconst logReturns = createRaw('fx_returns_bps', [-18, -4, 1, 2, -1, 3, 21, 0, -2, 4]);\nreturn { excessKurtosis: statKurtosis(logReturns) };"
            },
            {
              "id": "faststats-statmad",
              "groupId": "faststats-compute-metrics",
              "name": "statMAD",
              "title": "statMAD (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMAD } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMAD } from 'faststats';\nconst assay = createRaw('assay_ppm', [14.2, 14.5, 14.1, 14.4, 29.8, 14.3]);\nreturn { mad: statMAD(assay) };"
            },
            {
              "id": "faststats-statmean",
              "groupId": "faststats-compute-metrics",
              "name": "statMean",
              "title": "statMean (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMean } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean } from 'faststats';\nconst quizScores = createRaw('calculus_quiz', [78, 84, 91, 67, 88, 76]);\nreturn { meanScore: statMean(quizScores) };"
            },
            {
              "id": "faststats-statmedian",
              "groupId": "faststats-compute-metrics",
              "name": "statMedian",
              "title": "statMedian (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMedian } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMedian } from 'faststats';\nconst responseTimes = createRaw('checkout_ms', [142, 158, 139, 890, 151, 147]);\nreturn { medianMs: statMedian(responseTimes) };"
            },
            {
              "id": "faststats-statmode",
              "groupId": "faststats-compute-metrics",
              "name": "statMode",
              "title": "statMode (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMode } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMode } from 'faststats';\nconst shoeSizes = createRaw('shoe_sizes_eu', [40, 41, 42, 42, 43, 42, 41, 44]);\nreturn { modes: statMode(shoeSizes) };"
            },
            {
              "id": "faststats-statn",
              "groupId": "faststats-compute-metrics",
              "name": "statN",
              "title": "statN (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statN } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createFreq, statN } from 'faststats';\nconst defectsPerShift = createFreq('shift_defects', [\n  { value: 0, freq: 44 },\n  { value: 1, freq: 11 },\n  { value: 2, freq: 5 },\n]);\nreturn { totalShifts: statN(defectsPerShift) };"
            },
            {
              "id": "faststats-statrange",
              "groupId": "faststats-compute-metrics",
              "name": "statRange",
              "title": "statRange (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statRange } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statRange } from 'faststats';\nconst altitudesM = createRaw('trail_altitudes', [420, 680, 1150, 940, 1310]);\nreturn { elevationSpan: statRange(altitudesM) };"
            },
            {
              "id": "faststats-statsem",
              "groupId": "faststats-compute-metrics",
              "name": "statSEM",
              "title": "statSEM (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSEM } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSEM } from 'faststats';\nconst sampleHeights = createRaw('seedling_cm', [14.1, 14.8, 13.9, 15.2, 14.5, 14.7]);\nreturn { sem: statSEM(sampleHeights) };"
            },
            {
              "id": "faststats-statskewness",
              "groupId": "faststats-compute-metrics",
              "name": "statSkewness",
              "title": "statSkewness (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSkewness } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSkewness } from 'faststats';\nconst waitTimes = createRaw('clinic_wait_min', [4, 6, 7, 8, 9, 12, 18, 34]);\nreturn { skewness: statSkewness(waitTimes) };"
            },
            {
              "id": "faststats-statstddev",
              "groupId": "faststats-compute-metrics",
              "name": "statStdDev",
              "title": "statStdDev (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statStdDev } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statStdDev } from 'faststats';\nconst fillWeights = createRaw('coffee_bag_g', [249, 251, 250, 248, 252, 250]);\nreturn { sampleStdDev: statStdDev(fillWeights, { population: false }) };"
            },
            {
              "id": "faststats-statsummary",
              "groupId": "faststats-compute-metrics",
              "name": "statSummary",
              "title": "statSummary (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSummary } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSummary } from 'faststats';\nconst examGrades = createRaw('chem_final', [61, 68, 72, 75, 79, 82, 86, 91]);\nconst summary = statSummary(examGrades);\nreturn { q1: summary.q1, median: summary.median, q3: summary.q3, mean: summary.mean };"
            },
            {
              "id": "faststats-statvariance",
              "groupId": "faststats-compute-metrics",
              "name": "statVariance",
              "title": "statVariance (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statVariance } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statVariance } from 'faststats';\nconst machineNoiseDb = createRaw('fan_noise_db', [41.2, 42.0, 41.6, 42.4, 41.8]);\nreturn { variance: statVariance(machineNoiseDb) };"
            }
          ]
        },
        {
          "id": "faststats-compute-algorithms",
          "name": "3b. Giải thuật, Giải tích & Suy diễn Nâng cao",
          "description": "Thuật toán đồ thị, tích phân/ODE, giải hình học/tối ưu, hồi quy và xác suất.",
          "items": [
            {
              "id": "faststats-extractslice",
              "groupId": "faststats-compute-algorithms",
              "name": "extractSlice",
              "title": "extractSlice (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { extractSlice } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createBivariate, extractSlice, statMean } from 'faststats';\nconst heightsWeights = createBivariate('athlete_hw', [\n  { x: 170, y: 65 },\n  { x: 176, y: 72 },\n  { x: 182, y: 79 },\n]);\nconst weightsOnly = extractSlice(heightsWeights, 'y');\nreturn { count: weightsOnly.values.length, meanWeight: statMean(weightsOnly) };"
            },
            {
              "id": "faststats-statbinat",
              "groupId": "faststats-compute-algorithms",
              "name": "statBinAt",
              "title": "statBinAt (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statBinAt } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createGrouped, statBinAt } from 'faststats';\nconst deliveryTimes = createGrouped('delivery_min', [\n  { min: 10, max: 20, freq: 12 },\n  { min: 20, max: 30, freq: 28 },\n  { min: 30, max: 40, freq: 10 },\n]);\nconst match = statBinAt(deliveryTimes, 24);\nreturn { index: match?.index, relativeFreq: match?.relativeFreq };"
            },
            {
              "id": "faststats-statchisquare",
              "groupId": "faststats-compute-algorithms",
              "name": "statChiSquare",
              "title": "statChiSquare (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statChiSquare } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createContingency, statChiSquare } from 'faststats';\nconst abTest = createContingency('checkout_ab', {\n  rowLabels: ['Control', 'VariantB'],\n  colLabels: ['Converted', 'Bounced'],\n  matrix: [[120, 380], [165, 335]],\n});\nconst test = statChiSquare(abTest);\nreturn { chiSquare: test.chiSquare, pValue: test.pValue, cramersV: test.cramersV };"
            },
            {
              "id": "faststats-statclassicalprob",
              "groupId": "faststats-compute-algorithms",
              "name": "statClassicalProb",
              "title": "statClassicalProb (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statClassicalProb } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statClassicalProb } from 'faststats';\nconst dice = [1, 2, 3, 4, 5, 6];\nconst res = statClassicalProb(dice, { union: [[1, 2], (x) => Number(x) >= 5] });\nreturn { exact: res.exact, probability: res.probability, outcomes: res.outcomes };"
            },
            {
              "id": "faststats-statcombinatorics",
              "groupId": "faststats-compute-algorithms",
              "name": "statCombinatorics",
              "title": "statCombinatorics (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCombinatorics } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statCombinatorics } from 'faststats';\nconst committees = statCombinatorics('comb', 12, 4);\nconst passwords = statCombinatorics('perm', 10, 3);\nreturn { committees: committees.value, passwords: passwords.value };"
            },
            {
              "id": "faststats-statconditionalprob",
              "groupId": "faststats-compute-algorithms",
              "name": "statConditionalProb",
              "title": "statConditionalProb (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statConditionalProb } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statConditionalProb } from 'faststats';\nconst bayes = statConditionalProb({\n  priors: [0.3, 0.7],\n  likelihoods: [0.85, 0.12],\n  labels: ['Factory_A', 'Factory_B'],\n});\nreturn { totalProb: Number((bayes.totalProbability ?? 0).toFixed(4)), posteriorA: Number((bayes.posteriors[0]?.posterior ?? 0).toFixed(4)) };"
            },
            {
              "id": "faststats-statcontinuousdist",
              "groupId": "faststats-compute-algorithms",
              "name": "statContinuousDist",
              "title": "statContinuousDist (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statContinuousDist } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statContinuousDist } from 'faststats';\nconst iq = statContinuousDist('normal', { mu: 100, sigma: 15 }, { cdf: 130, quantile: 0.95, between: [85, 115] });\nreturn { cdf130: Number((iq.cdf ?? 0).toFixed(4)), p95: Number((iq.quantile ?? 0).toFixed(2)), within1SD: Number((iq.betweenProb ?? 0).toFixed(4)) };"
            },
            {
              "id": "faststats-statcorrelation",
              "groupId": "faststats-compute-algorithms",
              "name": "statCorrelation",
              "title": "statCorrelation (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCorrelation } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createBivariate, statCorrelation } from 'faststats';\nconst tempVsIceCream = createBivariate('ice_cream_sales', [\n  { x: 22, y: 140 },\n  { x: 26, y: 210 },\n  { x: 30, y: 295 },\n  { x: 34, y: 360 },\n]);\nreturn { pearsonR: statCorrelation(tempVsIceCream, { method: 'pearson' }) };"
            },
            {
              "id": "faststats-statcovariance",
              "groupId": "faststats-compute-algorithms",
              "name": "statCovariance",
              "title": "statCovariance (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCovariance } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createBivariate, statCovariance } from 'faststats';\nconst portfolio = createBivariate('asset_ab_returns', [\n  { x: 0.04, y: 0.03 },\n  { x: -0.02, y: -0.01 },\n  { x: 0.06, y: 0.05 },\n  { x: 0.01, y: 0.02 },\n]);\nreturn { cov: statCovariance(portfolio) };"
            },
            {
              "id": "faststats-statempiricalprob",
              "groupId": "faststats-compute-algorithms",
              "name": "statEmpiricalProb",
              "title": "statEmpiricalProb (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statEmpiricalProb } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statEmpiricalProb } from 'faststats';\nconst tosses = statEmpiricalProb({ simulate: { outcomes: ['Heads', 'Tails'], trials: 500, seed: 11 } }, 'Heads');\nreturn { trials: tosses.trials, successes: tosses.successes, empiricalP: tosses.probability };"
            },
            {
              "id": "faststats-statexpected",
              "groupId": "faststats-compute-algorithms",
              "name": "statExpected",
              "title": "statExpected (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statExpected } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRV, statExpected } from 'faststats';\nconst insuranceClaim = createRV('claim_severity', [\n  { x: 0, p: 0.85 },\n  { x: 500, p: 0.10 },\n  { x: 2000, p: 0.05 },\n]);\nreturn { expectedClaim: statExpected(insuranceClaim) };"
            },
            {
              "id": "faststats-statgrowth",
              "groupId": "faststats-compute-algorithms",
              "name": "statGrowth",
              "title": "statGrowth (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statGrowth } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createSeries, statGrowth } from 'faststats';\nconst revenue = createSeries('annual_arr_k', [\n  { t: 2022, y: 100 },\n  { t: 2023, y: 125 },\n  { t: 2024, y: 150 },\n  { t: 2025, y: 195 },\n]);\nconst g = statGrowth(revenue);\nreturn { meanRate: g.meanRate, cagr: g.cagr };"
            },
            {
              "id": "faststats-stathypothesistest",
              "groupId": "faststats-compute-algorithms",
              "name": "statHypothesisTest",
              "title": "statHypothesisTest (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statHypothesisTest } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statHypothesisTest } from 'faststats';\nconst res = statHypothesisTest('t-test-1', { sample: [51.2, 49.8, 52.1, 50.5, 51.4], mu0: 50 }, { alpha: 0.05 });\nreturn { tStat: Number(res.statistic.toFixed(4)), pValue: Number(res.pValue.toFixed(4)), reject: res.reject };"
            },
            {
              "id": "faststats-statinference",
              "groupId": "faststats-compute-algorithms",
              "name": "statInference",
              "title": "statInference (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statInference } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statInference } from 'faststats';\nconst post = statInference('bayes-conjugate', { family: 'beta-binomial', alpha: 2, beta: 2, successes: 7, trials: 10 });\nconst kl = statInference('kl', { p: [0.6, 0.4], q: [0.5, 0.5], base: 2 });\nreturn { posteriorMean: Number((post.value ?? 0).toFixed(4)), klBits: Number((kl.value ?? 0).toFixed(4)) };"
            },
            {
              "id": "faststats-statjointrv",
              "groupId": "faststats-compute-algorithms",
              "name": "statJointRV",
              "title": "statJointRV (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statJointRV } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statJointRV } from 'faststats';\nconst joint = statJointRV({\n  xs: [0, 1],\n  ys: [1, 2],\n  probs: [[0.3, 0.2], [0.1, 0.4]],\n});\nreturn { covariance: Number(joint.covariance.toFixed(4)), correlation: Number(joint.correlation.toFixed(4)) };"
            },
            {
              "id": "faststats-statmarkovchain",
              "groupId": "faststats-compute-algorithms",
              "name": "statMarkovChain",
              "title": "statMarkovChain (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMarkovChain } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statMarkovChain } from 'faststats';\nconst weather = statMarkovChain([[0.8, 0.2], [0.3, 0.7]], { initial: [1, 0], steps: 3 });\nreturn { after3Steps: weather.distributionAfterSteps, stationary: weather.stationaryDistribution };"
            },
            {
              "id": "faststats-statmontecarlo",
              "groupId": "faststats-compute-algorithms",
              "name": "statMonteCarlo",
              "title": "statMonteCarlo (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMonteCarlo } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statMonteCarlo } from 'faststats';\nconst piEst = statMonteCarlo({\n  fn: (rng) => (rng() ** 2 + rng() ** 2 <= 1 ? 4 : 0),\n  trials: 4000,\n  seed: 99,\n  trueMean: Math.PI,\n});\nreturn { estimatePi: Number(piEst.estimateMean.toFixed(4)), absError: Number((piEst.absError ?? 0).toFixed(4)) };"
            },
            {
              "id": "faststats-statoutliers",
              "groupId": "faststats-compute-algorithms",
              "name": "statOutliers",
              "title": "statOutliers (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statOutliers } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statOutliers } from 'faststats';\nconst powerDrawW = createRaw('rack_watts', [410, 418, 415, 422, 419, 980, 414]);\nconst res = statOutliers(powerDrawW, { method: 'iqr', k: 1.5 });\nreturn { outliers: res.outliers, upperFence: res.upperFence };"
            },
            {
              "id": "faststats-statprob",
              "groupId": "faststats-compute-algorithms",
              "name": "statProb",
              "title": "statProb (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProb } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createDistribution, statProb } from 'faststats';\nconst arrivals = createDistribution('hourly_calls', 'poisson', { lambda: 3 });\nreturn { pBetween2And4: statProb(arrivals, { between: [2, 4] }) };"
            },
            {
              "id": "faststats-statprobabilitytree",
              "groupId": "faststats-compute-algorithms",
              "name": "statProbabilityTree",
              "title": "statProbabilityTree (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProbabilityTree } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statProbabilityTree } from 'faststats';\nconst tree = statProbabilityTree([\n  { label: 'Rain', p: 0.3, children: [{ label: 'Late', p: 0.6 }, { label: 'OnTime', p: 0.4 }] },\n  { label: 'Dry', p: 0.7, children: [{ label: 'Late', p: 0.1 }, { label: 'OnTime', p: 0.9 }] },\n]);\nreturn { totalProb: tree.totalProbability, probLate: Number((tree.marginalProbabilities.Late ?? 0).toFixed(4)) };"
            },
            {
              "id": "faststats-statprobbound",
              "groupId": "faststats-compute-algorithms",
              "name": "statProbBound",
              "title": "statProbBound (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProbBound } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statProbBound } from 'faststats';\nconst cheb = statProbBound({ inequality: 'chebyshev', stdDev: 4, epsilon: 10 });\nreturn { upperTailBound: cheb.upperTailBound, lowerInsideBound: cheb.lowerInsideBound };"
            },
            {
              "id": "faststats-statquantile",
              "groupId": "faststats-compute-algorithms",
              "name": "statQuantile",
              "title": "statQuantile (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statQuantile } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statQuantile } from 'faststats';\nconst cpuLoad = createRaw('cpu_pct', [18, 22, 29, 35, 44, 52, 61, 74, 83, 95]);\nreturn { p90: statQuantile(cpuLoad, 0.9) };"
            },
            {
              "id": "faststats-statregression",
              "groupId": "faststats-compute-algorithms",
              "name": "statRegression",
              "title": "statRegression (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statRegression } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createBivariate, statRegression } from 'faststats';\nconst calibration = createBivariate('thermistor_calib', [\n  { x: 10, y: 20.5 },\n  { x: 20, y: 40.2 },\n  { x: 30, y: 60.8 },\n  { x: 40, y: 80.1 },\n]);\nconst fit = statRegression(calibration);\nreturn { slope: fit.slope, rSquared: fit.rSquared, at25: fit.predict(25) };"
            },
            {
              "id": "faststats-statstochastic",
              "groupId": "faststats-compute-algorithms",
              "name": "statStochastic",
              "title": "statStochastic (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statStochastic } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { statStochastic } from 'faststats';\nconst ts = statStochastic('time-series', { data: [10, 12, 15, 14, 18, 20], maxLag: 2, maWindow: 3 });\nreturn { acf: ts.timeSeries?.acf.map((v) => Number(v.toFixed(4))), pacf: ts.timeSeries?.pacf.map((v) => Number(v.toFixed(4))) };"
            }
          ]
        }
      ]
    },
    {
      "id": "faststats-pillar-themes",
      "scope": "public",
      "name": "4. Giao diện, Theme & Màu sắc",
      "description": "Bộ theme chuẩn, tùy biến theo scope và kiểm tra tương phản WCAG trước khi render.",
      "groups": [
        {
          "id": "faststats-themes-presets",
          "name": "4a. Bộ Theme chuẩn & Tra cứu",
          "description": "Danh sách theme tích hợp, tra cứu thông số mặc định, registry và hợp đồng Theme.",
          "items": [
            {
              "id": "faststats-gettheme",
              "groupId": "faststats-themes-presets",
              "name": "getTheme",
              "title": "getTheme (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-presets, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getTheme } from 'faststats/themes';",
                "parameters": []
              },
              "exampleCode": "import { getTheme } from 'faststats/themes';\nconst theme = getTheme('blueprint-cad');\nreturn { id: theme.id, mode: theme.meta.mode, primary: theme.slots.primary };"
            },
            {
              "id": "faststats-theme-ids",
              "groupId": "faststats-themes-presets",
              "name": "THEME_IDS",
              "title": "THEME_IDS (faststats/themes)",
              "kind": "const",
              "subpath": "faststats/themes",
              "summary": "Biểu tượng const thuộc nhóm themes-presets, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEME_IDS } from 'faststats/themes';",
                "parameters": []
              },
              "exampleCode": "import { THEME_IDS } from 'faststats/themes';\nreturn { count: THEME_IDS.length, firstThree: THEME_IDS.slice(0, 3) };"
            },
            {
              "id": "faststats-themeid",
              "groupId": "faststats-themes-presets",
              "name": "ThemeId",
              "title": "ThemeId (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm themes-presets, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeId } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeId } from 'faststats/types';\n\nreturn { exported: typeof ThemeId, from: 'faststats/types' };"
            },
            {
              "id": "faststats-themes",
              "groupId": "faststats-themes-presets",
              "name": "THEMES",
              "title": "THEMES (faststats/themes)",
              "kind": "const",
              "subpath": "faststats/themes",
              "summary": "Biểu tượng const thuộc nhóm themes-presets, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEMES } from 'faststats/themes';",
                "parameters": []
              },
              "exampleCode": "import { THEMES } from 'faststats/themes';\nconst darkThemes = Object.values(THEMES).filter((t) => t.meta.mode === 'dark').map((t) => t.id);\nreturn { totalThemes: Object.keys(THEMES).length, darkThemes };"
            },
            {
              "id": "faststats-themespec",
              "groupId": "faststats-themes-presets",
              "name": "ThemeSpec",
              "title": "ThemeSpec (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm themes-presets, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSpec } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSpec } from 'faststats/types';\n\nreturn { exported: typeof ThemeSpec, from: 'faststats/types' };"
            }
          ]
        },
        {
          "id": "faststats-themes-scope",
          "name": "4b. Tùy biến, Phạm vi & Trạng thái Theme",
          "description": "Định nghĩa theme mở rộng, resolve override, đổi theme cục bộ (withTheme) và toàn cục.",
          "items": [
            {
              "id": "faststats-definetheme",
              "groupId": "faststats-themes-scope",
              "name": "defineTheme",
              "title": "defineTheme (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defineTheme } from 'faststats/themes';",
                "parameters": []
              },
              "exampleCode": "import { defineTheme, getTheme } from 'faststats/themes';\nconst base = getTheme('nordic-textbook');\nconst custom = defineTheme('ocean-observatory', {\n  ...base,\n  id: 'ocean-observatory',\n  meta: { ...base.meta, name: 'Ocean Observatory' },\n});\nreturn { id: custom.id, name: custom.meta.name };"
            },
            {
              "id": "faststats-resolvetheme",
              "groupId": "faststats-themes-scope",
              "name": "resolveTheme",
              "title": "resolveTheme (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveTheme } from 'faststats/themes';",
                "parameters": []
              },
              "exampleCode": "import { resolveTheme } from 'faststats/themes';\nconst customized = resolveTheme('swiss-editorial', {\n  showBackground: false,\n  slots: { primary: '#0369a1' },\n});\nreturn { id: customized.id, primary: customized.slots.primary, showBg: customized.showBackground };"
            },
            {
              "id": "faststats-withtheme",
              "groupId": "faststats-themes-scope",
              "name": "withTheme",
              "title": "withTheme (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { withTheme } from 'faststats/themes';",
                "parameters": []
              },
              "exampleCode": "import { withTheme } from 'faststats/themes';\nconst paletteSize = withTheme('risograph-studio', (active) => active.slots.series.length);\nreturn { paletteSize };"
            }
          ]
        },
        {
          "id": "faststats-themes-color-wcag",
          "name": "4c. Màu sắc, Tương phản WCAG & Xuất CSS",
          "description": "Phân tích màu, tính độ sáng/tương phản WCAG và xuất biến CSS (--fg-*).",
          "items": [
            {
              "id": "faststats-contrastratio",
              "groupId": "faststats-themes-color-wcag",
              "name": "contrastRatio",
              "title": "contrastRatio (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { contrastRatio } from 'faststats/themes';",
                "parameters": []
              },
              "exampleCode": "import { contrastRatio } from 'faststats/themes';\nconst ratio = contrastRatio('#0f172a', '#ffffff');\nreturn { ratio, meetsWCAG_AA: ratio >= 4.5 };"
            },
            {
              "id": "faststats-relativeluminance",
              "groupId": "faststats-themes-color-wcag",
              "name": "relativeLuminance",
              "title": "relativeLuminance (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { relativeLuminance } from 'faststats/themes';",
                "parameters": []
              },
              "exampleCode": "import { relativeLuminance } from 'faststats/themes';\nconst lumWhite = relativeLuminance('#ffffff');\nconst lumNavy = relativeLuminance('#1e3a8a');\nreturn { lumWhite, lumNavy };"
            },
            {
              "id": "faststats-resolvecontrastsafecolor",
              "groupId": "faststats-themes-color-wcag",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveContrastSafeColor } from 'faststats/themes';",
                "parameters": []
              },
              "exampleCode": "import { resolveContrastSafeColor } from 'faststats/themes';\nconst safeInk = resolveContrastSafeColor('#cbd5e1', '#0f172a', '#ffffff', 4.5);\nreturn { safeInk };"
            },
            {
              "id": "faststats-tothemecssvars",
              "groupId": "faststats-themes-color-wcag",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (faststats/themes)",
              "kind": "function",
              "subpath": "faststats/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"faststats/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststats/themes) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toThemeCssVars } from 'faststats/themes';",
                "parameters": []
              },
              "exampleCode": "import { toThemeCssVars } from 'faststats/themes';\nconst vars = toThemeCssVars('exam-universal');\nreturn { varCount: Object.keys(vars).length, inkVar: vars['--fs-ink'] ?? Object.values(vars)[0] };"
            }
          ]
        }
      ]
    },
    {
      "id": "faststats-pillar-graphics-io",
      "scope": "public",
      "name": "5. Đồ họa, Bảng biểu & Tuần tự hóa",
      "description": "Dựng SceneIR/Viewport, render SVG & Canvas, bảng biểu/đề thi và xuất JSON/CSV.",
      "groups": [
        {
          "id": "faststats-graphics-scene",
          "name": "5a. SceneIR, Layer & Khung nhìn (Viewport)",
          "description": "Dựng cấu trúc đồ họa trung gian, layer, hệ trục, viewport và tọa độ.",
          "items": [
            {
              "id": "faststats-axeslayer",
              "groupId": "faststats-graphics-scene",
              "name": "axesLayer",
              "title": "axesLayer (faststats/ir)",
              "kind": "function",
              "subpath": "faststats/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststats/ir\".",
              "definition": "Thuộc hợp đồng công khai (faststats/ir) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { axesLayer } from 'faststats/ir';",
                "parameters": []
              },
              "exampleCode": "import { axesLayer, fitViewport } from 'faststats/ir';\nconst vp = fitViewport({ x: [0, 100], y: [0, 50] }, { width: 640, height: 360 });\nconst layer = axesLayer(vp, 'nordic-textbook');\nreturn { layerId: layer.id, primitiveCount: layer.primitives.length };"
            },
            {
              "id": "faststats-buildscene",
              "groupId": "faststats-graphics-scene",
              "name": "buildScene",
              "title": "Dựng SceneIR và render SVG biểu đồ thống kê",
              "kind": "function",
              "subpath": "faststats/ir",
              "summary": "Biến đổi Dataset thành SceneIR trung gian để render SVG hoặc Canvas.",
              "definition": "Thuộc hợp đồng công khai (faststats/ir) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildScene(input?: BuildSceneInput, options?: SceneOptions): SceneIR",
                "parameters": []
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { buildScene, chartLayer, fitViewport } from 'faststats/ir';\nimport { SvgDriver } from 'faststats/svg';\n\nconst ds = createRaw([4, 7, 9, 11, 12, 15, 18, 21], { id: 'HistData' });\nconst vp = fitViewport({ x: [0, 25], y: [0, 5] });\nconst layer = chartLayer(ds, 'histogram', vp);\nconst scene = buildScene([layer], { bounds: vp.bounds });\nreturn { svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststats-chartlayer",
              "groupId": "faststats-graphics-scene",
              "name": "chartLayer",
              "title": "chartLayer (faststats/ir)",
              "kind": "function",
              "subpath": "faststats/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststats/ir\".",
              "definition": "Thuộc hợp đồng công khai (faststats/ir) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { chartLayer } from 'faststats/ir';",
                "parameters": []
              },
              "exampleCode": "import { createCategorical } from 'faststats';\nimport { chartLayer, fitViewport } from 'faststats/ir';\nconst browserShare = createCategorical('browser_share', [\n  { label: 'Chrome', count: 64 },\n  { label: 'Safari', count: 19 },\n  { label: 'Firefox', count: 11 },\n]);\nconst vp = fitViewport({ x: [0, 3], y: [0, 70] }, { width: 520, height: 320 });\nconst layer = chartLayer(browserShare, 'bar', vp, 'swiss-editorial');\nreturn { layerId: layer.id, primitives: layer.primitives.length };"
            },
            {
              "id": "faststats-createscenebuilder",
              "groupId": "faststats-graphics-scene",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder (faststats/ir)",
              "kind": "function",
              "subpath": "faststats/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststats/ir\".",
              "definition": "Thuộc hợp đồng công khai (faststats/ir) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSceneBuilder } from 'faststats/ir';",
                "parameters": []
              },
              "exampleCode": "import { createSceneBuilder } from 'faststats/ir';\nconst scene = createSceneBuilder({ title: 'Regression Residual Plot', width: 560, height: 340 })\n  .setViewport({ x: [0, 10], y: [-2, 2] })\n  .addLine({ id: 'zero_line', from: [0, 0], to: [10, 0], stroke: '#64748b', dash: [4, 4] })\n  .addCircle({ id: 'res_1', center: [3, 0.4], radiusPx: 5, fill: '#2563eb' })\n  .build();\nreturn { layers: scene.layers.length, width: scene.width };"
            },
            {
              "id": "faststats-fitviewport",
              "groupId": "faststats-graphics-scene",
              "name": "fitViewport",
              "title": "fitViewport (faststats/ir)",
              "kind": "function",
              "subpath": "faststats/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststats/ir\".",
              "definition": "Thuộc hợp đồng công khai (faststats/ir) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { fitViewport } from 'faststats/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport } from 'faststats/ir';\nconst vp = fitViewport([[0, 12], [5, 28], [10, 44]], { width: 700, height: 420, padding: 48 });\nreturn { xTicks: vp.xTicks.values.length, yTicks: vp.yTicks.values.length };"
            },
            {
              "id": "faststats-getscenelatexlabels",
              "groupId": "faststats-graphics-scene",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels (faststats/ir)",
              "kind": "function",
              "subpath": "faststats/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststats/ir\".",
              "definition": "Thuộc hợp đồng công khai (faststats/ir) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getSceneLatexLabels } from 'faststats/ir';",
                "parameters": []
              },
              "exampleCode": "import { createSceneBuilder, getSceneLatexLabels } from 'faststats/ir';\nconst scene = createSceneBuilder({ width: 500, height: 300 })\n  .setViewport({ x: [0, 10], y: [0, 10] })\n  .addText({ id: 'mu_lbl', at: [5, 8], text: 'mu = 5.0', latex: '\\\\mu = 5.0' })\n  .build();\nconst labels = getSceneLatexLabels(scene);\nreturn { labelCount: labels.length, latex: labels[0]?.latex };"
            },
            {
              "id": "faststats-hittestscene",
              "groupId": "faststats-graphics-scene",
              "name": "hitTestScene",
              "title": "hitTestScene (faststats/ir)",
              "kind": "function",
              "subpath": "faststats/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststats/ir\".",
              "definition": "Thuộc hợp đồng công khai (faststats/ir) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTestScene } from 'faststats/ir';",
                "parameters": []
              },
              "exampleCode": "import { createSceneBuilder, hitTestScene, toViewportPoint } from 'faststats/ir';\nconst scene = createSceneBuilder({ width: 500, height: 300 })\n  .setViewport({ x: [0, 10], y: [0, 10] })\n  .addCircle({ id: 'target_pt', center: [5, 5], radiusPx: 6, fill: '#dc2626' })\n  .build();\nconst px = toViewportPoint(scene.viewport, [5, 5]);\nconst hit = hitTestScene(scene, px, 10);\nreturn { hit: hit.hit, targetId: hit.targetId };"
            },
            {
              "id": "faststats-legendlayer",
              "groupId": "faststats-graphics-scene",
              "name": "legendLayer",
              "title": "legendLayer (faststats/ir)",
              "kind": "function",
              "subpath": "faststats/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststats/ir\".",
              "definition": "Thuộc hợp đồng công khai (faststats/ir) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { legendLayer } from 'faststats/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport, legendLayer } from 'faststats/ir';\nconst vp = fitViewport({ x: [0, 12], y: [0, 100] }, { width: 600, height: 360 });\nconst layer = legendLayer(\n  [\n    { label: 'Control Group', color: '#2563eb' },\n    { label: 'Treatment Group', color: '#ea580c', dash: [5, 3] },\n  ],\n  vp,\n  'ams-classic',\n);\nreturn { layerId: layer.id, primitives: layer.primitives.length };"
            },
            {
              "id": "faststats-niceticks",
              "groupId": "faststats-graphics-scene",
              "name": "niceTicks",
              "title": "niceTicks (faststats/ir)",
              "kind": "function",
              "subpath": "faststats/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststats/ir\".",
              "definition": "Thuộc hợp đồng công khai (faststats/ir) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { niceTicks } from 'faststats/ir';",
                "parameters": []
              },
              "exampleCode": "import { niceTicks } from 'faststats/ir';\nconst ticks = niceTicks([13, 87], 5);\nreturn { step: ticks.step, values: ticks.values };"
            },
            {
              "id": "faststats-toviewportpoint",
              "groupId": "faststats-graphics-scene",
              "name": "toViewportPoint",
              "title": "toViewportPoint (faststats/ir)",
              "kind": "function",
              "subpath": "faststats/ir",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststats/ir\".",
              "definition": "Thuộc hợp đồng công khai (faststats/ir) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/ir",
                  "purpose": "Subpath export ./ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toViewportPoint } from 'faststats/ir';",
                "parameters": []
              },
              "exampleCode": "import { fitViewport, toViewportPoint } from 'faststats/ir';\nconst vp = fitViewport({ x: [0, 10], y: [0, 100] }, { width: 600, height: 400, padding: 40 });\nconst [px, py] = toViewportPoint(vp, [5, 50]);\nreturn { px, py };"
            }
          ]
        },
        {
          "id": "faststats-graphics-render",
          "name": "5b. Render Đồ họa SVG & Canvas",
          "description": "Kết xuất trực tiếp ra DOM SVG hoặc HTML5 Canvas (drivers, draw*, renderSvg*, renderCanvas).",
          "items": [
            {
              "id": "faststats-canvasdriver",
              "groupId": "faststats-graphics-render",
              "name": "CanvasDriver",
              "title": "CanvasDriver (faststats/canvas)",
              "kind": "class",
              "subpath": "faststats/canvas",
              "summary": "Biểu tượng class thuộc nhóm graphics-render, export từ \"faststats/canvas\".",
              "definition": "Thuộc hợp đồng công khai (faststats/canvas) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/canvas",
                  "purpose": "Subpath export ./canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'faststats/canvas';",
                "parameters": []
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { CanvasDriver } from 'faststats/canvas';\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '12px sans-serif',\n  textAlign: 'left', textBaseline: 'alphabetic',\n  save() {}, restore() {}, setTransform() {}, clearRect() {},\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {},\n  fill() {}, stroke() {}, fillRect() {}, strokeRect() {}, fillText() {}, setLineDash() {},\n};\nconst scores = createRaw('bio_lab_scores', [74, 81, 79, 85, 90, 77]);\nconst driver = new CanvasDriver({ theme: 'ams-classic', dpr: 1 });\nconst summary = driver.render(scores, mockCtx);\nreturn { width: summary.width, drawCalls: summary.drawCalls };"
            },
            {
              "id": "faststats-rendercanvas",
              "groupId": "faststats-graphics-render",
              "name": "renderCanvas",
              "title": "renderCanvas (faststats/canvas)",
              "kind": "function",
              "subpath": "faststats/canvas",
              "summary": "Biểu tượng function thuộc nhóm graphics-render, export từ \"faststats/canvas\".",
              "definition": "Thuộc hợp đồng công khai (faststats/canvas) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/canvas",
                  "purpose": "Subpath export ./canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'faststats/canvas';",
                "parameters": []
              },
              "exampleCode": "import { createBivariate } from 'faststats';\nimport { renderCanvas } from 'faststats/canvas';\nconst mockCtx = {\n  fillStyle: '', strokeStyle: '', lineWidth: 1, font: '12px sans-serif',\n  textAlign: 'left', textBaseline: 'alphabetic',\n  save() {}, restore() {}, setTransform() {}, clearRect() {},\n  beginPath() {}, closePath() {}, moveTo() {}, lineTo() {}, arc() {}, rect() {}, clip() {},\n  fill() {}, stroke() {}, fillRect() {}, strokeRect() {}, fillText() {}, setLineDash() {},\n};\nconst scatter = createBivariate('dose_response', [\n  { x: 1, y: 12 }, { x: 2, y: 24 }, { x: 3, y: 31 }, { x: 4, y: 45 },\n]);\nconst summary = renderCanvas(scatter, mockCtx, { theme: 'cinema-dark', clear: true });\nreturn { height: summary.height, drawCalls: summary.drawCalls };"
            },
            {
              "id": "faststats-rendersvg",
              "groupId": "faststats-graphics-render",
              "name": "renderSvg",
              "title": "renderSvg (faststats/svg)",
              "kind": "function",
              "subpath": "faststats/svg",
              "summary": "Biểu tượng function thuộc nhóm graphics-render, export từ \"faststats/svg\".",
              "definition": "Thuộc hợp đồng công khai (faststats/svg) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/svg",
                  "purpose": "Subpath export ./svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderSvg } from 'faststats/svg';",
                "parameters": []
              },
              "exampleCode": "import { createSeries } from 'faststats';\nimport { renderSvg } from 'faststats/svg';\nconst pressure = createSeries('barometer_hpa', [\n  { t: 1, y: 1012 },\n  { t: 2, y: 1015 },\n  { t: 3, y: 1011 },\n  { t: 4, y: 1009 },\n]);\nconst svg = renderSvg(pressure, { theme: 'swiss-editorial', className: 'pressure-chart' });\nreturn { hasSvgTag: svg.includes('<svg'), length: svg.length };"
            },
            {
              "id": "faststats-svgdriver",
              "groupId": "faststats-graphics-render",
              "name": "SvgDriver",
              "title": "SvgDriver (faststats/svg)",
              "kind": "class",
              "subpath": "faststats/svg",
              "summary": "Biểu tượng class thuộc nhóm graphics-render, export từ \"faststats/svg\".",
              "definition": "Thuộc hợp đồng công khai (faststats/svg) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/svg",
                  "purpose": "Subpath export ./svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'faststats/svg';",
                "parameters": []
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { SvgDriver } from 'faststats/svg';\nconst driver = new SvgDriver({ theme: 'nordic-textbook', includeBackground: true });\nconst depths = createRaw('ocean_depths_m', [120, 145, 160, 138, 172, 155]);\nconst svg = driver.renderToString(depths, { ariaLabel: 'Ocean depth histogram' });\nreturn { isSvg: svg.startsWith('<svg'), length: svg.length };"
            }
          ]
        },
        {
          "id": "faststats-graphics-tables-exports",
          "name": "5c. Bảng biểu, Đề thi, Tuần tự hóa & Xuất dữ liệu",
          "description": "Bảng biến thiên, bảng ma trận/độ bậc, sinh đề thi, serialize/deserialize JSON và xuất tọa độ/CSV.",
          "items": [
            {
              "id": "faststats-decodejson",
              "groupId": "faststats-graphics-tables-exports",
              "name": "decodeJson",
              "title": "decodeJson (faststats/serialization)",
              "kind": "function",
              "subpath": "faststats/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"faststats/serialization\".",
              "definition": "Thuộc hợp đồng công khai (faststats/serialization) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJson } from 'faststats/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { encodeJson, decodeJson } from 'faststats/serialization';\nconst original = createRaw('wind_gusts', [24, 31, 28, 35]);\nconst decoded = decodeJson(encodeJson(original));\nreturn { id: decoded.id, count: decoded.values.length };"
            },
            {
              "id": "faststats-encodejson",
              "groupId": "faststats-graphics-tables-exports",
              "name": "encodeJson",
              "title": "encodeJson (faststats/serialization)",
              "kind": "function",
              "subpath": "faststats/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"faststats/serialization\".",
              "definition": "Thuộc hợp đồng công khai (faststats/serialization) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { encodeJson } from 'faststats/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createFreq } from 'faststats';\nimport { encodeJson } from 'faststats/serialization';\nconst freq = createFreq('dice_rolls', [{ value: 1, freq: 4 }, { value: 6, freq: 7 }]);\nconst json = encodeJson(freq);\nreturn { length: json.length, hasId: json.includes('dice_rolls') };"
            },
            {
              "id": "faststats-exportdelimited",
              "groupId": "faststats-graphics-tables-exports",
              "name": "exportDelimited",
              "title": "exportDelimited (faststats/serialization)",
              "kind": "function",
              "subpath": "faststats/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"faststats/serialization\".",
              "definition": "Thuộc hợp đồng công khai (faststats/serialization) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportDelimited } from 'faststats/serialization';",
                "parameters": []
              },
              "exampleCode": "import { exportDelimited } from 'faststats/serialization';\nconst csv = exportDelimited(\n  [\n    { city: 'Hanoi', meanTemp: 23.6, humidity: 78 },\n    { city: 'Danang', meanTemp: 25.8, humidity: 81 },\n  ],\n  { delimiter: ',', includeHeader: true },\n);\nreturn { lines: csv.trim().split('\\n').length };"
            },
            {
              "id": "faststats-exportforplotengine",
              "groupId": "faststats-graphics-tables-exports",
              "name": "exportForPlotEngine",
              "title": "exportForPlotEngine (faststats/serialization)",
              "kind": "function",
              "subpath": "faststats/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"faststats/serialization\".",
              "definition": "Thuộc hợp đồng công khai (faststats/serialization) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportForPlotEngine } from 'faststats/serialization';",
                "parameters": []
              },
              "exampleCode": "import { createRaw } from 'faststats';\nimport { exportForPlotEngine } from 'faststats/serialization';\nconst heights = createRaw('pine_heights_m', [12.1, 14.4, 15.8, 13.5, 16.2, 14.9]);\nconst payload = exportForPlotEngine(heights, 'histogram', { title: 'Pine Stand Heights' });\nreturn { kind: payload.kind, chartKind: payload.chartKind, layers: payload.scene.layers.length };"
            },
            {
              "id": "faststats-exporttable",
              "groupId": "faststats-graphics-tables-exports",
              "name": "exportTable",
              "title": "exportTable (faststats/serialization)",
              "kind": "function",
              "subpath": "faststats/serialization",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"faststats/serialization\".",
              "definition": "Thuộc hợp đồng công khai (faststats/serialization) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/serialization",
                  "purpose": "Subpath export ./serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportTable } from 'faststats/serialization';",
                "parameters": []
              },
              "exampleCode": "import { exportTable } from 'faststats/serialization';\nconst table = exportTable(\n  [\n    { metric: 'Mean', value: 74.5 },\n    { metric: 'Median', value: 76.0 },\n  ],\n  { columns: ['metric', 'value'], headers: ['Statistic', 'Score'] },\n);\nreturn { kind: table.kind, rows: table.rows.length, headers: table.headers };"
            }
          ]
        }
      ]
    },
    {
      "id": "faststats-pillar-errors",
      "scope": "public",
      "name": "6. Lỗi, Kiểm định & Chẩn đoán",
      "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.",
      "groups": [
        {
          "id": "faststats-errors-serialization",
          "name": "6. Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.",
          "items": [
            {
              "id": "faststats-errorcode",
              "groupId": "faststats-errors-serialization",
              "name": "ErrorCode",
              "title": "ErrorCode (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm errors-serialization, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorCode } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ErrorCode } from 'faststats/types';\n\nreturn { exported: typeof ErrorCode, from: 'faststats/types' };"
            },
            {
              "id": "faststats-errordetails",
              "groupId": "faststats-errors-serialization",
              "name": "ErrorDetails",
              "title": "ErrorDetails (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm errors-serialization, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorDetails } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ErrorDetails } from 'faststats/types';\n\nreturn { exported: typeof ErrorDetails, from: 'faststats/types' };"
            },
            {
              "id": "faststats-faststats-error-codes",
              "groupId": "faststats-errors-serialization",
              "name": "FASTSTATS_ERROR_CODES",
              "title": "FASTSTATS_ERROR_CODES (faststats/errors)",
              "kind": "const",
              "subpath": "faststats/errors",
              "summary": "Biểu tượng const thuộc nhóm errors-serialization, export từ \"faststats/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststats/errors) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FASTSTATS_ERROR_CODES } from 'faststats/errors';",
                "parameters": []
              },
              "exampleCode": "import { FASTSTATS_ERROR_CODES } from 'faststats/errors';\nconst codes = Object.keys(FASTSTATS_ERROR_CODES);\nreturn { count: codes.length, sampleCode: FASTSTATS_ERROR_CODES.INVALID_INPUT };"
            },
            {
              "id": "faststats-faststatserror",
              "groupId": "faststats-errors-serialization",
              "name": "FastStatsError",
              "title": "FastStatsError (faststats/errors)",
              "kind": "class",
              "subpath": "faststats/errors",
              "summary": "Biểu tượng class thuộc nhóm errors-serialization, export từ \"faststats/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststats/errors) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastStatsError } from 'faststats/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastStatsError, FASTSTATS_ERROR_CODES } from 'faststats/errors';\nconst err = new FastStatsError(\n  FASTSTATS_ERROR_CODES.INVALID_OPTION,\n  'statQuantile',\n  'Quantile probability p must be in [0, 1].',\n  { received: 1.4 },\n);\nreturn { code: err.code, operation: err.operation };"
            },
            {
              "id": "faststats-formatnumber",
              "groupId": "faststats-errors-serialization",
              "name": "formatNumber",
              "title": "formatNumber (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatNumber } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { formatNumber } from 'faststats';\nconst formatted = formatNumber(3.1415926, { precision: 3, locale: 'en', trimTrailingZeros: true });\nreturn { formatted };"
            },
            {
              "id": "faststats-iscompatible",
              "groupId": "faststats-errors-serialization",
              "name": "isCompatible",
              "title": "isCompatible (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isCompatible } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, createSeries, isCompatible } from 'faststats';\nconst batchA = createRaw('batch_a', [10.1, 10.3, 9.9]);\nconst batchB = createRaw('batch_b', [10.0, 10.2, 10.4]);\nconst trend = createSeries('batch_trend', [{ t: 1, y: 10.1 }, { t: 2, y: 10.3 }]);\nreturn { sameKind: isCompatible(batchA, batchB), diffKind: isCompatible(batchA, trend) };"
            },
            {
              "id": "faststats-isdatasettype",
              "groupId": "faststats-errors-serialization",
              "name": "isDatasetType",
              "title": "isDatasetType (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isDatasetType } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createGrouped, isDatasetType } from 'faststats';\nconst ageBins = createGrouped('age_brackets', [\n  { min: 18, max: 30, freq: 25 },\n  { min: 30, max: 45, freq: 40 },\n]);\nreturn { isGrouped: isDatasetType(ageBins, 'grouped'), isRaw: isDatasetType(ageBins, 'raw') };"
            },
            {
              "id": "faststats-isfaststatserror",
              "groupId": "faststats-errors-serialization",
              "name": "isFastStatsError",
              "title": "isFastStatsError (faststats/errors)",
              "kind": "function",
              "subpath": "faststats/errors",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"faststats/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststats/errors) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastStatsError } from 'faststats/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastStatsError, FASTSTATS_ERROR_CODES, isFastStatsError } from 'faststats/errors';\nconst err = new FastStatsError(FASTSTATS_ERROR_CODES.NOT_FOUND, 'get', 'Dataset not found.');\nreturn { isFsErr: isFastStatsError(err), isPlainErr: isFastStatsError(new Error('plain')) };"
            },
            {
              "id": "faststats-isfaststatserrorcode",
              "groupId": "faststats-errors-serialization",
              "name": "isFastStatsErrorCode",
              "title": "isFastStatsErrorCode (faststats/errors)",
              "kind": "function",
              "subpath": "faststats/errors",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"faststats/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststats/errors) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastStatsErrorCode } from 'faststats/errors';",
                "parameters": []
              },
              "exampleCode": "import { isFastStatsErrorCode } from 'faststats/errors';\nreturn { valid: isFastStatsErrorCode('WRONG_KIND'), invalid: isFastStatsErrorCode('UNKNOWN_99') };"
            },
            {
              "id": "faststats-isvaliddataset",
              "groupId": "faststats-errors-serialization",
              "name": "isValidDataset",
              "title": "isValidDataset (faststats)",
              "kind": "function",
              "subpath": "faststats",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isValidDataset } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, isValidDataset } from 'faststats';\nconst heartRates = createRaw('resting_hr', [62, 68, 65, 71, 64]);\nreturn { validDataset: isValidDataset(heartRates), invalidPlainObj: isValidDataset({ foo: 1 }) };"
            }
          ]
        }
      ]
    },
    {
      "id": "faststats-pillar-types",
      "scope": "public",
      "name": "7. Hợp đồng TypeScript",
      "description": "Kiểu Options đầu vào, Models/Results đầu ra và hợp đồng SceneIR/Theme.",
      "groups": [
        {
          "id": "faststats-types-options",
          "name": "7a. Tham số đầu vào, Tùy chọn & Cấu hình",
          "description": "Các kiểu Options, Input, Config, Spec, Params, Policy và Rule truyền vào hàm.",
          "items": [
            {
              "id": "faststats-abortsignallike",
              "groupId": "faststats-types-options",
              "name": "AbortSignalLike",
              "title": "AbortSignalLike (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AbortSignalLike } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { AbortSignalLike } from 'faststats/types';\n\nreturn { exported: typeof AbortSignalLike, from: 'faststats/types' };"
            },
            {
              "id": "faststats-canvasrenderoptions",
              "groupId": "faststats-types-options",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderOptions } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasRenderOptions } from 'faststats/types';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'faststats/types' };"
            },
            {
              "id": "faststats-contextoptions",
              "groupId": "faststats-types-options",
              "name": "ContextOptions",
              "title": "ContextOptions (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextOptions } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextOptions } from 'faststats/types';\n\nreturn { exported: typeof ContextOptions, from: 'faststats/types' };"
            },
            {
              "id": "faststats-contextsettings",
              "groupId": "faststats-types-options",
              "name": "ContextSettings",
              "title": "ContextSettings (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextSettings } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextSettings } from 'faststats/types';\n\nreturn { exported: typeof ContextSettings, from: 'faststats/types' };"
            },
            {
              "id": "faststats-delimitedoptions",
              "groupId": "faststats-types-options",
              "name": "DelimitedOptions",
              "title": "DelimitedOptions (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DelimitedOptions } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { DelimitedOptions } from 'faststats/types';\n\nreturn { exported: typeof DelimitedOptions, from: 'faststats/types' };"
            },
            {
              "id": "faststats-globalsetupoptions",
              "groupId": "faststats-types-options",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GlobalSetupOptions } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { GlobalSetupOptions } from 'faststats/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'faststats/types' };"
            },
            {
              "id": "faststats-sceneoptions",
              "groupId": "faststats-types-options",
              "name": "SceneOptions",
              "title": "SceneOptions (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneOptions } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { SceneOptions } from 'faststats/types';\n\nreturn { exported: typeof SceneOptions, from: 'faststats/types' };"
            },
            {
              "id": "faststats-svgrenderoptions",
              "groupId": "faststats-types-options",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgRenderOptions } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { SvgRenderOptions } from 'faststats/types';\n\nreturn { exported: typeof SvgRenderOptions, from: 'faststats/types' };"
            },
            {
              "id": "faststats-tableoptions",
              "groupId": "faststats-types-options",
              "name": "TableOptions",
              "title": "TableOptions (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TableOptions } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { TableOptions } from 'faststats/types';\n\nreturn { exported: typeof TableOptions, from: 'faststats/types' };"
            },
            {
              "id": "faststats-viewportoptions",
              "groupId": "faststats-types-options",
              "name": "ViewportOptions",
              "title": "ViewportOptions (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-options, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ViewportOptions } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ViewportOptions } from 'faststats/types';\n\nreturn { exported: typeof ViewportOptions, from: 'faststats/types' };"
            }
          ]
        },
        {
          "id": "faststats-types-models-results",
          "name": "7b. Mô hình Lõi, Kết quả & Payload",
          "description": "Thực thể dữ liệu/toán học lõi, kiểu Result, Payload, Summary, Report và Cache.",
          "items": [
            {
              "id": "faststats-baseentity",
              "groupId": "faststats-types-models-results",
              "name": "BaseEntity",
              "title": "BaseEntity (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BaseEntity } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { BaseEntity } from 'faststats/types';\n\nreturn { exported: typeof BaseEntity, from: 'faststats/types' };"
            },
            {
              "id": "faststats-bigrat",
              "groupId": "faststats-types-models-results",
              "name": "BigRat",
              "title": "BigRat (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BigRat } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { BigRat } from 'faststats/types';\n\nreturn { exported: typeof BigRat, from: 'faststats/types' };"
            },
            {
              "id": "faststats-bounds",
              "groupId": "faststats-types-models-results",
              "name": "Bounds",
              "title": "Bounds (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Bounds } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { Bounds } from 'faststats/types';\n\nreturn { exported: typeof Bounds, from: 'faststats/types' };"
            },
            {
              "id": "faststats-circleprimitive",
              "groupId": "faststats-types-models-results",
              "name": "CirclePrimitive",
              "title": "CirclePrimitive (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CirclePrimitive } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { CirclePrimitive } from 'faststats/types';\n\nreturn { exported: typeof CirclePrimitive, from: 'faststats/types' };"
            },
            {
              "id": "faststats-contextstore",
              "groupId": "faststats-types-models-results",
              "name": "ContextStore",
              "title": "ContextStore (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ContextStore } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ContextStore } from 'faststats/types';\n\nreturn { exported: typeof ContextStore, from: 'faststats/types' };"
            },
            {
              "id": "faststats-coreentitykind",
              "groupId": "faststats-types-models-results",
              "name": "CoreEntityKind",
              "title": "CoreEntityKind (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CoreEntityKind } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { CoreEntityKind } from 'faststats/types';\n\nreturn { exported: typeof CoreEntityKind, from: 'faststats/types' };"
            },
            {
              "id": "faststats-faststatscontext",
              "groupId": "faststats-types-models-results",
              "name": "FastStatsContext",
              "title": "FastStatsContext (faststats)",
              "kind": "class",
              "subpath": "faststats",
              "summary": "Biểu tượng class thuộc nhóm types-models-results, export từ \"faststats\".",
              "definition": "Thuộc hợp đồng công khai (faststats) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastStatsContext } from 'faststats';",
                "parameters": []
              },
              "exampleCode": "import { FastStatsContext, createRaw } from 'faststats';\nconst ctx = new FastStatsContext({ locale: 'en', theme: 'nordic-textbook' });\nconst ds = createRaw('soil_ph', [6.4, 6.8, 6.5, 7.1]);\nctx.register(ds);\nreturn { hasDs: ctx.has('soil_ph'), ids: ctx.list() };"
            },
            {
              "id": "faststats-hittestresult",
              "groupId": "faststats-types-models-results",
              "name": "HitTestResult",
              "title": "HitTestResult (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HitTestResult } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { HitTestResult } from 'faststats/types';\n\nreturn { exported: typeof HitTestResult, from: 'faststats/types' };"
            },
            {
              "id": "faststats-identifier",
              "groupId": "faststats-types-models-results",
              "name": "Identifier",
              "title": "Identifier (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Identifier } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { Identifier } from 'faststats/types';\n\nreturn { exported: typeof Identifier, from: 'faststats/types' };"
            },
            {
              "id": "faststats-legenditem",
              "groupId": "faststats-types-models-results",
              "name": "LegendItem",
              "title": "LegendItem (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LegendItem } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { LegendItem } from 'faststats/types';\n\nreturn { exported: typeof LegendItem, from: 'faststats/types' };"
            },
            {
              "id": "faststats-lineprimitive",
              "groupId": "faststats-types-models-results",
              "name": "LinePrimitive",
              "title": "LinePrimitive (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinePrimitive } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { LinePrimitive } from 'faststats/types';\n\nreturn { exported: typeof LinePrimitive, from: 'faststats/types' };"
            },
            {
              "id": "faststats-mathvalue",
              "groupId": "faststats-types-models-results",
              "name": "MathValue",
              "title": "MathValue (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MathValue } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { MathValue } from 'faststats/types';\n\nreturn { exported: typeof MathValue, from: 'faststats/types' };"
            },
            {
              "id": "faststats-payload",
              "groupId": "faststats-types-models-results",
              "name": "Payload",
              "title": "Payload (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Payload } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { Payload } from 'faststats/types';\n\nreturn { exported: typeof Payload, from: 'faststats/types' };"
            },
            {
              "id": "faststats-point2d",
              "groupId": "faststats-types-models-results",
              "name": "Point2D",
              "title": "Point2D (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Point2D } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { Point2D } from 'faststats/types';\n\nreturn { exported: typeof Point2D, from: 'faststats/types' };"
            },
            {
              "id": "faststats-polylineprimitive",
              "groupId": "faststats-types-models-results",
              "name": "PolylinePrimitive",
              "title": "PolylinePrimitive (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolylinePrimitive } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { PolylinePrimitive } from 'faststats/types';\n\nreturn { exported: typeof PolylinePrimitive, from: 'faststats/types' };"
            },
            {
              "id": "faststats-rectprimitive",
              "groupId": "faststats-types-models-results",
              "name": "RectPrimitive",
              "title": "RectPrimitive (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RectPrimitive } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { RectPrimitive } from 'faststats/types';\n\nreturn { exported: typeof RectPrimitive, from: 'faststats/types' };"
            },
            {
              "id": "faststats-table",
              "groupId": "faststats-types-models-results",
              "name": "Table",
              "title": "Table (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Table } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { Table } from 'faststats/types';\n\nreturn { exported: typeof Table, from: 'faststats/types' };"
            },
            {
              "id": "faststats-textprimitive",
              "groupId": "faststats-types-models-results",
              "name": "TextPrimitive",
              "title": "TextPrimitive (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TextPrimitive } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { TextPrimitive } from 'faststats/types';\n\nreturn { exported: typeof TextPrimitive, from: 'faststats/types' };"
            },
            {
              "id": "faststats-tickset",
              "groupId": "faststats-types-models-results",
              "name": "TickSet",
              "title": "TickSet (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-models-results, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TickSet } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { TickSet } from 'faststats/types';\n\nreturn { exported: typeof TickSet, from: 'faststats/types' };"
            }
          ]
        },
        {
          "id": "faststats-types-graphics-theme",
          "name": "7c. Hợp đồng Đồ họa, SceneIR & Theme",
          "description": "Kiểu node SceneIR, driver/handle SVG & Canvas, tọa độ khung nhìn và cấu trúc Theme.",
          "items": [
            {
              "id": "faststats-canvas2dcontextlike",
              "groupId": "faststats-types-graphics-theme",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Canvas2DContextLike } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { Canvas2DContextLike } from 'faststats/types';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'faststats/types' };"
            },
            {
              "id": "faststats-canvaslike",
              "groupId": "faststats-types-graphics-theme",
              "name": "CanvasLike",
              "title": "CanvasLike (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasLike } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasLike } from 'faststats/types';\n\nreturn { exported: typeof CanvasLike, from: 'faststats/types' };"
            },
            {
              "id": "faststats-canvasrendersummary",
              "groupId": "faststats-types-graphics-theme",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderSummary } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { CanvasRenderSummary } from 'faststats/types';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'faststats/types' };"
            },
            {
              "id": "faststats-latexlabel",
              "groupId": "faststats-types-graphics-theme",
              "name": "LatexLabel",
              "title": "LatexLabel (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatexLabel } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { LatexLabel } from 'faststats/types';\n\nreturn { exported: typeof LatexLabel, from: 'faststats/types' };"
            },
            {
              "id": "faststats-layer",
              "groupId": "faststats-types-graphics-theme",
              "name": "Layer",
              "title": "Layer (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Layer } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { Layer } from 'faststats/types';\n\nreturn { exported: typeof Layer, from: 'faststats/types' };"
            },
            {
              "id": "faststats-sceneir",
              "groupId": "faststats-types-graphics-theme",
              "name": "SceneIR",
              "title": "SceneIR (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneIR } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { SceneIR } from 'faststats/types';\n\nreturn { exported: typeof SceneIR, from: 'faststats/types' };"
            },
            {
              "id": "faststats-sceneprimitive",
              "groupId": "faststats-types-graphics-theme",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ScenePrimitive } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ScenePrimitive } from 'faststats/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'faststats/types' };"
            },
            {
              "id": "faststats-stroke",
              "groupId": "faststats-types-graphics-theme",
              "name": "Stroke",
              "title": "Stroke (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Stroke } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { Stroke } from 'faststats/types';\n\nreturn { exported: typeof Stroke, from: 'faststats/types' };"
            },
            {
              "id": "faststats-thememeta",
              "groupId": "faststats-types-graphics-theme",
              "name": "ThemeMeta",
              "title": "ThemeMeta (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeMeta } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeMeta } from 'faststats/types';\n\nreturn { exported: typeof ThemeMeta, from: 'faststats/types' };"
            },
            {
              "id": "faststats-themeslot",
              "groupId": "faststats-types-graphics-theme",
              "name": "ThemeSlot",
              "title": "ThemeSlot (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlot } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSlot } from 'faststats/types';\n\nreturn { exported: typeof ThemeSlot, from: 'faststats/types' };"
            },
            {
              "id": "faststats-themeslots",
              "groupId": "faststats-types-graphics-theme",
              "name": "ThemeSlots",
              "title": "ThemeSlots (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlots } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { ThemeSlots } from 'faststats/types';\n\nreturn { exported: typeof ThemeSlots, from: 'faststats/types' };"
            },
            {
              "id": "faststats-viewport",
              "groupId": "faststats-types-graphics-theme",
              "name": "Viewport",
              "title": "Viewport (faststats/types)",
              "kind": "type",
              "subpath": "faststats/types",
              "summary": "Biểu tượng type thuộc nhóm types-graphics-theme, export từ \"faststats/types\".",
              "definition": "Thuộc hợp đồng công khai (faststats/types) của faststats v2.0.0.",
              "modules": [
                {
                  "name": "faststats/types",
                  "purpose": "Subpath export ./types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Viewport } from 'faststats/types';",
                "parameters": []
              },
              "exampleCode": "import { Viewport } from 'faststats/types';\n\nreturn { exported: typeof Viewport, from: 'faststats/types' };"
            }
          ]
        }
      ]
    },
    {
      "id": "faststats-internal",
      "scope": "internal",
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
