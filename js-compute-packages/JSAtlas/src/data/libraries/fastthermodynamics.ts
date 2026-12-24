import type { JsLibrary } from '../../types/atlas';

export const fastthermodynamicsLibrary: JsLibrary = {
  "id": "fastthermodynamics",
  "name": "FastThermodynamics",
  "packageName": "fastthermodynamics",
  "version": "2.0.0",
  "description": "Thuyết động học phân tử, khí lý tưởng, nguyên lý I–II nhiệt động lực học, chu trình nhiệt & chuyển thể kèm SceneIR.",
  "stats": {
    "computeCount": 41,
    "sceneBuilderCount": 10,
    "typeCount": 96,
    "internalCount": 3,
    "visualExampleCount": 15,
    "handwrittenMweCount": 75,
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
              "importSource": "package",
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
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "GasStateInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"GasState\""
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
                    "p",
                    "V",
                    "T",
                    "n",
                    "i",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasState } from 'fastthermodynamics';\n\nconst state = createGasState('s1', { p: 1e5, V: 0.02, T: 300, i: 3 });\nreturn state;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GasState."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "GasSample"
              },
              "summary": "Hỗn hợp He và O₂.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createGasSample(id: Identifier, input: GasSampleInput): GasSample",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "GasSampleInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"GasSample\""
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
                    "name",
                    "atomicity",
                    "components",
                    "totalMoles",
                    "totalMass",
                    "averageMolarMass",
                    "effectiveDof",
                    "gamma",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasSample } from 'fastthermodynamics';\nreturn createGasSample('mix', { name: 'Heliox', components: [{ name: 'He', moles: 4, molarMass: 0.004, dof: 3 }, { name: 'O2', moles: 1, molarMass: 0.032, dof: 5 }] });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GasSample."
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
              "importSource": "package",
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
                "signature": "solveIdealGas(input: GasStateInput, id?: string): IdealGasResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "GasStateInput",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "id",
                    "type": "string",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "IdealGasResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IdealGasResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"IdealGasResult\""
                  },
                  {
                    "name": "state",
                    "type": "GasState"
                  },
                  {
                    "name": "solvedVariable",
                    "type": "\"p\" | \"V\" | \"T\" | \"n\" | \"verified\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "state",
                    "solvedVariable",
                    "pV",
                    "nRT",
                    "residual"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveIdealGas } from 'fastthermodynamics';\n\nconst res = solveIdealGas({ V: 0.024943, T: 300, n: 1, i: 3 });\nreturn { solvedVariable: res.solvedVariable, p: res.state.p, T: res.state.T };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IdealGasResult.",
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
                  "code": "import { solveIdealGas } from 'fastthermodynamics';\nimport { createSceneBuilder } from 'fastthermodynamics/ir';\nimport { renderSvg } from 'fastthermodynamics/svg';\n\nconst vols = [0.01, 0.015, 0.02, 0.025, 0.03, 0.04, 0.05];\nconst pts = vols.map((V) => [V * 1000, solveIdealGas({ V, T: 300, n: 1, i: 3 }).state.p / 1000]);\nconst scene = createSceneBuilder({ width: 520, height: 280, theme: 'sgk-vietnam' })\n  .setViewport({ x: [0, 55], y: [0, 280] })\n  .addPolyline({ id: 'isotherm', points: pts, stroke: '#dc2626', width: 2.5 })\n  .build();\nconst svg = renderSvg(scene);\nreturn { svg, scene, samples: pts.length };",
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "Boyle"
              },
              "summary": "Nén đẳng nhiệt còn một nửa thể tích.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveBoyle(initial: GasState, target: { readonly p?: number | undefined; readonly V?: number | undefined; }): IsoProcessResult",
                "parameters": [
                  {
                    "name": "initial",
                    "type": "GasState",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "target",
                    "type": "{ readonly p?: number | undefined; readonly V?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "IsoProcessResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IsoProcessResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"IsoProcessResult\""
                  },
                  {
                    "name": "law",
                    "type": "\"boyle-mariotte\" | \"charles\" | \"gay-lussac\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "law",
                    "initial",
                    "final",
                    "invariantName",
                    "invariantValue"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasState, solveBoyle } from 'fastthermodynamics';\nconst gas = createGasState('gas', { p: 1e5, V: 0.006, T: 300 });\nreturn solveBoyle(gas, { V: 0.003 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IsoProcessResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "Charles"
              },
              "summary": "Nung đẳng tích: áp suất theo nhiệt độ.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveCharles(initial: GasState, target: { readonly p?: number | undefined; readonly T?: number | undefined; }): IsoProcessResult",
                "parameters": [
                  {
                    "name": "initial",
                    "type": "GasState",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "target",
                    "type": "{ readonly p?: number | undefined; readonly T?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "IsoProcessResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IsoProcessResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"IsoProcessResult\""
                  },
                  {
                    "name": "law",
                    "type": "\"boyle-mariotte\" | \"charles\" | \"gay-lussac\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "law",
                    "initial",
                    "final",
                    "invariantName",
                    "invariantValue"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasState, solveCharles } from 'fastthermodynamics';\nconst bottle = createGasState('bottle', { p: 1.5e5, V: 0.001, T: 300 });\nreturn solveCharles(bottle, { T: 420 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IsoProcessResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "GayLussac"
              },
              "summary": "Giãn đẳng áp khi nung nóng.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveGayLussac(initial: GasState, target: { readonly V?: number | undefined; readonly T?: number | undefined; }): IsoProcessResult",
                "parameters": [
                  {
                    "name": "initial",
                    "type": "GasState",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "target",
                    "type": "{ readonly V?: number | undefined; readonly T?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "IsoProcessResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "IsoProcessResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"IsoProcessResult\""
                  },
                  {
                    "name": "law",
                    "type": "\"boyle-mariotte\" | \"charles\" | \"gay-lussac\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "law",
                    "initial",
                    "final",
                    "invariantName",
                    "invariantValue"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasState, solveGayLussac } from 'fastthermodynamics';\nconst balloon = createGasState('balloon', { p: 101325, V: 0.004, T: 280 });\nreturn solveGayLussac(balloon, { T: 350 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả IsoProcessResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "DaltonMixture"
              },
              "summary": "Áp suất riêng phần trong bình 10 lít.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveDaltonMixture(sample: GasSample, volume: number, temperature: number): DaltonMixtureResult",
                "parameters": [
                  {
                    "name": "sample",
                    "type": "GasSample",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "volume",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "temperature",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "DaltonMixtureResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DaltonMixtureResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"DaltonMixtureResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "totalPressure",
                    "totalMoles",
                    "averageMolarMass",
                    "effectiveDof",
                    "partials"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasSample, solveDaltonMixture } from 'fastthermodynamics';\nconst air = createGasSample('air', { components: [{ name: 'N2', moles: 0.78, molarMass: 0.028, dof: 5 }, { name: 'O2', moles: 0.21, molarMass: 0.032, dof: 5 }, { name: 'Ar', moles: 0.01, molarMass: 0.04, dof: 3 }] });\nreturn solveDaltonMixture(air, 0.01, 298);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DaltonMixtureResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "ConnectedVessels"
              },
              "summary": "Áp suất cân bằng khi thông hai bình.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveConnectedVessels(input: ConnectedVesselsInput): ConnectedVesselsResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ConnectedVesselsInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ConnectedVesselsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ConnectedVesselsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ConnectedVesselsResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "totalVolume",
                    "totalMoles",
                    "finalPressure",
                    "finalTemperature",
                    "finalState"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveConnectedVessels } from 'fastthermodynamics';\nreturn solveConnectedVessels({ vessels: [{ p: 5e5, V: 0.001, T: 300 }, { p: 1e5, V: 0.004, T: 400 }], finalTemperature: 320 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ConnectedVesselsResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "MercuryTube"
              },
              "summary": "Chiều dài cột khí khi nghiêng ống 30°.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveMercuryTube(input: MercuryTubeInput): MercuryTubeResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "MercuryTubeInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "MercuryTubeResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MercuryTubeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"MercuryTubeResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "initialPressure",
                    "finalPressure",
                    "initialGasLength",
                    "finalGasLength",
                    "deltaLength",
                    "mercuryPressureHead"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveMercuryTube } from 'fastthermodynamics';\nreturn solveMercuryTube({ pAtm: 101325, mercuryLength: 0.2, initialGasLength: 0.25, initialOrientation: 'horizontal', finalOrientation: 'inclined', finalAngleDeg: 30 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MercuryTubeResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "PistonEquilibrium"
              },
              "summary": "Áp suất khí dưới pít-tông nặng 5 kg.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solvePistonEquilibrium(input: PistonEquilibriumInput): PistonEquilibriumResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "PistonEquilibriumInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PistonEquilibriumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PistonEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"PistonEquilibriumResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "gasPressure",
                    "pressureRange",
                    "gravityTermPa",
                    "springTermPa",
                    "frictionTermPa"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solvePistonEquilibrium } from 'fastthermodynamics';\nreturn solvePistonEquilibrium({ pAtm: 101325, area: 0.01, pistonMass: 5, orientation: 'vertical-up', gasVolume: 0.002, gasTemperature: 300 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PistonEquilibriumResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "KineticTheory"
              },
              "summary": "Tốc độ căn quân phương của nitơ.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeKineticTheory(state: GasState, molarMass?: number): KineticTheoryResult",
                "parameters": [
                  {
                    "name": "state",
                    "type": "GasState",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "molarMass",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "KineticTheoryResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "KineticTheoryResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"KineticTheoryResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "numberDensity",
                    "pressure",
                    "meanTranslationalKE",
                    "vRms",
                    "vMean",
                    "vMostProbable",
                    "internalEnergy",
                    "molarMass"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasState, computeKineticTheory } from 'fastthermodynamics';\nconst n2 = createGasState('n2', { p: 101325, T: 300, n: 1, i: 5 });\nreturn computeKineticTheory(n2, 0.028);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả KineticTheoryResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "check",
                "targetObject": "ValidGasState"
              },
              "summary": "Trạng thái có thỏa pV = nRT không.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isValidGasState(state: GasState, tolerance?: number): boolean",
                "parameters": [
                  {
                    "name": "state",
                    "type": "GasState",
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
              "exampleCode": "import { createGasState, isValidGasState } from 'fastthermodynamics';\nconst stp = createGasState('stp', { p: 101325, T: 273.15, n: 1 });\nreturn isValidGasState(stp);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "ThermoProcess"
              },
              "summary": "Giãn đẳng nhiệt gấp đôi thể tích.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createThermoProcess(id: Identifier, input: ThermoProcessInput): ThermoProcess",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "ThermoProcessInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"ThermoProcess\""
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
                    "processType",
                    "from",
                    "to",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasState, createThermoProcess } from 'fastthermodynamics';\nconst start = createGasState('start', { p: 4e5, V: 0.005, T: 350 });\nreturn createThermoProcess('expand', { processType: 'isothermal', from: start, targetV: 0.01 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermoProcess."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "ThermoProcess"
              },
              "summary": "Q, W, ΔU của giãn đoạn nhiệt.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveThermoProcess(process: ThermoProcess, options?: { readonly signConvention?: SignConvention | undefined; }): ProcessSolutionResult",
                "parameters": [
                  {
                    "name": "process",
                    "type": "ThermoProcess",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly signConvention?: SignConvention | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ProcessSolutionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ProcessSolutionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ProcessSolutionResult\""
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
                    "type": "{ readonly V: number; readonly p: number; readonly T: number; readonly fraction: number; } | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "process",
                    "deltaU",
                    "workByGas",
                    "workOnGas",
                    "heat",
                    "heatAbsorbed",
                    "heatReleased",
                    "deltaS",
                    "signConvention"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasState, createThermoProcess, solveThermoProcess } from 'fastthermodynamics';\nconst hot = createGasState('hot', { p: 8e5, V: 0.002, T: 600, i: 3 });\nconst adiabat = createThermoProcess('adi', { processType: 'adiabatic', from: hot, targetV: 0.006 });\nreturn solveThermoProcess(adiabat);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ProcessSolutionResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "InternalEnergy"
              },
              "summary": "Nội năng 2 mol khí đơn nguyên tử ở 400 K.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeInternalEnergy(state: GasState): InternalEnergyResult",
                "parameters": [
                  {
                    "name": "state",
                    "type": "GasState",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "InternalEnergyResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "InternalEnergyResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"InternalEnergyResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "U",
                    "dof",
                    "Cv"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasState, computeInternalEnergy } from 'fastthermodynamics';\nconst he = createGasState('he', { T: 400, n: 2, V: 0.05, i: 3 });\nreturn computeInternalEnergy(he);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InternalEnergyResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "MolarHeats"
              },
              "summary": "Cv, Cp, γ của khí đa nguyên tử.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeMolarHeats(dof: number): MolarHeatsResult",
                "parameters": [
                  {
                    "name": "dof",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "MolarHeatsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MolarHeatsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"MolarHeatsResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "dof",
                    "Cv",
                    "Cp",
                    "gamma"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeMolarHeats } from 'fastthermodynamics';\nreturn computeMolarHeats(6);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MolarHeatsResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "EntropyChange"
              },
              "summary": "Biến thiên entropy khi vừa nung vừa giãn.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeEntropyChange(from: GasState, to: GasState): EntropyResult",
                "parameters": [
                  {
                    "name": "from",
                    "type": "GasState",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "to",
                    "type": "GasState",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "EntropyResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EntropyResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"EntropyResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "deltaS",
                    "from",
                    "to",
                    "thermalTerm",
                    "volumeTerm"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasState, computeEntropyChange } from 'fastthermodynamics';\nconst s1 = createGasState('s1', { T: 300, V: 0.01, n: 1 });\nconst s2 = createGasState('s2', { T: 450, V: 0.02, n: 1 });\nreturn computeEntropyChange(s1, s2);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả EntropyResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "check",
                "targetObject": "Adiabatic"
              },
              "summary": "Kiểm tra pV^γ không đổi.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isAdiabatic(a: GasState, b: GasState, tolerance?: number): boolean",
                "parameters": [
                  {
                    "name": "a",
                    "type": "GasState",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "b",
                    "type": "GasState",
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
              "exampleCode": "import { createGasState, createThermoProcess, isAdiabatic } from 'fastthermodynamics';\nconst before = createGasState('before', { p: 1e5, V: 0.008, T: 300, i: 5 });\nconst compressed = createThermoProcess('c', { processType: 'adiabatic', from: before, targetV: 0.002 }).to;\nreturn isAdiabatic(before, compressed);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "check",
                "targetObject": "Isothermal"
              },
              "summary": "Hai trạng thái có cùng nhiệt độ không.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isIsothermal(a: GasState, b: GasState, tolerance?: number): boolean",
                "parameters": [
                  {
                    "name": "a",
                    "type": "GasState",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "b",
                    "type": "GasState",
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
              "exampleCode": "import { createGasState, isIsothermal } from 'fastthermodynamics';\nconst a = createGasState('a', { p: 2e5, V: 0.01, T: 300 });\nconst b = createGasState('b', { p: 1e5, V: 0.02, T: 300 });\nreturn isIsothermal(a, b);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "ThermoCycle"
              },
              "summary": "Ghép bốn quá trình thành chu trình kín.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createThermoCycle(id: Identifier, input: ThermoCycleInput): ThermoCycle",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "ThermoCycleInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"ThermoCycle\""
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
                    "cycleType",
                    "processes",
                    "states",
                    "closed",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasState, createThermoProcess, createThermoCycle } from 'fastthermodynamics';\nconst A = createGasState('A', { p: 1e5, V: 0.01, n: 0.4 });\nconst B = createGasState('B', { p: 3e5, V: 0.01, n: 0.4 });\nconst C = createGasState('C', { p: 3e5, V: 0.03, n: 0.4 });\nconst D = createGasState('D', { p: 1e5, V: 0.03, n: 0.4 });\nconst rectangle = createThermoCycle('ABCD', { processes: [\n  createThermoProcess('AB', { processType: 'isochoric', from: A, to: B }),\n  createThermoProcess('BC', { processType: 'isobaric', from: B, to: C }),\n  createThermoProcess('CD', { processType: 'isochoric', from: C, to: D }),\n  createThermoProcess('DA', { processType: 'isobaric', from: D, to: A }),\n] });\nreturn rectangle;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermoCycle."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "CarnotCycle"
              },
              "summary": "Chu trình Carnot 500 K – 300 K.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createCarnotCycle(id: string, params: { readonly Th: number; readonly Tc: number; readonly V1: number; readonly V2: number; readonly n?: number | undefined; readonly i?: number | undefined; }): ThermoCycle",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "params",
                    "type": "{ readonly Th: number; readonly Tc: number; readonly V1: number; readonly V2: number; readonly n?: number | undefined; readonly i?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"ThermoCycle\""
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
                    "cycleType",
                    "processes",
                    "states",
                    "closed",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCarnotCycle } from 'fastthermodynamics';\nreturn createCarnotCycle('carnot', { Th: 500, Tc: 300, V1: 0.001, V2: 0.002, n: 0.2 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermoCycle."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "OttoCycle"
              },
              "summary": "Chu trình Otto tỉ số nén 8.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createOttoCycle(id: string, params: { readonly p1: number; readonly V1: number; readonly T1: number; readonly compressionRatio: number; readonly peakTemperature: number; readonly i?: number | undefined; }): ThermoCycle",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "params",
                    "type": "{ readonly p1: number; readonly V1: number; readonly T1: number; readonly compressionRatio: number; readonly peakTemperature: number; readonly i?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"ThermoCycle\""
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
                    "cycleType",
                    "processes",
                    "states",
                    "closed",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createOttoCycle } from 'fastthermodynamics';\nreturn createOttoCycle('otto', { p1: 1e5, V1: 0.0005, T1: 300, compressionRatio: 8, peakTemperature: 1800, i: 5 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermoCycle."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "DieselCycle"
              },
              "summary": "Chu trình Diesel tỉ số nén 18.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createDieselCycle(id: string, params: { readonly p1: number; readonly V1: number; readonly T1: number; readonly compressionRatio: number; readonly cutoffRatio: number; readonly i?: number | undefined; }): ThermoCycle",
                "parameters": [
                  {
                    "name": "id",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "params",
                    "type": "{ readonly p1: number; readonly V1: number; readonly T1: number; readonly compressionRatio: number; readonly cutoffRatio: number; readonly i?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"ThermoCycle\""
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
                    "cycleType",
                    "processes",
                    "states",
                    "closed",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createDieselCycle } from 'fastthermodynamics';\nreturn createDieselCycle('diesel', { p1: 1e5, V1: 0.001, T1: 310, compressionRatio: 18, cutoffRatio: 2.2, i: 5 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermoCycle."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "ThermoCycle"
              },
              "summary": "Hiệu suất chu trình chữ nhật.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveThermoCycle(cycle: ThermoCycle, options?: { readonly signConvention?: SignConvention | undefined; }): CycleSolutionResult",
                "parameters": [
                  {
                    "name": "cycle",
                    "type": "ThermoCycle",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly signConvention?: SignConvention | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "CycleSolutionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CycleSolutionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CycleSolutionResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "cycle",
                    "steps",
                    "totalWorkByGas",
                    "totalHeatAbsorbed",
                    "totalHeatReleased",
                    "netDeltaU",
                    "netDeltaS",
                    "efficiency",
                    "isHeatEngine",
                    "carnotEfficiencyBound",
                    "maxTemperature",
                    "minTemperature"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createGasState, createThermoProcess, createThermoCycle } from 'fastthermodynamics';\nconst A = createGasState('A', { p: 1e5, V: 0.01, n: 0.4 });\nconst B = createGasState('B', { p: 3e5, V: 0.01, n: 0.4 });\nconst C = createGasState('C', { p: 3e5, V: 0.03, n: 0.4 });\nconst D = createGasState('D', { p: 1e5, V: 0.03, n: 0.4 });\nconst rectangle = createThermoCycle('ABCD', { processes: [\n  createThermoProcess('AB', { processType: 'isochoric', from: A, to: B }),\n  createThermoProcess('BC', { processType: 'isobaric', from: B, to: C }),\n  createThermoProcess('CD', { processType: 'isochoric', from: C, to: D }),\n  createThermoProcess('DA', { processType: 'isobaric', from: D, to: A }),\n] });\nimport { solveThermoCycle } from 'fastthermodynamics';\nreturn solveThermoCycle(rectangle);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CycleSolutionResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "CarnotCycle"
              },
              "summary": "Công của động cơ Carnot nhận 1 kJ.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveCarnotCycle(Th: number, Tc: number, options?: { readonly Qh?: number | undefined; readonly W?: number | undefined; }): CarnotResult",
                "parameters": [
                  {
                    "name": "Th",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "Tc",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly Qh?: number | undefined; readonly W?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "CarnotResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CarnotResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CarnotResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "Th",
                    "Tc",
                    "efficiency",
                    "copRefrigerator",
                    "copHeatPump"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveCarnotCycle } from 'fastthermodynamics';\nreturn solveCarnotCycle(600, 350, { Qh: 1000 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CarnotResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "HeatEngine"
              },
              "summary": "Kiểm tra động cơ so với giới hạn nguyên lý II.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveHeatEngine(input: { readonly Qh?: number | undefined; readonly Qc?: number | undefined; readonly W?: number | undefined; readonly Th?: number | undefined; readonly Tc?: number | undefined; }): HeatEngineResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "{ readonly Qh?: number | undefined; readonly Qc?: number | undefined; readonly W?: number | undefined; readonly Th?: number | undefined; readonly Tc?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "HeatEngineResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HeatEngineResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HeatEngineResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "Qh",
                    "Qc",
                    "W",
                    "efficiency",
                    "secondLawValid"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveHeatEngine } from 'fastthermodynamics';\nreturn solveHeatEngine({ Qh: 800, Qc: 520, Th: 550, Tc: 310 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HeatEngineResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "Refrigerator"
              },
              "summary": "Hệ số làm lạnh của tủ lạnh.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveRefrigerator(input: { readonly mode?: 'refrigerator' | 'heat-pump' | undefined; readonly Qc?: number | undefined; readonly Qh?: number | undefined; readonly W?: number | undefined; readonly Th?: number | undefined; readonly Tc?: number | undefined; }): RefrigeratorResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "{ readonly mode?: 'refrigerator' | 'heat-pump' | undefined; readonly Qc?: number | undefined; readonly Qh?: number | undefined; readonly W?: number | undefined; readonly Th?: number | undefined; readonly Tc?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "RefrigeratorResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RefrigeratorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"RefrigeratorResult\""
                  },
                  {
                    "name": "mode",
                    "type": "\"refrigerator\" | \"heat-pump\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mode",
                    "Qc",
                    "Qh",
                    "W",
                    "cop"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveRefrigerator } from 'fastthermodynamics';\nreturn solveRefrigerator({ mode: 'refrigerator', Qc: 600, W: 200, Th: 305, Tc: 255 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RefrigeratorResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "check",
                "targetObject": "CycleClosed"
              },
              "summary": "Chu trình có khép kín không.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isCycleClosed(cycle: ThermoCycle): boolean",
                "parameters": [
                  {
                    "name": "cycle",
                    "type": "ThermoCycle",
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
              "exampleCode": "import { createGasState, createThermoProcess, createThermoCycle } from 'fastthermodynamics';\nconst A = createGasState('A', { p: 1e5, V: 0.01, n: 0.4 });\nconst B = createGasState('B', { p: 3e5, V: 0.01, n: 0.4 });\nconst C = createGasState('C', { p: 3e5, V: 0.03, n: 0.4 });\nconst D = createGasState('D', { p: 1e5, V: 0.03, n: 0.4 });\nconst rectangle = createThermoCycle('ABCD', { processes: [\n  createThermoProcess('AB', { processType: 'isochoric', from: A, to: B }),\n  createThermoProcess('BC', { processType: 'isobaric', from: B, to: C }),\n  createThermoProcess('CD', { processType: 'isochoric', from: C, to: D }),\n  createThermoProcess('DA', { processType: 'isobaric', from: D, to: A }),\n] });\nimport { isCycleClosed } from 'fastthermodynamics';\nreturn isCycleClosed(rectangle);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "ThermalBody"
              },
              "summary": "Khối đồng 200 g ở 100 °C.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createThermalBody(id: Identifier, input: ThermalBodyInput): ThermalBody",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "ThermalBodyInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                    "type": "\"solid\" | \"liquid\" | \"gas\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"ThermalBody\""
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
                    "name",
                    "mass",
                    "specificHeat",
                    "temperature",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createThermalBody } from 'fastthermodynamics';\nreturn createThermalBody('copper', { name: 'Đồng', mass: 0.2, specificHeat: 380, temperature: 100, temperatureUnit: 'C' });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermalBody."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "create",
                "targetObject": "PhaseMaterial"
              },
              "summary": "Khai báo vật liệu chì.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createPhaseMaterial(id: Identifier, input: PhaseMaterialInput): PhaseMaterial",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "PhaseMaterialInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"PhaseMaterial\""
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
                    "name",
                    "cSolid",
                    "cLiquid",
                    "cGas",
                    "meltingPoint",
                    "boilingPoint",
                    "latentFusion",
                    "latentVapor",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPhaseMaterial } from 'fastthermodynamics';\nreturn createPhaseMaterial('lead', { name: 'Chì', cSolid: 130, cLiquid: 140, cGas: 120, meltingPoint: 600.6, boilingPoint: 2022, latentFusion: 23000, latentVapor: 871000 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PhaseMaterial."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "ThermalEquilibrium"
              },
              "summary": "Thả nhôm nóng vào nước.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveThermalEquilibrium(bodies: readonly ThermalBody[], options?: ThermalEquilibriumOptions): ThermalEquilibriumResult",
                "parameters": [
                  {
                    "name": "bodies",
                    "type": "readonly ThermalBody[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ThermalEquilibriumOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ThermalEquilibriumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ThermalEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ThermalEquilibriumResult\""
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
                    "type": "readonly { readonly id: string; readonly name: string; readonly deltaQ: number; }[]"
                  },
                  {
                    "name": "totalHeatExchanged",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "equilibriumTemperatureK",
                    "equilibriumTemperatureC",
                    "bodyHeatTransfers",
                    "totalHeatExchanged"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createThermalBody, solveThermalEquilibrium } from 'fastthermodynamics';\nconst water = createThermalBody('water', { mass: 0.5, specificHeat: 4186, temperature: 293.15 });\nconst aluminium = createThermalBody('al', { mass: 0.1, specificHeat: 880, temperature: 373.15 });\nreturn solveThermalEquilibrium([water, aluminium], { vesselCapacity: 50, vesselTemperature: 293.15 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermalEquilibriumResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "solve",
                "targetObject": "PhaseTransition"
              },
              "summary": "Cấp 100 kJ cho 300 g nước đá.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solvePhaseTransition(input: PhaseTransitionInput): PhaseTransitionResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "PhaseTransitionInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PhaseTransitionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PhaseTransitionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"PhaseTransitionResult\""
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
                    "type": "\"solid\" | \"liquid\" | \"gas\" | \"solid-liquid\" | \"liquid-gas\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "finalTemperatureK",
                    "finalTemperatureC",
                    "solidMass",
                    "liquidMass",
                    "gasMass",
                    "finalPhase",
                    "segments",
                    "totalHeatUsed"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solvePhaseTransition, WATER_MATERIAL } from 'fastthermodynamics';\nreturn solvePhaseTransition({ material: WATER_MATERIAL, mass: 0.3, initialTemperature: 268.15, heatInput: 100000 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PhaseTransitionResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "BoilingPoint"
              },
              "summary": "Nhiệt độ sôi của nước ở đỉnh núi.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeBoilingPoint(material: PhaseMaterial, pressurePa: number, referencePressurePa?: number): BoilingPointResult",
                "parameters": [
                  {
                    "name": "material",
                    "type": "PhaseMaterial",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "pressurePa",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "referencePressurePa",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "BoilingPointResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BoilingPointResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"BoilingPointResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "boilingPointK",
                    "boilingPointC",
                    "pressurePa",
                    "referenceBoilingPointK"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeBoilingPoint, WATER_MATERIAL } from 'fastthermodynamics';\nreturn computeBoilingPoint(WATER_MATERIAL, 70000);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả BoilingPointResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "HeatConduction"
              },
              "summary": "Truyền nhiệt qua tường gạch – xốp.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeHeatConduction(input: HeatConductionInput): HeatConductionResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "HeatConductionInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "HeatConductionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HeatConductionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HeatConductionResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "totalThermalResistance",
                    "heatFluxRate",
                    "interfaceTemperatures"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeHeatConduction } from 'fastthermodynamics';\nreturn computeHeatConduction({ layers: [{ name: 'Gạch', thickness: 0.2, conductivity: 0.72 }, { name: 'Xốp', thickness: 0.05, conductivity: 0.035 }], area: 12, tHot: 308, tCold: 295, duration: 3600 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HeatConductionResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "Humidity"
              },
              "summary": "Điểm sương ở 30 °C, độ ẩm 65 %.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeHumidity(input: HumidityInput): HumidityResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "HumidityInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "HumidityResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HumidityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HumidityResult\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "temperatureC",
                    "saturationVaporPressurePa",
                    "maxAbsoluteHumidity",
                    "absoluteHumidity",
                    "relativeHumidity",
                    "dewPointC"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeHumidity } from 'fastthermodynamics';\nreturn computeHumidity({ temperatureC: 30, relativeHumidity: 0.65 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HumidityResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "ThermalExpansion"
              },
              "summary": "Ray thép 25 m giãn khi nóng thêm 40 °C.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeThermalExpansion(input: ThermalExpansionInput): ThermalExpansionResult",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ThermalExpansionInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ThermalExpansionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ThermalExpansionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ThermalExpansionResult\""
                  },
                  {
                    "name": "mode",
                    "type": "\"linear\" | \"volumetric\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mode",
                    "initialMeasure",
                    "deltaMeasure",
                    "finalMeasure",
                    "effectiveCoefficient"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeThermalExpansion } from 'fastthermodynamics';\nreturn computeThermalExpansion({ mode: 'linear', initialMeasure: 25, coefficient: 1.2e-5, deltaT: 40 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermalExpansionResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "convert",
                "targetObject": "celsiusToKelvin"
              },
              "summary": "Nhiệt độ phòng 27 °C sang kelvin.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "celsiusToKelvin(celsius: number): number",
                "parameters": [
                  {
                    "name": "celsius",
                    "type": "number",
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
              "exampleCode": "import { celsiusToKelvin } from 'fastthermodynamics';\nreturn celsiusToKelvin(27);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "convert",
                "targetObject": "kelvinToCelsius"
              },
              "summary": "Nhiệt độ sôi của nitơ 77 K sang °C.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "kelvinToCelsius(kelvin: number): number",
                "parameters": [
                  {
                    "name": "kelvin",
                    "type": "number",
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
              "exampleCode": "import { kelvinToCelsius } from 'fastthermodynamics';\nreturn kelvinToCelsius(77.35);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "convert",
                "targetObject": "Energy"
              },
              "summary": "Đổi 500 calo sang joule.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "convertEnergy(value: number, from: EnergyUnit, to: EnergyUnit): number",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "from",
                    "type": "EnergyUnit",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "to",
                    "type": "EnergyUnit",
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
              "exampleCode": "import { convertEnergy } from 'fastthermodynamics';\nreturn convertEnergy(500, 'cal', 'J');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "convert",
                "targetObject": "Pressure"
              },
              "summary": "Đổi 760 mmHg sang pascal.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "convertPressure(value: number, from: PressureUnit, to: PressureUnit): number",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "from",
                    "type": "PressureUnit",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "to",
                    "type": "PressureUnit",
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
              "exampleCode": "import { convertPressure } from 'fastthermodynamics';\nreturn convertPressure(760, 'mmHg', 'Pa');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "convert",
                "targetObject": "Volume"
              },
              "summary": "Đổi 22,4 lít sang mét khối.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "convertVolume(value: number, from: VolumeUnit, to: VolumeUnit): number",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "from",
                    "type": "VolumeUnit",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "to",
                    "type": "VolumeUnit",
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
              "exampleCode": "import { convertVolume } from 'fastthermodynamics';\nreturn convertVolume(22.4, 'L', 'm3');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Lớp trục p–V có nhãn đơn vị.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "axesLayer(viewport: Viewport, themeId?: ThemeId, options?: { readonly grid?: boolean | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; readonly xLatex?: string | undefined; readonly yLatex?: string | undefined; }): SceneLayer",
                "parameters": [
                  {
                    "name": "viewport",
                    "type": "Viewport",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "themeId",
                    "type": "ThemeId",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly grid?: boolean | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; readonly xLatex?: string | undefined; readonly yLatex?: string | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "SceneLayer"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneLayer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"primitives\" | \"latex-labels\""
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
                  },
                  {
                    "name": "visible",
                    "type": "boolean"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id",
                    "primitives",
                    "visible"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { axesLayer, fitViewport, buildScene } from 'fastthermodynamics/ir';\nimport { renderSvg } from 'fastthermodynamics/svg';\nconst bounds = { x: [0, 25], y: [0, 5] };\nconst viewport = fitViewport(bounds, { width: 460, height: 300 });\nconst axes = axesLayer(viewport, 'ams-classic', { xLabel: 'V (L)', yLabel: 'p (atm)', grid: true });\nreturn renderSvg(buildScene([axes], { width: 460, height: 300, bounds }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Chú giải đẳng nhiệt và đoạn nhiệt.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "legendLayer(items: readonly { readonly label: string; readonly color: string; readonly dash?: readonly number[] | undefined; }[], viewport: Viewport, themeId?: ThemeId): SceneLayer",
                "parameters": [
                  {
                    "name": "items",
                    "type": "readonly { readonly label: string; readonly color: string; readonly dash?: readonly number[] | undefined; }[]",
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
                    "name": "themeId",
                    "type": "ThemeId",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "SceneLayer"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneLayer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"primitives\" | \"latex-labels\""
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
                  },
                  {
                    "name": "visible",
                    "type": "boolean"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "id",
                    "primitives",
                    "visible"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { legendLayer, fitViewport, buildScene } from 'fastthermodynamics/ir';\nimport { renderSvg } from 'fastthermodynamics/svg';\nconst bounds = { x: [0, 10], y: [0, 6] };\nconst legend = legendLayer([{ label: 'Đẳng nhiệt', color: '#1d4ed8' }, { label: 'Đoạn nhiệt', color: '#b91c1c', dash: [5, 3] }], fitViewport(bounds));\nreturn renderSvg(buildScene([legend], { bounds }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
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
                "signature": "buildScene(layers: readonly SceneLayer[], options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly bounds?: Bounds2D | undefined; readonly padding?: Partial<ViewportPadding> | undefined; readonly title?: string | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "layers",
                    "type": "readonly SceneLayer[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly bounds?: Bounds2D | undefined; readonly padding?: Partial<ViewportPadding> | undefined; readonly title?: string | undefined; }",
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
              "exampleCode": "import { buildScene, fitViewport, axesLayer } from 'fastthermodynamics/ir';\nimport { renderSvg } from 'fastthermodynamics/svg';\nconst viewport = fitViewport({ x: [0, 10], y: [0, 6] }, { width: 480, height: 300 });\nconst axes = axesLayer(viewport, 'sgk-vietnam');\nreturn renderSvg(buildScene([axes], { width: 480, height: 300 }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Tự dựng sơ đồ bình khí hai ngăn.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createSceneBuilder(options?: SceneBuilderOptions): SceneBuilder",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SceneBuilderOptions",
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
                    "type": "(bounds: Bounds2D) => SceneBuilder"
                  },
                  {
                    "name": "addLayer",
                    "type": "(layer: SceneLayer) => SceneBuilder"
                  },
                  {
                    "name": "addLine",
                    "type": "(spec: Omit<{ readonly kind: \"line\"; readonly id: string; readonly from: Point2D; readonly to: Point2D; readonly stroke?: StrokeStyle | undefined; readonly arrowEnd?: boolean | undefined; readonly arrowStart?: boolean | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(spec: Omit<{ readonly kind: \"polyline\"; readonly id: string; readonly points: readonly Point2D[]; readonly closed?: boolean | undefined; readonly stroke?: StrokeStyle | undefined; readonly fill?: FillStyle | undefined; readonly arrowMid?: boolean | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolygon",
                    "type": "(spec: Omit<{ readonly kind: \"polygon\"; readonly id: string; readonly points: readonly Point2D[]; readonly stroke?: StrokeStyle | undefined; readonly fill?: FillStyle | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(spec: Omit<{ readonly kind: \"rect\"; readonly id: string; readonly x: number; readonly y: number; readonly width: number; readonly height: number; readonly rx?: number | undefined; readonly stroke?: StrokeStyle | undefined; readonly fill?: FillStyle | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(spec: Omit<{ readonly kind: \"circle\"; readonly id: string; readonly cx: number; readonly cy: number; readonly r: number; readonly stroke?: StrokeStyle | undefined; readonly fill?: FillStyle | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(spec: Omit<{ readonly kind: \"text\"; readonly id: string; readonly at: Point2D; readonly text: string; readonly latex?: string | undefined; readonly color?: string | undefined; readonly fontSize?: number | undefined; readonly fontWeight?: \"normal\" | \"medium\" | \"semibold\" | \"bold\" | undefined; readonly align?: \"start\" | \"middle\" | \"end\" | undefined; readonly baseline?: \"middle\" | \"top\" | \"bottom\" | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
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
              "exampleCode": "import { createSceneBuilder } from 'fastthermodynamics/ir';\nimport { renderSvg } from 'fastthermodynamics/svg';\nconst scene = createSceneBuilder({ width: 440, height: 240 })\n  .setViewport({ x: [0, 10], y: [0, 6] })\n  .addRect({ id: 'tank', x: 1, y: 1, width: 8, height: 4 })\n  .addLine({ id: 'wall', from: [5, 1], to: [5, 5] })\n  .addText({ id: 'left', at: [2.5, 3], text: 'He, 300 K' })\n  .addText({ id: 'right', at: [6.5, 3], text: 'Ar, 400 K' })\n  .build();\nreturn renderSvg(scene);",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "StateDiagramScene"
              },
              "summary": "Đẳng tích trên hệ tọa độ p–T.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildStateDiagramScene(input: ThermoProcess | ThermoCycle | ProcessSolutionResult | CycleSolutionResult, options?: { readonly plane?: 'pV' | 'pT' | 'VT' | undefined; readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly showWorkArea?: boolean | undefined; readonly showIsotherms?: boolean | undefined; readonly title?: string | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ThermoProcess | ThermoCycle | ProcessSolutionResult | CycleSolutionResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly plane?: 'pV' | 'pT' | 'VT' | undefined; readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly showWorkArea?: boolean | undefined; readonly showIsotherms?: boolean | undefined; readonly title?: string | undefined; }",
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
              "exampleCode": "import { createGasState, createThermoProcess } from 'fastthermodynamics';\nimport { buildStateDiagramScene } from 'fastthermodynamics/ir';\nconst cold = createGasState('cold', { p: 1e5, V: 0.012, n: 0.5 });\nconst heating = createThermoProcess('iso_V', { processType: 'isochoric', from: cold, targetT: 600 });\nreturn buildStateDiagramScene(heating, { plane: 'pT' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "PVDiagramScene"
              },
              "summary": "Chu trình chữ nhật với vùng công tô màu.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildPVDiagramScene(input: ThermoProcess | ThermoCycle | ProcessSolutionResult | CycleSolutionResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly showWorkArea?: boolean | undefined; readonly showIsotherms?: boolean | undefined; readonly title?: string | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ThermoProcess | ThermoCycle | ProcessSolutionResult | CycleSolutionResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly showWorkArea?: boolean | undefined; readonly showIsotherms?: boolean | undefined; readonly title?: string | undefined; }",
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
              "exampleCode": "import { createGasState, createThermoProcess, createThermoCycle } from 'fastthermodynamics';\nconst A = createGasState('A', { p: 1e5, V: 0.01, n: 0.4 });\nconst B = createGasState('B', { p: 3e5, V: 0.01, n: 0.4 });\nconst C = createGasState('C', { p: 3e5, V: 0.03, n: 0.4 });\nconst D = createGasState('D', { p: 1e5, V: 0.03, n: 0.4 });\nconst rectangle = createThermoCycle('ABCD', { processes: [\n  createThermoProcess('AB', { processType: 'isochoric', from: A, to: B }),\n  createThermoProcess('BC', { processType: 'isobaric', from: B, to: C }),\n  createThermoProcess('CD', { processType: 'isochoric', from: C, to: D }),\n  createThermoProcess('DA', { processType: 'isobaric', from: D, to: A }),\n] });\nimport { buildPVDiagramScene } from 'fastthermodynamics/ir';\nreturn buildPVDiagramScene(rectangle, { showWorkArea: true, title: 'Chu trình ABCD' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "PistonScene"
              },
              "summary": "Pít-tông khi khí giãn do nung nóng.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildPistonScene(params: { readonly initial: GasState; readonly final?: GasState | undefined; readonly equilibrium?: PistonEquilibriumResult | undefined; readonly input?: PistonEquilibriumInput | undefined; }, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "params",
                    "type": "{ readonly initial: GasState; readonly final?: GasState | undefined; readonly equilibrium?: PistonEquilibriumResult | undefined; readonly input?: PistonEquilibriumInput | undefined; }",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }",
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
              "exampleCode": "import { createGasState } from 'fastthermodynamics';\nimport { buildPistonScene } from 'fastthermodynamics/ir';\nconst before = createGasState('before', { p: 1.2e5, V: 0.001, T: 290 });\nconst after = createGasState('after', { p: 1.2e5, V: 0.0015, T: 435 });\nreturn buildPistonScene({ initial: before, final: after }, { theme: 'exam-universal' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "ConnectedVesselsScene"
              },
              "summary": "Hai bình thông nhau sau khi mở khóa.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildConnectedVesselsScene(input: ConnectedVesselsInput, result: ConnectedVesselsResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ConnectedVesselsInput",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "result",
                    "type": "ConnectedVesselsResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }",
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
              "exampleCode": "import { solveConnectedVessels } from 'fastthermodynamics';\nimport { buildConnectedVesselsScene } from 'fastthermodynamics/ir';\nconst input = { vessels: [{ id: 'V1', p: 3e5, V: 0.002, T: 300 }, { id: 'V2', p: 1e5, V: 0.006, T: 300 }] };\nreturn buildConnectedVesselsScene(input, solveConnectedVessels(input));",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "MercuryTubeScene"
              },
              "summary": "Ống thủy ngân dựng ngược, miệng ở dưới.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildMercuryTubeScene(input: MercuryTubeInput, result: MercuryTubeResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "input",
                    "type": "MercuryTubeInput",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "result",
                    "type": "MercuryTubeResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }",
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
              "exampleCode": "import { solveMercuryTube } from 'fastthermodynamics';\nimport { buildMercuryTubeScene } from 'fastthermodynamics/ir';\nconst input = { pAtm: 101325, mercuryLength: 0.1, initialGasLength: 0.2, initialOrientation: 'upward', finalOrientation: 'downward' };\nreturn buildMercuryTubeScene(input, solveMercuryTube(input));",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "HeatEngineScene"
              },
              "summary": "Sơ đồ dòng năng lượng của máy nhiệt.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildHeatEngineScene(params: { readonly Th: number; readonly Tc: number; readonly Qh: number; readonly Qc: number; readonly W: number; readonly efficiency?: number | undefined; } | HeatEngineResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "params",
                    "type": "{ readonly Th: number; readonly Tc: number; readonly Qh: number; readonly Qc: number; readonly W: number; readonly efficiency?: number | undefined; } | HeatEngineResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }",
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
              "exampleCode": "import { solveHeatEngine } from 'fastthermodynamics';\nimport { buildHeatEngineScene } from 'fastthermodynamics/ir';\nreturn buildHeatEngineScene(solveHeatEngine({ Qh: 2500, W: 700, Th: 500, Tc: 300 }));",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "scene",
                "targetObject": "PhaseDiagramScene"
              },
              "summary": "Đồ thị T–Q khi đun nước đá thành nước.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildPhaseDiagramScene(result: PhaseTransitionResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly title?: string | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "result",
                    "type": "PhaseTransitionResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly title?: string | undefined; }",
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
              "exampleCode": "import { solvePhaseTransition, WATER_MATERIAL } from 'fastthermodynamics';\nimport { buildPhaseDiagramScene } from 'fastthermodynamics/ir';\nconst result = solvePhaseTransition({ material: WATER_MATERIAL, mass: 0.5, initialTemperature: 253.15, heatInput: 420000 });\nreturn buildPhaseDiagramScene(result, { title: '0,5 kg nước đá nhận 420 kJ' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Vẽ xi-lanh – pít-tông lên Canvas 2D.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/canvas) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/canvas",
                  "purpose": "Subpath export fastthermodynamics/canvas"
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
              "exampleCode": "import { createGasState } from 'fastthermodynamics';\nimport { buildPistonScene } from 'fastthermodynamics/ir';\nimport { renderCanvas } from 'fastthermodynamics/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst initial = createGasState('initial', { p: 1e5, V: 0.002, T: 300 });\nconst final = createGasState('final', { p: 1e5, V: 0.003, T: 450 });\nconst scene = buildPistonScene({ initial, final });\nreturn { summary: renderCanvas(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Driver Canvas cho ống Torricelli có cột thủy ngân.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/canvas) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/canvas",
                  "purpose": "Subpath export fastthermodynamics/canvas"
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
                    "name": "name",
                    "type": "\"canvas\""
                  },
                  {
                    "name": "render",
                    "type": "(scene: SceneIR, target: CanvasLike | Canvas2DContextLike, options?: CanvasRenderOptions | undefined) => CanvasRenderSummary"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "name"
                  ]
                },
                "consumerHint": "Canvas 2D được vẽ lên target truyền vào; giá trị trả về là CanvasRenderSummary."
              },
              "exampleCode": "import { solveMercuryTube } from 'fastthermodynamics';\nimport { buildMercuryTubeScene } from 'fastthermodynamics/ir';\nimport { CanvasDriver } from 'fastthermodynamics/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst input = { pAtm: 101325, mercuryLength: 0.15, initialGasLength: 0.3, initialOrientation: 'horizontal', finalOrientation: 'upward' };\nconst scene = buildMercuryTubeScene(input, solveMercuryTube(input));\nconst driver = new CanvasDriver({ background: '#ffffff' });\nreturn { summary: driver.render(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Chia vạch trục thể tích (lít).",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "niceTicks(min: number, max: number, count?: number): readonly number[]",
                "parameters": [
                  {
                    "name": "min",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "max",
                    "type": "number",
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
              "exampleCode": "import { niceTicks } from 'fastthermodynamics/ir';\nreturn { volumeAxis: niceTicks(0, 22.4, 5), temperatureAxis: niceTicks(250, 650, 4) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly number[]."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Khớp miền p–V vào khung 500×320.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport(bounds: Bounds2D, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly padding?: Partial<ViewportPadding> | undefined; }): Viewport",
                "parameters": [
                  {
                    "name": "bounds",
                    "type": "Bounds2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly padding?: Partial<ViewportPadding> | undefined; }",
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "bounds",
                    "width",
                    "height",
                    "padding",
                    "scaleX",
                    "scaleY"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { fitViewport } from 'fastthermodynamics/ir';\nreturn fitViewport({ x: [0, 30], y: [0, 4] }, { width: 500, height: 320 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Viewport."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Đổi trạng thái (V, p) sang tọa độ pixel.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toViewportPoint(pt: Point2D, viewport: Viewport): Point2D",
                "parameters": [
                  {
                    "name": "pt",
                    "type": "Point2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "viewport",
                    "type": "Viewport",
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastthermodynamics/ir';\nconst viewport = fitViewport({ x: [0, 30], y: [0, 4] }, { width: 500, height: 320 });\nreturn { stateA: toViewportPoint([10, 1], viewport), stateB: toViewportPoint([10, 3], viewport) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Point2D."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Lấy công thức trên giản đồ pha.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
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
              "exampleCode": "import { solvePhaseTransition, WATER_MATERIAL } from 'fastthermodynamics';\nimport { buildPhaseDiagramScene, getSceneLatexLabels } from 'fastthermodynamics/ir';\nconst melt = solvePhaseTransition({ material: WATER_MATERIAL, mass: 0.2, initialTemperature: 263.15, heatInput: 90000 });\nreturn { latex: getSceneLatexLabels(buildPhaseDiagramScene(melt)).map((l) => l.latex) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly LatexLabel[]."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Chọn điểm trạng thái dưới con trỏ.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/ir) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/ir",
                  "purpose": "Subpath export fastthermodynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "hitTestScene(scene: SceneIR, screenPoint: Point2D, tolerance?: number): HitTestResult",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "screenPoint",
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "hit"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createSceneBuilder, hitTestScene, fitViewport, toViewportPoint } from 'fastthermodynamics/ir';\nconst bounds = { x: [0, 10], y: [0, 10] };\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .setViewport(bounds)\n  .addCircle({ id: 'stateA', center: [2, 8], radius: 6, radiusInPixels: true })\n  .build();\nconst [top, right, bottom, left] = scene.viewport.padding;\nconst viewport = fitViewport(bounds, { width: 400, height: 300, padding: { top, right, bottom, left } });\nreturn hitTestScene(scene, toViewportPoint([2, 8], viewport), 10);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HitTestResult."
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
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Xuất đồ thị p–V của quá trình đẳng áp thành SVG.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/svg) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/svg",
                  "purpose": "Subpath export fastthermodynamics/svg"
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
              "exampleCode": "import { createGasState, createThermoProcess } from 'fastthermodynamics';\nimport { buildPVDiagramScene } from 'fastthermodynamics/ir';\nimport { renderSvg } from 'fastthermodynamics/svg';\nconst start = createGasState('start', { p: 2e5, V: 0.01, n: 0.5 });\nconst heating = createThermoProcess('iso_p', { processType: 'isobaric', from: start, targetV: 0.025 });\nreturn renderSvg(buildPVDiagramScene(heating), { title: 'Đun nóng đẳng áp' });",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Driver SVG cho giản đồ động cơ nhiệt.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/svg) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/svg",
                  "purpose": "Subpath export fastthermodynamics/svg"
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
                    "name": "name",
                    "type": "\"svg\""
                  },
                  {
                    "name": "renderToString",
                    "type": "(scene: SceneIR, options?: SvgRenderOptions | undefined) => string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "name"
                  ]
                },
                "consumerHint": "Chuỗi <svg> hoàn chỉnh; nhúng trực tiếp hoặc ghi ra tệp."
              },
              "exampleCode": "import { buildHeatEngineScene } from 'fastthermodynamics/ir';\nimport { SvgDriver } from 'fastthermodynamics/svg';\nconst driver = new SvgDriver({ scale: 1.2, description: 'Nguồn nóng 600 K, nguồn lạnh 300 K' });\nreturn driver.renderToString(buildHeatEngineScene({ Th: 600, Tc: 300, Qh: 1000, Qc: 650, W: 350 }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Mã hóa nhiệt dung mol khí lưỡng nguyên tử.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "encodeJson(target: T, pretty?: number): string",
                "parameters": [
                  {
                    "name": "target",
                    "type": "T",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "pretty",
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
              "exampleCode": "import { computeMolarHeats } from 'fastthermodynamics';\nimport { encodeJson } from 'fastthermodynamics/serialization';\nreturn { json: encodeJson(computeMolarHeats(5), 2) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Khôi phục trạng thái khí từ JSON.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "decodeJson(json: string): T",
                "parameters": [
                  {
                    "name": "json",
                    "type": "string",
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
              "exampleCode": "import { createGasState } from 'fastthermodynamics';\nimport { encodeJson, decodeJson } from 'fastthermodynamics/serialization';\nconst saved = createGasState('saved', { p: 101325, T: 273.15, n: 1 });\nconst restored = decodeJson(encodeJson(saved));\nreturn { kind: restored.kind, id: restored.id, p: restored.p, V: restored.V, T: restored.T, n: restored.n, i: restored.i };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "compute",
                "targetObject": "toTable"
              },
              "summary": "Bảng nhiệt dung riêng của các chất.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toTable(title: string, columns: readonly TableColumn[], rows: readonly Readonly<Record<string, string | number | boolean | null>>[]): ThermoTable",
                "parameters": [
                  {
                    "name": "title",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "columns",
                    "type": "readonly TableColumn[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "rows",
                    "type": "readonly Readonly<Record<string, string | number | boolean | null>>[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ThermoTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "ThermoTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ThermoTable\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "title",
                    "columns",
                    "rows"
                  ]
                },
                "consumerHint": "Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown."
              },
              "exampleCode": "import { toTable } from 'fastthermodynamics/serialization';\nreturn toTable('Nhiệt dung riêng', [{ key: 'name', label: 'Chất' }, { key: 'c', label: 'c (J/kg·K)' }], [{ name: 'Nước', c: 4186 }, { name: 'Nhôm', c: 880 }, { name: 'Đồng', c: 380 }]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermoTable."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Xuất bảng áp suất hơi bão hòa ra CSV.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toCsv(table: ThermoTable): string",
                "parameters": [
                  {
                    "name": "table",
                    "type": "ThermoTable",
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
              "exampleCode": "import { toTable, toCsv } from 'fastthermodynamics/serialization';\nconst table = toTable('Hơi bão hòa', [{ key: 't', label: 't (°C)' }, { key: 'p', label: 'p (kPa)' }], [{ t: 20, p: 2.34 }, { t: 60, p: 19.9 }, { t: 100, p: 101.3 }]);\nreturn { csv: toCsv(table) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "StateTable"
              },
              "summary": "Bảng thông số ba trạng thái khí.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "formatStateTable(states: readonly GasState[], title?: string): ThermoTable",
                "parameters": [
                  {
                    "name": "states",
                    "type": "readonly GasState[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "title",
                    "type": "string",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ThermoTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "ThermoTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ThermoTable\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "title",
                    "columns",
                    "rows"
                  ]
                },
                "consumerHint": "Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown."
              },
              "exampleCode": "import { createGasState } from 'fastthermodynamics';\nimport { formatStateTable } from 'fastthermodynamics/serialization';\nconst one = createGasState('one', { p: 1e5, V: 0.01, n: 0.4 });\nconst two = createGasState('two', { p: 2e5, V: 0.005, n: 0.4 });\nreturn formatStateTable([one, two], 'Nén đẳng nhiệt');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermoTable."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "CycleTable"
              },
              "summary": "Bảng Q, W, ΔU từng chặng của chu trình.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/serialization) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/serialization",
                  "purpose": "Subpath export fastthermodynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "formatCycleTable(solution: CycleSolutionResult): ThermoTable",
                "parameters": [
                  {
                    "name": "solution",
                    "type": "CycleSolutionResult",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ThermoTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "ThermoTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ThermoTable\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "title",
                    "columns",
                    "rows"
                  ]
                },
                "consumerHint": "Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown."
              },
              "exampleCode": "import { createGasState, createThermoProcess, createThermoCycle } from 'fastthermodynamics';\nconst A = createGasState('A', { p: 1e5, V: 0.01, n: 0.4 });\nconst B = createGasState('B', { p: 3e5, V: 0.01, n: 0.4 });\nconst C = createGasState('C', { p: 3e5, V: 0.03, n: 0.4 });\nconst D = createGasState('D', { p: 1e5, V: 0.03, n: 0.4 });\nconst rectangle = createThermoCycle('ABCD', { processes: [\n  createThermoProcess('AB', { processType: 'isochoric', from: A, to: B }),\n  createThermoProcess('BC', { processType: 'isobaric', from: B, to: C }),\n  createThermoProcess('CD', { processType: 'isochoric', from: C, to: D }),\n  createThermoProcess('DA', { processType: 'isobaric', from: D, to: A }),\n] });\nimport { solveThermoCycle } from 'fastthermodynamics';\nimport { formatCycleTable } from 'fastthermodynamics/serialization';\nreturn formatCycleTable(solveThermoCycle(rectangle));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermoTable."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "format",
                "targetObject": "MathValue"
              },
              "summary": "Định dạng hiệu suất Carnot kèm đơn vị.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "formatMathValue(value: number | null, unit?: string, precision?: number, exact?: string): MathValue",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number | null",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "unit",
                    "type": "string",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "precision",
                    "type": "number",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "exact",
                    "type": "string",
                    "required": false,
                    "description": ""
                  }
                ],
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "value",
                    "display"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { formatMathValue } from 'fastthermodynamics';\nreturn formatMathValue(1 - 300 / 750, '', 3, '3/5');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MathValue."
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
              "importSource": "package",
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
              "exampleCode": "import { VERSION } from 'fastthermodynamics';\n\nreturn { version: VERSION };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2.0.0\"."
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
              "importSource": "package",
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
                "signature": "const VERSION_DATE: \"2026-12-12\"",
                "parameters": [],
                "returnType": "\"2026-12-12\""
              },
              "outputContract": {
                "kind": "string",
                "typeName": "\"2026-12-12\"",
                "fields": [],
                "runtime": {
                  "types": [
                    "string"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { VERSION_DATE } from 'fastthermodynamics';\n\nreturn { versionDate: VERSION_DATE };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2026-12-12\"."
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
              "importSource": "package",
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
                "signature": "requireVersion(minVersion: string): true",
                "parameters": [
                  {
                    "name": "minVersion",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "true"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "true",
                "fields": [],
                "runtime": {
                  "types": [
                    "boolean"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị đúng/sai dùng trực tiếp trong điều kiện."
              },
              "exampleCode": "import { VERSION, requireVersion } from 'fastthermodynamics';\n\nrequireVersion('1.0.0');\nreturn { required: '>=1.0.0', current: VERSION, ok: true };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả true."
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
              "importSource": "package",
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
                "signature": "configureGlobal(options: GlobalSetupOptions): GlobalSetup",
                "parameters": [
                  {
                    "name": "options",
                    "type": "GlobalSetupOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "GlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "locale",
                    "theme",
                    "tolerance",
                    "seed",
                    "angleUnit",
                    "precision",
                    "signConvention"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastthermodynamics';\nconst { theme, tolerance } = getGlobalSetup();\nconst applied = configureGlobal({ theme: 'exam-universal', tolerance: 1e-6 });\nconst result = { theme: applied.theme, tolerance: applied.tolerance };\nconfigureGlobal({ theme, tolerance });\nreturn result;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GlobalSetup."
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
              "importSource": "package",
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
                "signature": "getGlobalSetup(): GlobalSetup",
                "parameters": [],
                "returnType": "GlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "locale",
                    "theme",
                    "tolerance",
                    "seed",
                    "angleUnit",
                    "precision",
                    "signConvention"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { getGlobalSetup } from 'fastthermodynamics';\nconst { locale, theme, tolerance } = getGlobalSetup();\nreturn { locale, theme, tolerance };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GlobalSetup."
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
              "importSource": "package",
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
                "signature": "createContext(options?: GlobalSetupOptions): FastThermodynamicsContext",
                "parameters": [
                  {
                    "name": "options",
                    "type": "GlobalSetupOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastThermodynamicsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastThermodynamicsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"FastThermodynamicsContext\""
                  },
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "locale",
                    "theme",
                    "tolerance",
                    "seed",
                    "angleUnit",
                    "precision",
                    "signConvention"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createContext } from 'fastthermodynamics';\n\nconst ctx = createContext();\nreturn { created: true, methods: Object.getOwnPropertyNames(Object.getPrototypeOf(ctx)).filter((m) => m !== 'constructor').length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastThermodynamicsContext."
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
              "importSource": "package",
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
                "signature": "const defaultContext: FastThermodynamicsContext",
                "parameters": [],
                "returnType": "FastThermodynamicsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastThermodynamicsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"FastThermodynamicsContext\""
                  },
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "locale",
                    "theme",
                    "tolerance",
                    "seed",
                    "angleUnit",
                    "precision",
                    "signConvention"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { defaultContext } from 'fastthermodynamics';\n\nreturn { hasDefaultContext: Boolean(defaultContext), keys: Object.keys(defaultContext ?? {}).slice(0, 6) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastThermodynamicsContext."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "sdk",
                "targetObject": "THERMO_CONSTANTS"
              },
              "summary": "Đọc hằng số khí và hằng số Boltzmann.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const THERMO_CONSTANTS: ThermoConstants",
                "parameters": [],
                "returnType": "ThermoConstants"
              },
              "outputContract": {
                "kind": "metrics",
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "R",
                    "N_A",
                    "k_B",
                    "p0",
                    "T0",
                    "g",
                    "atmToPa",
                    "barToPa",
                    "mmHgToPa",
                    "calToJ",
                    "rhoHg",
                    "rhoWater",
                    "cWater",
                    "cIce",
                    "cSteam",
                    "lambdaIce",
                    "LWater"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { THERMO_CONSTANTS } from 'fastthermodynamics';\nreturn { ...THERMO_CONSTANTS };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThermoConstants."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "sdk",
                "targetObject": "WATER_MATERIAL"
              },
              "summary": "Đọc nhiệt nóng chảy, hóa hơi của nước.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics",
                  "purpose": "Subpath export fastthermodynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const WATER_MATERIAL: PhaseMaterial",
                "parameters": [],
                "returnType": "PhaseMaterial"
              },
              "outputContract": {
                "kind": "metrics",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"PhaseMaterial\""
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
                    "name",
                    "cSolid",
                    "cLiquid",
                    "cGas",
                    "meltingPoint",
                    "boilingPoint",
                    "latentFusion",
                    "latentVapor",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { WATER_MATERIAL } from 'fastthermodynamics';\nreturn { latentFusion: WATER_MATERIAL.latentFusion, latentVapor: WATER_MATERIAL.latentVapor, boilingPoint: WATER_MATERIAL.boilingPoint };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PhaseMaterial."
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
              "importSource": "/themes",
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
              "exampleCode": "import { relativeLuminance } from 'fastthermodynamics/themes';\n\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  slate900: relativeLuminance('#0F172A'),\n  blue600: relativeLuminance('#2563EB'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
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
                "signature": "contrastRatio(foregroundHex: string, backgroundHex: string): number",
                "parameters": [
                  {
                    "name": "foregroundHex",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "backgroundHex",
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
              "exampleCode": "import { contrastRatio } from 'fastthermodynamics/themes';\n\nreturn {\n  blackOnWhite: contrastRatio('#000000', '#FFFFFF'),\n  blueOnWhite: contrastRatio('#2563EB', '#FFFFFF'),\n  amberOnDark: contrastRatio('#F59E0B', '#0F172A'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "WcagAA"
              },
              "summary": "Kiểm tra màu đường đẳng nhiệt trên nền đồ thị p–V.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isWcagAA(foregroundHex: string, backgroundHex: string, largeText?: boolean): boolean",
                "parameters": [
                  {
                    "name": "foregroundHex",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "backgroundHex",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "largeText",
                    "type": "boolean",
                    "required": false,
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
              "exampleCode": "import { isWcagAA } from 'fastthermodynamics/themes';\nreturn { isothermOnWhite: isWcagAA('#0f766e', '#ffffff'), gridTextOnWhite: isWcagAA('#cbd5e1', '#ffffff'), titleOnDark: isWcagAA('#fbbf24', '#0f172a', true) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/themes",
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
              "exampleCode": "import { defineTheme, getTheme, THEME_IDS } from 'fastthermodynamics/themes';\n\nconst base = getTheme(THEME_IDS[0]);\nconst custom = typeof defineTheme === 'function' && defineTheme.length >= 2\n  ? defineTheme('atlas-custom', base)\n  : defineTheme({ ...base, id: 'atlas-custom', name: 'Atlas Custom' });\nreturn custom ?? base;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
                "signature": "getTheme(id: ThemeId): ThemeSpec",
                "parameters": [
                  {
                    "name": "id",
                    "type": "ThemeId",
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
              "exampleCode": "import { getTheme, THEME_IDS } from 'fastthermodynamics/themes';\n\nreturn getTheme(THEME_IDS[0]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
                "signature": "resolveTheme(themeOrId?: ThemeId | ThemeSpec | string): ThemeSpec",
                "parameters": [
                  {
                    "name": "themeOrId",
                    "type": "ThemeId | ThemeSpec | string",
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
              "exampleCode": "import { resolveTheme, THEME_IDS } from 'fastthermodynamics/themes';\n\nreturn resolveTheme(THEME_IDS[0]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
                "signature": "withTheme(themeOrId: ThemeId | ThemeSpec | string, fn: (active: ThemeSpec) => T): T",
                "parameters": [
                  {
                    "name": "themeOrId",
                    "type": "ThemeId | ThemeSpec | string",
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
              "exampleCode": "import { withTheme, THEME_IDS } from 'fastthermodynamics/themes';\n\nreturn withTheme(THEME_IDS[0], (scope) => ({ activeTheme: THEME_IDS[0], scope }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "/themes",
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
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastthermodynamics/themes';\n\nconst safe = resolveContrastSafeColor('#94A3B8', '#0F172A', '#FFFFFF', 4.5);\nreturn { safeColor: safe, contrastWithWhite: contrastRatio(safe, '#FFFFFF') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/themes",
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
                "signature": "toThemeCssVars(themeOrId?: ThemeId | ThemeSpec | string): Readonly<Record<string, string>>",
                "parameters": [
                  {
                    "name": "themeOrId",
                    "type": "ThemeId | ThemeSpec | string",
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
              "exampleCode": "import { toThemeCssVars, getTheme, THEME_IDS } from 'fastthermodynamics/themes';\n\nreturn toThemeCssVars(getTheme(THEME_IDS[0]));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "listThemes"
              },
              "summary": "Liệt kê theme in được cho đề thi nhiệt học.",
              "definition": "Thuộc hợp đồng công khai (fastthermodynamics/themes) của fastthermodynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastthermodynamics/themes",
                  "purpose": "Subpath export fastthermodynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "listThemes(): readonly ThemeSpec[]",
                "parameters": [],
                "returnType": "readonly ThemeSpec[]"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly ThemeSpec[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Đặc tả theme; dùng id trong RenderOptions.themeId hoặc toThemeCssVars()."
              },
              "exampleCode": "import { listThemes } from 'fastthermodynamics/themes';\nreturn listThemes().filter((t) => t.meta.mode === 'light').map((t) => t.id);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeSpec[]."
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
              "importSource": "/themes",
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
                "signature": "const THEME_IDS: readonly [\"sgk-vietnam\", \"nordic-textbook\", \"ams-classic\", \"swiss-editorial\", \"architect-sketch\", \"manuscript-parchment\", \"exam-universal\", \"blueprint-cad\", \"chalkboard-atelier\", \"cinema-dark\", \"obsidian-glass\", \"risograph-studio\"]",
                "parameters": [],
                "returnType": "readonly [\"sgk-vietnam\", \"nordic-textbook\", \"ams-classic\", \"swiss-editorial\", \"architect-sketch\", \"manuscript-parchment\", \"exam-universal\", \"blueprint-cad\", \"chalkboard-atelier\", \"cinema-dark\", \"obsidian-glass\", \"risograph-studio\"]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly [\"sgk-vietnam\", \"nordic-textbook\", \"ams-classic\", \"swiss-editorial\", \"architect-sketch\", \"manuscript-parchment\", \"exam-universal\", \"blueprint-cad\", \"chalkboard-atelier\", \"cinema-dark\", \"obsidian-glass\", \"risograph-studio\"]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { THEME_IDS } from 'fastthermodynamics/themes';\n\nreturn { count: THEME_IDS.length, ids: THEME_IDS };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly [\"sgk-vietnam\", \"nordic-textbook\", \"ams-classic\", \"swiss-editorial\", \"architect-sketch\", \"manuscript-parchment\", \"exam-universal\", \"blueprint-cad\", \"chalkboard-atelier\", \"cinema-dark\", \"obsidian-glass\", \"risograph-studio\"]."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "theme",
                "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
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
                    "name": "manuscript-parchment",
                    "type": "ThemeSpec"
                  },
                  {
                    "name": "exam-universal",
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
                    "manuscript-parchment",
                    "exam-universal",
                    "blueprint-cad",
                    "chalkboard-atelier",
                    "cinema-dark",
                    "obsidian-glass",
                    "risograph-studio"
                  ]
                },
                "consumerHint": "Đặc tả theme; dùng id trong RenderOptions.themeId hoặc toThemeCssVars()."
              },
              "exampleCode": "import { THEMES, THEME_IDS } from 'fastthermodynamics/themes';\n\nconst first = THEMES[THEME_IDS[0]];\nreturn { totalThemes: THEME_IDS.length, firstTheme: THEME_IDS[0], ...first };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastThermodynamicsError(value: unknown): boolean",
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
              "exampleCode": "import { isFastThermodynamicsError } from 'fastthermodynamics/errors';\n\nreturn { api: 'isFastThermodynamicsError', checkPlainError: isFastThermodynamicsError(new Error('demo')) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "thermo",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastThermodynamicsErrorCode(value: unknown): boolean",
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
              "exampleCode": "import { isFastThermodynamicsErrorCode } from 'fastthermodynamics/errors';\n\nreturn { api: 'isFastThermodynamicsErrorCode', checkPlainError: isFastThermodynamicsErrorCode(new Error('demo')) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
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
                "signature": "const FASTTHERMODYNAMICS_ERROR_CODES: readonly [\"INVALID_OPTION\", \"INVALID_SCENE\", \"SCHEMA_VERSION_UNSUPPORTED\", \"PACKAGE_ID_MISMATCH\", \"INVALID_CANVAS_TARGET\", \"UNSUPPORTED_LAYER\", \"RENDER_FAILED\", \"INVALID_ID\", \"MISSING_FIELD\", \"NOT_FOUND\", \"DUPLICATE_ID\", \"WRONG_KIND\", \"INVALID_INPUT\", \"PARSE_ERROR\", \"COMPUTATION_FAILED\", \"LIMIT_EXCEEDED\", \"ABORTED\", \"IO_ERROR\"]",
                "parameters": [],
                "returnType": "readonly [\"INVALID_OPTION\", \"INVALID_SCENE\", \"SCHEMA_VERSION_UNSUPPORTED\", \"PACKAGE_ID_MISMATCH\", \"INVALID_CANVAS_TARGET\", \"UNSUPPORTED_LAYER\", \"RENDER_FAILED\", \"INVALID_ID\", \"MISSING_FIELD\", \"NOT_FOUND\", \"DUPLICATE_ID\", \"WRONG_KIND\", \"INVALID_INPUT\", \"PARSE_ERROR\", \"COMPUTATION_FAILED\", \"LIMIT_EXCEEDED\", \"ABORTED\", \"IO_ERROR\"]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly [\"INVALID_OPTION\", \"INVALID_SCENE\", \"SCHEMA_VERSION_UNSUPPORTED\", \"PACKAGE_ID_MISMATCH\", \"INVALID_CANVAS_TARGET\", \"UNSUPPORTED_LAYER\", \"RENDER_FAILED\", \"INVALID_ID\", \"MISSING_FIELD\", \"NOT_FOUND\", \"DUPLICATE_ID\", \"WRONG_KIND\", \"INVALID_INPUT\", \"PARSE_ERROR\", \"COMPUTATION_FAILED\", \"LIMIT_EXCEEDED\", \"ABORTED\", \"IO_ERROR\"]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FASTTHERMODYNAMICS_ERROR_CODES } from 'fastthermodynamics/errors';\n\nconst keys = typeof FASTTHERMODYNAMICS_ERROR_CODES === 'object' && FASTTHERMODYNAMICS_ERROR_CODES ? Object.keys(FASTTHERMODYNAMICS_ERROR_CODES) : [];\nreturn { totalCodes: keys.length, sample: keys.slice(0, 8) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly [\"INVALID_OPTION\", \"INVALID_SCENE\", \"SCHEMA_VERSION_UNSUPPORTED\", \"PACKAGE_ID_MISMATCH\", \"INVALID_CANVAS_TARGET\", \"UNSUPPORTED_LAYER\", \"RENDER_FAILED\", \"INVALID_ID\", \"MISSING_FIELD\", \"NOT_FOUND\", \"DUPLICATE_ID\", \"WRONG_KIND\", \"INVALID_INPUT\", \"PARSE_ERROR\", \"COMPUTATION_FAILED\", \"LIMIT_EXCEEDED\", \"ABORTED\", \"IO_ERROR\"]."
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
              "importSource": "/errors",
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
                "signature": "new FastThermodynamicsError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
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
                "returnType": "FastThermodynamicsError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastThermodynamicsError",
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
                    "type": "ErrorDetails | undefined"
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
              "exampleCode": "import { FastThermodynamicsError } from 'fastthermodynamics/errors';\nconst error = new FastThermodynamicsError('INVALID_INPUT', 'demo', 'Khối lượng phải dương', { field: 'mass' });\nreturn { name: error.name, code: error.code, operation: error.operation, message: error.message };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastThermodynamicsError."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasRenderOptions } from 'fastthermodynamics/canvas';",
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
              "exampleCode": "import type { CanvasRenderOptions } from 'fastthermodynamics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasRenderSummary } from 'fastthermodynamics/canvas';",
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
              "exampleCode": "import type { CanvasRenderSummary } from 'fastthermodynamics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasLike } from 'fastthermodynamics/canvas';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CanvasLike",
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
                    "name": "getContext",
                    "type": "(contextId: \"2d\") => Canvas2DContextLike | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CanvasLike } from 'fastthermodynamics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { Canvas2DContextLike } from 'fastthermodynamics/canvas';",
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
                    "name": "globalAlpha",
                    "type": "number"
                  },
                  {
                    "name": "font",
                    "type": "string"
                  },
                  {
                    "name": "textAlign",
                    "type": "\"start\" | \"end\" | \"left\" | \"right\" | \"center\""
                  },
                  {
                    "name": "textBaseline",
                    "type": "\"middle\" | \"top\" | \"bottom\" | \"hanging\" | \"alphabetic\" | \"ideographic\""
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
                    "name": "scale",
                    "type": "(x: number, y: number) => void"
                  },
                  {
                    "name": "clearRect",
                    "type": "(x: number, y: number, width: number, height: number) => void"
                  },
                  {
                    "name": "fillRect",
                    "type": "(x: number, y: number, width: number, height: number) => void"
                  },
                  {
                    "name": "strokeRect",
                    "type": "(x: number, y: number, width: number, height: number) => void"
                  },
                  {
                    "name": "beginPath",
                    "type": "() => void"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Canvas2DContextLike } from 'fastthermodynamics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { RenderOptions } from 'fastthermodynamics/canvas';",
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
              "exampleCode": "import type { RenderOptions } from 'fastthermodynamics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { PackageId } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PackageId } from 'fastthermodynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneIR } from 'fastthermodynamics/ir';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneIR } from 'fastthermodynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneViewport } from 'fastthermodynamics/ir';",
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
              "exampleCode": "import type { SceneViewport } from 'fastthermodynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneLayer } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneLayer",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"primitives\" | \"latex-labels\""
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
                  },
                  {
                    "name": "visible",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneLayer } from 'fastthermodynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneLayerBase } from 'fastthermodynamics/ir';",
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
              "exampleCode": "import type { SceneLayerBase } from 'fastthermodynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneMetadataValue } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneMetadataValue } from 'fastthermodynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneBuilder } from 'fastthermodynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "setViewport",
                    "type": "(bounds: Bounds2D) => SceneBuilder"
                  },
                  {
                    "name": "addLayer",
                    "type": "(layer: SceneLayer) => SceneBuilder"
                  },
                  {
                    "name": "addLine",
                    "type": "(spec: Omit<{ readonly kind: \"line\"; readonly id: string; readonly from: Point2D; readonly to: Point2D; readonly stroke?: StrokeStyle | undefined; readonly arrowEnd?: boolean | undefined; readonly arrowStart?: boolean | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(spec: Omit<{ readonly kind: \"polyline\"; readonly id: string; readonly points: readonly Point2D[]; readonly closed?: boolean | undefined; readonly stroke?: StrokeStyle | undefined; readonly fill?: FillStyle | undefined; readonly arrowMid?: boolean | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolygon",
                    "type": "(spec: Omit<{ readonly kind: \"polygon\"; readonly id: string; readonly points: readonly Point2D[]; readonly stroke?: StrokeStyle | undefined; readonly fill?: FillStyle | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(spec: Omit<{ readonly kind: \"rect\"; readonly id: string; readonly x: number; readonly y: number; readonly width: number; readonly height: number; readonly rx?: number | undefined; readonly stroke?: StrokeStyle | undefined; readonly fill?: FillStyle | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(spec: Omit<{ readonly kind: \"circle\"; readonly id: string; readonly cx: number; readonly cy: number; readonly r: number; readonly stroke?: StrokeStyle | undefined; readonly fill?: FillStyle | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(spec: Omit<{ readonly kind: \"text\"; readonly id: string; readonly at: Point2D; readonly text: string; readonly latex?: string | undefined; readonly color?: string | undefined; readonly fontSize?: number | undefined; readonly fontWeight?: \"normal\" | \"medium\" | \"semibold\" | \"bold\" | undefined; readonly align?: \"start\" | \"middle\" | \"end\" | undefined; readonly baseline?: \"middle\" | \"top\" | \"bottom\" | undefined; readonly coordSpace?: \"world\" | \"screen\" | undefined; }, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "build",
                    "type": "() => SceneIR"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilder } from 'fastthermodynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/svg",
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
                "signature": "import type { SvgRenderOptions } from 'fastthermodynamics/svg';",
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
              "exampleCode": "import type { SvgRenderOptions } from 'fastthermodynamics/svg';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Identifier } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Identifier } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { AngleUnit } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AngleUnit } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SignConvention } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SignConvention",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SignConvention } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BaseEntity } from 'fastthermodynamics/types';",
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
              "exampleCode": "import type { BaseEntity } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Payload } from 'fastthermodynamics/types';",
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
              "exampleCode": "import type { Payload } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MathValue } from 'fastthermodynamics/types';",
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
                  },
                  {
                    "name": "unit",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MathValue } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BigRat } from 'fastthermodynamics/types';",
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
              "exampleCode": "import type { BigRat } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GlobalSetupOptions } from 'fastthermodynamics/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GlobalSetupOptions } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GlobalSetup } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GlobalSetup } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { FastThermodynamicsContext } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FastThermodynamicsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"FastThermodynamicsContext\""
                  },
                  {
                    "name": "locale",
                    "type": "\"vi\" | \"en\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FastThermodynamicsContext } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PressureUnit } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PressureUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PressureUnit } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { VolumeUnit } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "VolumeUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { VolumeUnit } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { EnergyUnit } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EnergyUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EnergyUnit } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TemperatureUnit } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TemperatureUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TemperatureUnit } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermoConstants } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThermoConstants } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GasAtomicity } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GasAtomicity",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GasAtomicity } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GasState } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"GasState\""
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
              "exampleCode": "import type { GasState } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GasStateInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GasStateInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GasComponent } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GasComponent } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GasSample } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"GasSample\""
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
              "exampleCode": "import type { GasSample } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GasSampleInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GasSampleInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ProcessType } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ProcessType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ProcessType } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermoProcess } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"ThermoProcess\""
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
              "exampleCode": "import type { ThermoProcess } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermoProcessInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThermoProcessInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { CycleKind } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CycleKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CycleKind } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermoCycle } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"ThermoCycle\""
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
              "exampleCode": "import type { ThermoCycle } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermoCycleInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThermoCycleInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermalBody } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"solid\" | \"liquid\" | \"gas\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"ThermalBody\""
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
              "exampleCode": "import type { ThermalBody } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermalBodyInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"solid\" | \"liquid\" | \"gas\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThermalBodyInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhaseMaterial } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"PhaseMaterial\""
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
              "exampleCode": "import type { PhaseMaterial } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhaseMaterialInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhaseMaterialInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { IdealGasResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IdealGasResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"IdealGasResult\""
                  },
                  {
                    "name": "state",
                    "type": "GasState"
                  },
                  {
                    "name": "solvedVariable",
                    "type": "\"p\" | \"V\" | \"T\" | \"n\" | \"verified\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IdealGasResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { IsoProcessResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IsoProcessResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"IsoProcessResult\""
                  },
                  {
                    "name": "law",
                    "type": "\"boyle-mariotte\" | \"charles\" | \"gay-lussac\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IsoProcessResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { DaltonPartialPressure } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DaltonPartialPressure } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { DaltonMixtureResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DaltonMixtureResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"DaltonMixtureResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DaltonMixtureResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ConnectedVesselsInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ConnectedVesselsInput",
                "fields": [
                  {
                    "name": "vessels",
                    "type": "readonly { readonly id?: string | undefined; readonly p: number; readonly V: number; readonly T: number; readonly i?: number | undefined; }[]"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ConnectedVesselsInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ConnectedVesselsResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ConnectedVesselsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ConnectedVesselsResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ConnectedVesselsResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TubeOrientation } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TubeOrientation",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TubeOrientation } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MercuryTubeInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MercuryTubeInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MercuryTubeResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MercuryTubeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"MercuryTubeResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MercuryTubeResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PistonEquilibriumInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"horizontal\" | \"inclined\" | \"vertical-up\" | \"vertical-down\""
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
                    "type": "\"oppose-expansion\" | \"oppose-compression\" | \"none\" | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PistonEquilibriumInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PistonEquilibriumResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PistonEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"PistonEquilibriumResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PistonEquilibriumResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { KineticTheoryResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "KineticTheoryResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"KineticTheoryResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { KineticTheoryResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MolarHeatsResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MolarHeatsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"MolarHeatsResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MolarHeatsResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { InternalEnergyResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "InternalEnergyResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"InternalEnergyResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { InternalEnergyResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ProcessSolutionResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ProcessSolutionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ProcessSolutionResult\""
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
                    "type": "{ readonly V: number; readonly p: number; readonly T: number; readonly fraction: number; } | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ProcessSolutionResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { CycleSolutionResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CycleSolutionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CycleSolutionResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CycleSolutionResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { CarnotResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CarnotResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CarnotResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CarnotResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HeatEngineResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HeatEngineResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HeatEngineResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HeatEngineResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RefrigeratorResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RefrigeratorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"RefrigeratorResult\""
                  },
                  {
                    "name": "mode",
                    "type": "\"refrigerator\" | \"heat-pump\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RefrigeratorResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { EntropyResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EntropyResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"EntropyResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EntropyResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermalEquilibriumOptions } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThermalEquilibriumOptions } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermalEquilibriumResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThermalEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ThermalEquilibriumResult\""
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
                    "type": "readonly { readonly id: string; readonly name: string; readonly deltaQ: number; }[]"
                  },
                  {
                    "name": "totalHeatExchanged",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThermalEquilibriumResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhaseTransitionInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"solid\" | \"liquid\" | \"gas\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "heatInput",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhaseTransitionInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhaseSegment } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PhaseSegment",
                "fields": [
                  {
                    "name": "stage",
                    "type": "\"heat-solid\" | \"melt\" | \"heat-liquid\" | \"boil\" | \"heat-gas\" | \"cool-gas\" | \"condense\" | \"cool-liquid\" | \"freeze\" | \"cool-solid\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhaseSegment } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhaseTransitionResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PhaseTransitionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"PhaseTransitionResult\""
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
                    "type": "\"solid\" | \"liquid\" | \"gas\" | \"solid-liquid\" | \"liquid-gas\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhaseTransitionResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BoilingPointResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BoilingPointResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"BoilingPointResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BoilingPointResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HumidityInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HumidityInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HumidityResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HumidityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HumidityResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HumidityResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermalExpansionInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThermalExpansionInput",
                "fields": [
                  {
                    "name": "mode",
                    "type": "\"linear\" | \"volumetric\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThermalExpansionInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermalExpansionResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThermalExpansionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ThermalExpansionResult\""
                  },
                  {
                    "name": "mode",
                    "type": "\"linear\" | \"volumetric\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThermalExpansionResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ConductionLayer } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ConductionLayer } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HeatConductionInput } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HeatConductionInput } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HeatConductionResult } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HeatConductionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HeatConductionResult\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HeatConductionResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ErrorCode } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorCode } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ErrorDetails } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorDetails } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeId } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeId } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeMeta } from 'fastthermodynamics/types';",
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
                    "type": "\"textbook\" | \"editorial\" | \"technical\" | \"creative\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeMeta } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeSlots } from 'fastthermodynamics/types';",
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
              "exampleCode": "import type { ThemeSlots } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeSpec } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeSpec } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Point2D } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Point2D } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Bounds2D } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Bounds2D } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ViewportPadding } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ViewportPadding } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Viewport } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Viewport } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { StrokeStyle } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { StrokeStyle } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { FillStyle } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FillStyle } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Primitive } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Primitive",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Primitive } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LatexLabel } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LatexLabel } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SceneBuilderOptions } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilderOptions } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HitTestResult } from 'fastthermodynamics/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HitTestResult } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { EncodedEnvelope } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EncodedEnvelope",
                "fields": [
                  {
                    "name": "schemaVersion",
                    "type": "\"2.0\""
                  },
                  {
                    "name": "package",
                    "type": "\"fastthermodynamics\""
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EncodedEnvelope } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TableColumn } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"left\" | \"right\" | \"center\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TableColumn } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThermoTable } from 'fastthermodynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThermoTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ThermoTable\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThermoTable } from 'fastthermodynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
