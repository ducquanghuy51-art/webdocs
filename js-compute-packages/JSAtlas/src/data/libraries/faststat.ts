import type { JsLibrary } from '../../types/atlas';

export const faststatLibrary: JsLibrary = {
  "id": "faststat",
  "name": "FastStat",
  "packageName": "faststat",
  "version": "3.0.0",
  "description": "Engine tính toán thống kê xác định với SceneIR, driver SVG/Canvas, bộ theme WCAG và xuất dữ liệu biểu đồ.",
  "majorGroups": [
    {
      "id": "faststat-pillar-config",
      "scope": "public",
      "name": "1. Cấu hình, Phiên bản & Ngữ cảnh",
      "description": "Khởi tạo workspace/context/registry, phiên bản và cấu hình toàn cục.",
      "groups": [
        {
          "id": "faststat-config-context",
          "name": "1. Cấu hình, Phiên bản & Ngữ cảnh",
          "description": "Khởi tạo workspace/context/registry, phiên bản, cấu hình và metadata.",
          "items": [
            {
              "id": "faststat-bp-per-inch",
              "groupId": "faststat-config-context",
              "name": "BP_PER_INCH",
              "title": "BP_PER_INCH (faststat)",
              "kind": "const",
              "subpath": "faststat",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BP_PER_INCH } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { BP_PER_INCH } from 'faststat';\n\nreturn { constant: 'BP_PER_INCH', value: BP_PER_INCH };"
            },
            {
              "id": "faststat-configureglobal",
              "groupId": "faststat-config-context",
              "name": "configureGlobal",
              "title": "configureGlobal (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { configureGlobal } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'faststat';\n\nconfigureGlobal({ precision: 6 });\nreturn getGlobalSetup();"
            },
            {
              "id": "faststat-createcontext",
              "groupId": "faststat-config-context",
              "name": "createContext",
              "title": "createContext (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContext } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createContext } from 'faststat';\n\nconst ctx = createContext();\nreturn { created: true, methods: Object.getOwnPropertyNames(Object.getPrototypeOf(ctx)).filter((m) => m !== 'constructor').length };"
            },
            {
              "id": "faststat-default-meta",
              "groupId": "faststat-config-context",
              "name": "DEFAULT_META",
              "title": "DEFAULT_META (faststat)",
              "kind": "const",
              "subpath": "faststat",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DEFAULT_META } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'DEFAULT_META', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-defaultcontext",
              "groupId": "faststat-config-context",
              "name": "defaultContext",
              "title": "defaultContext (faststat)",
              "kind": "const",
              "subpath": "faststat",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defaultContext } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { defaultContext } from 'faststat';\n\nreturn { hasDefaultContext: Boolean(defaultContext), keys: Object.keys(defaultContext ?? {}).slice(0, 6) };"
            },
            {
              "id": "faststat-epsilon",
              "groupId": "faststat-config-context",
              "name": "EPSILON",
              "title": "EPSILON (faststat)",
              "kind": "const",
              "subpath": "faststat",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EPSILON } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { EPSILON } from 'faststat';\n\nreturn { constant: 'EPSILON', value: EPSILON };"
            },
            {
              "id": "faststat-faststatcontext",
              "groupId": "faststat-config-context",
              "name": "FastStatContext",
              "title": "FastStatContext (faststat)",
              "kind": "class",
              "subpath": "faststat",
              "summary": "Biểu tượng class thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastStatContext } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { FastStatContext } from 'faststat';\n\nconst ctx = new FastStatContext();\nreturn { className: 'FastStatContext', ready: Boolean(ctx) };"
            },
            {
              "id": "faststat-getglobalsetup",
              "groupId": "faststat-config-context",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getGlobalSetup } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'faststat';\n\nconfigureGlobal({ precision: 6 });\nreturn getGlobalSetup();"
            },
            {
              "id": "faststat-pgf-default-line-width-pt",
              "groupId": "faststat-config-context",
              "name": "PGF_DEFAULT_LINE_WIDTH_PT",
              "title": "PGF_DEFAULT_LINE_WIDTH_PT (faststat)",
              "kind": "const",
              "subpath": "faststat",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PGF_DEFAULT_LINE_WIDTH_PT } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { PGF_DEFAULT_LINE_WIDTH_PT } from 'faststat';\n\nreturn { constant: 'PGF_DEFAULT_LINE_WIDTH_PT', value: PGF_DEFAULT_LINE_WIDTH_PT };"
            },
            {
              "id": "faststat-pt-per-inch",
              "groupId": "faststat-config-context",
              "name": "PT_PER_INCH",
              "title": "PT_PER_INCH (faststat)",
              "kind": "const",
              "subpath": "faststat",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PT_PER_INCH } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { PT_PER_INCH } from 'faststat';\n\nreturn { constant: 'PT_PER_INCH', value: PT_PER_INCH };"
            },
            {
              "id": "faststat-requireversion",
              "groupId": "faststat-config-context",
              "name": "requireVersion",
              "title": "requireVersion (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { requireVersion } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { VERSION, requireVersion } from 'faststat';\n\nrequireVersion('1.0.0');\nreturn { required: '>=1.0.0', current: VERSION, ok: true };"
            },
            {
              "id": "faststat-version",
              "groupId": "faststat-config-context",
              "name": "VERSION",
              "title": "VERSION (faststat)",
              "kind": "const",
              "subpath": "faststat",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { VERSION } from 'faststat';\n\nreturn { version: VERSION };"
            },
            {
              "id": "faststat-version-date",
              "groupId": "faststat-config-context",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (faststat)",
              "kind": "const",
              "subpath": "faststat",
              "summary": "Biểu tượng const thuộc nhóm config-context, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION_DATE } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { VERSION_DATE } from 'faststat';\n\nreturn { versionDate: VERSION_DATE };"
            }
          ]
        }
      ]
    },
    {
      "id": "faststat-pillar-data",
      "scope": "public",
      "name": "2. Khởi tạo & Biến đổi Dữ liệu",
      "description": "Tạo thực thể, phân phối đặc biệt, biến đổi, lọc và quản lý trạng thái.",
      "groups": [
        {
          "id": "faststat-data-create",
          "name": "2a. Khởi tạo Đối tượng & Dữ liệu",
          "description": "Tạo thực thể hình học, hàm số, đồ thị và tập dữ liệu gốc.",
          "items": [
            {
              "id": "faststat-createbivariate",
              "groupId": "faststat-data-create",
              "name": "createBivariate",
              "title": "createBivariate (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createBivariate } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createBivariate', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createbivariatelists",
              "groupId": "faststat-data-create",
              "name": "createBivariateLists",
              "title": "createBivariateLists (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createBivariateLists } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createBivariateLists', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createbivariateweighted",
              "groupId": "faststat-data-create",
              "name": "createBivariateWeighted",
              "title": "createBivariateWeighted (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createBivariateWeighted } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createBivariateWeighted', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createcategorical",
              "groupId": "faststat-data-create",
              "name": "createCategorical",
              "title": "createCategorical (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createCategorical } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createCategorical', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createcategoricallists",
              "groupId": "faststat-data-create",
              "name": "createCategoricalLists",
              "title": "createCategoricalLists (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createCategoricalLists } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createCategoricalLists', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createcategoricalraw",
              "groupId": "faststat-data-create",
              "name": "createCategoricalRaw",
              "title": "createCategoricalRaw (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createCategoricalRaw } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createCategoricalRaw', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createcontingency",
              "groupId": "faststat-data-create",
              "name": "createContingency",
              "title": "createContingency (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContingency } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createContingency', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createcumfreq",
              "groupId": "faststat-data-create",
              "name": "createCumFreq",
              "title": "createCumFreq (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createCumFreq } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createCumFreq', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createcumrelfreq",
              "groupId": "faststat-data-create",
              "name": "createCumRelFreq",
              "title": "createCumRelFreq (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createCumRelFreq } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createCumRelFreq', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createdataset",
              "groupId": "faststat-data-create",
              "name": "createDataset",
              "title": "createDataset (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createDataset } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createDataset', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createemptydataset",
              "groupId": "faststat-data-create",
              "name": "createEmptyDataset",
              "title": "createEmptyDataset (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createEmptyDataset } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createEmptyDataset } from 'faststat';\n\nreturn { exported: typeof createEmptyDataset, from: 'faststat' };"
            },
            {
              "id": "faststat-createfreq",
              "groupId": "faststat-data-create",
              "name": "createFreq",
              "title": "createFreq (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createFreq } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createFreq', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createfreqfromtally",
              "groupId": "faststat-data-create",
              "name": "createFreqFromTally",
              "title": "createFreqFromTally (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createFreqFromTally } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createFreqFromTally', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createfreqlists",
              "groupId": "faststat-data-create",
              "name": "createFreqLists",
              "title": "createFreqLists (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createFreqLists } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createFreqLists', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createfreqtable",
              "groupId": "faststat-data-create",
              "name": "createFreqTable",
              "title": "createFreqTable (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createFreqTable } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createFreqTable', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategrouped",
              "groupId": "faststat-data-create",
              "name": "createGrouped",
              "title": "createGrouped (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGrouped } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGrouped', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupedbounds",
              "groupId": "faststat-data-create",
              "name": "createGroupedBounds",
              "title": "createGroupedBounds (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedBounds } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedBounds', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupedcumfreq",
              "groupId": "faststat-data-create",
              "name": "createGroupedCumFreq",
              "title": "createGroupedCumFreq (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedCumFreq } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedCumFreq', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupedcumfrequpper",
              "groupId": "faststat-data-create",
              "name": "createGroupedCumFreqUpper",
              "title": "createGroupedCumFreqUpper (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedCumFreqUpper } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedCumFreqUpper', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupeddensity",
              "groupId": "faststat-data-create",
              "name": "createGroupedDensity",
              "title": "createGroupedDensity (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedDensity } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedDensity', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupedfromdiscretebins",
              "groupId": "faststat-data-create",
              "name": "createGroupedFromDiscreteBins",
              "title": "createGroupedFromDiscreteBins (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedFromDiscreteBins } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedFromDiscreteBins', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupedlists",
              "groupId": "faststat-data-create",
              "name": "createGroupedLists",
              "title": "createGroupedLists (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedLists } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedLists', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupedmidpoints",
              "groupId": "faststat-data-create",
              "name": "createGroupedMidpoints",
              "title": "createGroupedMidpoints (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedMidpoints } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedMidpoints', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupedmidpointslists",
              "groupId": "faststat-data-create",
              "name": "createGroupedMidpointsLists",
              "title": "createGroupedMidpointsLists (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedMidpointsLists } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedMidpointsLists', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupedrelfreq",
              "groupId": "faststat-data-create",
              "name": "createGroupedRelFreq",
              "title": "createGroupedRelFreq (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedRelFreq } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedRelFreq', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupedrelfreqlists",
              "groupId": "faststat-data-create",
              "name": "createGroupedRelFreqLists",
              "title": "createGroupedRelFreqLists (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedRelFreqLists } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedRelFreqLists', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupedtable",
              "groupId": "faststat-data-create",
              "name": "createGroupedTable",
              "title": "createGroupedTable (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedTable } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedTable', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategroupeduniform",
              "groupId": "faststat-data-create",
              "name": "createGroupedUniform",
              "title": "createGroupedUniform (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGroupedUniform } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGroupedUniform', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createmultiseries",
              "groupId": "faststat-data-create",
              "name": "createMultiSeries",
              "title": "createMultiSeries (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createMultiSeries } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createMultiSeries', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createraw",
              "groupId": "faststat-data-create",
              "name": "createRaw",
              "title": "Khởi tạo tập dữ liệu thô (RawDataset)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Tạo RawDataset bất biến từ mảng số liệu để tính thống kê mô tả.",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createRaw(values: NumericInput[], options?: ConstructorOptions): RawDataset",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, statSDSample } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nreturn {\n  mean: statMean(ds),\n  median: statMedian(ds),\n  sdSample: statSDSample(ds),\n};"
            },
            {
              "id": "faststat-createrawmatrix",
              "groupId": "faststat-data-create",
              "name": "createRawMatrix",
              "title": "createRawMatrix (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRawMatrix } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createRawMatrix', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createrawrange",
              "groupId": "faststat-data-create",
              "name": "createRawRange",
              "title": "createRawRange (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRawRange } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createRawRange', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createrawrepeat",
              "groupId": "faststat-data-create",
              "name": "createRawRepeat",
              "title": "createRawRepeat (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRawRepeat } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createRawRepeat', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createrawunsorted",
              "groupId": "faststat-data-create",
              "name": "createRawUnsorted",
              "title": "createRawUnsorted (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRawUnsorted } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createRawUnsorted', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createrelfreq",
              "groupId": "faststat-data-create",
              "name": "createRelFreq",
              "title": "createRelFreq (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRelFreq } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createRelFreq', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createrelfreqlists",
              "groupId": "faststat-data-create",
              "name": "createRelFreqLists",
              "title": "createRelFreqLists (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRelFreqLists } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createRelFreqLists', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createseries",
              "groupId": "faststat-data-create",
              "name": "createSeries",
              "title": "createSeries (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSeries } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createSeries', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createserieslists",
              "groupId": "faststat-data-create",
              "name": "createSeriesLists",
              "title": "createSeriesLists (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-create, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSeriesLists } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createSeriesLists', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            }
          ]
        },
        {
          "id": "faststat-data-special",
          "name": "2b. Dựng Hình Đặc biệt & Phân phối",
          "description": "Đối tượng dẫn xuất chuyên sâu: điểm đặc biệt tam giác, phép biến hình, phân phối xác suất.",
          "items": [
            {
              "id": "faststat-createbernoulli",
              "groupId": "faststat-data-special",
              "name": "createBernoulli",
              "title": "createBernoulli (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createBernoulli } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createBernoulli', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createbinomial",
              "groupId": "faststat-data-special",
              "name": "createBinomial",
              "title": "createBinomial (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createBinomial } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createBinomial', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creatediscreteuniform",
              "groupId": "faststat-data-special",
              "name": "createDiscreteUniform",
              "title": "createDiscreteUniform (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createDiscreteUniform } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createDiscreteUniform', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creategeometrictruncated",
              "groupId": "faststat-data-special",
              "name": "createGeometricTruncated",
              "title": "createGeometricTruncated (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGeometricTruncated } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createGeometricTruncated', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createhypergeometric",
              "groupId": "faststat-data-special",
              "name": "createHypergeometric",
              "title": "createHypergeometric (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createHypergeometric } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createHypergeometric', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-createrv",
              "groupId": "faststat-data-special",
              "name": "createRV",
              "title": "createRV (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRV } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createRV', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creatervautolast",
              "groupId": "faststat-data-special",
              "name": "createRVAutoLast",
              "title": "createRVAutoLast (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRVAutoLast } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createRVAutoLast', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creatervcumdist",
              "groupId": "faststat-data-special",
              "name": "createRVCumDist",
              "title": "createRVCumDist (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRVCumDist } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createRVCumDist', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creatervlists",
              "groupId": "faststat-data-special",
              "name": "createRVLists",
              "title": "createRVLists (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRVLists } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createRVLists', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-creatervtable",
              "groupId": "faststat-data-special",
              "name": "createRVTable",
              "title": "createRVTable (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-special, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRVTable } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statMedian, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn { api: 'createRVTable', mean: statMean(ds), median: statMedian(ds), svg: new SvgDriver().renderToString(scene) };"
            }
          ]
        },
        {
          "id": "faststat-data-transform",
          "name": "2c. Biến đổi, Lọc & Trạng thái",
          "description": "Biến đổi, lọc, chuẩn hóa dữ liệu, quản lý metadata và trạng thái Context.",
          "items": [
            {
              "id": "faststat-appenditems",
              "groupId": "faststat-data-transform",
              "name": "appendItems",
              "title": "appendItems (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { appendItems } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'appendItems', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-center",
              "groupId": "faststat-data-transform",
              "name": "center",
              "title": "center (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { center } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'center', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-clonedataset",
              "groupId": "faststat-data-transform",
              "name": "cloneDataset",
              "title": "cloneDataset (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { cloneDataset } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'cloneDataset', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-concatseries",
              "groupId": "faststat-data-transform",
              "name": "concatSeries",
              "title": "concatSeries (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { concatSeries } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'concatSeries', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-conditionalslice",
              "groupId": "faststat-data-transform",
              "name": "conditionalSlice",
              "title": "conditionalSlice (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { conditionalSlice } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'conditionalSlice', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-convolverv",
              "groupId": "faststat-data-transform",
              "name": "convolveRV",
              "title": "convolveRV (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convolveRV } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'convolveRV', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-copymeta",
              "groupId": "faststat-data-transform",
              "name": "copyMeta",
              "title": "copyMeta (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { copyMeta } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'copyMeta', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-discretize",
              "groupId": "faststat-data-transform",
              "name": "discretize",
              "title": "discretize (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { discretize } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'discretize', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-expandtoraw",
              "groupId": "faststat-data-transform",
              "name": "expandToRaw",
              "title": "expandToRaw (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { expandToRaw } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'expandToRaw', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-extractaxis",
              "groupId": "faststat-data-transform",
              "name": "extractAxis",
              "title": "extractAxis (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { extractAxis } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'extractAxis', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-extractseries",
              "groupId": "faststat-data-transform",
              "name": "extractSeries",
              "title": "extractSeries (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { extractSeries } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'extractSeries', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-filterdataset",
              "groupId": "faststat-data-transform",
              "name": "filterDataset",
              "title": "filterDataset (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { filterDataset } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'filterDataset', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-getmeta",
              "groupId": "faststat-data-transform",
              "name": "getMeta",
              "title": "getMeta (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getMeta } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'getMeta', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-groupquantiles",
              "groupId": "faststat-data-transform",
              "name": "groupQuantiles",
              "title": "groupQuantiles (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { groupQuantiles } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'groupQuantiles', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-groupraw",
              "groupId": "faststat-data-transform",
              "name": "groupRaw",
              "title": "groupRaw (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { groupRaw } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'groupRaw', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-hasmeta",
              "groupId": "faststat-data-transform",
              "name": "hasMeta",
              "title": "hasMeta (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hasMeta } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'hasMeta', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-mapbivariate",
              "groupId": "faststat-data-transform",
              "name": "mapBivariate",
              "title": "mapBivariate (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { mapBivariate } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'mapBivariate', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-mapcells",
              "groupId": "faststat-data-transform",
              "name": "mapCells",
              "title": "mapCells (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { mapCells } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'mapCells', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-mapmultiseries",
              "groupId": "faststat-data-transform",
              "name": "mapMultiSeries",
              "title": "mapMultiSeries (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { mapMultiSeries } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'mapMultiSeries', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-maprows",
              "groupId": "faststat-data-transform",
              "name": "mapRows",
              "title": "mapRows (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { mapRows } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'mapRows', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-marginalize",
              "groupId": "faststat-data-transform",
              "name": "marginalize",
              "title": "marginalize (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { marginalize } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'marginalize', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-mergedatasets",
              "groupId": "faststat-data-transform",
              "name": "mergeDatasets",
              "title": "mergeDatasets (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { mergeDatasets } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'mergeDatasets', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-normalizeweights",
              "groupId": "faststat-data-transform",
              "name": "normalizeWeights",
              "title": "normalizeWeights (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { normalizeWeights } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'normalizeWeights', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-rebin",
              "groupId": "faststat-data-transform",
              "name": "rebin",
              "title": "rebin (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { rebin } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'rebin', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-removemeta",
              "groupId": "faststat-data-transform",
              "name": "removeMeta",
              "title": "removeMeta (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { removeMeta } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'removeMeta', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-scaleminmax",
              "groupId": "faststat-data-transform",
              "name": "scaleMinMax",
              "title": "scaleMinMax (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { scaleMinMax } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'scaleMinMax', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-setmeta",
              "groupId": "faststat-data-transform",
              "name": "setMeta",
              "title": "setMeta (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { setMeta } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'setMeta', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-slicedataset",
              "groupId": "faststat-data-transform",
              "name": "sliceDataset",
              "title": "sliceDataset (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { sliceDataset } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'sliceDataset', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-sortdataset",
              "groupId": "faststat-data-transform",
              "name": "sortDataset",
              "title": "sortDataset (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { sortDataset } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'sortDataset', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-standardize",
              "groupId": "faststat-data-transform",
              "name": "standardize",
              "title": "standardize (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { standardize } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'standardize', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-topk",
              "groupId": "faststat-data-transform",
              "name": "topK",
              "title": "topK (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { topK } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'topK', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-transformlinear",
              "groupId": "faststat-data-transform",
              "name": "transformLinear",
              "title": "transformLinear (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { transformLinear } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'transformLinear', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-transformmap",
              "groupId": "faststat-data-transform",
              "name": "transformMap",
              "title": "transformMap (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { transformMap } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'transformMap', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-trimoutliers",
              "groupId": "faststat-data-transform",
              "name": "trimOutliers",
              "title": "trimOutliers (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { trimOutliers } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'trimOutliers', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-trimpercent",
              "groupId": "faststat-data-transform",
              "name": "trimPercent",
              "title": "trimPercent (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { trimPercent } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'trimPercent', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-zipbivariate",
              "groupId": "faststat-data-transform",
              "name": "zipBivariate",
              "title": "zipBivariate (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm data-transform, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { zipBivariate } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'zipBivariate', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            }
          ]
        }
      ]
    },
    {
      "id": "faststat-pillar-compute",
      "scope": "public",
      "name": "3. Tính toán, Giải thuật & Kiểm tra",
      "description": "Chỉ số cơ bản, giải thuật lõi, giải tích, suy diễn và vị từ kiểm tra.",
      "groups": [
        {
          "id": "faststat-compute-metrics",
          "name": "3a. Chỉ số, Thuộc tính & Khảo sát Cơ bản",
          "description": "Tính đại lượng cơ bản, thống kê mô tả, khảo sát hàm sơ cấp và truy xuất thuộc tính.",
          "items": [
            {
              "id": "faststat-evalmathexpr",
              "groupId": "faststat-compute-metrics",
              "name": "evalMathExpr",
              "title": "evalMathExpr (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { evalMathExpr } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'evalMathExpr', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-formatsymbolicexpr",
              "groupId": "faststat-compute-metrics",
              "name": "formatSymbolicExpr",
              "title": "formatSymbolicExpr (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatSymbolicExpr } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { formatSymbolicExpr } from 'faststat';\n\nreturn { exported: typeof formatSymbolicExpr, from: 'faststat' };"
            },
            {
              "id": "faststat-formatsymbolicsteps",
              "groupId": "faststat-compute-metrics",
              "name": "formatSymbolicSteps",
              "title": "formatSymbolicSteps (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatSymbolicSteps } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { formatSymbolicSteps } from 'faststat';\n\nreturn { exported: typeof formatSymbolicSteps, from: 'faststat' };"
            },
            {
              "id": "faststat-statbinwidthat",
              "groupId": "faststat-compute-metrics",
              "name": "statBinWidthAt",
              "title": "statBinWidthAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statBinWidthAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statBinWidthAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statBinWidthAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statBinWidthAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statcoltotal",
              "groupId": "faststat-compute-metrics",
              "name": "statColTotal",
              "title": "statColTotal (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statColTotal } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statColTotal } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statColTotal(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statColTotal': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statcumfreqat",
              "groupId": "faststat-compute-metrics",
              "name": "statCumFreqAt",
              "title": "statCumFreqAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCumFreqAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statCumFreqAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statCumFreqAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statCumFreqAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statcumfreqof",
              "groupId": "faststat-compute-metrics",
              "name": "statCumFreqOf",
              "title": "statCumFreqOf (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCumFreqOf } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statCumFreqOf } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statCumFreqOf(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statCumFreqOf': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statcv",
              "groupId": "faststat-compute-metrics",
              "name": "statCV",
              "title": "statCV (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCV } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statCV } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statCV(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statCV': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statdecile",
              "groupId": "faststat-compute-metrics",
              "name": "statDecile",
              "title": "statDecile (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statDecile } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statDecile } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statDecile(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statDecile': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statdensityat",
              "groupId": "faststat-compute-metrics",
              "name": "statDensityAt",
              "title": "statDensityAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statDensityAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statDensityAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statDensityAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statDensityAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statfreqat",
              "groupId": "faststat-compute-metrics",
              "name": "statFreqAt",
              "title": "statFreqAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statFreqAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statFreqAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statFreqAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statFreqAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statfreqof",
              "groupId": "faststat-compute-metrics",
              "name": "statFreqOf",
              "title": "statFreqOf (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statFreqOf } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statFreqOf } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statFreqOf(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statFreqOf': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statgeomean",
              "groupId": "faststat-compute-metrics",
              "name": "statGeoMean",
              "title": "statGeoMean (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statGeoMean } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statGeoMean } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statGeoMean(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statGeoMean': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statgetmetrics",
              "groupId": "faststat-compute-metrics",
              "name": "statGetMetrics",
              "title": "statGetMetrics (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statGetMetrics } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statGetMetrics } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statGetMetrics(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statGetMetrics': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statgetraw",
              "groupId": "faststat-compute-metrics",
              "name": "statGetRaw",
              "title": "statGetRaw (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statGetRaw } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statGetRaw } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statGetRaw(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statGetRaw': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statgroupcount",
              "groupId": "faststat-compute-metrics",
              "name": "statGroupCount",
              "title": "statGroupCount (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statGroupCount } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statGroupCount } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statGroupCount(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statGroupCount': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statharmonicmean",
              "groupId": "faststat-compute-metrics",
              "name": "statHarmonicMean",
              "title": "statHarmonicMean (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statHarmonicMean } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statHarmonicMean } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statHarmonicMean(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statHarmonicMean': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statiqr",
              "groupId": "faststat-compute-metrics",
              "name": "statIQR",
              "title": "statIQR (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statIQR } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statIQR } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statIQR(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statIQR': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statkurtosis",
              "groupId": "faststat-compute-metrics",
              "name": "statKurtosis",
              "title": "statKurtosis (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statKurtosis } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statKurtosis } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statKurtosis(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statKurtosis': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statlabelat",
              "groupId": "faststat-compute-metrics",
              "name": "statLabelAt",
              "title": "statLabelAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statLabelAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statLabelAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statLabelAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statLabelAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statlowerat",
              "groupId": "faststat-compute-metrics",
              "name": "statLowerAt",
              "title": "statLowerAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statLowerAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statLowerAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statLowerAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statLowerAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statmad",
              "groupId": "faststat-compute-metrics",
              "name": "statMAD",
              "title": "statMAD (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMAD } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMAD } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statMAD(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statMAD': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statmax",
              "groupId": "faststat-compute-metrics",
              "name": "statMax",
              "title": "statMax (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMax } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMax } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statMax(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statMax': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statmaxfreq",
              "groupId": "faststat-compute-metrics",
              "name": "statMaxFreq",
              "title": "statMaxFreq (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMaxFreq } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMaxFreq } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statMaxFreq(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statMaxFreq': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statmean",
              "groupId": "faststat-compute-metrics",
              "name": "statMean",
              "title": "statMean (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMean } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statMean(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statMean': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statmeanx",
              "groupId": "faststat-compute-metrics",
              "name": "statMeanX",
              "title": "statMeanX (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMeanX } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMeanX } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statMeanX(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statMeanX': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statmeany",
              "groupId": "faststat-compute-metrics",
              "name": "statMeanY",
              "title": "statMeanY (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMeanY } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMeanY } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statMeanY(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statMeanY': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statmedian",
              "groupId": "faststat-compute-metrics",
              "name": "statMedian",
              "title": "statMedian (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMedian } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMedian } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statMedian(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statMedian': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statmin",
              "groupId": "faststat-compute-metrics",
              "name": "statMin",
              "title": "statMin (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMin } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMin } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statMin(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statMin': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statmodalclass",
              "groupId": "faststat-compute-metrics",
              "name": "statModalClass",
              "title": "statModalClass (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statModalClass } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statModalClass } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statModalClass(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statModalClass': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statmode",
              "groupId": "faststat-compute-metrics",
              "name": "statMode",
              "title": "statMode (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statMode } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMode } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statMode(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statMode': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statn",
              "groupId": "faststat-compute-metrics",
              "name": "statN",
              "title": "statN (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statN } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statN } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statN(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statN': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statpercentat",
              "groupId": "faststat-compute-metrics",
              "name": "statPercentAt",
              "title": "statPercentAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statPercentAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statPercentAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statPercentAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statPercentAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statpercentile",
              "groupId": "faststat-compute-metrics",
              "name": "statPercentile",
              "title": "statPercentile (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statPercentile } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statPercentile } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statPercentile(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statPercentile': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statquartile",
              "groupId": "faststat-compute-metrics",
              "name": "statQuartile",
              "title": "statQuartile (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statQuartile } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statQuartile } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statQuartile(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statQuartile': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statquartilecoeff",
              "groupId": "faststat-compute-metrics",
              "name": "statQuartileCoeff",
              "title": "statQuartileCoeff (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statQuartileCoeff } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statQuartileCoeff } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statQuartileCoeff(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statQuartileCoeff': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statrange",
              "groupId": "faststat-compute-metrics",
              "name": "statRange",
              "title": "statRange (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statRange } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statRange } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statRange(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statRange': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statrelfreqat",
              "groupId": "faststat-compute-metrics",
              "name": "statRelFreqAt",
              "title": "statRelFreqAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statRelFreqAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statRelFreqAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statRelFreqAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statRelFreqAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statrowtotal",
              "groupId": "faststat-compute-metrics",
              "name": "statRowTotal",
              "title": "statRowTotal (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statRowTotal } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statRowTotal } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statRowTotal(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statRowTotal': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statsdpop",
              "groupId": "faststat-compute-metrics",
              "name": "statSDPop",
              "title": "statSDPop (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSDPop } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSDPop } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statSDPop(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statSDPop': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statsdsample",
              "groupId": "faststat-compute-metrics",
              "name": "statSDSample",
              "title": "statSDSample (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSDSample } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSDSample } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statSDSample(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statSDSample': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statsdx",
              "groupId": "faststat-compute-metrics",
              "name": "statSDX",
              "title": "statSDX (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSDX } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSDX } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statSDX(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statSDX': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statsdy",
              "groupId": "faststat-compute-metrics",
              "name": "statSDY",
              "title": "statSDY (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSDY } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSDY } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statSDY(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statSDY': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statsem",
              "groupId": "faststat-compute-metrics",
              "name": "statSEM",
              "title": "statSEM (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSEM } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSEM } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statSEM(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statSEM': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statskewness",
              "groupId": "faststat-compute-metrics",
              "name": "statSkewness",
              "title": "statSkewness (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSkewness } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSkewness } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statSkewness(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statSkewness': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statstddev",
              "groupId": "faststat-compute-metrics",
              "name": "statStdDev",
              "title": "statStdDev (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statStdDev } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statStdDev } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statStdDev(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statStdDev': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statsumdevsq",
              "groupId": "faststat-compute-metrics",
              "name": "statSumDevSq",
              "title": "statSumDevSq (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSumDevSq } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSumDevSq } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statSumDevSq(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statSumDevSq': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statsumx",
              "groupId": "faststat-compute-metrics",
              "name": "statSumX",
              "title": "statSumX (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSumX } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSumX } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statSumX(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statSumX': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statsumxsq",
              "groupId": "faststat-compute-metrics",
              "name": "statSumXSq",
              "title": "statSumXSq (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statSumXSq } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statSumXSq } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statSumXSq(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statSumXSq': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-stattrimmedmean",
              "groupId": "faststat-compute-metrics",
              "name": "statTrimmedMean",
              "title": "statTrimmedMean (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statTrimmedMean } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statTrimmedMean } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statTrimmedMean(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statTrimmedMean': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statupperat",
              "groupId": "faststat-compute-metrics",
              "name": "statUpperAt",
              "title": "statUpperAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statUpperAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statUpperAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statUpperAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statUpperAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statvalat",
              "groupId": "faststat-compute-metrics",
              "name": "statValAt",
              "title": "statValAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statValAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statValAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statValAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statValAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statvariance",
              "groupId": "faststat-compute-metrics",
              "name": "statVariance",
              "title": "statVariance (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statVariance } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statVariance } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statVariance(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statVariance': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statvarpop",
              "groupId": "faststat-compute-metrics",
              "name": "statVarPop",
              "title": "statVarPop (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statVarPop } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statVarPop } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statVarPop(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statVarPop': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statvarsample",
              "groupId": "faststat-compute-metrics",
              "name": "statVarSample",
              "title": "statVarSample (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statVarSample } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statVarSample } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statVarSample(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statVarSample': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statvarx",
              "groupId": "faststat-compute-metrics",
              "name": "statVarX",
              "title": "statVarX (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statVarX } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statVarX } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statVarX(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statVarX': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statvary",
              "groupId": "faststat-compute-metrics",
              "name": "statVarY",
              "title": "statVarY (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-metrics, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statVarY } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statVarY } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statVarY(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statVarY': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            }
          ]
        },
        {
          "id": "faststat-compute-algorithms",
          "name": "3b. Giải thuật, Giải tích & Suy diễn Nâng cao",
          "description": "Thuật toán đồ thị, tích phân/ODE, giải hình học/tối ưu, hồi quy và xác suất.",
          "items": [
            {
              "id": "faststat-statcagr",
              "groupId": "faststat-compute-algorithms",
              "name": "statCAGR",
              "title": "statCAGR (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCAGR } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statCAGR } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statCAGR(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statCAGR': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statcellat",
              "groupId": "faststat-compute-algorithms",
              "name": "statCellAt",
              "title": "statCellAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCellAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statCellAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statCellAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statCellAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statchisquare",
              "groupId": "faststat-compute-algorithms",
              "name": "statChiSquare",
              "title": "statChiSquare (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statChiSquare } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statChiSquare } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statChiSquare(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statChiSquare': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statcovpop",
              "groupId": "faststat-compute-algorithms",
              "name": "statCovPop",
              "title": "statCovPop (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCovPop } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statCovPop } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statCovPop(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statCovPop': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statcovsample",
              "groupId": "faststat-compute-algorithms",
              "name": "statCovSample",
              "title": "statCovSample (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCovSample } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statCovSample } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statCovSample(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statCovSample': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statcramersv",
              "groupId": "faststat-compute-algorithms",
              "name": "statCramersV",
              "title": "statCramersV (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statCramersV } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statCramersV } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statCramersV(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statCramersV': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statexpected",
              "groupId": "faststat-compute-algorithms",
              "name": "statExpected",
              "title": "statExpected (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statExpected } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statExpected } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statExpected(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statExpected': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statexpectedcellat",
              "groupId": "faststat-compute-algorithms",
              "name": "statExpectedCellAt",
              "title": "statExpectedCellAt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statExpectedCellAt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statExpectedCellAt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statExpectedCellAt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statExpectedCellAt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statgrowthabs",
              "groupId": "faststat-compute-algorithms",
              "name": "statGrowthAbs",
              "title": "statGrowthAbs (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statGrowthAbs } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statGrowthAbs } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statGrowthAbs(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statGrowthAbs': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statgrowthrate",
              "groupId": "faststat-compute-algorithms",
              "name": "statGrowthRate",
              "title": "statGrowthRate (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statGrowthRate } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statGrowthRate } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statGrowthRate(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statGrowthRate': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statlowerfence",
              "groupId": "faststat-compute-algorithms",
              "name": "statLowerFence",
              "title": "statLowerFence (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statLowerFence } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statLowerFence } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statLowerFence(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statLowerFence': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statoutlierbounds",
              "groupId": "faststat-compute-algorithms",
              "name": "statOutlierBounds",
              "title": "statOutlierBounds (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statOutlierBounds } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statOutlierBounds } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statOutlierBounds(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statOutlierBounds': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statoutliercount",
              "groupId": "faststat-compute-algorithms",
              "name": "statOutlierCount",
              "title": "statOutlierCount (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statOutlierCount } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statOutlierCount } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statOutlierCount(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statOutlierCount': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statoutliers",
              "groupId": "faststat-compute-algorithms",
              "name": "statOutliers",
              "title": "statOutliers (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statOutliers } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statOutliers } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statOutliers(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statOutliers': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statpearsonr",
              "groupId": "faststat-compute-algorithms",
              "name": "statPearsonR",
              "title": "statPearsonR (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statPearsonR } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statPearsonR } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statPearsonR(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statPearsonR': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statpredicty",
              "groupId": "faststat-compute-algorithms",
              "name": "statPredictY",
              "title": "statPredictY (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statPredictY } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statPredictY } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statPredictY(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statPredictY': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statprobbetween",
              "groupId": "faststat-compute-algorithms",
              "name": "statProbBetween",
              "title": "statProbBetween (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProbBetween } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statProbBetween } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statProbBetween(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statProbBetween': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statprobeq",
              "groupId": "faststat-compute-algorithms",
              "name": "statProbEq",
              "title": "statProbEq (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProbEq } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statProbEq } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statProbEq(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statProbEq': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statprobge",
              "groupId": "faststat-compute-algorithms",
              "name": "statProbGe",
              "title": "statProbGe (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProbGe } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statProbGe } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statProbGe(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statProbGe': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statprobgt",
              "groupId": "faststat-compute-algorithms",
              "name": "statProbGt",
              "title": "statProbGt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProbGt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statProbGt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statProbGt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statProbGt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statproble",
              "groupId": "faststat-compute-algorithms",
              "name": "statProbLe",
              "title": "statProbLe (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProbLe } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statProbLe } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statProbLe(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statProbLe': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statproblt",
              "groupId": "faststat-compute-algorithms",
              "name": "statProbLt",
              "title": "statProbLt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statProbLt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statProbLt } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statProbLt(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statProbLt': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statregintercept",
              "groupId": "faststat-compute-algorithms",
              "name": "statRegIntercept",
              "title": "statRegIntercept (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statRegIntercept } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statRegIntercept } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statRegIntercept(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statRegIntercept': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statregslope",
              "groupId": "faststat-compute-algorithms",
              "name": "statRegSlope",
              "title": "statRegSlope (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statRegSlope } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statRegSlope } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statRegSlope(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statRegSlope': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statrsquared",
              "groupId": "faststat-compute-algorithms",
              "name": "statRSquared",
              "title": "statRSquared (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statRSquared } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statRSquared } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statRSquared(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statRSquared': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            },
            {
              "id": "faststat-statupperfence",
              "groupId": "faststat-compute-algorithms",
              "name": "statUpperFence",
              "title": "statUpperFence (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm compute-algorithms, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { statUpperFence } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statUpperFence } from 'faststat';\n\nconst ds = createRaw([12, 15, 18, 22, 25, 28, 30]);\ntry {\n  const out = statUpperFence(ds);\n  return typeof out === 'object' && out !== null ? out : { 'statUpperFence': out };\n} catch {\n  return { datasetSize: ds.values.length, sample: ds.values };\n}"
            }
          ]
        }
      ]
    },
    {
      "id": "faststat-pillar-themes",
      "scope": "public",
      "name": "4. Giao diện, Theme & Màu sắc",
      "description": "Bộ theme chuẩn, tùy biến theo scope và kiểm tra tương phản WCAG trước khi render.",
      "groups": [
        {
          "id": "faststat-themes-presets",
          "name": "4a. Bộ Theme chuẩn & Tra cứu",
          "description": "Danh sách theme tích hợp, tra cứu thông số mặc định, registry và hợp đồng Theme.",
          "items": [
            {
              "id": "faststat-gettheme",
              "groupId": "faststat-themes-presets",
              "name": "getTheme",
              "title": "getTheme (faststat/themes)",
              "kind": "function",
              "subpath": "faststat/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-presets, export từ \"faststat/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststat/themes) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getTheme } from 'faststat/themes';",
                "parameters": []
              },
              "exampleCode": "import { getTheme, THEME_IDS } from 'faststat/themes';\n\nreturn getTheme(THEME_IDS[0]);"
            },
            {
              "id": "faststat-theme-ids",
              "groupId": "faststat-themes-presets",
              "name": "THEME_IDS",
              "title": "THEME_IDS (faststat/themes)",
              "kind": "const",
              "subpath": "faststat/themes",
              "summary": "Biểu tượng const thuộc nhóm themes-presets, export từ \"faststat/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststat/themes) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEME_IDS } from 'faststat/themes';",
                "parameters": []
              },
              "exampleCode": "import { THEME_IDS } from 'faststat/themes';\n\nreturn { count: THEME_IDS.length, ids: THEME_IDS };"
            },
            {
              "id": "faststat-themes",
              "groupId": "faststat-themes-presets",
              "name": "THEMES",
              "title": "THEMES (faststat/themes)",
              "kind": "const",
              "subpath": "faststat/themes",
              "summary": "Biểu tượng const thuộc nhóm themes-presets, export từ \"faststat/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststat/themes) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEMES } from 'faststat/themes';",
                "parameters": []
              },
              "exampleCode": "import { THEMES, THEME_IDS } from 'faststat/themes';\n\nconst first = THEMES[THEME_IDS[0]];\nreturn { totalThemes: THEME_IDS.length, firstTheme: THEME_IDS[0], ...first };"
            }
          ]
        },
        {
          "id": "faststat-themes-scope",
          "name": "4b. Tùy biến, Phạm vi & Trạng thái Theme",
          "description": "Định nghĩa theme mở rộng, resolve override, đổi theme cục bộ (withTheme) và toàn cục.",
          "items": [
            {
              "id": "faststat-definetheme",
              "groupId": "faststat-themes-scope",
              "name": "defineTheme",
              "title": "defineTheme (faststat/themes)",
              "kind": "function",
              "subpath": "faststat/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"faststat/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststat/themes) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defineTheme } from 'faststat/themes';",
                "parameters": []
              },
              "exampleCode": "import { defineTheme, getTheme, THEME_IDS } from 'faststat/themes';\n\nconst base = getTheme(THEME_IDS[0]);\nconst custom = typeof defineTheme === 'function' && defineTheme.length >= 2\n  ? defineTheme('atlas-custom', base)\n  : defineTheme({ ...base, id: 'atlas-custom', name: 'Atlas Custom' });\nreturn custom ?? base;"
            },
            {
              "id": "faststat-resolvetheme",
              "groupId": "faststat-themes-scope",
              "name": "resolveTheme",
              "title": "resolveTheme (faststat/themes)",
              "kind": "function",
              "subpath": "faststat/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"faststat/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststat/themes) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveTheme } from 'faststat/themes';",
                "parameters": []
              },
              "exampleCode": "import { resolveTheme, THEME_IDS } from 'faststat/themes';\n\nreturn resolveTheme(THEME_IDS[0]);"
            },
            {
              "id": "faststat-withtheme",
              "groupId": "faststat-themes-scope",
              "name": "withTheme",
              "title": "withTheme (faststat/themes)",
              "kind": "function",
              "subpath": "faststat/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-scope, export từ \"faststat/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststat/themes) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { withTheme } from 'faststat/themes';",
                "parameters": []
              },
              "exampleCode": "import { withTheme, THEME_IDS } from 'faststat/themes';\n\nreturn withTheme(THEME_IDS[0], (scope) => ({ activeTheme: THEME_IDS[0], scope }));"
            }
          ]
        },
        {
          "id": "faststat-themes-color-wcag",
          "name": "4c. Màu sắc, Tương phản WCAG & Xuất CSS",
          "description": "Phân tích màu, tính độ sáng/tương phản WCAG và xuất biến CSS (--fg-*).",
          "items": [
            {
              "id": "faststat-contrastratio",
              "groupId": "faststat-themes-color-wcag",
              "name": "contrastRatio",
              "title": "contrastRatio (faststat/themes)",
              "kind": "function",
              "subpath": "faststat/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"faststat/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststat/themes) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { contrastRatio } from 'faststat/themes';",
                "parameters": []
              },
              "exampleCode": "import { contrastRatio } from 'faststat/themes';\n\nreturn {\n  blackOnWhite: contrastRatio('#000000', '#FFFFFF'),\n  blueOnWhite: contrastRatio('#2563EB', '#FFFFFF'),\n  amberOnDark: contrastRatio('#F59E0B', '#0F172A'),\n};"
            },
            {
              "id": "faststat-relativeluminance",
              "groupId": "faststat-themes-color-wcag",
              "name": "relativeLuminance",
              "title": "relativeLuminance (faststat/themes)",
              "kind": "function",
              "subpath": "faststat/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"faststat/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststat/themes) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { relativeLuminance } from 'faststat/themes';",
                "parameters": []
              },
              "exampleCode": "import { relativeLuminance } from 'faststat/themes';\n\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  slate900: relativeLuminance('#0F172A'),\n  blue600: relativeLuminance('#2563EB'),\n};"
            },
            {
              "id": "faststat-resolvecontrastsafecolor",
              "groupId": "faststat-themes-color-wcag",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (faststat/themes)",
              "kind": "function",
              "subpath": "faststat/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"faststat/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststat/themes) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveContrastSafeColor } from 'faststat/themes';",
                "parameters": []
              },
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'faststat/themes';\n\nconst safe = resolveContrastSafeColor('#94A3B8', '#0F172A', '#FFFFFF', 4.5);\nreturn { safeColor: safe, contrastWithWhite: contrastRatio(safe, '#FFFFFF') };"
            },
            {
              "id": "faststat-tothemecssvars",
              "groupId": "faststat-themes-color-wcag",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (faststat/themes)",
              "kind": "function",
              "subpath": "faststat/themes",
              "summary": "Biểu tượng function thuộc nhóm themes-color-wcag, export từ \"faststat/themes\".",
              "definition": "Thuộc hợp đồng công khai (faststat/themes) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/themes",
                  "purpose": "Subpath export ./themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toThemeCssVars } from 'faststat/themes';",
                "parameters": []
              },
              "exampleCode": "import { toThemeCssVars, getTheme, THEME_IDS } from 'faststat/themes';\n\nreturn toThemeCssVars(getTheme(THEME_IDS[0]));"
            }
          ]
        }
      ]
    },
    {
      "id": "faststat-pillar-graphics-io",
      "scope": "public",
      "name": "5. Đồ họa, Bảng biểu & Tuần tự hóa",
      "description": "Dựng SceneIR/Viewport, render SVG & Canvas, bảng biểu/đề thi và xuất JSON/CSV.",
      "groups": [
        {
          "id": "faststat-graphics-scene",
          "name": "5a. SceneIR, Layer & Khung nhìn (Viewport)",
          "description": "Dựng cấu trúc đồ họa trung gian, layer, hệ trục, viewport và tọa độ.",
          "items": [
            {
              "id": "faststat-buildplotscene",
              "groupId": "faststat-graphics-scene",
              "name": "buildPlotScene",
              "title": "Dựng SceneIR và render SVG biểu đồ thống kê",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biến đổi Dataset thành SceneIR trung gian để render SVG hoặc Canvas.",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildPlotScene(dataset: Dataset, options?: PlotSceneOptions): SceneIR",
                "parameters": []
              },
              "exampleCode": "import { createRaw, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([4, 7, 9, 11, 12, 15, 18, 21]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 4 });\nreturn {\n  svg: new SvgDriver().renderToString(scene),\n};"
            },
            {
              "id": "faststat-buildscene",
              "groupId": "faststat-graphics-scene",
              "name": "buildScene",
              "title": "buildScene (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildScene } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createDataset, buildScene, renderSvg } from 'faststat';\n\nconst ds = createDataset([4, 7, 9, 11, 12, 15, 18, 21]);\nconst scene = buildScene(ds, 'histogram', { bins: 4 });\nreturn { api: 'buildScene', svg: renderSvg(scene) };"
            },
            {
              "id": "faststat-createheuristictextmeasurer",
              "groupId": "faststat-graphics-scene",
              "name": "createHeuristicTextMeasurer",
              "title": "createHeuristicTextMeasurer (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createHeuristicTextMeasurer } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([5, 9, 12, 16, 20, 24]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 3 });\nreturn { api: 'createHeuristicTextMeasurer', svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-hittest",
              "groupId": "faststat-graphics-scene",
              "name": "hitTest",
              "title": "hitTest (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTest } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([5, 9, 12, 16, 20, 24]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 3 });\nreturn { api: 'hitTest', svg: new SvgDriver().renderToString(scene) };"
            },
            {
              "id": "faststat-topt",
              "groupId": "faststat-graphics-scene",
              "name": "toPt",
              "title": "toPt (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm graphics-scene, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toPt } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, buildPlotScene } from 'faststat';\nimport { SvgDriver } from 'faststat/svg';\n\nconst ds = createRaw([5, 9, 12, 16, 20, 24]);\nconst scene = buildPlotScene(ds, { kind: 'histogram', bins: 3 });\nreturn { api: 'toPt', svg: new SvgDriver().renderToString(scene) };"
            }
          ]
        },
        {
          "id": "faststat-graphics-render",
          "name": "5b. Render Đồ họa SVG & Canvas",
          "description": "Kết xuất trực tiếp ra DOM SVG hoặc HTML5 Canvas (drivers, draw*, renderSvg*, renderCanvas).",
          "items": [
            {
              "id": "faststat-canvasdriver",
              "groupId": "faststat-graphics-render",
              "name": "CanvasDriver",
              "title": "CanvasDriver (faststat/canvas)",
              "kind": "class",
              "subpath": "faststat/canvas",
              "summary": "Biểu tượng class thuộc nhóm graphics-render, export từ \"faststat/canvas\".",
              "definition": "Thuộc hợp đồng công khai (faststat/canvas) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/canvas",
                  "purpose": "Subpath export ./canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'faststat/canvas';",
                "parameters": []
              },
              "exampleCode": "import { createDataset, buildScene, renderSvg } from 'faststat';\n\nconst ds = createDataset([4, 7, 9, 11, 12, 15, 18, 21]);\nconst scene = buildScene(ds, 'histogram', { bins: 4 });\nreturn { api: 'CanvasDriver', svg: renderSvg(scene) };"
            },
            {
              "id": "faststat-rendercanvas",
              "groupId": "faststat-graphics-render",
              "name": "renderCanvas",
              "title": "renderCanvas (faststat/canvas)",
              "kind": "function",
              "subpath": "faststat/canvas",
              "summary": "Biểu tượng function thuộc nhóm graphics-render, export từ \"faststat/canvas\".",
              "definition": "Thuộc hợp đồng công khai (faststat/canvas) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/canvas",
                  "purpose": "Subpath export ./canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'faststat/canvas';",
                "parameters": []
              },
              "exampleCode": "import { createDataset, buildScene, renderSvg } from 'faststat';\n\nconst ds = createDataset([4, 7, 9, 11, 12, 15, 18, 21]);\nconst scene = buildScene(ds, 'histogram', { bins: 4 });\nreturn { api: 'renderCanvas', svg: renderSvg(scene) };"
            },
            {
              "id": "faststat-rendersvg",
              "groupId": "faststat-graphics-render",
              "name": "renderSvg",
              "title": "renderSvg (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm graphics-render, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderSvg } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createDataset, buildScene, renderSvg } from 'faststat';\n\nconst ds = createDataset([4, 7, 9, 11, 12, 15, 18, 21]);\nconst scene = buildScene(ds, 'histogram', { bins: 4 });\nreturn { api: 'renderSvg', svg: renderSvg(scene) };"
            },
            {
              "id": "faststat-svgdriver",
              "groupId": "faststat-graphics-render",
              "name": "SvgDriver",
              "title": "SvgDriver (faststat)",
              "kind": "class",
              "subpath": "faststat",
              "summary": "Biểu tượng class thuộc nhóm graphics-render, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createDataset, buildScene, renderSvg } from 'faststat';\n\nconst ds = createDataset([4, 7, 9, 11, 12, 15, 18, 21]);\nconst scene = buildScene(ds, 'histogram', { bins: 4 });\nreturn { api: 'SvgDriver', svg: renderSvg(scene) };"
            }
          ]
        },
        {
          "id": "faststat-graphics-tables-exports",
          "name": "5c. Bảng biểu, Đề thi, Tuần tự hóa & Xuất dữ liệu",
          "description": "Bảng biến thiên, bảng ma trận/độ bậc, sinh đề thi, serialize/deserialize JSON và xuất tọa độ/CSV.",
          "items": [
            {
              "id": "faststat-deserializedataset",
              "groupId": "faststat-graphics-tables-exports",
              "name": "deserializeDataset",
              "title": "deserializeDataset (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { deserializeDataset } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'deserializeDataset', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-exportcontingencymatrix",
              "groupId": "faststat-graphics-tables-exports",
              "name": "exportContingencyMatrix",
              "title": "exportContingencyMatrix (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportContingencyMatrix } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, buildPlotScene, exportContingencyMatrix } from 'faststat';\n\nconst ds = createRaw([4, 7, 9, 11, 12, 15, 18, 21]);\nreturn { api: 'exportContingencyMatrix', datasetCount: ds.values.length, ready: typeof exportContingencyMatrix === 'function' };"
            },
            {
              "id": "faststat-exportdelimited",
              "groupId": "faststat-graphics-tables-exports",
              "name": "exportDelimited",
              "title": "exportDelimited (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportDelimited } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, buildPlotScene, exportDelimited } from 'faststat';\n\nconst ds = createRaw([4, 7, 9, 11, 12, 15, 18, 21]);\nreturn { api: 'exportDelimited', datasetCount: ds.values.length, ready: typeof exportDelimited === 'function' };"
            },
            {
              "id": "faststat-exportforplotengine",
              "groupId": "faststat-graphics-tables-exports",
              "name": "exportForPlotEngine",
              "title": "exportForPlotEngine (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { exportForPlotEngine } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, buildPlotScene, exportForPlotEngine } from 'faststat';\n\nconst ds = createRaw([4, 7, 9, 11, 12, 15, 18, 21]);\nreturn { api: 'exportForPlotEngine', datasetCount: ds.values.length, ready: typeof exportForPlotEngine === 'function' };"
            },
            {
              "id": "faststat-serializedataset",
              "groupId": "faststat-graphics-tables-exports",
              "name": "serializeDataset",
              "title": "serializeDataset (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm graphics-tables-exports, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { serializeDataset } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'serializeDataset', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            }
          ]
        }
      ]
    },
    {
      "id": "faststat-pillar-errors",
      "scope": "public",
      "name": "6. Lỗi, Kiểm định & Chẩn đoán",
      "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.",
      "groups": [
        {
          "id": "faststat-errors-serialization",
          "name": "6. Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định dữ liệu, chẩn đoán và định dạng.",
          "items": [
            {
              "id": "faststat-faststat-error-codes",
              "groupId": "faststat-errors-serialization",
              "name": "FASTSTAT_ERROR_CODES",
              "title": "FASTSTAT_ERROR_CODES (faststat/errors)",
              "kind": "const",
              "subpath": "faststat/errors",
              "summary": "Biểu tượng const thuộc nhóm errors-serialization, export từ \"faststat/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststat/errors) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FASTSTAT_ERROR_CODES } from 'faststat/errors';",
                "parameters": []
              },
              "exampleCode": "import { FASTSTAT_ERROR_CODES } from 'faststat/errors';\n\nconst keys = typeof FASTSTAT_ERROR_CODES === 'object' && FASTSTAT_ERROR_CODES ? Object.keys(FASTSTAT_ERROR_CODES) : [];\nreturn { totalCodes: keys.length, sample: keys.slice(0, 8) };"
            },
            {
              "id": "faststat-faststatscomputationerror",
              "groupId": "faststat-errors-serialization",
              "name": "FastStatsComputationError",
              "title": "FastStatsComputationError (faststat/errors)",
              "kind": "class",
              "subpath": "faststat/errors",
              "summary": "Biểu tượng class thuộc nhóm errors-serialization, export từ \"faststat/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststat/errors) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastStatsComputationError } from 'faststat/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastStatsComputationError } from 'faststat/errors';\n\nreturn { errorClass: 'FastStatsComputationError', isErrorSubclass: FastStatsComputationError.prototype instanceof Error };"
            },
            {
              "id": "faststat-faststatserror",
              "groupId": "faststat-errors-serialization",
              "name": "FastStatsError",
              "title": "FastStatsError (faststat/errors)",
              "kind": "class",
              "subpath": "faststat/errors",
              "summary": "Biểu tượng class thuộc nhóm errors-serialization, export từ \"faststat/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststat/errors) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastStatsError } from 'faststat/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastStatsError } from 'faststat/errors';\n\nreturn { errorClass: 'FastStatsError', isErrorSubclass: FastStatsError.prototype instanceof Error };"
            },
            {
              "id": "faststat-faststatsregistryerror",
              "groupId": "faststat-errors-serialization",
              "name": "FastStatsRegistryError",
              "title": "FastStatsRegistryError (faststat/errors)",
              "kind": "class",
              "subpath": "faststat/errors",
              "summary": "Biểu tượng class thuộc nhóm errors-serialization, export từ \"faststat/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststat/errors) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastStatsRegistryError } from 'faststat/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastStatsRegistryError } from 'faststat/errors';\n\nreturn { errorClass: 'FastStatsRegistryError', isErrorSubclass: FastStatsRegistryError.prototype instanceof Error };"
            },
            {
              "id": "faststat-faststatsrendererror",
              "groupId": "faststat-errors-serialization",
              "name": "FastStatsRenderError",
              "title": "FastStatsRenderError (faststat/errors)",
              "kind": "class",
              "subpath": "faststat/errors",
              "summary": "Biểu tượng class thuộc nhóm errors-serialization, export từ \"faststat/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststat/errors) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastStatsRenderError } from 'faststat/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastStatsRenderError } from 'faststat/errors';\n\nreturn { errorClass: 'FastStatsRenderError', isErrorSubclass: FastStatsRenderError.prototype instanceof Error };"
            },
            {
              "id": "faststat-faststatsvalidationerror",
              "groupId": "faststat-errors-serialization",
              "name": "FastStatsValidationError",
              "title": "FastStatsValidationError (faststat/errors)",
              "kind": "class",
              "subpath": "faststat/errors",
              "summary": "Biểu tượng class thuộc nhóm errors-serialization, export từ \"faststat/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststat/errors) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastStatsValidationError } from 'faststat/errors';",
                "parameters": []
              },
              "exampleCode": "import { FastStatsValidationError } from 'faststat/errors';\n\nreturn { errorClass: 'FastStatsValidationError', isErrorSubclass: FastStatsValidationError.prototype instanceof Error };"
            },
            {
              "id": "faststat-iscompatible",
              "groupId": "faststat-errors-serialization",
              "name": "isCompatible",
              "title": "isCompatible (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isCompatible } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'isCompatible', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-isdatasettype",
              "groupId": "faststat-errors-serialization",
              "name": "isDatasetType",
              "title": "isDatasetType (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isDatasetType } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'isDatasetType', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-isfaststatserror",
              "groupId": "faststat-errors-serialization",
              "name": "isFastStatsError",
              "title": "isFastStatsError (faststat/errors)",
              "kind": "function",
              "subpath": "faststat/errors",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"faststat/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststat/errors) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastStatsError } from 'faststat/errors';",
                "parameters": []
              },
              "exampleCode": "import { isFastStatsError } from 'faststat/errors';\n\nreturn { api: 'isFastStatsError', checkPlainError: isFastStatsError(new Error('demo')) };"
            },
            {
              "id": "faststat-isfaststatserrorcode",
              "groupId": "faststat-errors-serialization",
              "name": "isFastStatsErrorCode",
              "title": "isFastStatsErrorCode (faststat/errors)",
              "kind": "function",
              "subpath": "faststat/errors",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"faststat/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststat/errors) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastStatsErrorCode } from 'faststat/errors';",
                "parameters": []
              },
              "exampleCode": "import { isFastStatsErrorCode } from 'faststat/errors';\n\nreturn { api: 'isFastStatsErrorCode', checkPlainError: isFastStatsErrorCode(new Error('demo')) };"
            },
            {
              "id": "faststat-isvaliddataset",
              "groupId": "faststat-errors-serialization",
              "name": "isValidDataset",
              "title": "isValidDataset (faststat)",
              "kind": "function",
              "subpath": "faststat",
              "summary": "Biểu tượng function thuộc nhóm errors-serialization, export từ \"faststat\".",
              "definition": "Thuộc hợp đồng công khai (faststat) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat",
                  "purpose": "Subpath export ."
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isValidDataset } from 'faststat';",
                "parameters": []
              },
              "exampleCode": "import { createRaw, statMean, statSDSample } from 'faststat';\n\nconst ds = createRaw([10, 14, 18, 22, 26, 30]);\nreturn { api: 'isValidDataset', count: ds.values.length, mean: statMean(ds), sdSample: statSDSample(ds) };"
            },
            {
              "id": "faststat-unsupporteddriverfeatureerror",
              "groupId": "faststat-errors-serialization",
              "name": "UnsupportedDriverFeatureError",
              "title": "UnsupportedDriverFeatureError (faststat/errors)",
              "kind": "class",
              "subpath": "faststat/errors",
              "summary": "Biểu tượng class thuộc nhóm errors-serialization, export từ \"faststat/errors\".",
              "definition": "Thuộc hợp đồng công khai (faststat/errors) của faststat v3.0.0.",
              "modules": [
                {
                  "name": "faststat/errors",
                  "purpose": "Subpath export ./errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { UnsupportedDriverFeatureError } from 'faststat/errors';",
                "parameters": []
              },
              "exampleCode": "import { UnsupportedDriverFeatureError } from 'faststat/errors';\n\nreturn { errorClass: 'UnsupportedDriverFeatureError', isErrorSubclass: UnsupportedDriverFeatureError.prototype instanceof Error };"
            }
          ]
        }
      ]
    },
    {
      "id": "faststat-internal",
      "scope": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "faststat-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "faststat-internal-freeze-ts",
              "groupId": "faststat-internal-modules",
              "name": "internal/freeze.ts",
              "title": "Module nội bộ freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của faststat.",
              "modules": [
                {
                  "name": "src/internal/freeze.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/freeze.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/freeze.ts"
            },
            {
              "id": "faststat-internal-geometry-ts",
              "groupId": "faststat-internal-modules",
              "name": "internal/geometry.ts",
              "title": "Module nội bộ geometry.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/geometry.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của faststat.",
              "modules": [
                {
                  "name": "src/internal/geometry.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/geometry.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/geometry.ts"
            },
            {
              "id": "faststat-internal-numeric-ts",
              "groupId": "faststat-internal-modules",
              "name": "internal/numeric.ts",
              "title": "Module nội bộ numeric.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/numeric.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của faststat.",
              "modules": [
                {
                  "name": "src/internal/numeric.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/numeric.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/numeric.ts"
            },
            {
              "id": "faststat-internal-parsers-ts",
              "groupId": "faststat-internal-modules",
              "name": "internal/parsers.ts",
              "title": "Module nội bộ parsers.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/parsers.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của faststat.",
              "modules": [
                {
                  "name": "src/internal/parsers.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/parsers.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/parsers.ts"
            },
            {
              "id": "faststat-internal-warn-once-ts",
              "groupId": "faststat-internal-modules",
              "name": "internal/warn-once.ts",
              "title": "Module nội bộ warn-once.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/warn-once.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của faststat.",
              "modules": [
                {
                  "name": "src/internal/warn-once.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/warn-once.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/warn-once.ts"
            }
          ]
        }
      ]
    }
  ]
};
