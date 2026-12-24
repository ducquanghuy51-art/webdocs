import type { JsLibrary } from '../../types/atlas';

export const fastthermodynamicsLibrary: JsLibrary = {
  "id": "fastthermodynamics",
  "name": "FastThermodynamics",
  "packageName": "fastthermodynamics",
  "version": "2.0.0",
  "description": "Thuyết động học phân tử, khí lý tưởng, nguyên lý I–II nhiệt động lực học, chu trình nhiệt & chuyển thể kèm SceneIR.",
  "stats": {
    "computeCount": 41,
    "sceneBuilderCount": 23,
    "typeCount": 96,
    "internalCount": 3,
    "visualExampleCount": 3,
    "handwrittenMweCount": 3,
    "exampleCount": 0
  },
  "capabilities": {
    "supported": [
      {
        "id": "thermo-gas",
        "title": "Chất khí & Phương trình trạng thái khí lý tưởng",
        "summary": "Boyle, Charles, Gay-Lussac, hỗn hợp Dalton, bình thông nhau, ống thủy ngân & pít-tông.",
        "apiIds": [
          "fastthermodynamics-creategasstate",
          "fastthermodynamics-solveidealgas",
          "fastthermodynamics-buildscene"
        ],
        "outputs": [
          "number",
          "table",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "thermo-cycles",
        "title": "Nguyên lý I–II, Chu trình Carnot/Otto/Diesel & Nhiệt lượng",
        "summary": "Tính công, nhiệt, biến thiên nội năng, hiệu suất chu trình nhiệt, chuyển thể và truyền nhiệt.",
        "apiIds": [],
        "outputs": [
          "number",
          "table",
          "svg",
          "scene-ir"
        ]
      }
    ],
    "constraints": [
      "Mô hình hóa khí lý tưởng đơn/đa nguyên tử; chưa dùng bảng hơi nước thực (IAPWS-97)."
    ],
    "gaps": [
      "Chưa hỗ trợ truyền nhiệt 2D/3D theo phần tử hữu hạn (FEM)."
    ],
    "roadmap": [
      "Bổ sung ví dụ vẽ biểu đồ P-V, P-T, V-T và chu trình Carnot/Otto trực quan bằng renderSvg."
    ]
  },
  "examples": [],
  "majorGroups": [
    {
      "id": "fastthermodynamics-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "fastthermodynamics-thermo-gas",
          "name": "Chất khí & Khí lý tưởng",
          "description": "Phương trình trạng thái khí lý tưởng, đẳng quá trình và thuyết động học phân tử.",
          "items": [
            {
              "id": "fastthermodynamics-creategasstate",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "createGasState",
              "title": "Khởi tạo trạng thái khí lý tưởng (GasState)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "GasState"
              },
              "summary": "Tạo thực thể trạng thái khí (p, V, T, n, i) bất biến theo phương trình Clapeyron–Mendeleev.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createGasState(id: Identifier, input: GasStateInput): GasState",
                "parameters": [],
                "returnType": "GasState"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "GasState",
                "fields": [
                  {
                    "name": "p",
                    "type": "number"
                  },
                  {
                    "name": "V",
                    "type": "number"
                  },
                  {
                    "name": "T",
                    "type": "number"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "i",
                    "type": "number"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGasState } from 'fastthermodynamics';\n\nconst state = createGasState('s1', { p: 1e5, V: 0.02, T: 300, i: 3 });\nreturn state;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GasState (entity) bất biến."
            },
            {
              "id": "fastthermodynamics-creategassample",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "createGasSample",
              "title": "createGasSample (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "GasSample"
              },
              "summary": "Biểu tượng function thuộc nhóm Chất khí & Khí lý tưởng, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createGasSample } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "GasSample"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "GasSample",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "atomicity",
                    "type": "GasAtomicity"
                  },
                  {
                    "name": "components",
                    "type": "readonly GasComponent[]"
                  },
                  {
                    "name": "totalMoles",
                    "type": "number"
                  },
                  {
                    "name": "totalMass",
                    "type": "number"
                  },
                  {
                    "name": "averageMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "effectiveDof",
                    "type": "number"
                  },
                  {
                    "name": "gamma",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createGasSample } from 'fastthermodynamics';\n\nreturn { exported: typeof createGasSample, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GasSample (entity) bất biến."
            },
            {
              "id": "fastthermodynamics-solveidealgas",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "solveIdealGas",
              "title": "Giải phương trình trạng thái khí lý tưởng",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "IdealGas"
              },
              "summary": "Tính đại lượng còn thiếu từ p, V, T, n và kiểm chứng trạng thái khí lý tưởng.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveIdealGas(input: IdealGasSolveInput): IdealGasSolveResult",
                "parameters": [],
                "returnType": "IdealGasResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IdealGasResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'IdealGasResult'"
                  },
                  {
                    "name": "state",
                    "type": "GasState"
                  },
                  {
                    "name": "solvedVariable",
                    "type": "'p' | 'V' | 'T' | 'n' | 'verified'"
                  },
                  {
                    "name": "pV",
                    "type": "number"
                  },
                  {
                    "name": "nRT",
                    "type": "number"
                  },
                  {
                    "name": "residual",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveIdealGas } from 'fastthermodynamics';\n\nconst res = solveIdealGas({ V: 0.024943, T: 300, n: 1, i: 3 });\nreturn { solvedVariable: res.solvedVariable, p: res.state.p, T: res.state.T };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IdealGasResult (metrics) bất biến.",
              "scenarios": [
                {
                  "id": "compute",
                  "label": "Tính áp suất p",
                  "kind": "compute",
                  "code": "import { solveIdealGas } from 'fastthermodynamics';\n\nconst res = solveIdealGas({ V: 0.024943, T: 300, n: 1, i: 3 });\nreturn { solvedVariable: res.solvedVariable, p: Number(res.state.p.toFixed(1)), T: res.state.T };",
                  "expectedOutput": "solvedVariable: \"p\", p ≈ 100002 Pa, T: 300 K"
                },
                {
                  "id": "visual",
                  "label": "Vẽ đường đẳng nhiệt p–V (SVG)",
                  "kind": "visual",
                  "code": "import { solveIdealGas } from 'fastthermodynamics';\nimport { createSceneBuilder } from 'fastthermodynamics/ir';\nimport { renderSvg } from 'fastthermodynamics/svg';\n\nconst vols = [0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05];\nconst pts = vols.map((V) => [V * 1000, solveIdealGas({ V, T: 300, n: 1, i: 3 }).state.p / 1000]);\nconst scene = createSceneBuilder({ width: 520, height: 280, theme: 'sgk-vietnam' })\n  .setViewport({ x: [0, 55], y: [0, 280] })\n  .addPolyline({ id: 'isotherm', points: pts, stroke: '#dc2626', width: 2.5 })\n  .build();\nconst svg = renderSvg(scene, { includeBackground: true });\nreturn { svg, scene, samples: pts.length };",
                  "expectedOutput": "SVG đường đẳng nhiệt T=300K trên đồ thị (V [L], p [kPa])"
                },
                {
                  "id": "edge",
                  "label": "Tính nhiệt độ T từ p, V, n",
                  "kind": "edge",
                  "code": "import { solveIdealGas } from 'fastthermodynamics';\n\nconst res = solveIdealGas({ p: 101325, V: 0.0224, n: 1, i: 5 });\nreturn { solvedVariable: res.solvedVariable, T: Number(res.state.T.toFixed(2)) };",
                  "expectedOutput": "solvedVariable: \"T\", T ≈ 272.97 K (điều kiện tiêu chuẩn)"
                }
              ]
            },
            {
              "id": "fastthermodynamics-solveboyle",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "solveBoyle",
              "title": "solveBoyle (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "Boyle"
              },
              "summary": "Biểu tượng function thuộc nhóm Chất khí & Khí lý tưởng, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveBoyle } from 'fastthermodynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveBoyle } from 'fastthermodynamics';\n\nreturn { exported: typeof solveBoyle, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-solvecharles",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "solveCharles",
              "title": "solveCharles (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "Charles"
              },
              "summary": "Biểu tượng function thuộc nhóm Chất khí & Khí lý tưởng, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveCharles } from 'fastthermodynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveCharles } from 'fastthermodynamics';\n\nreturn { exported: typeof solveCharles, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-solvegaylussac",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "solveGayLussac",
              "title": "solveGayLussac (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "GayLussac"
              },
              "summary": "Biểu tượng function thuộc nhóm Chất khí & Khí lý tưởng, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveGayLussac } from 'fastthermodynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveGayLussac } from 'fastthermodynamics';\n\nreturn { exported: typeof solveGayLussac, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-solvedaltonmixture",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "solveDaltonMixture",
              "title": "solveDaltonMixture (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "DaltonMixture"
              },
              "summary": "Biểu tượng function thuộc nhóm Chất khí & Khí lý tưởng, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveDaltonMixture } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "DaltonMixtureResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DaltonMixtureResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'DaltonMixtureResult'"
                  },
                  {
                    "name": "totalPressure",
                    "type": "number"
                  },
                  {
                    "name": "totalMoles",
                    "type": "number"
                  },
                  {
                    "name": "averageMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "effectiveDof",
                    "type": "number"
                  },
                  {
                    "name": "partials",
                    "type": "readonly DaltonPartialPressure[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveDaltonMixture } from 'fastthermodynamics';\n\nreturn { exported: typeof solveDaltonMixture, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DaltonMixtureResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-solveconnectedvessels",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "solveConnectedVessels",
              "title": "solveConnectedVessels (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "ConnectedVessels"
              },
              "summary": "Biểu tượng function thuộc nhóm Chất khí & Khí lý tưởng, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveConnectedVessels } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "ConnectedVesselsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ConnectedVesselsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ConnectedVesselsResult'"
                  },
                  {
                    "name": "totalVolume",
                    "type": "number"
                  },
                  {
                    "name": "totalMoles",
                    "type": "number"
                  },
                  {
                    "name": "finalPressure",
                    "type": "number"
                  },
                  {
                    "name": "finalTemperature",
                    "type": "number"
                  },
                  {
                    "name": "finalState",
                    "type": "GasState"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveConnectedVessels } from 'fastthermodynamics';\n\nreturn { exported: typeof solveConnectedVessels, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConnectedVesselsResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-solvemercurytube",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "solveMercuryTube",
              "title": "solveMercuryTube (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "MercuryTube"
              },
              "summary": "Biểu tượng function thuộc nhóm Chất khí & Khí lý tưởng, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveMercuryTube } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "MercuryTubeResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MercuryTubeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'MercuryTubeResult'"
                  },
                  {
                    "name": "initialPressure",
                    "type": "number"
                  },
                  {
                    "name": "finalPressure",
                    "type": "number"
                  },
                  {
                    "name": "initialGasLength",
                    "type": "number"
                  },
                  {
                    "name": "finalGasLength",
                    "type": "number"
                  },
                  {
                    "name": "deltaLength",
                    "type": "number"
                  },
                  {
                    "name": "mercuryPressureHead",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveMercuryTube } from 'fastthermodynamics';\n\nreturn { exported: typeof solveMercuryTube, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MercuryTubeResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-solvepistonequilibrium",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "solvePistonEquilibrium",
              "title": "solvePistonEquilibrium (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "PistonEquilibrium"
              },
              "summary": "Biểu tượng function thuộc nhóm Chất khí & Khí lý tưởng, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solvePistonEquilibrium } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "PistonEquilibriumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PistonEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'PistonEquilibriumResult'"
                  },
                  {
                    "name": "gasPressure",
                    "type": "number"
                  },
                  {
                    "name": "pressureRange",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "gravityTermPa",
                    "type": "number"
                  },
                  {
                    "name": "springTermPa",
                    "type": "number"
                  },
                  {
                    "name": "frictionTermPa",
                    "type": "number"
                  },
                  {
                    "name": "moles",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solvePistonEquilibrium } from 'fastthermodynamics';\n\nreturn { exported: typeof solvePistonEquilibrium, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PistonEquilibriumResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-computekinetictheory",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "computeKineticTheory",
              "title": "computeKineticTheory (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "KineticTheory"
              },
              "summary": "Biểu tượng function thuộc nhóm Chất khí & Khí lý tưởng, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeKineticTheory } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "KineticTheoryResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "KineticTheoryResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'KineticTheoryResult'"
                  },
                  {
                    "name": "numberDensity",
                    "type": "number"
                  },
                  {
                    "name": "pressure",
                    "type": "number"
                  },
                  {
                    "name": "meanTranslationalKE",
                    "type": "number"
                  },
                  {
                    "name": "vRms",
                    "type": "number"
                  },
                  {
                    "name": "vMean",
                    "type": "number"
                  },
                  {
                    "name": "vMostProbable",
                    "type": "number"
                  },
                  {
                    "name": "internalEnergy",
                    "type": "number"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeKineticTheory } from 'fastthermodynamics';\n\nreturn { exported: typeof computeKineticTheory, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: KineticTheoryResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-isvalidgasstate",
              "groupId": "fastthermodynamics-thermo-gas",
              "name": "isValidGasState",
              "title": "isValidGasState (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "check",
                "targetObject": "ValidGasState"
              },
              "summary": "Biểu tượng function thuộc nhóm Chất khí & Khí lý tưởng, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isValidGasState } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isValidGasState } from 'fastthermodynamics';\n\nreturn { exported: typeof isValidGasState, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            }
          ]
        },
        {
          "id": "fastthermodynamics-thermo-processes",
          "name": "Nguyên lý I–II & Quá trình Nhiệt động",
          "description": "Nội năng, nhiệt dung mol, entropy và các đẳng quá trình nhiệt động lực học.",
          "items": [
            {
              "id": "fastthermodynamics-createthermoprocess",
              "groupId": "fastthermodynamics-thermo-processes",
              "name": "createThermoProcess",
              "title": "createThermoProcess (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "ThermoProcess"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên lý I–II & Quá trình Nhiệt động, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createThermoProcess } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "ThermoProcess"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ThermoProcess",
                "fields": [
                  {
                    "name": "processType",
                    "type": "ProcessType"
                  },
                  {
                    "name": "from",
                    "type": "GasState"
                  },
                  {
                    "name": "to",
                    "type": "GasState"
                  },
                  {
                    "name": "polytropicIndex",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createThermoProcess } from 'fastthermodynamics';\n\nreturn { exported: typeof createThermoProcess, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermoProcess (entity) bất biến."
            },
            {
              "id": "fastthermodynamics-solvethermoprocess",
              "groupId": "fastthermodynamics-thermo-processes",
              "name": "solveThermoProcess",
              "title": "solveThermoProcess (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "ThermoProcess"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên lý I–II & Quá trình Nhiệt động, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveThermoProcess } from 'fastthermodynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveThermoProcess } from 'fastthermodynamics';\n\nreturn { exported: typeof solveThermoProcess, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-computeinternalenergy",
              "groupId": "fastthermodynamics-thermo-processes",
              "name": "computeInternalEnergy",
              "title": "computeInternalEnergy (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "InternalEnergy"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên lý I–II & Quá trình Nhiệt động, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeInternalEnergy } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "InternalEnergyResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "InternalEnergyResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'InternalEnergyResult'"
                  },
                  {
                    "name": "U",
                    "type": "number"
                  },
                  {
                    "name": "dof",
                    "type": "number"
                  },
                  {
                    "name": "Cv",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeInternalEnergy } from 'fastthermodynamics';\n\nreturn { exported: typeof computeInternalEnergy, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InternalEnergyResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-computemolarheats",
              "groupId": "fastthermodynamics-thermo-processes",
              "name": "computeMolarHeats",
              "title": "computeMolarHeats (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "MolarHeats"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên lý I–II & Quá trình Nhiệt động, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeMolarHeats } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "MolarHeatsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MolarHeatsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'MolarHeatsResult'"
                  },
                  {
                    "name": "dof",
                    "type": "number"
                  },
                  {
                    "name": "Cv",
                    "type": "number"
                  },
                  {
                    "name": "Cp",
                    "type": "number"
                  },
                  {
                    "name": "gamma",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeMolarHeats } from 'fastthermodynamics';\n\nreturn { exported: typeof computeMolarHeats, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MolarHeatsResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-computeentropychange",
              "groupId": "fastthermodynamics-thermo-processes",
              "name": "computeEntropyChange",
              "title": "computeEntropyChange (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "EntropyChange"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên lý I–II & Quá trình Nhiệt động, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeEntropyChange } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "EntropyResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EntropyResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'EntropyResult'"
                  },
                  {
                    "name": "deltaS",
                    "type": "number"
                  },
                  {
                    "name": "from",
                    "type": "GasState"
                  },
                  {
                    "name": "to",
                    "type": "GasState"
                  },
                  {
                    "name": "thermalTerm",
                    "type": "number"
                  },
                  {
                    "name": "volumeTerm",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeEntropyChange } from 'fastthermodynamics';\n\nreturn { exported: typeof computeEntropyChange, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EntropyResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-isadiabatic",
              "groupId": "fastthermodynamics-thermo-processes",
              "name": "isAdiabatic",
              "title": "isAdiabatic (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "check",
                "targetObject": "Adiabatic"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên lý I–II & Quá trình Nhiệt động, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isAdiabatic } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isAdiabatic } from 'fastthermodynamics';\n\nreturn { exported: typeof isAdiabatic, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastthermodynamics-isisothermal",
              "groupId": "fastthermodynamics-thermo-processes",
              "name": "isIsothermal",
              "title": "isIsothermal (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "check",
                "targetObject": "Isothermal"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên lý I–II & Quá trình Nhiệt động, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isIsothermal } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isIsothermal } from 'fastthermodynamics';\n\nreturn { exported: typeof isIsothermal, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            }
          ]
        },
        {
          "id": "fastthermodynamics-thermo-cycles",
          "name": "Chu trình & Động cơ Nhiệt",
          "description": "Chu trình Carnot, Otto, Diesel, động cơ nhiệt và máy lạnh.",
          "items": [
            {
              "id": "fastthermodynamics-createthermocycle",
              "groupId": "fastthermodynamics-thermo-cycles",
              "name": "createThermoCycle",
              "title": "createThermoCycle (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "ThermoCycle"
              },
              "summary": "Biểu tượng function thuộc nhóm Chu trình & Động cơ Nhiệt, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createThermoCycle } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "ThermoCycle"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ThermoCycle",
                "fields": [
                  {
                    "name": "cycleType",
                    "type": "CycleKind"
                  },
                  {
                    "name": "processes",
                    "type": "readonly ThermoProcess[]"
                  },
                  {
                    "name": "states",
                    "type": "readonly GasState[]"
                  },
                  {
                    "name": "closed",
                    "type": "boolean"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createThermoCycle } from 'fastthermodynamics';\n\nreturn { exported: typeof createThermoCycle, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermoCycle (entity) bất biến."
            },
            {
              "id": "fastthermodynamics-createcarnotcycle",
              "groupId": "fastthermodynamics-thermo-cycles",
              "name": "createCarnotCycle",
              "title": "createCarnotCycle (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "CarnotCycle"
              },
              "summary": "Biểu tượng function thuộc nhóm Chu trình & Động cơ Nhiệt, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createCarnotCycle } from 'fastthermodynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCarnotCycle } from 'fastthermodynamics';\n\nreturn { exported: typeof createCarnotCycle, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
            },
            {
              "id": "fastthermodynamics-createottocycle",
              "groupId": "fastthermodynamics-thermo-cycles",
              "name": "createOttoCycle",
              "title": "createOttoCycle (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "OttoCycle"
              },
              "summary": "Biểu tượng function thuộc nhóm Chu trình & Động cơ Nhiệt, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createOttoCycle } from 'fastthermodynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createOttoCycle } from 'fastthermodynamics';\n\nreturn { exported: typeof createOttoCycle, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
            },
            {
              "id": "fastthermodynamics-createdieselcycle",
              "groupId": "fastthermodynamics-thermo-cycles",
              "name": "createDieselCycle",
              "title": "createDieselCycle (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "DieselCycle"
              },
              "summary": "Biểu tượng function thuộc nhóm Chu trình & Động cơ Nhiệt, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createDieselCycle } from 'fastthermodynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createDieselCycle } from 'fastthermodynamics';\n\nreturn { exported: typeof createDieselCycle, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
            },
            {
              "id": "fastthermodynamics-solvethermocycle",
              "groupId": "fastthermodynamics-thermo-cycles",
              "name": "solveThermoCycle",
              "title": "solveThermoCycle (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "ThermoCycle"
              },
              "summary": "Biểu tượng function thuộc nhóm Chu trình & Động cơ Nhiệt, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveThermoCycle } from 'fastthermodynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveThermoCycle } from 'fastthermodynamics';\n\nreturn { exported: typeof solveThermoCycle, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-solvecarnotcycle",
              "groupId": "fastthermodynamics-thermo-cycles",
              "name": "solveCarnotCycle",
              "title": "solveCarnotCycle (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "CarnotCycle"
              },
              "summary": "Biểu tượng function thuộc nhóm Chu trình & Động cơ Nhiệt, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveCarnotCycle } from 'fastthermodynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveCarnotCycle } from 'fastthermodynamics';\n\nreturn { exported: typeof solveCarnotCycle, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-solveheatengine",
              "groupId": "fastthermodynamics-thermo-cycles",
              "name": "solveHeatEngine",
              "title": "solveHeatEngine (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "HeatEngine"
              },
              "summary": "Biểu tượng function thuộc nhóm Chu trình & Động cơ Nhiệt, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveHeatEngine } from 'fastthermodynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveHeatEngine } from 'fastthermodynamics';\n\nreturn { exported: typeof solveHeatEngine, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-solverefrigerator",
              "groupId": "fastthermodynamics-thermo-cycles",
              "name": "solveRefrigerator",
              "title": "solveRefrigerator (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "Refrigerator"
              },
              "summary": "Biểu tượng function thuộc nhóm Chu trình & Động cơ Nhiệt, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveRefrigerator } from 'fastthermodynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveRefrigerator } from 'fastthermodynamics';\n\nreturn { exported: typeof solveRefrigerator, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-iscycleclosed",
              "groupId": "fastthermodynamics-thermo-cycles",
              "name": "isCycleClosed",
              "title": "isCycleClosed (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "check",
                "targetObject": "CycleClosed"
              },
              "summary": "Biểu tượng function thuộc nhóm Chu trình & Động cơ Nhiệt, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isCycleClosed } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isCycleClosed } from 'fastthermodynamics';\n\nreturn { exported: typeof isCycleClosed, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            }
          ]
        },
        {
          "id": "fastthermodynamics-thermo-calorimetry",
          "name": "Nhiệt lượng học, Chuyển thể & Truyền nhiệt",
          "description": "Cân bằng nhiệt, nóng chảy, hóa hơi, độ ẩm và truyền nhiệt.",
          "items": [
            {
              "id": "fastthermodynamics-createthermalbody",
              "groupId": "fastthermodynamics-thermo-calorimetry",
              "name": "createThermalBody",
              "title": "createThermalBody (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "ThermalBody"
              },
              "summary": "Biểu tượng function thuộc nhóm Nhiệt lượng học & Chuyển thể, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createThermalBody } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "ThermalBody"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ThermalBody",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "specificHeat",
                    "type": "number"
                  },
                  {
                    "name": "temperature",
                    "type": "number"
                  },
                  {
                    "name": "phase",
                    "type": "'solid' | 'liquid' | 'gas' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createThermalBody } from 'fastthermodynamics';\n\nreturn { exported: typeof createThermalBody, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermalBody (entity) bất biến."
            },
            {
              "id": "fastthermodynamics-createphasematerial",
              "groupId": "fastthermodynamics-thermo-calorimetry",
              "name": "createPhaseMaterial",
              "title": "createPhaseMaterial (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "PhaseMaterial"
              },
              "summary": "Biểu tượng function thuộc nhóm Nhiệt lượng học & Chuyển thể, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createPhaseMaterial } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "PhaseMaterial"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "PhaseMaterial",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "cSolid",
                    "type": "number"
                  },
                  {
                    "name": "cLiquid",
                    "type": "number"
                  },
                  {
                    "name": "cGas",
                    "type": "number"
                  },
                  {
                    "name": "meltingPoint",
                    "type": "number"
                  },
                  {
                    "name": "boilingPoint",
                    "type": "number"
                  },
                  {
                    "name": "latentFusion",
                    "type": "number"
                  },
                  {
                    "name": "latentVapor",
                    "type": "number"
                  },
                  {
                    "name": "molarMass",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createPhaseMaterial } from 'fastthermodynamics';\n\nreturn { exported: typeof createPhaseMaterial, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhaseMaterial (entity) bất biến."
            },
            {
              "id": "fastthermodynamics-solvethermalequilibrium",
              "groupId": "fastthermodynamics-thermo-calorimetry",
              "name": "solveThermalEquilibrium",
              "title": "solveThermalEquilibrium (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "ThermalEquilibrium"
              },
              "summary": "Biểu tượng function thuộc nhóm Nhiệt lượng học & Chuyển thể, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveThermalEquilibrium } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "ThermalEquilibriumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ThermalEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ThermalEquilibriumResult'"
                  },
                  {
                    "name": "equilibriumTemperatureK",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumTemperatureC",
                    "type": "number"
                  },
                  {
                    "name": "bodyHeatTransfers",
                    "type": "readonly {"
                  },
                  {
                    "name": "id",
                    "type": "Identifier"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "deltaQ",
                    "type": "number"
                  },
                  {
                    "name": "totalHeatExchanged",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveThermalEquilibrium } from 'fastthermodynamics';\n\nreturn { exported: typeof solveThermalEquilibrium, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermalEquilibriumResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-solvephasetransition",
              "groupId": "fastthermodynamics-thermo-calorimetry",
              "name": "solvePhaseTransition",
              "title": "solvePhaseTransition (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "PhaseTransition"
              },
              "summary": "Biểu tượng function thuộc nhóm Nhiệt lượng học & Chuyển thể, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solvePhaseTransition } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "PhaseTransitionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PhaseTransitionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'PhaseTransitionResult'"
                  },
                  {
                    "name": "finalTemperatureK",
                    "type": "number"
                  },
                  {
                    "name": "finalTemperatureC",
                    "type": "number"
                  },
                  {
                    "name": "solidMass",
                    "type": "number"
                  },
                  {
                    "name": "liquidMass",
                    "type": "number"
                  },
                  {
                    "name": "gasMass",
                    "type": "number"
                  },
                  {
                    "name": "finalPhase",
                    "type": "'solid' | 'solid-liquid' | 'liquid' | 'liquid-gas' | 'gas'"
                  },
                  {
                    "name": "segments",
                    "type": "readonly PhaseSegment[]"
                  },
                  {
                    "name": "totalHeatUsed",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solvePhaseTransition } from 'fastthermodynamics';\n\nreturn { exported: typeof solvePhaseTransition, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhaseTransitionResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-computeboilingpoint",
              "groupId": "fastthermodynamics-thermo-calorimetry",
              "name": "computeBoilingPoint",
              "title": "computeBoilingPoint (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "BoilingPoint"
              },
              "summary": "Biểu tượng function thuộc nhóm Nhiệt lượng học & Chuyển thể, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeBoilingPoint } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "BoilingPointResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BoilingPointResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'BoilingPointResult'"
                  },
                  {
                    "name": "boilingPointK",
                    "type": "number"
                  },
                  {
                    "name": "boilingPointC",
                    "type": "number"
                  },
                  {
                    "name": "pressurePa",
                    "type": "number"
                  },
                  {
                    "name": "referenceBoilingPointK",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeBoilingPoint } from 'fastthermodynamics';\n\nreturn { exported: typeof computeBoilingPoint, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BoilingPointResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-computeheatconduction",
              "groupId": "fastthermodynamics-thermo-calorimetry",
              "name": "computeHeatConduction",
              "title": "computeHeatConduction (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "HeatConduction"
              },
              "summary": "Biểu tượng function thuộc nhóm Nhiệt lượng học & Chuyển thể, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeHeatConduction } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "HeatConductionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HeatConductionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'HeatConductionResult'"
                  },
                  {
                    "name": "totalThermalResistance",
                    "type": "number"
                  },
                  {
                    "name": "heatFluxRate",
                    "type": "number"
                  },
                  {
                    "name": "totalHeat",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "interfaceTemperatures",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeHeatConduction } from 'fastthermodynamics';\n\nreturn { exported: typeof computeHeatConduction, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HeatConductionResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-computehumidity",
              "groupId": "fastthermodynamics-thermo-calorimetry",
              "name": "computeHumidity",
              "title": "computeHumidity (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "Humidity"
              },
              "summary": "Biểu tượng function thuộc nhóm Nhiệt lượng học & Chuyển thể, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeHumidity } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "HumidityResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HumidityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'HumidityResult'"
                  },
                  {
                    "name": "temperatureC",
                    "type": "number"
                  },
                  {
                    "name": "saturationVaporPressurePa",
                    "type": "number"
                  },
                  {
                    "name": "maxAbsoluteHumidity",
                    "type": "number"
                  },
                  {
                    "name": "absoluteHumidity",
                    "type": "number"
                  },
                  {
                    "name": "relativeHumidity",
                    "type": "number"
                  },
                  {
                    "name": "dewPointC",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeHumidity } from 'fastthermodynamics';\n\nreturn { exported: typeof computeHumidity, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HumidityResult (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-computethermalexpansion",
              "groupId": "fastthermodynamics-thermo-calorimetry",
              "name": "computeThermalExpansion",
              "title": "computeThermalExpansion (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "ThermalExpansion"
              },
              "summary": "Biểu tượng function thuộc nhóm Nhiệt lượng học & Chuyển thể, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeThermalExpansion } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "ThermalExpansionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ThermalExpansionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ThermalExpansionResult'"
                  },
                  {
                    "name": "mode",
                    "type": "'linear' | 'volumetric'"
                  },
                  {
                    "name": "initialMeasure",
                    "type": "number"
                  },
                  {
                    "name": "deltaMeasure",
                    "type": "number"
                  },
                  {
                    "name": "finalMeasure",
                    "type": "number"
                  },
                  {
                    "name": "effectiveCoefficient",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeThermalExpansion } from 'fastthermodynamics';\n\nreturn { exported: typeof computeThermalExpansion, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermalExpansionResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastthermodynamics-compute-units",
          "name": "Quy đổi Đơn vị & Thang đo",
          "description": "Chuyển đổi đơn vị đo lường vật lý, hóa học và thang nhiệt độ.",
          "items": [
            {
              "id": "fastthermodynamics-celsiustokelvin",
              "groupId": "fastthermodynamics-compute-units",
              "name": "celsiusToKelvin",
              "title": "celsiusToKelvin (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "convert",
                "targetObject": "celsiusToKelvin"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { celsiusToKelvin } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { celsiusToKelvin } from 'fastthermodynamics';\n\nreturn { exported: typeof celsiusToKelvin, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-kelvintocelsius",
              "groupId": "fastthermodynamics-compute-units",
              "name": "kelvinToCelsius",
              "title": "kelvinToCelsius (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "convert",
                "targetObject": "kelvinToCelsius"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { kelvinToCelsius } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { kelvinToCelsius } from 'fastthermodynamics';\n\nreturn { exported: typeof kelvinToCelsius, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-convertenergy",
              "groupId": "fastthermodynamics-compute-units",
              "name": "convertEnergy",
              "title": "convertEnergy (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "convert",
                "targetObject": "Energy"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convertEnergy } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { convertEnergy } from 'fastthermodynamics';\n\nreturn { exported: typeof convertEnergy, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-convertpressure",
              "groupId": "fastthermodynamics-compute-units",
              "name": "convertPressure",
              "title": "convertPressure (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "convert",
                "targetObject": "Pressure"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convertPressure } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { convertPressure } from 'fastthermodynamics';\n\nreturn { exported: typeof convertPressure, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-convertvolume",
              "groupId": "fastthermodynamics-compute-units",
              "name": "convertVolume",
              "title": "convertVolume (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "convert",
                "targetObject": "Volume"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convertVolume } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { convertVolume } from 'fastthermodynamics';\n\nreturn { exported: typeof convertVolume, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "fastthermodynamics-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "fastthermodynamics-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": [
            {
              "id": "fastthermodynamics-axeslayer",
              "groupId": "fastthermodynamics-graphics-scenes",
              "name": "axesLayer",
              "title": "axesLayer (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { axesLayer } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "unknown",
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
              "exampleCode": "import { axesLayer } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof axesLayer, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-legendlayer",
              "groupId": "fastthermodynamics-graphics-scenes",
              "name": "legendLayer",
              "title": "legendLayer (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { legendLayer } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "unknown",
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
              "exampleCode": "import { legendLayer } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof legendLayer, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-buildscene",
              "groupId": "fastthermodynamics-graphics-scenes",
              "name": "buildScene",
              "title": "Dựng SceneIR và render SVG nhiệt động lực học",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Tạo SceneIR chuẩn hóa và xuất chuỗi SVG an toàn qua renderSvg.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildScene(input?: BuildSceneInput, options?: SceneOptions): SceneIR",
                "parameters": []
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "unknown",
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
              "exampleCode": "import { createSceneBuilder } from 'fastthermodynamics/ir';\nimport { renderSvg } from 'fastthermodynamics/svg';\n\nconst scene = createSceneBuilder({ width: 480, height: 280, theme: 'sgk-vietnam' })\n  .setViewport({ x: [0, 5], y: [0, 4] })\n  .addPolyline({ id: 'isotherm', points: [[1, 3], [1.5, 2], [2, 1.5], [3, 1], [4, 0.75]], width: 2.2 })\n  .build();\nreturn { svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastthermodynamics-createscenebuilder",
              "groupId": "fastthermodynamics-graphics-scenes",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSceneBuilder } from 'fastthermodynamics/ir';",
                "parameters": [],
                "returnType": "SceneBuilder"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'line'"
                  },
                  {
                    "name": "kind",
                    "type": "'polyline'"
                  },
                  {
                    "name": "kind",
                    "type": "'polygon'"
                  },
                  {
                    "name": "kind",
                    "type": "'rect'"
                  },
                  {
                    "name": "kind",
                    "type": "'circle'"
                  },
                  {
                    "name": "kind",
                    "type": "'text'"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createSceneBuilder } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof createSceneBuilder, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-buildstatediagramscene",
              "groupId": "fastthermodynamics-graphics-scenes",
              "name": "buildStateDiagramScene",
              "title": "buildStateDiagramScene (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "StateDiagramScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildStateDiagramScene } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "unknown",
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
              "exampleCode": "import { buildStateDiagramScene } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof buildStateDiagramScene, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-buildpvdiagramscene",
              "groupId": "fastthermodynamics-graphics-scenes",
              "name": "buildPVDiagramScene",
              "title": "buildPVDiagramScene (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "PVDiagramScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildPVDiagramScene } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "unknown",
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
              "exampleCode": "import { buildPVDiagramScene } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof buildPVDiagramScene, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-buildpistonscene",
              "groupId": "fastthermodynamics-graphics-scenes",
              "name": "buildPistonScene",
              "title": "buildPistonScene (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "PistonScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildPistonScene } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "unknown",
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
              "exampleCode": "import { buildPistonScene } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof buildPistonScene, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-buildconnectedvesselsscene",
              "groupId": "fastthermodynamics-graphics-scenes",
              "name": "buildConnectedVesselsScene",
              "title": "buildConnectedVesselsScene (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "ConnectedVesselsScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildConnectedVesselsScene } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "unknown",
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
              "exampleCode": "import { buildConnectedVesselsScene } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof buildConnectedVesselsScene, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-buildmercurytubescene",
              "groupId": "fastthermodynamics-graphics-scenes",
              "name": "buildMercuryTubeScene",
              "title": "buildMercuryTubeScene (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "MercuryTubeScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildMercuryTubeScene } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "unknown",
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
              "exampleCode": "import { buildMercuryTubeScene } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof buildMercuryTubeScene, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-buildheatenginescene",
              "groupId": "fastthermodynamics-graphics-scenes",
              "name": "buildHeatEngineScene",
              "title": "buildHeatEngineScene (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "HeatEngineScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildHeatEngineScene } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "unknown",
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
              "exampleCode": "import { buildHeatEngineScene } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof buildHeatEngineScene, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-buildphasediagramscene",
              "groupId": "fastthermodynamics-graphics-scenes",
              "name": "buildPhaseDiagramScene",
              "title": "buildPhaseDiagramScene (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "PhaseDiagramScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildPhaseDiagramScene } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "unknown",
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
              "exampleCode": "import { buildPhaseDiagramScene } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof buildPhaseDiagramScene, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            }
          ]
        },
        {
          "id": "fastthermodynamics-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": [
            {
              "id": "fastthermodynamics-rendercanvas",
              "groupId": "fastthermodynamics-graphics-drivers",
              "name": "renderCanvas",
              "title": "renderCanvas (fastthermodynamics/canvas)",
              "kind": "function",
              "subpath": "fastthermodynamics/canvas",
              "exportSubpaths": [
                "fastthermodynamics/canvas"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastthermodynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/canvas) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/canvas",
                  "purpose": "Subpath export fastthermodynamics/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'fastthermodynamics/canvas';",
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
              "exampleCode": "import { renderCanvas } from 'fastthermodynamics/canvas';\n\nreturn { exported: typeof renderCanvas, from: 'fastthermodynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (canvas) bất biến."
            },
            {
              "id": "fastthermodynamics-canvasdriver",
              "groupId": "fastthermodynamics-graphics-drivers",
              "name": "CanvasDriver",
              "title": "CanvasDriver (fastthermodynamics/canvas)",
              "kind": "class",
              "subpath": "fastthermodynamics/canvas",
              "exportSubpaths": [
                "fastthermodynamics/canvas"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastthermodynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/canvas) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/canvas",
                  "purpose": "Subpath export fastthermodynamics/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'fastthermodynamics/canvas';",
                "parameters": []
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { CanvasDriver } from 'fastthermodynamics/canvas';\n\nreturn { exported: typeof CanvasDriver, from: 'fastthermodynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (canvas) bất biến."
            },
            {
              "id": "fastthermodynamics-niceticks",
              "groupId": "fastthermodynamics-graphics-drivers",
              "name": "niceTicks",
              "title": "niceTicks (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { niceTicks } from 'fastthermodynamics/ir';",
                "parameters": [],
                "returnType": "readonly number[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly number[]",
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
              "exampleCode": "import { niceTicks } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof niceTicks, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-fitviewport",
              "groupId": "fastthermodynamics-graphics-drivers",
              "name": "fitViewport",
              "title": "fitViewport (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { fitViewport } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "unknown",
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
              "exampleCode": "import { fitViewport } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof fitViewport, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-toviewportpoint",
              "groupId": "fastthermodynamics-graphics-drivers",
              "name": "toViewportPoint",
              "title": "toViewportPoint (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toViewportPoint } from 'fastthermodynamics/ir';",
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
              "exampleCode": "import { toViewportPoint } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof toViewportPoint, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-getscenelatexlabels",
              "groupId": "fastthermodynamics-graphics-drivers",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getSceneLatexLabels } from 'fastthermodynamics/ir';",
                "parameters": [],
                "returnType": "readonly LatexLabel[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly LatexLabel[]",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "layerId",
                    "type": "string"
                  },
                  {
                    "name": "at",
                    "type": "Point2D"
                  },
                  {
                    "name": "screenAt",
                    "type": "Point2D"
                  },
                  {
                    "name": "text",
                    "type": "string"
                  },
                  {
                    "name": "latex",
                    "type": "string"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { getSceneLatexLabels } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof getSceneLatexLabels, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-hittestscene",
              "groupId": "fastthermodynamics-graphics-drivers",
              "name": "hitTestScene",
              "title": "hitTestScene (fastthermodynamics/ir)",
              "kind": "function",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTestScene } from 'fastthermodynamics/ir';",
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
                    "name": "primitiveId",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "layerId",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { hitTestScene } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof hitTestScene, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-rendersvg",
              "groupId": "fastthermodynamics-graphics-drivers",
              "name": "renderSvg",
              "title": "renderSvg (fastthermodynamics/svg)",
              "kind": "function",
              "subpath": "fastthermodynamics/svg",
              "exportSubpaths": [
                "fastthermodynamics/svg"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastthermodynamics/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/svg) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/svg",
                  "purpose": "Subpath export fastthermodynamics/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderSvg } from 'fastthermodynamics/svg';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { renderSvg } from 'fastthermodynamics/svg';\n\nreturn { exported: typeof renderSvg, from: 'fastthermodynamics/svg' };",
              "exampleCaption": "Đầu vào: tham số mẫu của renderSvg → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastthermodynamics-svgdriver",
              "groupId": "fastthermodynamics-graphics-drivers",
              "name": "SvgDriver",
              "title": "SvgDriver (fastthermodynamics/svg)",
              "kind": "class",
              "subpath": "fastthermodynamics/svg",
              "exportSubpaths": [
                "fastthermodynamics/svg"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastthermodynamics/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/svg) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/svg",
                  "purpose": "Subpath export fastthermodynamics/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'fastthermodynamics/svg';",
                "parameters": []
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { SvgDriver } from 'fastthermodynamics/svg';\n\nreturn { exported: typeof SvgDriver, from: 'fastthermodynamics/svg' };",
              "exampleCaption": "Đầu vào: tham số mẫu của SvgDriver → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            }
          ]
        },
        {
          "id": "fastthermodynamics-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": [
            {
              "id": "fastthermodynamics-encodejson",
              "groupId": "fastthermodynamics-graphics-tables-io",
              "name": "encodeJson",
              "title": "encodeJson (fastthermodynamics/serialization)",
              "kind": "function",
              "subpath": "fastthermodynamics/serialization",
              "exportSubpaths": [
                "fastthermodynamics/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastthermodynamics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { encodeJson } from 'fastthermodynamics/serialization';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { encodeJson } from 'fastthermodynamics/serialization';\n\nreturn { exported: typeof encodeJson, from: 'fastthermodynamics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastthermodynamics-decodejson",
              "groupId": "fastthermodynamics-graphics-tables-io",
              "name": "decodeJson",
              "title": "decodeJson (fastthermodynamics/serialization)",
              "kind": "function",
              "subpath": "fastthermodynamics/serialization",
              "exportSubpaths": [
                "fastthermodynamics/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastthermodynamics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJson } from 'fastthermodynamics/serialization';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { decodeJson } from 'fastthermodynamics/serialization';\n\nreturn { exported: typeof decodeJson, from: 'fastthermodynamics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: T (json) bất biến."
            },
            {
              "id": "fastthermodynamics-totable",
              "groupId": "fastthermodynamics-graphics-tables-io",
              "name": "toTable",
              "title": "toTable (fastthermodynamics/serialization)",
              "kind": "function",
              "subpath": "fastthermodynamics/serialization",
              "exportSubpaths": [
                "fastthermodynamics/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "toTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastthermodynamics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toTable } from 'fastthermodynamics/serialization';",
                "parameters": [],
                "returnType": "ThermoTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "ThermoTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ThermoTable'"
                  },
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "columns",
                    "type": "readonly TableColumn[]"
                  },
                  {
                    "name": "rows",
                    "type": "readonly Readonly<Record<string, string | number | boolean | null>>[]"
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { toTable } from 'fastthermodynamics/serialization';\n\nreturn { exported: typeof toTable, from: 'fastthermodynamics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastthermodynamics-tocsv",
              "groupId": "fastthermodynamics-graphics-tables-io",
              "name": "toCsv",
              "title": "toCsv (fastthermodynamics/serialization)",
              "kind": "function",
              "subpath": "fastthermodynamics/serialization",
              "exportSubpaths": [
                "fastthermodynamics/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastthermodynamics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toCsv } from 'fastthermodynamics/serialization';",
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
              "exampleCode": "import { toCsv } from 'fastthermodynamics/serialization';\n\nreturn { exported: typeof toCsv, from: 'fastthermodynamics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastthermodynamics-formatstatetable",
              "groupId": "fastthermodynamics-graphics-tables-io",
              "name": "formatStateTable",
              "title": "formatStateTable (fastthermodynamics/serialization)",
              "kind": "function",
              "subpath": "fastthermodynamics/serialization",
              "exportSubpaths": [
                "fastthermodynamics/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "StateTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastthermodynamics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatStateTable } from 'fastthermodynamics/serialization';",
                "parameters": [],
                "returnType": "ThermoTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "ThermoTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ThermoTable'"
                  },
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "columns",
                    "type": "readonly TableColumn[]"
                  },
                  {
                    "name": "rows",
                    "type": "readonly Readonly<Record<string, string | number | boolean | null>>[]"
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { formatStateTable } from 'fastthermodynamics/serialization';\n\nreturn { exported: typeof formatStateTable, from: 'fastthermodynamics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastthermodynamics-formatcycletable",
              "groupId": "fastthermodynamics-graphics-tables-io",
              "name": "formatCycleTable",
              "title": "formatCycleTable (fastthermodynamics/serialization)",
              "kind": "function",
              "subpath": "fastthermodynamics/serialization",
              "exportSubpaths": [
                "fastthermodynamics/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "CycleTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastthermodynamics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatCycleTable } from 'fastthermodynamics/serialization';",
                "parameters": [],
                "returnType": "ThermoTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "ThermoTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ThermoTable'"
                  },
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "columns",
                    "type": "readonly TableColumn[]"
                  },
                  {
                    "name": "rows",
                    "type": "readonly Readonly<Record<string, string | number | boolean | null>>[]"
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { formatCycleTable } from 'fastthermodynamics/serialization';\n\nreturn { exported: typeof formatCycleTable, from: 'fastthermodynamics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastthermodynamics-formatmathvalue",
              "groupId": "fastthermodynamics-graphics-tables-io",
              "name": "formatMathValue",
              "title": "formatMathValue (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "MathValue"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatMathValue } from 'fastthermodynamics';",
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
                  },
                  {
                    "name": "unit",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { formatMathValue } from 'fastthermodynamics';\n\nreturn { exported: typeof formatMathValue, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "fastthermodynamics-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "fastthermodynamics-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": [
            {
              "id": "fastthermodynamics-version",
              "groupId": "fastthermodynamics-sdk-config",
              "name": "VERSION",
              "title": "VERSION (fastthermodynamics)",
              "kind": "const",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "sdk",
                "targetObject": "VERSION"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION } from 'fastthermodynamics';\n\nreturn { version: VERSION };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastthermodynamics-version-date",
              "groupId": "fastthermodynamics-sdk-config",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (fastthermodynamics)",
              "kind": "const",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "sdk",
                "targetObject": "VERSION_DATE"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION_DATE } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION_DATE } from 'fastthermodynamics';\n\nreturn { versionDate: VERSION_DATE };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastthermodynamics-requireversion",
              "groupId": "fastthermodynamics-sdk-config",
              "name": "requireVersion",
              "title": "requireVersion (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "sdk",
                "targetObject": "requireVersion"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { requireVersion } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "true"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "true",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, requireVersion } from 'fastthermodynamics';\n\nrequireVersion('1.0.0');\nreturn { required: '>=1.0.0', current: VERSION, ok: true };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: true (json) bất biến."
            },
            {
              "id": "fastthermodynamics-configureglobal",
              "groupId": "fastthermodynamics-sdk-config",
              "name": "configureGlobal",
              "title": "configureGlobal (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "sdk",
                "targetObject": "configureGlobal"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { configureGlobal } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "GlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en'"
                  },
                  {
                    "name": "theme",
                    "type": "ThemeId"
                  },
                  {
                    "name": "tolerance",
                    "type": "number"
                  },
                  {
                    "name": "seed",
                    "type": "number | null"
                  },
                  {
                    "name": "angleUnit",
                    "type": "AngleUnit"
                  },
                  {
                    "name": "precision",
                    "type": "number"
                  },
                  {
                    "name": "signConvention",
                    "type": "SignConvention"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastthermodynamics';\n\nconfigureGlobal({ precision: 6 });\nreturn getGlobalSetup();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetup (json) bất biến."
            },
            {
              "id": "fastthermodynamics-getglobalsetup",
              "groupId": "fastthermodynamics-sdk-config",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "sdk",
                "targetObject": "GlobalSetup"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getGlobalSetup } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "GlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en'"
                  },
                  {
                    "name": "theme",
                    "type": "ThemeId"
                  },
                  {
                    "name": "tolerance",
                    "type": "number"
                  },
                  {
                    "name": "seed",
                    "type": "number | null"
                  },
                  {
                    "name": "angleUnit",
                    "type": "AngleUnit"
                  },
                  {
                    "name": "precision",
                    "type": "number"
                  },
                  {
                    "name": "signConvention",
                    "type": "SignConvention"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastthermodynamics';\n\nconfigureGlobal({ precision: 6 });\nreturn getGlobalSetup();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetup (json) bất biến."
            },
            {
              "id": "fastthermodynamics-createcontext",
              "groupId": "fastthermodynamics-sdk-config",
              "name": "createContext",
              "title": "createContext (fastthermodynamics)",
              "kind": "function",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContext } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "FastThermodynamicsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastThermodynamicsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'FastThermodynamicsContext'"
                  },
                  {
                    "name": "locale",
                    "type": "'vi' | 'en'"
                  },
                  {
                    "name": "theme",
                    "type": "ThemeId"
                  },
                  {
                    "name": "tolerance",
                    "type": "number"
                  },
                  {
                    "name": "seed",
                    "type": "number | null"
                  },
                  {
                    "name": "angleUnit",
                    "type": "AngleUnit"
                  },
                  {
                    "name": "precision",
                    "type": "number"
                  },
                  {
                    "name": "signConvention",
                    "type": "SignConvention"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext } from 'fastthermodynamics';\n\nconst ctx = createContext();\nreturn { created: true, methods: Object.getOwnPropertyNames(Object.getPrototypeOf(ctx)).filter((m) => m !== 'constructor').length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastThermodynamicsContext (json) bất biến."
            },
            {
              "id": "fastthermodynamics-defaultcontext",
              "groupId": "fastthermodynamics-sdk-config",
              "name": "defaultContext",
              "title": "defaultContext (fastthermodynamics)",
              "kind": "const",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "sdk",
                "targetObject": "defaultContext"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defaultContext } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { defaultContext } from 'fastthermodynamics';\n\nreturn { hasDefaultContext: Boolean(defaultContext), keys: Object.keys(defaultContext ?? {}).slice(0, 6) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermo-constants",
              "groupId": "fastthermodynamics-sdk-config",
              "name": "THERMO_CONSTANTS",
              "title": "THERMO_CONSTANTS (fastthermodynamics)",
              "kind": "const",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "sdk",
                "targetObject": "THERMO_CONSTANTS"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THERMO_CONSTANTS } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { THERMO_CONSTANTS } from 'fastthermodynamics';\n\nreturn { exported: typeof THERMO_CONSTANTS, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
            },
            {
              "id": "fastthermodynamics-water-material",
              "groupId": "fastthermodynamics-sdk-config",
              "name": "WATER_MATERIAL",
              "title": "WATER_MATERIAL (fastthermodynamics)",
              "kind": "const",
              "subpath": "fastthermodynamics",
              "exportSubpaths": [
                "fastthermodynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "sdk",
                "targetObject": "WATER_MATERIAL"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastthermodynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { WATER_MATERIAL } from 'fastthermodynamics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { WATER_MATERIAL } from 'fastthermodynamics';\n\nreturn { exported: typeof WATER_MATERIAL, from: 'fastthermodynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastthermodynamics-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": [
            {
              "id": "fastthermodynamics-relativeluminance",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "relativeLuminance",
              "title": "relativeLuminance (fastthermodynamics/themes)",
              "kind": "function",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "relativeLuminance"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { relativeLuminance } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { relativeLuminance } from 'fastthermodynamics/themes';\n\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  slate900: relativeLuminance('#0F172A'),\n  blue600: relativeLuminance('#2563EB'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-contrastratio",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "contrastRatio",
              "title": "contrastRatio (fastthermodynamics/themes)",
              "kind": "function",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "contrastRatio"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { contrastRatio } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { contrastRatio } from 'fastthermodynamics/themes';\n\nreturn {\n  blackOnWhite: contrastRatio('#000000', '#FFFFFF'),\n  blueOnWhite: contrastRatio('#2563EB', '#FFFFFF'),\n  amberOnDark: contrastRatio('#F59E0B', '#0F172A'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-iswcagaa",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "isWcagAA",
              "title": "isWcagAA (fastthermodynamics/themes)",
              "kind": "function",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "WcagAA"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isWcagAA } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isWcagAA } from 'fastthermodynamics/themes';\n\nreturn { exported: typeof isWcagAA, from: 'fastthermodynamics/themes' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastthermodynamics-definetheme",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "defineTheme",
              "title": "defineTheme (fastthermodynamics/themes)",
              "kind": "function",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "defineTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defineTheme } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "ThemeSpec"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeSpec",
                "fields": [
                  {
                    "name": "id",
                    "type": "ThemeId"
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
              "exampleCode": "import { defineTheme, getTheme, THEME_IDS } from 'fastthermodynamics/themes';\n\nconst base = getTheme(THEME_IDS[0]);\nconst custom = typeof defineTheme === 'function' && defineTheme.length >= 2\n  ? defineTheme('atlas-custom', base)\n  : defineTheme({ ...base, id: 'atlas-custom', name: 'Atlas Custom' });\nreturn custom ?? base;",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-gettheme",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "getTheme",
              "title": "getTheme (fastthermodynamics/themes)",
              "kind": "function",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "Theme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getTheme } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "ThemeSpec"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeSpec",
                "fields": [
                  {
                    "name": "id",
                    "type": "ThemeId"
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
              "exampleCode": "import { getTheme, THEME_IDS } from 'fastthermodynamics/themes';\n\nreturn getTheme(THEME_IDS[0]);",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-resolvetheme",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "resolveTheme",
              "title": "resolveTheme (fastthermodynamics/themes)",
              "kind": "function",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "resolveTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveTheme } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "ThemeSpec"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeSpec",
                "fields": [
                  {
                    "name": "id",
                    "type": "ThemeId"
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
              "exampleCode": "import { resolveTheme, THEME_IDS } from 'fastthermodynamics/themes';\n\nreturn resolveTheme(THEME_IDS[0]);",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-withtheme",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "withTheme",
              "title": "withTheme (fastthermodynamics/themes)",
              "kind": "function",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "withTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { withTheme } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { withTheme, THEME_IDS } from 'fastthermodynamics/themes';\n\nreturn withTheme(THEME_IDS[0], (scope) => ({ activeTheme: THEME_IDS[0], scope }));",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-resolvecontrastsafecolor",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastthermodynamics/themes)",
              "kind": "function",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "resolveContrastSafeColor"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveContrastSafeColor } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastthermodynamics/themes';\n\nconst safe = resolveContrastSafeColor('#94A3B8', '#0F172A', '#FFFFFF', 4.5);\nreturn { safeColor: safe, contrastWithWhite: contrastRatio(safe, '#FFFFFF') };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-tothemecssvars",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastthermodynamics/themes)",
              "kind": "function",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "toThemeCssVars"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toThemeCssVars } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "Readonly<Record<string, string>>"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "Readonly<Record<string, string>>",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { toThemeCssVars, getTheme, THEME_IDS } from 'fastthermodynamics/themes';\n\nreturn toThemeCssVars(getTheme(THEME_IDS[0]));",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-listthemes",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "listThemes",
              "title": "listThemes (fastthermodynamics/themes)",
              "kind": "function",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "listThemes"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { listThemes } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "readonly ThemeSpec[]"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly ThemeSpec[]",
                "fields": [
                  {
                    "name": "id",
                    "type": "ThemeId"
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
              "exampleCode": "import { listThemes } from 'fastthermodynamics/themes';\n\nreturn { exported: typeof listThemes, from: 'fastthermodynamics/themes' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-theme-ids",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "THEME_IDS",
              "title": "THEME_IDS (fastthermodynamics/themes)",
              "kind": "const",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "_IDS"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEME_IDS } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEME_IDS } from 'fastthermodynamics/themes';\n\nreturn { count: THEME_IDS.length, ids: THEME_IDS };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-themes",
              "groupId": "fastthermodynamics-sdk-themes",
              "name": "THEMES",
              "title": "THEMES (fastthermodynamics/themes)",
              "kind": "const",
              "subpath": "fastthermodynamics/themes",
              "exportSubpaths": [
                "fastthermodynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "readonly constant"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastthermodynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEMES } from 'fastthermodynamics/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEMES, THEME_IDS } from 'fastthermodynamics/themes';\n\nconst first = THEMES[THEME_IDS[0]];\nreturn { totalThemes: THEME_IDS.length, firstTheme: THEME_IDS[0], ...first };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            }
          ]
        },
        {
          "id": "fastthermodynamics-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": [
            {
              "id": "fastthermodynamics-isfastthermodynamicserror",
              "groupId": "fastthermodynamics-sdk-errors",
              "name": "isFastThermodynamicsError",
              "title": "isFastThermodynamicsError (fastthermodynamics/errors)",
              "kind": "function",
              "subpath": "fastthermodynamics/errors",
              "exportSubpaths": [
                "fastthermodynamics/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "error",
                "targetObject": "value is FastThermodynamicsError"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastthermodynamics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/errors) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/errors",
                  "purpose": "Subpath export fastthermodynamics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastThermodynamicsError } from 'fastthermodynamics/errors';",
                "parameters": [],
                "returnType": "value is FastThermodynamicsError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is FastThermodynamicsError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastThermodynamicsError } from 'fastthermodynamics/errors';\n\nreturn { api: 'isFastThermodynamicsError', checkPlainError: isFastThermodynamicsError(new Error('demo')) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastthermodynamics-isfastthermodynamicserrorcode",
              "groupId": "fastthermodynamics-sdk-errors",
              "name": "isFastThermodynamicsErrorCode",
              "title": "isFastThermodynamicsErrorCode (fastthermodynamics/errors)",
              "kind": "function",
              "subpath": "fastthermodynamics/errors",
              "exportSubpaths": [
                "fastthermodynamics/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "error",
                "targetObject": "value is ErrorCode"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastthermodynamics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/errors) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/errors",
                  "purpose": "Subpath export fastthermodynamics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastThermodynamicsErrorCode } from 'fastthermodynamics/errors';",
                "parameters": [],
                "returnType": "value is ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastThermodynamicsErrorCode } from 'fastthermodynamics/errors';\n\nreturn { api: 'isFastThermodynamicsErrorCode', checkPlainError: isFastThermodynamicsErrorCode(new Error('demo')) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastthermodynamics-fastthermodynamics-error-codes",
              "groupId": "fastthermodynamics-sdk-errors",
              "name": "FASTTHERMODYNAMICS_ERROR_CODES",
              "title": "FASTTHERMODYNAMICS_ERROR_CODES (fastthermodynamics/errors)",
              "kind": "const",
              "subpath": "fastthermodynamics/errors",
              "exportSubpaths": [
                "fastthermodynamics/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "error",
                "targetObject": "FASTTHERMODYNAMICS_ERROR_CODES"
              },
              "summary": "Biểu tượng const thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastthermodynamics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/errors) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/errors",
                  "purpose": "Subpath export fastthermodynamics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FASTTHERMODYNAMICS_ERROR_CODES } from 'fastthermodynamics/errors';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTTHERMODYNAMICS_ERROR_CODES } from 'fastthermodynamics/errors';\n\nconst keys = typeof FASTTHERMODYNAMICS_ERROR_CODES === 'object' && FASTTHERMODYNAMICS_ERROR_CODES ? Object.keys(FASTTHERMODYNAMICS_ERROR_CODES) : [];\nreturn { totalCodes: keys.length, sample: keys.slice(0, 8) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastthermodynamics-fastthermodynamicserror",
              "groupId": "fastthermodynamics-sdk-errors",
              "name": "FastThermodynamicsError",
              "title": "FastThermodynamicsError (fastthermodynamics/errors)",
              "kind": "class",
              "subpath": "fastthermodynamics/errors",
              "exportSubpaths": [
                "fastthermodynamics/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "error",
                "targetObject": "FastThermodynamicsError"
              },
              "summary": "Biểu tượng class thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastthermodynamics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/errors) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/errors",
                  "purpose": "Subpath export fastthermodynamics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastThermodynamicsError } from 'fastthermodynamics/errors';",
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FastThermodynamicsError } from 'fastthermodynamics/errors';\n\nreturn { errorClass: 'FastThermodynamicsError', isErrorSubclass: FastThermodynamicsError.prototype instanceof Error };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            }
          ]
        },
        {
          "id": "fastthermodynamics-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": [
            {
              "id": "fastthermodynamics-canvasrenderoptions",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastthermodynamics/canvas)",
              "kind": "type",
              "subpath": "fastthermodynamics/canvas",
              "exportSubpaths": [
                "fastthermodynamics/canvas",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "CanvasRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/canvas) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/canvas",
                  "purpose": "Subpath export fastthermodynamics/canvas"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderOptions } from 'fastthermodynamics/canvas';",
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
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastthermodynamics/canvas';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastthermodynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderOptions (json) bất biến."
            },
            {
              "id": "fastthermodynamics-canvasrendersummary",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastthermodynamics/canvas)",
              "kind": "type",
              "subpath": "fastthermodynamics/canvas",
              "exportSubpaths": [
                "fastthermodynamics/canvas",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "CanvasRenderSummary"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/canvas) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/canvas",
                  "purpose": "Subpath export fastthermodynamics/canvas"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderSummary } from 'fastthermodynamics/canvas';",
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
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastthermodynamics/canvas';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastthermodynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (json) bất biến."
            },
            {
              "id": "fastthermodynamics-canvaslike",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "CanvasLike",
              "title": "CanvasLike (fastthermodynamics/canvas)",
              "kind": "type",
              "subpath": "fastthermodynamics/canvas",
              "exportSubpaths": [
                "fastthermodynamics/canvas",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "CanvasLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/canvas) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/canvas",
                  "purpose": "Subpath export fastthermodynamics/canvas"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasLike } from 'fastthermodynamics/canvas';",
                "parameters": [],
                "returnType": "CanvasLike"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CanvasLike",
                "fields": [
                  {
                    "name": "width",
                    "type": "number"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasLike } from 'fastthermodynamics/canvas';\n\nreturn { exported: typeof CanvasLike, from: 'fastthermodynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasLike (json) bất biến."
            },
            {
              "id": "fastthermodynamics-canvas2dcontextlike",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastthermodynamics/canvas)",
              "kind": "type",
              "subpath": "fastthermodynamics/canvas",
              "exportSubpaths": [
                "fastthermodynamics/canvas",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "Canvas2DContextLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/canvas) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/canvas",
                  "purpose": "Subpath export fastthermodynamics/canvas"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Canvas2DContextLike } from 'fastthermodynamics/canvas';",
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
                    "name": "globalAlpha",
                    "type": "number"
                  },
                  {
                    "name": "font",
                    "type": "string"
                  },
                  {
                    "name": "textAlign",
                    "type": "'left' | 'right' | 'center' | 'start' | 'end'"
                  },
                  {
                    "name": "textBaseline",
                    "type": "'top' | 'hanging' | 'middle' | 'alphabetic' | 'ideographic' | 'bottom'"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastthermodynamics/canvas';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastthermodynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Canvas2DContextLike (json) bất biến."
            },
            {
              "id": "fastthermodynamics-renderoptions",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "RenderOptions",
              "title": "RenderOptions (fastthermodynamics/canvas)",
              "kind": "type",
              "subpath": "fastthermodynamics/canvas",
              "exportSubpaths": [
                "fastthermodynamics/canvas",
                "fastthermodynamics/svg",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "RenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/canvas) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/canvas",
                  "purpose": "Subpath export fastthermodynamics/canvas"
                },
                {
                  "name": "fastthermodynamics/svg",
                  "purpose": "Subpath export fastthermodynamics/svg"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderOptions } from 'fastthermodynamics/canvas';",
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
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderOptions } from 'fastthermodynamics/canvas';\n\nreturn { exported: typeof RenderOptions, from: 'fastthermodynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderOptions (json) bất biến."
            },
            {
              "id": "fastthermodynamics-packageid",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "PackageId",
              "title": "PackageId (fastthermodynamics/ir)",
              "kind": "type",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "PackageId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PackageId } from 'fastthermodynamics/ir';",
                "parameters": [],
                "returnType": "PackageId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PackageId } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof PackageId, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PackageId (json) bất biến."
            },
            {
              "id": "fastthermodynamics-sceneir",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "SceneIR",
              "title": "SceneIR (fastthermodynamics/ir)",
              "kind": "type",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "SceneIR"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneIR } from 'fastthermodynamics/ir';",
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
              "exampleCode": "import { SceneIR } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof SceneIR, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-sceneviewport",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "SceneViewport",
              "title": "SceneViewport (fastthermodynamics/ir)",
              "kind": "type",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "SceneViewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneViewport } from 'fastthermodynamics/ir';",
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
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneViewport } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof SceneViewport, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneViewport (json) bất biến."
            },
            {
              "id": "fastthermodynamics-scenelayer",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "SceneLayer",
              "title": "SceneLayer (fastthermodynamics/ir)",
              "kind": "type",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "SceneLayer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneLayer } from 'fastthermodynamics/ir';",
                "parameters": [],
                "returnType": "SceneLayer"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneLayer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'primitives' | 'latex-labels'"
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "labels",
                    "type": "readonly SceneMetadataValue[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "primitives",
                    "type": "readonly Primitive[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneLayer } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof SceneLayer, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-scenelayerbase",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "SceneLayerBase",
              "title": "SceneLayerBase (fastthermodynamics/ir)",
              "kind": "type",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "SceneLayerBase"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneLayerBase } from 'fastthermodynamics/ir';",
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
              "exampleCode": "import { SceneLayerBase } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof SceneLayerBase, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-scenemetadatavalue",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "SceneMetadataValue",
              "title": "SceneMetadataValue (fastthermodynamics/ir)",
              "kind": "type",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "SceneMetadataValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneMetadataValue } from 'fastthermodynamics/ir';",
                "parameters": [],
                "returnType": "SceneMetadataValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneMetadataValue } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof SceneMetadataValue, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneMetadataValue (json) bất biến."
            },
            {
              "id": "fastthermodynamics-scenebuilder",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "SceneBuilder",
              "title": "SceneBuilder (fastthermodynamics/ir)",
              "kind": "type",
              "subpath": "fastthermodynamics/ir",
              "exportSubpaths": [
                "fastthermodynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneBuilder } from 'fastthermodynamics/ir';",
                "parameters": [],
                "returnType": "SceneBuilder"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'line'"
                  },
                  {
                    "name": "kind",
                    "type": "'polyline'"
                  },
                  {
                    "name": "kind",
                    "type": "'polygon'"
                  },
                  {
                    "name": "kind",
                    "type": "'rect'"
                  },
                  {
                    "name": "kind",
                    "type": "'circle'"
                  },
                  {
                    "name": "kind",
                    "type": "'text'"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilder } from 'fastthermodynamics/ir';\n\nreturn { exported: typeof SceneBuilder, from: 'fastthermodynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-svgrenderoptions",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastthermodynamics/svg)",
              "kind": "type",
              "subpath": "fastthermodynamics/svg",
              "exportSubpaths": [
                "fastthermodynamics/svg",
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "SvgRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/svg) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/svg",
                  "purpose": "Subpath export fastthermodynamics/svg"
                },
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgRenderOptions } from 'fastthermodynamics/svg';",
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
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastthermodynamics/svg';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastthermodynamics/svg' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SvgRenderOptions (json) bất biến."
            },
            {
              "id": "fastthermodynamics-identifier",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "Identifier",
              "title": "Identifier (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "Identifier"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Identifier } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "Identifier"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Identifier } from 'fastthermodynamics/types';\n\nreturn { exported: typeof Identifier, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Identifier (json) bất biến."
            },
            {
              "id": "fastthermodynamics-angleunit",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "AngleUnit",
              "title": "AngleUnit (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "AngleUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AngleUnit } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "AngleUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AngleUnit } from 'fastthermodynamics/types';\n\nreturn { exported: typeof AngleUnit, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AngleUnit (json) bất biến."
            },
            {
              "id": "fastthermodynamics-signconvention",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "SignConvention",
              "title": "SignConvention (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "SignConvention"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SignConvention } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "SignConvention"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SignConvention",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SignConvention } from 'fastthermodynamics/types';\n\nreturn { exported: typeof SignConvention, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SignConvention (json) bất biến."
            },
            {
              "id": "fastthermodynamics-baseentity",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "BaseEntity",
              "title": "BaseEntity (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "BaseEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BaseEntity } from 'fastthermodynamics/types';",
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
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BaseEntity } from 'fastthermodynamics/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BaseEntity (json) bất biến."
            },
            {
              "id": "fastthermodynamics-payload",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "Payload",
              "title": "Payload (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "Payload"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Payload } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "Payload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Payload",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Payload } from 'fastthermodynamics/types';\n\nreturn { exported: typeof Payload, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Payload (json) bất biến."
            },
            {
              "id": "fastthermodynamics-mathvalue",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "MathValue",
              "title": "MathValue (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "MathValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MathValue } from 'fastthermodynamics/types';",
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
                  },
                  {
                    "name": "unit",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { MathValue } from 'fastthermodynamics/types';\n\nreturn { exported: typeof MathValue, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastthermodynamics-bigrat",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "BigRat",
              "title": "BigRat (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "BigRat"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BigRat } from 'fastthermodynamics/types';",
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
              "exampleCode": "import { BigRat } from 'fastthermodynamics/types';\n\nreturn { exported: typeof BigRat, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BigRat (math-value) bất biến."
            },
            {
              "id": "fastthermodynamics-globalsetupoptions",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "GlobalSetupOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GlobalSetupOptions } from 'fastthermodynamics/types';",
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
                    "type": "ThemeId | undefined",
                    "optional": true
                  },
                  {
                    "name": "tolerance",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "seed",
                    "type": "number | null | undefined",
                    "optional": true
                  },
                  {
                    "name": "angleUnit",
                    "type": "AngleUnit | undefined",
                    "optional": true
                  },
                  {
                    "name": "precision",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "signConvention",
                    "type": "SignConvention | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetupOptions } from 'fastthermodynamics/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupOptions (json) bất biến."
            },
            {
              "id": "fastthermodynamics-globalsetup",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "GlobalSetup",
              "title": "GlobalSetup (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "GlobalSetup"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GlobalSetup } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "GlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "'vi' | 'en'"
                  },
                  {
                    "name": "theme",
                    "type": "ThemeId"
                  },
                  {
                    "name": "tolerance",
                    "type": "number"
                  },
                  {
                    "name": "seed",
                    "type": "number | null"
                  },
                  {
                    "name": "angleUnit",
                    "type": "AngleUnit"
                  },
                  {
                    "name": "precision",
                    "type": "number"
                  },
                  {
                    "name": "signConvention",
                    "type": "SignConvention"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetup } from 'fastthermodynamics/types';\n\nreturn { exported: typeof GlobalSetup, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetup (json) bất biến."
            },
            {
              "id": "fastthermodynamics-fastthermodynamicscontext",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "FastThermodynamicsContext",
              "title": "FastThermodynamicsContext (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "FastThermodynamicsContext"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastThermodynamicsContext } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "FastThermodynamicsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastThermodynamicsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'FastThermodynamicsContext'"
                  },
                  {
                    "name": "locale",
                    "type": "'vi' | 'en'"
                  },
                  {
                    "name": "theme",
                    "type": "ThemeId"
                  },
                  {
                    "name": "tolerance",
                    "type": "number"
                  },
                  {
                    "name": "seed",
                    "type": "number | null"
                  },
                  {
                    "name": "angleUnit",
                    "type": "AngleUnit"
                  },
                  {
                    "name": "precision",
                    "type": "number"
                  },
                  {
                    "name": "signConvention",
                    "type": "SignConvention"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FastThermodynamicsContext } from 'fastthermodynamics/types';\n\nreturn { exported: typeof FastThermodynamicsContext, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastThermodynamicsContext (json) bất biến."
            },
            {
              "id": "fastthermodynamics-pressureunit",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "PressureUnit",
              "title": "PressureUnit (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "PressureUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PressureUnit } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "PressureUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PressureUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PressureUnit } from 'fastthermodynamics/types';\n\nreturn { exported: typeof PressureUnit, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PressureUnit (json) bất biến."
            },
            {
              "id": "fastthermodynamics-volumeunit",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "VolumeUnit",
              "title": "VolumeUnit (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "VolumeUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VolumeUnit } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "VolumeUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "VolumeUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VolumeUnit } from 'fastthermodynamics/types';\n\nreturn { exported: typeof VolumeUnit, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: VolumeUnit (json) bất biến."
            },
            {
              "id": "fastthermodynamics-energyunit",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "EnergyUnit",
              "title": "EnergyUnit (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "EnergyUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EnergyUnit } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "EnergyUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EnergyUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EnergyUnit } from 'fastthermodynamics/types';\n\nreturn { exported: typeof EnergyUnit, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EnergyUnit (json) bất biến."
            },
            {
              "id": "fastthermodynamics-temperatureunit",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "TemperatureUnit",
              "title": "TemperatureUnit (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "TemperatureUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TemperatureUnit } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "TemperatureUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TemperatureUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TemperatureUnit } from 'fastthermodynamics/types';\n\nreturn { exported: typeof TemperatureUnit, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TemperatureUnit (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermoconstants",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermoConstants",
              "title": "ThermoConstants (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermoConstants"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermoConstants } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermoConstants"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ThermoConstants",
                "fields": [
                  {
                    "name": "R",
                    "type": "number"
                  },
                  {
                    "name": "N_A",
                    "type": "number"
                  },
                  {
                    "name": "k_B",
                    "type": "number"
                  },
                  {
                    "name": "p0",
                    "type": "number"
                  },
                  {
                    "name": "T0",
                    "type": "number"
                  },
                  {
                    "name": "g",
                    "type": "number"
                  },
                  {
                    "name": "atmToPa",
                    "type": "number"
                  },
                  {
                    "name": "barToPa",
                    "type": "number"
                  },
                  {
                    "name": "mmHgToPa",
                    "type": "number"
                  },
                  {
                    "name": "calToJ",
                    "type": "number"
                  },
                  {
                    "name": "rhoHg",
                    "type": "number"
                  },
                  {
                    "name": "rhoWater",
                    "type": "number"
                  },
                  {
                    "name": "cWater",
                    "type": "number"
                  },
                  {
                    "name": "cIce",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ThermoConstants } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermoConstants, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermoConstants (json) bất biến."
            },
            {
              "id": "fastthermodynamics-gasatomicity",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "GasAtomicity",
              "title": "GasAtomicity (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "GasAtomicity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GasAtomicity } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "GasAtomicity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GasAtomicity",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GasAtomicity } from 'fastthermodynamics/types';\n\nreturn { exported: typeof GasAtomicity, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GasAtomicity (json) bất biến."
            },
            {
              "id": "fastthermodynamics-gasstate",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "GasState",
              "title": "GasState (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "GasState"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GasState } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "GasState"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GasState",
                "fields": [
                  {
                    "name": "p",
                    "type": "number"
                  },
                  {
                    "name": "V",
                    "type": "number"
                  },
                  {
                    "name": "T",
                    "type": "number"
                  },
                  {
                    "name": "n",
                    "type": "number"
                  },
                  {
                    "name": "i",
                    "type": "number"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GasState } from 'fastthermodynamics/types';\n\nreturn { exported: typeof GasState, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GasState (json) bất biến."
            },
            {
              "id": "fastthermodynamics-gasstateinput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "GasStateInput",
              "title": "GasStateInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "GasStateInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GasStateInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "GasStateInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GasStateInput",
                "fields": [
                  {
                    "name": "p",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "V",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "T",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "n",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "i",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GasStateInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof GasStateInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GasStateInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-gascomponent",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "GasComponent",
              "title": "GasComponent (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "GasComponent"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GasComponent } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "GasComponent"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GasComponent",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "moles",
                    "type": "number"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "dof",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GasComponent } from 'fastthermodynamics/types';\n\nreturn { exported: typeof GasComponent, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GasComponent (json) bất biến."
            },
            {
              "id": "fastthermodynamics-gassample",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "GasSample",
              "title": "GasSample (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "GasSample"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GasSample } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "GasSample"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GasSample",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "atomicity",
                    "type": "GasAtomicity"
                  },
                  {
                    "name": "components",
                    "type": "readonly GasComponent[]"
                  },
                  {
                    "name": "totalMoles",
                    "type": "number"
                  },
                  {
                    "name": "totalMass",
                    "type": "number"
                  },
                  {
                    "name": "averageMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "effectiveDof",
                    "type": "number"
                  },
                  {
                    "name": "gamma",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GasSample } from 'fastthermodynamics/types';\n\nreturn { exported: typeof GasSample, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GasSample (json) bất biến."
            },
            {
              "id": "fastthermodynamics-gassampleinput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "GasSampleInput",
              "title": "GasSampleInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "GasSampleInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GasSampleInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "GasSampleInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GasSampleInput",
                "fields": [
                  {
                    "name": "name",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "moles",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "mass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "molarMass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dof",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "components",
                    "type": "readonly GasComponent[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GasSampleInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof GasSampleInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GasSampleInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-processtype",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ProcessType",
              "title": "ProcessType (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ProcessType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProcessType } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ProcessType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ProcessType",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ProcessType } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ProcessType, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProcessType (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermoprocess",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermoProcess",
              "title": "ThermoProcess (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermoProcess"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermoProcess } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermoProcess"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ThermoProcess",
                "fields": [
                  {
                    "name": "processType",
                    "type": "ProcessType"
                  },
                  {
                    "name": "from",
                    "type": "GasState"
                  },
                  {
                    "name": "to",
                    "type": "GasState"
                  },
                  {
                    "name": "polytropicIndex",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ThermoProcess } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermoProcess, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermoProcess (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermoprocessinput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermoProcessInput",
              "title": "ThermoProcessInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermoProcessInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermoProcessInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermoProcessInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ThermoProcessInput",
                "fields": [
                  {
                    "name": "processType",
                    "type": "ProcessType"
                  },
                  {
                    "name": "from",
                    "type": "GasState"
                  },
                  {
                    "name": "to",
                    "type": "GasState | undefined",
                    "optional": true
                  },
                  {
                    "name": "targetP",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "targetV",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "targetT",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "polytropicIndex",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ThermoProcessInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermoProcessInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermoProcessInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-cyclekind",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "CycleKind",
              "title": "CycleKind (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "CycleKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CycleKind } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "CycleKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CycleKind",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CycleKind } from 'fastthermodynamics/types';\n\nreturn { exported: typeof CycleKind, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CycleKind (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermocycle",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermoCycle",
              "title": "ThermoCycle (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermoCycle"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermoCycle } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermoCycle"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ThermoCycle",
                "fields": [
                  {
                    "name": "cycleType",
                    "type": "CycleKind"
                  },
                  {
                    "name": "processes",
                    "type": "readonly ThermoProcess[]"
                  },
                  {
                    "name": "states",
                    "type": "readonly GasState[]"
                  },
                  {
                    "name": "closed",
                    "type": "boolean"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ThermoCycle } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermoCycle, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermoCycle (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermocycleinput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermoCycleInput",
              "title": "ThermoCycleInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermoCycleInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermoCycleInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermoCycleInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ThermoCycleInput",
                "fields": [
                  {
                    "name": "cycleType",
                    "type": "CycleKind | undefined",
                    "optional": true
                  },
                  {
                    "name": "processes",
                    "type": "readonly ThermoProcess[]"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ThermoCycleInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermoCycleInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermoCycleInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermalbody",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermalBody",
              "title": "ThermalBody (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermalBody"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermalBody } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermalBody"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ThermalBody",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "specificHeat",
                    "type": "number"
                  },
                  {
                    "name": "temperature",
                    "type": "number"
                  },
                  {
                    "name": "phase",
                    "type": "'solid' | 'liquid' | 'gas' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ThermalBody } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermalBody, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermalBody (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermalbodyinput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermalBodyInput",
              "title": "ThermalBodyInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermalBodyInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermalBodyInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermalBodyInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ThermalBodyInput",
                "fields": [
                  {
                    "name": "name",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "specificHeat",
                    "type": "number"
                  },
                  {
                    "name": "temperature",
                    "type": "number"
                  },
                  {
                    "name": "temperatureUnit",
                    "type": "TemperatureUnit | undefined",
                    "optional": true
                  },
                  {
                    "name": "phase",
                    "type": "'solid' | 'liquid' | 'gas' | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ThermalBodyInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermalBodyInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermalBodyInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-phasematerial",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "PhaseMaterial",
              "title": "PhaseMaterial (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "PhaseMaterial"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhaseMaterial } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "PhaseMaterial"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhaseMaterial",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "cSolid",
                    "type": "number"
                  },
                  {
                    "name": "cLiquid",
                    "type": "number"
                  },
                  {
                    "name": "cGas",
                    "type": "number"
                  },
                  {
                    "name": "meltingPoint",
                    "type": "number"
                  },
                  {
                    "name": "boilingPoint",
                    "type": "number"
                  },
                  {
                    "name": "latentFusion",
                    "type": "number"
                  },
                  {
                    "name": "latentVapor",
                    "type": "number"
                  },
                  {
                    "name": "molarMass",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhaseMaterial } from 'fastthermodynamics/types';\n\nreturn { exported: typeof PhaseMaterial, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhaseMaterial (json) bất biến."
            },
            {
              "id": "fastthermodynamics-phasematerialinput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "PhaseMaterialInput",
              "title": "PhaseMaterialInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "PhaseMaterialInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhaseMaterialInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "PhaseMaterialInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhaseMaterialInput",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "cSolid",
                    "type": "number"
                  },
                  {
                    "name": "cLiquid",
                    "type": "number"
                  },
                  {
                    "name": "cGas",
                    "type": "number"
                  },
                  {
                    "name": "meltingPoint",
                    "type": "number"
                  },
                  {
                    "name": "boilingPoint",
                    "type": "number"
                  },
                  {
                    "name": "latentFusion",
                    "type": "number"
                  },
                  {
                    "name": "latentVapor",
                    "type": "number"
                  },
                  {
                    "name": "molarMass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhaseMaterialInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof PhaseMaterialInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhaseMaterialInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-idealgasresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "IdealGasResult",
              "title": "IdealGasResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "IdealGasResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IdealGasResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "IdealGasResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IdealGasResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'IdealGasResult'"
                  },
                  {
                    "name": "state",
                    "type": "GasState"
                  },
                  {
                    "name": "solvedVariable",
                    "type": "'p' | 'V' | 'T' | 'n' | 'verified'"
                  },
                  {
                    "name": "pV",
                    "type": "number"
                  },
                  {
                    "name": "nRT",
                    "type": "number"
                  },
                  {
                    "name": "residual",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IdealGasResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof IdealGasResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IdealGasResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-isoprocessresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "IsoProcessResult",
              "title": "IsoProcessResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "IsoProcessResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { IsoProcessResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "IsoProcessResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IsoProcessResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'IsoProcessResult'"
                  },
                  {
                    "name": "law",
                    "type": "'boyle-mariotte' | 'charles' | 'gay-lussac'"
                  },
                  {
                    "name": "initial",
                    "type": "GasState"
                  },
                  {
                    "name": "final",
                    "type": "GasState"
                  },
                  {
                    "name": "invariantName",
                    "type": "string"
                  },
                  {
                    "name": "invariantValue",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IsoProcessResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof IsoProcessResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IsoProcessResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-daltonpartialpressure",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "DaltonPartialPressure",
              "title": "DaltonPartialPressure (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "DaltonPartialPressure"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DaltonPartialPressure } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "DaltonPartialPressure"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DaltonPartialPressure",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "moles",
                    "type": "number"
                  },
                  {
                    "name": "moleFraction",
                    "type": "number"
                  },
                  {
                    "name": "partialPressure",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DaltonPartialPressure } from 'fastthermodynamics/types';\n\nreturn { exported: typeof DaltonPartialPressure, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DaltonPartialPressure (json) bất biến."
            },
            {
              "id": "fastthermodynamics-daltonmixtureresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "DaltonMixtureResult",
              "title": "DaltonMixtureResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "DaltonMixtureResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DaltonMixtureResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "DaltonMixtureResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DaltonMixtureResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'DaltonMixtureResult'"
                  },
                  {
                    "name": "totalPressure",
                    "type": "number"
                  },
                  {
                    "name": "totalMoles",
                    "type": "number"
                  },
                  {
                    "name": "averageMolarMass",
                    "type": "number"
                  },
                  {
                    "name": "effectiveDof",
                    "type": "number"
                  },
                  {
                    "name": "partials",
                    "type": "readonly DaltonPartialPressure[]"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DaltonMixtureResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof DaltonMixtureResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DaltonMixtureResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-connectedvesselsinput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ConnectedVesselsInput",
              "title": "ConnectedVesselsInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ConnectedVesselsInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConnectedVesselsInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ConnectedVesselsInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConnectedVesselsInput",
                "fields": [
                  {
                    "name": "vessels",
                    "type": "readonly {"
                  },
                  {
                    "name": "id",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "p",
                    "type": "number"
                  },
                  {
                    "name": "V",
                    "type": "number"
                  },
                  {
                    "name": "T",
                    "type": "number"
                  },
                  {
                    "name": "i",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "finalTemperature",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "adiabaticWalls",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConnectedVesselsInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ConnectedVesselsInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConnectedVesselsInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-connectedvesselsresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ConnectedVesselsResult",
              "title": "ConnectedVesselsResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ConnectedVesselsResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConnectedVesselsResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ConnectedVesselsResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConnectedVesselsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ConnectedVesselsResult'"
                  },
                  {
                    "name": "totalVolume",
                    "type": "number"
                  },
                  {
                    "name": "totalMoles",
                    "type": "number"
                  },
                  {
                    "name": "finalPressure",
                    "type": "number"
                  },
                  {
                    "name": "finalTemperature",
                    "type": "number"
                  },
                  {
                    "name": "finalState",
                    "type": "GasState"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConnectedVesselsResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ConnectedVesselsResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConnectedVesselsResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-tubeorientation",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "TubeOrientation",
              "title": "TubeOrientation (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "TubeOrientation"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TubeOrientation } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "TubeOrientation"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TubeOrientation",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TubeOrientation } from 'fastthermodynamics/types';\n\nreturn { exported: typeof TubeOrientation, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TubeOrientation (json) bất biến."
            },
            {
              "id": "fastthermodynamics-mercurytubeinput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "MercuryTubeInput",
              "title": "MercuryTubeInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "MercuryTubeInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MercuryTubeInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "MercuryTubeInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MercuryTubeInput",
                "fields": [
                  {
                    "name": "pAtm",
                    "type": "number"
                  },
                  {
                    "name": "mercuryLength",
                    "type": "number"
                  },
                  {
                    "name": "initialGasLength",
                    "type": "number"
                  },
                  {
                    "name": "initialOrientation",
                    "type": "TubeOrientation"
                  },
                  {
                    "name": "finalOrientation",
                    "type": "TubeOrientation"
                  },
                  {
                    "name": "initialAngleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "finalAngleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "initialTemperature",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "finalTemperature",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "rhoMercury",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "g",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MercuryTubeInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof MercuryTubeInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MercuryTubeInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-mercurytuberesult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "MercuryTubeResult",
              "title": "MercuryTubeResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "MercuryTubeResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MercuryTubeResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "MercuryTubeResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MercuryTubeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'MercuryTubeResult'"
                  },
                  {
                    "name": "initialPressure",
                    "type": "number"
                  },
                  {
                    "name": "finalPressure",
                    "type": "number"
                  },
                  {
                    "name": "initialGasLength",
                    "type": "number"
                  },
                  {
                    "name": "finalGasLength",
                    "type": "number"
                  },
                  {
                    "name": "deltaLength",
                    "type": "number"
                  },
                  {
                    "name": "mercuryPressureHead",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MercuryTubeResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof MercuryTubeResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MercuryTubeResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-pistonequilibriuminput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "PistonEquilibriumInput",
              "title": "PistonEquilibriumInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "PistonEquilibriumInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PistonEquilibriumInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "PistonEquilibriumInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PistonEquilibriumInput",
                "fields": [
                  {
                    "name": "pAtm",
                    "type": "number"
                  },
                  {
                    "name": "area",
                    "type": "number"
                  },
                  {
                    "name": "pistonMass",
                    "type": "number"
                  },
                  {
                    "name": "orientation",
                    "type": "'vertical-up' | 'vertical-down' | 'horizontal' | 'inclined'"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "springConstant",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "springCompression",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "frictionForce",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "frictionDirection",
                    "type": "'oppose-expansion' | 'oppose-compression' | 'none' | undefined",
                    "optional": true
                  },
                  {
                    "name": "gasVolume",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "gasTemperature",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "g",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PistonEquilibriumInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof PistonEquilibriumInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PistonEquilibriumInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-pistonequilibriumresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "PistonEquilibriumResult",
              "title": "PistonEquilibriumResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "PistonEquilibriumResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PistonEquilibriumResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "PistonEquilibriumResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PistonEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'PistonEquilibriumResult'"
                  },
                  {
                    "name": "gasPressure",
                    "type": "number"
                  },
                  {
                    "name": "pressureRange",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "gravityTermPa",
                    "type": "number"
                  },
                  {
                    "name": "springTermPa",
                    "type": "number"
                  },
                  {
                    "name": "frictionTermPa",
                    "type": "number"
                  },
                  {
                    "name": "moles",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PistonEquilibriumResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof PistonEquilibriumResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PistonEquilibriumResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-kinetictheoryresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "KineticTheoryResult",
              "title": "KineticTheoryResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "KineticTheoryResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { KineticTheoryResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "KineticTheoryResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "KineticTheoryResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'KineticTheoryResult'"
                  },
                  {
                    "name": "numberDensity",
                    "type": "number"
                  },
                  {
                    "name": "pressure",
                    "type": "number"
                  },
                  {
                    "name": "meanTranslationalKE",
                    "type": "number"
                  },
                  {
                    "name": "vRms",
                    "type": "number"
                  },
                  {
                    "name": "vMean",
                    "type": "number"
                  },
                  {
                    "name": "vMostProbable",
                    "type": "number"
                  },
                  {
                    "name": "internalEnergy",
                    "type": "number"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { KineticTheoryResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof KineticTheoryResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: KineticTheoryResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-molarheatsresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "MolarHeatsResult",
              "title": "MolarHeatsResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "MolarHeatsResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MolarHeatsResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "MolarHeatsResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MolarHeatsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'MolarHeatsResult'"
                  },
                  {
                    "name": "dof",
                    "type": "number"
                  },
                  {
                    "name": "Cv",
                    "type": "number"
                  },
                  {
                    "name": "Cp",
                    "type": "number"
                  },
                  {
                    "name": "gamma",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MolarHeatsResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof MolarHeatsResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MolarHeatsResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-internalenergyresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "InternalEnergyResult",
              "title": "InternalEnergyResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "InternalEnergyResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { InternalEnergyResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "InternalEnergyResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InternalEnergyResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'InternalEnergyResult'"
                  },
                  {
                    "name": "U",
                    "type": "number"
                  },
                  {
                    "name": "dof",
                    "type": "number"
                  },
                  {
                    "name": "Cv",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { InternalEnergyResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof InternalEnergyResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InternalEnergyResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-processsolutionresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ProcessSolutionResult",
              "title": "ProcessSolutionResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ProcessSolutionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProcessSolutionResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ProcessSolutionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ProcessSolutionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ProcessSolutionResult'"
                  },
                  {
                    "name": "process",
                    "type": "ThermoProcess"
                  },
                  {
                    "name": "deltaU",
                    "type": "number"
                  },
                  {
                    "name": "workByGas",
                    "type": "number"
                  },
                  {
                    "name": "workOnGas",
                    "type": "number"
                  },
                  {
                    "name": "heat",
                    "type": "number"
                  },
                  {
                    "name": "heatAbsorbed",
                    "type": "number"
                  },
                  {
                    "name": "heatReleased",
                    "type": "number"
                  },
                  {
                    "name": "deltaS",
                    "type": "number"
                  },
                  {
                    "name": "signConvention",
                    "type": "SignConvention"
                  },
                  {
                    "name": "heatReversalPoint",
                    "type": "{",
                    "optional": true
                  },
                  {
                    "name": "V",
                    "type": "number"
                  },
                  {
                    "name": "p",
                    "type": "number"
                  },
                  {
                    "name": "T",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ProcessSolutionResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ProcessSolutionResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProcessSolutionResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-cyclesolutionresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "CycleSolutionResult",
              "title": "CycleSolutionResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "CycleSolutionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CycleSolutionResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "CycleSolutionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CycleSolutionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'CycleSolutionResult'"
                  },
                  {
                    "name": "cycle",
                    "type": "ThermoCycle"
                  },
                  {
                    "name": "steps",
                    "type": "readonly ProcessSolutionResult[]"
                  },
                  {
                    "name": "totalWorkByGas",
                    "type": "number"
                  },
                  {
                    "name": "totalHeatAbsorbed",
                    "type": "number"
                  },
                  {
                    "name": "totalHeatReleased",
                    "type": "number"
                  },
                  {
                    "name": "netDeltaU",
                    "type": "number"
                  },
                  {
                    "name": "netDeltaS",
                    "type": "number"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  },
                  {
                    "name": "isHeatEngine",
                    "type": "boolean"
                  },
                  {
                    "name": "copCooling",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "copHeating",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "carnotEfficiencyBound",
                    "type": "number"
                  },
                  {
                    "name": "maxTemperature",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CycleSolutionResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof CycleSolutionResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CycleSolutionResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-carnotresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "CarnotResult",
              "title": "CarnotResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "CarnotResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CarnotResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "CarnotResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CarnotResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'CarnotResult'"
                  },
                  {
                    "name": "Th",
                    "type": "number"
                  },
                  {
                    "name": "Tc",
                    "type": "number"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  },
                  {
                    "name": "copRefrigerator",
                    "type": "number"
                  },
                  {
                    "name": "copHeatPump",
                    "type": "number"
                  },
                  {
                    "name": "Qh",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "Qc",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "W",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CarnotResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof CarnotResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarnotResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-heatengineresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "HeatEngineResult",
              "title": "HeatEngineResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "HeatEngineResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HeatEngineResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "HeatEngineResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HeatEngineResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'HeatEngineResult'"
                  },
                  {
                    "name": "Qh",
                    "type": "number"
                  },
                  {
                    "name": "Qc",
                    "type": "number"
                  },
                  {
                    "name": "W",
                    "type": "number"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  },
                  {
                    "name": "carnotMaxEfficiency",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "secondLawValid",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HeatEngineResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof HeatEngineResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HeatEngineResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-refrigeratorresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "RefrigeratorResult",
              "title": "RefrigeratorResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "RefrigeratorResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RefrigeratorResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "RefrigeratorResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RefrigeratorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'RefrigeratorResult'"
                  },
                  {
                    "name": "mode",
                    "type": "'refrigerator' | 'heat-pump'"
                  },
                  {
                    "name": "Qc",
                    "type": "number"
                  },
                  {
                    "name": "Qh",
                    "type": "number"
                  },
                  {
                    "name": "W",
                    "type": "number"
                  },
                  {
                    "name": "cop",
                    "type": "number"
                  },
                  {
                    "name": "carnotMaxCop",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RefrigeratorResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof RefrigeratorResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RefrigeratorResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-entropyresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "EntropyResult",
              "title": "EntropyResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "EntropyResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EntropyResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "EntropyResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EntropyResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'EntropyResult'"
                  },
                  {
                    "name": "deltaS",
                    "type": "number"
                  },
                  {
                    "name": "from",
                    "type": "GasState"
                  },
                  {
                    "name": "to",
                    "type": "GasState"
                  },
                  {
                    "name": "thermalTerm",
                    "type": "number"
                  },
                  {
                    "name": "volumeTerm",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EntropyResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof EntropyResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EntropyResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermalequilibriumoptions",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermalEquilibriumOptions",
              "title": "ThermalEquilibriumOptions (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermalEquilibriumOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermalEquilibriumOptions } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermalEquilibriumOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ThermalEquilibriumOptions",
                "fields": [
                  {
                    "name": "environmentHeatLoss",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "vesselCapacity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "vesselTemperature",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ThermalEquilibriumOptions } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermalEquilibriumOptions, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermalEquilibriumOptions (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermalequilibriumresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermalEquilibriumResult",
              "title": "ThermalEquilibriumResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermalEquilibriumResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermalEquilibriumResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermalEquilibriumResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ThermalEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ThermalEquilibriumResult'"
                  },
                  {
                    "name": "equilibriumTemperatureK",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumTemperatureC",
                    "type": "number"
                  },
                  {
                    "name": "bodyHeatTransfers",
                    "type": "readonly {"
                  },
                  {
                    "name": "id",
                    "type": "Identifier"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "deltaQ",
                    "type": "number"
                  },
                  {
                    "name": "totalHeatExchanged",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ThermalEquilibriumResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermalEquilibriumResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermalEquilibriumResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-phasetransitioninput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "PhaseTransitionInput",
              "title": "PhaseTransitionInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "PhaseTransitionInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhaseTransitionInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "PhaseTransitionInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhaseTransitionInput",
                "fields": [
                  {
                    "name": "material",
                    "type": "PhaseMaterial"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "initialTemperature",
                    "type": "number"
                  },
                  {
                    "name": "initialPhase",
                    "type": "'solid' | 'liquid' | 'gas' | undefined",
                    "optional": true
                  },
                  {
                    "name": "heatInput",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhaseTransitionInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof PhaseTransitionInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhaseTransitionInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-phasesegment",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "PhaseSegment",
              "title": "PhaseSegment (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "PhaseSegment"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhaseSegment } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "PhaseSegment"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhaseSegment",
                "fields": [
                  {
                    "name": "stage",
                    "type": "'heat-solid' | 'melt' | 'heat-liquid' | 'boil' | 'heat-gas' | 'cool-gas' | 'condense' | 'cool-liquid' | 'freeze' | 'cool-solid'"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  },
                  {
                    "name": "qStart",
                    "type": "number"
                  },
                  {
                    "name": "qEnd",
                    "type": "number"
                  },
                  {
                    "name": "tStart",
                    "type": "number"
                  },
                  {
                    "name": "tEnd",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhaseSegment } from 'fastthermodynamics/types';\n\nreturn { exported: typeof PhaseSegment, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhaseSegment (json) bất biến."
            },
            {
              "id": "fastthermodynamics-phasetransitionresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "PhaseTransitionResult",
              "title": "PhaseTransitionResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "PhaseTransitionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhaseTransitionResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "PhaseTransitionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhaseTransitionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'PhaseTransitionResult'"
                  },
                  {
                    "name": "finalTemperatureK",
                    "type": "number"
                  },
                  {
                    "name": "finalTemperatureC",
                    "type": "number"
                  },
                  {
                    "name": "solidMass",
                    "type": "number"
                  },
                  {
                    "name": "liquidMass",
                    "type": "number"
                  },
                  {
                    "name": "gasMass",
                    "type": "number"
                  },
                  {
                    "name": "finalPhase",
                    "type": "'solid' | 'solid-liquid' | 'liquid' | 'liquid-gas' | 'gas'"
                  },
                  {
                    "name": "segments",
                    "type": "readonly PhaseSegment[]"
                  },
                  {
                    "name": "totalHeatUsed",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhaseTransitionResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof PhaseTransitionResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhaseTransitionResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-boilingpointresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "BoilingPointResult",
              "title": "BoilingPointResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "BoilingPointResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BoilingPointResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "BoilingPointResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BoilingPointResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'BoilingPointResult'"
                  },
                  {
                    "name": "boilingPointK",
                    "type": "number"
                  },
                  {
                    "name": "boilingPointC",
                    "type": "number"
                  },
                  {
                    "name": "pressurePa",
                    "type": "number"
                  },
                  {
                    "name": "referenceBoilingPointK",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BoilingPointResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof BoilingPointResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BoilingPointResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-humidityinput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "HumidityInput",
              "title": "HumidityInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "HumidityInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HumidityInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "HumidityInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HumidityInput",
                "fields": [
                  {
                    "name": "temperatureC",
                    "type": "number"
                  },
                  {
                    "name": "relativeHumidity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "absoluteHumidity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HumidityInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof HumidityInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HumidityInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-humidityresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "HumidityResult",
              "title": "HumidityResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "HumidityResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HumidityResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "HumidityResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HumidityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'HumidityResult'"
                  },
                  {
                    "name": "temperatureC",
                    "type": "number"
                  },
                  {
                    "name": "saturationVaporPressurePa",
                    "type": "number"
                  },
                  {
                    "name": "maxAbsoluteHumidity",
                    "type": "number"
                  },
                  {
                    "name": "absoluteHumidity",
                    "type": "number"
                  },
                  {
                    "name": "relativeHumidity",
                    "type": "number"
                  },
                  {
                    "name": "dewPointC",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HumidityResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof HumidityResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HumidityResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermalexpansioninput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermalExpansionInput",
              "title": "ThermalExpansionInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermalExpansionInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermalExpansionInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermalExpansionInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ThermalExpansionInput",
                "fields": [
                  {
                    "name": "mode",
                    "type": "'linear' | 'volumetric'"
                  },
                  {
                    "name": "initialMeasure",
                    "type": "number"
                  },
                  {
                    "name": "coefficient",
                    "type": "number"
                  },
                  {
                    "name": "deltaT",
                    "type": "number"
                  },
                  {
                    "name": "coefficientIsLinear",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ThermalExpansionInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermalExpansionInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermalExpansionInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-thermalexpansionresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermalExpansionResult",
              "title": "ThermalExpansionResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermalExpansionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermalExpansionResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermalExpansionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ThermalExpansionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ThermalExpansionResult'"
                  },
                  {
                    "name": "mode",
                    "type": "'linear' | 'volumetric'"
                  },
                  {
                    "name": "initialMeasure",
                    "type": "number"
                  },
                  {
                    "name": "deltaMeasure",
                    "type": "number"
                  },
                  {
                    "name": "finalMeasure",
                    "type": "number"
                  },
                  {
                    "name": "effectiveCoefficient",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ThermalExpansionResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermalExpansionResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ThermalExpansionResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-conductionlayer",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ConductionLayer",
              "title": "ConductionLayer (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ConductionLayer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ConductionLayer } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ConductionLayer"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ConductionLayer",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "thickness",
                    "type": "number"
                  },
                  {
                    "name": "conductivity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ConductionLayer } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ConductionLayer, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ConductionLayer (json) bất biến."
            },
            {
              "id": "fastthermodynamics-heatconductioninput",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "HeatConductionInput",
              "title": "HeatConductionInput (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "HeatConductionInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HeatConductionInput } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "HeatConductionInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HeatConductionInput",
                "fields": [
                  {
                    "name": "layers",
                    "type": "readonly ConductionLayer[]"
                  },
                  {
                    "name": "area",
                    "type": "number"
                  },
                  {
                    "name": "tHot",
                    "type": "number"
                  },
                  {
                    "name": "tCold",
                    "type": "number"
                  },
                  {
                    "name": "duration",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HeatConductionInput } from 'fastthermodynamics/types';\n\nreturn { exported: typeof HeatConductionInput, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HeatConductionInput (json) bất biến."
            },
            {
              "id": "fastthermodynamics-heatconductionresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "HeatConductionResult",
              "title": "HeatConductionResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "HeatConductionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HeatConductionResult } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "HeatConductionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HeatConductionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'HeatConductionResult'"
                  },
                  {
                    "name": "totalThermalResistance",
                    "type": "number"
                  },
                  {
                    "name": "heatFluxRate",
                    "type": "number"
                  },
                  {
                    "name": "totalHeat",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "interfaceTemperatures",
                    "type": "readonly number[]"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HeatConductionResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof HeatConductionResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HeatConductionResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-errorcode",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ErrorCode",
              "title": "ErrorCode (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ErrorCode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorCode } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorCode } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastthermodynamics-errordetails",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ErrorDetails"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorDetails } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ErrorDetails"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorDetails",
                "fields": [
                  {
                    "name": "field",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "expected",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "received",
                    "type": "unknown",
                    "optional": true
                  },
                  {
                    "name": "hint",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "cause",
                    "type": "unknown",
                    "optional": true
                  }
                ],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorDetails } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastthermodynamics-themeid",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThemeId",
              "title": "ThemeId (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThemeId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeId } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeId } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThemeId, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-thememeta",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThemeMeta"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeMeta } from 'fastthermodynamics/types';",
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
                    "type": "'textbook' | 'editorial' | 'technical' | 'creative'"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMeta } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-themeslots",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThemeSlots"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlots } from 'fastthermodynamics/types';",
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
              "exampleCode": "import { ThemeSlots } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-themespec",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThemeSpec",
              "title": "ThemeSpec (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThemeSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSpec } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThemeSpec"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeSpec",
                "fields": [
                  {
                    "name": "id",
                    "type": "ThemeId"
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
              "exampleCode": "import { ThemeSpec } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThemeSpec, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastthermodynamics-point2d",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "Point2D",
              "title": "Point2D (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "Point2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Point2D } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "Point2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Point2D } from 'fastthermodynamics/types';\n\nreturn { exported: typeof Point2D, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Point2D (json) bất biến."
            },
            {
              "id": "fastthermodynamics-bounds2d",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "Bounds2D",
              "title": "Bounds2D (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "Bounds2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Bounds2D } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "Bounds2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Bounds2D",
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
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Bounds2D } from 'fastthermodynamics/types';\n\nreturn { exported: typeof Bounds2D, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Bounds2D (json) bất biến."
            },
            {
              "id": "fastthermodynamics-viewportpadding",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ViewportPadding",
              "title": "ViewportPadding (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ViewportPadding"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ViewportPadding } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ViewportPadding"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ViewportPadding",
                "fields": [
                  {
                    "name": "top",
                    "type": "number"
                  },
                  {
                    "name": "right",
                    "type": "number"
                  },
                  {
                    "name": "bottom",
                    "type": "number"
                  },
                  {
                    "name": "left",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ViewportPadding } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ViewportPadding, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ViewportPadding (json) bất biến."
            },
            {
              "id": "fastthermodynamics-viewport",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "Viewport",
              "title": "Viewport (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "Viewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Viewport } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "Viewport"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Viewport",
                "fields": [
                  {
                    "name": "bounds",
                    "type": "Bounds2D"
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
                    "name": "padding",
                    "type": "ViewportPadding"
                  },
                  {
                    "name": "scaleX",
                    "type": "number"
                  },
                  {
                    "name": "scaleY",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Viewport } from 'fastthermodynamics/types';\n\nreturn { exported: typeof Viewport, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Viewport (json) bất biến."
            },
            {
              "id": "fastthermodynamics-strokestyle",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "StrokeStyle",
              "title": "StrokeStyle (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "StrokeStyle"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { StrokeStyle } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "StrokeStyle"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "StrokeStyle",
                "fields": [
                  {
                    "name": "color",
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
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { StrokeStyle } from 'fastthermodynamics/types';\n\nreturn { exported: typeof StrokeStyle, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StrokeStyle (json) bất biến."
            },
            {
              "id": "fastthermodynamics-fillstyle",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "FillStyle",
              "title": "FillStyle (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "FillStyle"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FillStyle } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "FillStyle"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FillStyle",
                "fields": [
                  {
                    "name": "color",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FillStyle } from 'fastthermodynamics/types';\n\nreturn { exported: typeof FillStyle, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FillStyle (json) bất biến."
            },
            {
              "id": "fastthermodynamics-primitive",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "Primitive",
              "title": "Primitive (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "Primitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Primitive } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "Primitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Primitive",
                "fields": [],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Primitive } from 'fastthermodynamics/types';\n\nreturn { exported: typeof Primitive, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Primitive (json) bất biến."
            },
            {
              "id": "fastthermodynamics-latexlabel",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "LatexLabel",
              "title": "LatexLabel (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "LatexLabel"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatexLabel } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "LatexLabel"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LatexLabel",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "layerId",
                    "type": "string"
                  },
                  {
                    "name": "at",
                    "type": "Point2D"
                  },
                  {
                    "name": "screenAt",
                    "type": "Point2D"
                  },
                  {
                    "name": "text",
                    "type": "string"
                  },
                  {
                    "name": "latex",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LatexLabel } from 'fastthermodynamics/types';\n\nreturn { exported: typeof LatexLabel, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatexLabel (json) bất biến."
            },
            {
              "id": "fastthermodynamics-scenebuilderoptions",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "SceneBuilderOptions",
              "title": "SceneBuilderOptions (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "SceneBuilderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneBuilderOptions } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "SceneBuilderOptions"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneBuilderOptions",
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
                    "name": "theme",
                    "type": "ThemeId | undefined",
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
                  },
                  {
                    "name": "xLabel",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "yLabel",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "title",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "padding",
                    "type": "Partial<ViewportPadding> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilderOptions } from 'fastthermodynamics/types';\n\nreturn { exported: typeof SceneBuilderOptions, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastthermodynamics-hittestresult",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "HitTestResult",
              "title": "HitTestResult (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "HitTestResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HitTestResult } from 'fastthermodynamics/types';",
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
                    "name": "primitiveId",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "layerId",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HitTestResult } from 'fastthermodynamics/types';\n\nreturn { exported: typeof HitTestResult, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HitTestResult (json) bất biến."
            },
            {
              "id": "fastthermodynamics-encodedenvelope",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "EncodedEnvelope",
              "title": "EncodedEnvelope (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "EncodedEnvelope"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EncodedEnvelope } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "EncodedEnvelope"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EncodedEnvelope",
                "fields": [
                  {
                    "name": "schemaVersion",
                    "type": "'2.0'"
                  },
                  {
                    "name": "package",
                    "type": "'fastthermodynamics'"
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Import từ 'fastthermodynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EncodedEnvelope } from 'fastthermodynamics/types';\n\nreturn { exported: typeof EncodedEnvelope, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EncodedEnvelope (json) bất biến."
            },
            {
              "id": "fastthermodynamics-tablecolumn",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "TableColumn",
              "title": "TableColumn (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "TableColumn"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TableColumn } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "TableColumn"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "TableColumn",
                "fields": [
                  {
                    "name": "key",
                    "type": "string"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  },
                  {
                    "name": "unit",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "align",
                    "type": "'left' | 'right' | 'center' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { TableColumn } from 'fastthermodynamics/types';\n\nreturn { exported: typeof TableColumn, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastthermodynamics-thermotable",
              "groupId": "fastthermodynamics-sdk-types",
              "name": "ThermoTable",
              "title": "ThermoTable (fastthermodynamics/types)",
              "kind": "type",
              "subpath": "fastthermodynamics/types",
              "exportSubpaths": [
                "fastthermodynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "type",
                "targetObject": "ThermoTable"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastthermodynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/types) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/types",
                  "purpose": "Subpath export fastthermodynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThermoTable } from 'fastthermodynamics/types';",
                "parameters": [],
                "returnType": "ThermoTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "ThermoTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ThermoTable'"
                  },
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "columns",
                    "type": "readonly TableColumn[]"
                  },
                  {
                    "name": "rows",
                    "type": "readonly Readonly<Record<string, string | number | boolean | null>>[]"
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { ThermoTable } from 'fastthermodynamics/types';\n\nreturn { exported: typeof ThermoTable, from: 'fastthermodynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            }
          ]
        }
      ]
    },
    {
      "id": "fastthermodynamics-internal",
      "scope": "internal",
      "pillarKind": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastthermodynamics-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "fastthermodynamics-internal-scene-ir-ts",
              "groupId": "fastthermodynamics-internal-modules",
              "name": "internal/scene-ir.ts",
              "title": "Module nội bộ scene-ir.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/scene-ir.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastthermodynamics.",
              "modules": [
                {
                  "name": "src/internal/scene-ir.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/scene-ir.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/scene-ir.ts"
            },
            {
              "id": "fastthermodynamics-internal-utils-freeze-ts",
              "groupId": "fastthermodynamics-internal-modules",
              "name": "internal/utils/freeze.ts",
              "title": "Module nội bộ utils/freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastthermodynamics.",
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
              "id": "fastthermodynamics-internal-validation-index-ts",
              "groupId": "fastthermodynamics-internal-modules",
              "name": "internal/validation/index.ts",
              "title": "Module nội bộ validation/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastthermodynamics.",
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
