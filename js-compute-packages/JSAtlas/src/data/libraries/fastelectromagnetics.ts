import type { JsLibrary } from '../../types/atlas';

export const fastelectromagneticsLibrary: JsLibrary = {
  "id": "fastelectromagnetics",
  "name": "FastElectromagnetics",
  "packageName": "fastelectromagnetics",
  "version": "2.0.0",
  "description": "Tĩnh điện học, mạch điện DC/AC, từ trường, lực Lorentz, cảm ứng điện từ & sóng điện từ kèm SceneIR.",
  "stats": {
    "computeCount": 50,
    "sceneBuilderCount": 9,
    "typeCount": 106,
    "internalCount": 3,
    "visualExampleCount": 14,
    "handwrittenMweCount": 82,
    "exampleCount": 0
  },
  "capabilities": {
    "supported": [
      {
        "id": "em-electrostatics",
        "title": "Tĩnh điện học, Điện trường & Tụ điện",
        "summary": "Định luật Coulomb, cường độ điện trường, điện thế, tụ phẳng & ghép bộ tụ.",
        "apiIds": [
          "fastelectromagnetics-createpointcharge",
          "fastelectromagnetics-computecoulombforce",
          "fastelectromagnetics-buildscene"
        ],
        "outputs": [
          "number",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "em-circuits",
        "title": "Mạch điện DC/AC, Điện phân & Cảm ứng điện từ",
        "summary": "Định luật Ohm toàn mạch, cầu Wheatstone, mạch RLC xoay chiều, máy phát điện, máy biến áp & sóng EM.",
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
      "Mạch xoay chiều phân tích ở chế độ xác lập hình sin (phasor/complex impedance)."
    ],
    "gaps": [
      "Chưa hỗ trợ mô phỏng trường điện từ 3D (FDTD) hay mạch phi tuyến transistor/diode."
    ],
    "roadmap": [
      "Bổ sung ví dụ vẽ giản đồ vectơ RLC, đường sức điện trường & sơ đồ mạch cầu bằng renderSvg."
    ]
  },
  "examples": [],
  "majorGroups": [
    {
      "id": "fastelectromagnetics-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "fastelectromagnetics-em-electrostatics",
          "name": "Tĩnh điện học",
          "description": "Điện tích điểm, lực Coulomb, điện trường, điện thế và tụ điện.",
          "items": [
            {
              "id": "fastelectromagnetics-createpointcharge",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "createPointCharge",
              "title": "Khởi tạo điện tích điểm (PointCharge)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "PointCharge"
              },
              "summary": "Tạo thực thể điện tích điểm bất biến với điện tích q (C) và tọa độ 2D.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createPointCharge(id: Identifier, q: number, position: Vector2D, options?: { readonly label?: string | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): PointCharge",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "q",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "position",
                    "type": "Vector2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly label?: string | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "PointCharge"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "PointCharge",
                "fields": [
                  {
                    "name": "q",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "Vector2D"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"point-charge\""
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
                    "q",
                    "position",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPointCharge } from 'fastelectromagnetics';\n\nconst q1 = createPointCharge('q1', 4e-6, [0, 0]);\nreturn q1;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PointCharge."
            },
            {
              "id": "fastelectromagnetics-createelectricdipole",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "createElectricDipole",
              "title": "createElectricDipole (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "ElectricDipole"
              },
              "summary": "Lưỡng cực ±1 nC cách nhau 2 cm.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createElectricDipole(id: Identifier, options: { readonly q: number; readonly separation: number; readonly center?: Vector2D | undefined; readonly angleRad?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): ElectricDipole",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly q: number; readonly separation: number; readonly center?: Vector2D | undefined; readonly angleRad?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ElectricDipole"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ElectricDipole",
                "fields": [
                  {
                    "name": "q",
                    "type": "number"
                  },
                  {
                    "name": "separation",
                    "type": "number"
                  },
                  {
                    "name": "center",
                    "type": "Vector2D"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "moment",
                    "type": "number"
                  },
                  {
                    "name": "positiveCharge",
                    "type": "PointCharge"
                  },
                  {
                    "name": "negativeCharge",
                    "type": "PointCharge"
                  },
                  {
                    "name": "kind",
                    "type": "\"electric-dipole\""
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
                    "q",
                    "separation",
                    "center",
                    "angleRad",
                    "moment",
                    "positiveCharge",
                    "negativeCharge",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createElectricDipole } from 'fastelectromagnetics';\nreturn createElectricDipole('d', { q: 1e-9, separation: 0.02 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ElectricDipole."
            },
            {
              "id": "fastelectromagnetics-createcapacitor",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "createCapacitor",
              "title": "createCapacitor (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "Capacitor"
              },
              "summary": "Tụ 100 µF nạp đến 12 V.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createCapacitor(id: Identifier, options: { readonly capacitance?: number | undefined; readonly voltage?: number | undefined; readonly charge?: number | undefined; readonly permittivity?: number | undefined; readonly area?: number | undefined; readonly distance?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): Capacitor",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly capacitance?: number | undefined; readonly voltage?: number | undefined; readonly charge?: number | undefined; readonly permittivity?: number | undefined; readonly area?: number | undefined; readonly distance?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Capacitor"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "Capacitor",
                "fields": [
                  {
                    "name": "capacitance",
                    "type": "number"
                  },
                  {
                    "name": "voltage",
                    "type": "number"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "permittivity",
                    "type": "number"
                  },
                  {
                    "name": "area",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"capacitor\""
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
                    "capacitance",
                    "voltage",
                    "charge",
                    "permittivity",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCapacitor } from 'fastelectromagnetics';\nreturn createCapacitor('C', { capacitance: 1e-4, voltage: 12 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Capacitor."
            },
            {
              "id": "fastelectromagnetics-createchargedparticle",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "createChargedParticle",
              "title": "createChargedParticle (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "ChargedParticle"
              },
              "summary": "Hạt alpha bay theo trục x.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createChargedParticle(id: Identifier, options: { readonly mass: number; readonly charge: number; readonly position?: Vector3D | undefined; readonly velocity: Vector3D; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): ChargedParticle",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly mass: number; readonly charge: number; readonly position?: Vector3D | undefined; readonly velocity: Vector3D; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ChargedParticle"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ChargedParticle",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "Vector3D"
                  },
                  {
                    "name": "velocity",
                    "type": "Vector3D"
                  },
                  {
                    "name": "kind",
                    "type": "\"charged-particle\""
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
                    "mass",
                    "charge",
                    "position",
                    "velocity",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createChargedParticle } from 'fastelectromagnetics';\nreturn createChargedParticle('alpha', { mass: 6.64e-27, charge: 3.2e-19, velocity: [1.5e7, 0, 0] });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ChargedParticle."
            },
            {
              "id": "fastelectromagnetics-computecoulombforce",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "computeCoulombForce",
              "title": "Tính lực tương tác tĩnh điện Coulomb",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "CoulombForce"
              },
              "summary": "Tính vector lực Coulomb tổng hợp tác dụng lên điện tích thử từ hệ điện tích nguồn.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeCoulombForce(target: PointCharge, sources: readonly PointCharge[], options?: { readonly permittivity?: number | undefined; }): CoulombForceResult",
                "parameters": [
                  {
                    "name": "target",
                    "type": "PointCharge",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "sources",
                    "type": "readonly PointCharge[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly permittivity?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "CoulombForceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CoulombForceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"coulomb-force\""
                  },
                  {
                    "name": "targetId",
                    "type": "string"
                  },
                  {
                    "name": "force",
                    "type": "Vector2D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "permittivity",
                    "type": "number"
                  },
                  {
                    "name": "components",
                    "type": "readonly { readonly sourceId: string; readonly force: Vector2D; readonly magnitude: number; readonly distance: number; readonly interaction: \"attractive\" | \"repulsive\"; }[]"
                  },
                  {
                    "name": "display",
                    "type": "MathValue"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "targetId",
                    "force",
                    "magnitude",
                    "angleRad",
                    "permittivity",
                    "components",
                    "display"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPointCharge, computeCoulombForce } from 'fastelectromagnetics';\n\nconst q1 = createPointCharge('q1', 4e-6, [0, 0]);\nconst q2 = createPointCharge('q2', 1e-6, [0.3, 0]);\nconst res = computeCoulombForce(q2, [q1]);\nreturn { magnitude: res.magnitude, fx: res.force[0], fy: res.force[1] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CoulombForceResult.",
              "scenarios": [
                {
                  "id": "compute",
                  "label": "Tính lực đẩy hai điện tích cùng dấu",
                  "kind": "compute",
                  "code": "import { createPointCharge, computeCoulombForce } from 'fastelectromagnetics';\n\nconst q1 = createPointCharge('q1', 4e-6, [0, 0]);\nconst q2 = createPointCharge('q2', 1e-6, [0.3, 0]);\nconst res = computeCoulombForce(q2, [q1]);\nreturn { magnitude: Number(res.magnitude.toFixed(4)), fx: Number(res.force[0].toFixed(4)), fy: res.force[1] };",
                  "expectedOutput": "magnitude ≈ 0.3994 N, fx ≈ +0.3994 N, fy: 0"
                },
                {
                  "id": "visual",
                  "label": "Vẽ sơ đồ điện tích & vector lực SVG",
                  "kind": "visual",
                  "code": "import { createPointCharge, computeCoulombForce } from 'fastelectromagnetics';\nimport { createSceneBuilder } from 'fastelectromagnetics/ir';\nimport { renderSvg } from 'fastelectromagnetics/svg';\n\nconst q1 = createPointCharge('q1', 4e-6, [0, 0]);\nconst q2 = createPointCharge('q2', 1e-6, [0.3, 0]);\nconst res = computeCoulombForce(q2, [q1]);\nconst scene = createSceneBuilder({ width: 520, height: 240, theme: 'sgk-vietnam' })\n  .setViewport({ x: [-0.2, 0.6], y: [-0.2, 0.2] })\n  .addCircle({ id: 'q1', center: [0, 0], radiusPx: 10, fill: '#ef4444' })\n  .addCircle({ id: 'q2', center: [0.3, 0], radiusPx: 8, fill: '#f97316' })\n  .addLine({ id: 'force', from: [0.3, 0], to: [0.3 + res.force[0] * 0.4, 0], stroke: '#0284c7', width: 3 })\n  .build();\nconst svg = renderSvg(scene);\nreturn { svg, scene };",
                  "expectedOutput": "SVG hai điện tích điểm q1, q2 kèm vector lực đẩy F"
                },
                {
                  "id": "edge",
                  "label": "Cân bằng từ hai điện tích đối xứng",
                  "kind": "edge",
                  "code": "import { createPointCharge, computeCoulombForce } from 'fastelectromagnetics';\n\nconst q1 = createPointCharge('q1', 2e-6, [-0.5, 0]);\nconst q3 = createPointCharge('q3', 2e-6, [0.5, 0]);\nconst qTest = createPointCharge('qt', 1e-6, [0, 0]);\nconst res = computeCoulombForce(qTest, [q1, q3]);\nreturn { netForce: Number(res.magnitude.toFixed(6)) };",
                  "expectedOutput": "netForce = 0 N (triệt tiêu hoàn toàn tại trung điểm)"
                }
              ]
            },
            {
              "id": "fastelectromagnetics-solvechargeequilibrium",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "solveChargeEquilibrium",
              "title": "solveChargeEquilibrium (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "ChargeEquilibrium"
              },
              "summary": "Đặt điện tích thứ ba để cả hệ cân bằng.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveChargeEquilibrium(q1: PointCharge, q2: PointCharge): ChargeEquilibriumResult",
                "parameters": [
                  {
                    "name": "q1",
                    "type": "PointCharge",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "q2",
                    "type": "PointCharge",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ChargeEquilibriumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ChargeEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"charge-equilibrium\""
                  },
                  {
                    "name": "position",
                    "type": "Vector2D"
                  },
                  {
                    "name": "equilibriumCharge",
                    "type": "number"
                  },
                  {
                    "name": "distanceFromFirst",
                    "type": "number"
                  },
                  {
                    "name": "distanceFromSecond",
                    "type": "number"
                  },
                  {
                    "name": "stability",
                    "type": "\"unstable-electrostatic\""
                  },
                  {
                    "name": "locationType",
                    "type": "\"between\" | \"outside-near-first\" | \"outside-near-second\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "position",
                    "equilibriumCharge",
                    "distanceFromFirst",
                    "distanceFromSecond",
                    "stability",
                    "locationType"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPointCharge, solveChargeEquilibrium } from 'fastelectromagnetics';\nconst qA = createPointCharge('qA', 1e-8, [0, 0]);\nconst qB = createPointCharge('qB', 4e-8, [0.09, 0]);\nreturn solveChargeEquilibrium(qA, qB);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ChargeEquilibriumResult."
            },
            {
              "id": "fastelectromagnetics-solvechargedpendulum",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "solveChargedPendulum",
              "title": "solveChargedPendulum (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "ChargedPendulum"
              },
              "summary": "Con lắc tích điện trong điện trường ngang.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveChargedPendulum(options: { readonly mass: number; readonly charge: number; readonly electricField: Vector2D; readonly length: number; readonly gravity?: number | undefined; }): ChargedPendulumResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly mass: number; readonly charge: number; readonly electricField: Vector2D; readonly length: number; readonly gravity?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ChargedPendulumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ChargedPendulumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"charged-pendulum\""
                  },
                  {
                    "name": "equilibriumAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "tension",
                    "type": "number"
                  },
                  {
                    "name": "effectiveGravity",
                    "type": "number"
                  },
                  {
                    "name": "smallOscillationPeriod",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "equilibriumAngleRad",
                    "equilibriumAngleDeg",
                    "tension",
                    "effectiveGravity",
                    "smallOscillationPeriod"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveChargedPendulum } from 'fastelectromagnetics';\nreturn solveChargedPendulum({ mass: 0.002, charge: 2e-6, electricField: [5000, 0], length: 1 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ChargedPendulumResult."
            },
            {
              "id": "fastelectromagnetics-computeelectricfield",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "computeElectricField",
              "title": "computeElectricField (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "ElectricField"
              },
              "summary": "Cường độ điện trường tại đỉnh tam giác.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeElectricField(charges: readonly PointCharge[], point: Vector2D, options?: { readonly permittivity?: number | undefined; }): ElectricFieldResult",
                "parameters": [
                  {
                    "name": "charges",
                    "type": "readonly PointCharge[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "point",
                    "type": "Vector2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly permittivity?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ElectricFieldResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ElectricFieldResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"electric-field\""
                  },
                  {
                    "name": "point",
                    "type": "Vector2D"
                  },
                  {
                    "name": "vector",
                    "type": "Vector2D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "potential",
                    "type": "number"
                  },
                  {
                    "name": "contributions",
                    "type": "readonly { readonly chargeId: string; readonly vector: Vector2D; readonly magnitude: number; }[]"
                  },
                  {
                    "name": "display",
                    "type": "MathValue"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "point",
                    "vector",
                    "magnitude",
                    "angleRad",
                    "potential",
                    "contributions",
                    "display"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPointCharge, computeElectricField } from 'fastelectromagnetics';\nconst a = createPointCharge('a', 5e-9, [-0.03, 0]);\nconst b = createPointCharge('b', -5e-9, [0.03, 0]);\nreturn computeElectricField([a, b], [0, 0.04]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ElectricFieldResult."
            },
            {
              "id": "fastelectromagnetics-findzeroelectricfield",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "findZeroElectricField",
              "title": "findZeroElectricField (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "findZeroElectricField"
              },
              "summary": "Vị trí điện trường triệt tiêu.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "findZeroElectricField(q1: PointCharge, q2: PointCharge): ZeroElectricFieldResult",
                "parameters": [
                  {
                    "name": "q1",
                    "type": "PointCharge",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "q2",
                    "type": "PointCharge",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ZeroElectricFieldResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ZeroElectricFieldResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"zero-electric-field\""
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "point",
                    "type": "Vector2D | null"
                  },
                  {
                    "name": "distanceFromFirst",
                    "type": "number | null"
                  },
                  {
                    "name": "residualFieldMagnitude",
                    "type": "number | null"
                  },
                  {
                    "name": "reason",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "exists",
                    "point",
                    "distanceFromFirst",
                    "residualFieldMagnitude",
                    "reason"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPointCharge, findZeroElectricField } from 'fastelectromagnetics';\nconst near = createPointCharge('near', 2e-9, [0, 0]);\nconst far = createPointCharge('far', 8e-9, [0.3, 0]);\nreturn findZeroElectricField(near, far);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ZeroElectricFieldResult."
            },
            {
              "id": "fastelectromagnetics-computeelectricpotential",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "computeElectricPotential",
              "title": "computeElectricPotential (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "ElectricPotential"
              },
              "summary": "Công của lực điện khi dời điện tích từ M đến N.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeElectricPotential(options: { readonly charge: number; readonly electricField?: Vector2D | undefined; readonly pointM: Vector2D; readonly pointN: Vector2D; readonly sourceCharges?: readonly PointCharge[] | undefined; readonly permittivity?: number | undefined; }): ElectricPotentialWorkResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly charge: number; readonly electricField?: Vector2D | undefined; readonly pointM: Vector2D; readonly pointN: Vector2D; readonly sourceCharges?: readonly PointCharge[] | undefined; readonly permittivity?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ElectricPotentialWorkResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ElectricPotentialWorkResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"electric-potential-work\""
                  },
                  {
                    "name": "potentialM",
                    "type": "number"
                  },
                  {
                    "name": "potentialN",
                    "type": "number"
                  },
                  {
                    "name": "voltageMN",
                    "type": "number"
                  },
                  {
                    "name": "work",
                    "type": "number"
                  },
                  {
                    "name": "potentialEnergyM",
                    "type": "number"
                  },
                  {
                    "name": "potentialEnergyN",
                    "type": "number"
                  },
                  {
                    "name": "deltaPotentialEnergy",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "potentialM",
                    "potentialN",
                    "voltageMN",
                    "work",
                    "potentialEnergyM",
                    "potentialEnergyN",
                    "deltaPotentialEnergy"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeElectricPotential } from 'fastelectromagnetics';\nreturn computeElectricPotential({ charge: -2e-6, electricField: [1000, 0], pointM: [0, 0], pointN: [0.2, 0.1] });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ElectricPotentialWorkResult."
            },
            {
              "id": "fastelectromagnetics-simulateparticleinelectricfield",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "simulateParticleInElectricField",
              "title": "simulateParticleInElectricField (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "simulate",
                "targetObject": "ParticleInElectricField"
              },
              "summary": "Electron bay qua hai bản tụ.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "simulateParticleInElectricField(particle: ChargedParticle, options: { readonly electricField: Vector2D; readonly plateLength: number; readonly plateSeparation?: number | undefined; readonly steps?: number | undefined; }): ParticleElectricMotionResult",
                "parameters": [
                  {
                    "name": "particle",
                    "type": "ChargedParticle",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly electricField: Vector2D; readonly plateLength: number; readonly plateSeparation?: number | undefined; readonly steps?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ParticleElectricMotionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ParticleElectricMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"particle-electric-motion\""
                  },
                  {
                    "name": "acceleration",
                    "type": "Vector2D"
                  },
                  {
                    "name": "transitTime",
                    "type": "number"
                  },
                  {
                    "name": "exitPosition",
                    "type": "Vector2D"
                  },
                  {
                    "name": "exitVelocity",
                    "type": "Vector2D"
                  },
                  {
                    "name": "exitSpeed",
                    "type": "number"
                  },
                  {
                    "name": "deflectionAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "hitPlate",
                    "type": "boolean"
                  },
                  {
                    "name": "trajectory",
                    "type": "readonly Vector2D[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "acceleration",
                    "transitTime",
                    "exitPosition",
                    "exitVelocity",
                    "exitSpeed",
                    "deflectionAngleRad",
                    "hitPlate",
                    "trajectory"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createChargedParticle, simulateParticleInElectricField } from 'fastelectromagnetics';\nconst electron = createChargedParticle('e', { mass: 9.11e-31, charge: -1.6e-19, velocity: [2e7, 0, 0] });\nreturn simulateParticleInElectricField(electron, { electricField: [0, -5000], plateLength: 0.05, plateSeparation: 0.02, steps: 10 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ParticleElectricMotionResult."
            },
            {
              "id": "fastelectromagnetics-computeparallelplatecapacitor",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "computeParallelPlateCapacitor",
              "title": "computeParallelPlateCapacitor (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "ParallelPlateCapacitor"
              },
              "summary": "Điện dung tụ phẳng điện môi mica.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeParallelPlateCapacitor(options: { readonly area: number; readonly distance: number; readonly permittivity?: number | undefined; readonly voltage?: number | undefined; readonly charge?: number | undefined; }): ParallelPlateCapacitorResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly area: number; readonly distance: number; readonly permittivity?: number | undefined; readonly voltage?: number | undefined; readonly charge?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ParallelPlateCapacitorResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ParallelPlateCapacitorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"parallel-plate-capacitor\""
                  },
                  {
                    "name": "capacitance",
                    "type": "number"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "voltage",
                    "type": "number"
                  },
                  {
                    "name": "electricField",
                    "type": "number"
                  },
                  {
                    "name": "energy",
                    "type": "number"
                  },
                  {
                    "name": "energyDensity",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "capacitance",
                    "charge",
                    "voltage",
                    "electricField",
                    "energy",
                    "energyDensity"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeParallelPlateCapacitor } from 'fastelectromagnetics';\nreturn computeParallelPlateCapacitor({ area: 0.02, distance: 0.001, permittivity: 6, voltage: 100 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ParallelPlateCapacitorResult."
            },
            {
              "id": "fastelectromagnetics-combinecapacitors",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "combineCapacitors",
              "title": "combineCapacitors (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "combineCapacitors"
              },
              "summary": "C1 nối tiếp với cụm C2 song song C3.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "combineCapacitors(network: CapacitorNetworkNode, appliedVoltage?: number): CapacitorCombinationResult",
                "parameters": [
                  {
                    "name": "network",
                    "type": "CapacitorNetworkNode",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "appliedVoltage",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "CapacitorCombinationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CapacitorCombinationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"capacitor-combination\""
                  },
                  {
                    "name": "equivalentCapacitance",
                    "type": "number"
                  },
                  {
                    "name": "appliedVoltage",
                    "type": "number"
                  },
                  {
                    "name": "totalCharge",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergy",
                    "type": "number"
                  },
                  {
                    "name": "branchStates",
                    "type": "readonly { readonly id: string; readonly capacitance: number; readonly voltage: number; readonly charge: number; readonly energy: number; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "equivalentCapacitance",
                    "appliedVoltage",
                    "totalCharge",
                    "totalEnergy",
                    "branchStates"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCapacitor, combineCapacitors } from 'fastelectromagnetics';\nconst c = (id, f) => createCapacitor(id, { capacitance: f });\nreturn combineCapacitors({ topology: 'series', children: [c('C1', 6e-6), { topology: 'parallel', children: [c('C2', 2e-6), c('C3', 1e-6)] }] }, 18);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CapacitorCombinationResult."
            },
            {
              "id": "fastelectromagnetics-solvecapacitorredistribution",
              "groupId": "fastelectromagnetics-em-electrostatics",
              "name": "solveCapacitorRedistribution",
              "title": "solveCapacitorRedistribution (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "CapacitorRedistribution"
              },
              "summary": "Nối hai tụ đã tích điện, ngược cực.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveCapacitorRedistribution(c1: Capacitor, c2: Capacitor, polarity?: 'same' | 'opposite'): CapacitorRedistributionResult",
                "parameters": [
                  {
                    "name": "c1",
                    "type": "Capacitor",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "c2",
                    "type": "Capacitor",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "polarity",
                    "type": "'same' | 'opposite'",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "CapacitorRedistributionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CapacitorRedistributionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"capacitor-redistribution\""
                  },
                  {
                    "name": "polarity",
                    "type": "\"same\" | \"opposite\""
                  },
                  {
                    "name": "finalVoltage",
                    "type": "number"
                  },
                  {
                    "name": "finalCharge1",
                    "type": "number"
                  },
                  {
                    "name": "finalCharge2",
                    "type": "number"
                  },
                  {
                    "name": "initialEnergy",
                    "type": "number"
                  },
                  {
                    "name": "finalEnergy",
                    "type": "number"
                  },
                  {
                    "name": "energyLoss",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "polarity",
                    "finalVoltage",
                    "finalCharge1",
                    "finalCharge2",
                    "initialEnergy",
                    "finalEnergy",
                    "energyLoss"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCapacitor, solveCapacitorRedistribution } from 'fastelectromagnetics';\nconst first = createCapacitor('C1', { capacitance: 3e-6, voltage: 100 });\nconst second = createCapacitor('C2', { capacitance: 2e-6, voltage: 50 });\nreturn solveCapacitorRedistribution(first, second, 'opposite');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CapacitorRedistributionResult."
            }
          ]
        },
        {
          "id": "fastelectromagnetics-em-dc",
          "name": "Mạch điện Một chiều (DC)",
          "description": "Định luật Ohm, ghép điện trở, nguồn điện và công suất mạch DC.",
          "items": [
            {
              "id": "fastelectromagnetics-createresistor",
              "groupId": "fastelectromagnetics-em-dc",
              "name": "createResistor",
              "title": "createResistor (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "Resistor"
              },
              "summary": "Điện trở 47 Ω chịu tối đa 0,5 W.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createResistor(id: Identifier, resistance: number, options?: { readonly maxPower?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): Resistor",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "resistance",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly maxPower?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Resistor"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "Resistor",
                "fields": [
                  {
                    "name": "resistance",
                    "type": "number"
                  },
                  {
                    "name": "maxPower",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"resistor\""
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
                    "resistance",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createResistor } from 'fastelectromagnetics';\nreturn createResistor('R', 47, { maxPower: 0.5 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Resistor."
            },
            {
              "id": "fastelectromagnetics-createvoltagesource",
              "groupId": "fastelectromagnetics-em-dc",
              "name": "createVoltageSource",
              "title": "createVoltageSource (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "VoltageSource"
              },
              "summary": "Pin 1,5 V có điện trở trong 0,2 Ω.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createVoltageSource(id: Identifier, emf: number, internalResistance: number, options?: { readonly isReceiver?: boolean | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): VoltageSource",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "emf",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "internalResistance",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly isReceiver?: boolean | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "VoltageSource"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "VoltageSource",
                "fields": [
                  {
                    "name": "emf",
                    "type": "number"
                  },
                  {
                    "name": "internalResistance",
                    "type": "number"
                  },
                  {
                    "name": "isReceiver",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"voltage-source\""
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
                    "emf",
                    "internalResistance",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createVoltageSource } from 'fastelectromagnetics';\nreturn createVoltageSource('AA', 1.5, 0.2);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả VoltageSource."
            },
            {
              "id": "fastelectromagnetics-solveohmslawclosedcircuit",
              "groupId": "fastelectromagnetics-em-dc",
              "name": "solveOhmsLawClosedCircuit",
              "title": "solveOhmsLawClosedCircuit (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "OhmsLawClosedCircuit"
              },
              "summary": "Hiệu suất nguồn khi mạch ngoài 5 Ω.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveOhmsLawClosedCircuit(source: VoltageSource, externalResistance: number, options?: { readonly durationSeconds?: number | undefined; }): ClosedCircuitResult",
                "parameters": [
                  {
                    "name": "source",
                    "type": "VoltageSource",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "externalResistance",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly durationSeconds?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ClosedCircuitResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ClosedCircuitResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"closed-circuit-ohms-law\""
                  },
                  {
                    "name": "current",
                    "type": "number"
                  },
                  {
                    "name": "terminalVoltage",
                    "type": "number"
                  },
                  {
                    "name": "internalVoltageDrop",
                    "type": "number"
                  },
                  {
                    "name": "sourcePower",
                    "type": "number"
                  },
                  {
                    "name": "externalPower",
                    "type": "number"
                  },
                  {
                    "name": "internalLossPower",
                    "type": "number"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  },
                  {
                    "name": "maxExternalPower",
                    "type": "number"
                  },
                  {
                    "name": "resistanceForMaxPower",
                    "type": "number"
                  },
                  {
                    "name": "jouleHeat",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "current",
                    "terminalVoltage",
                    "internalVoltageDrop",
                    "sourcePower",
                    "externalPower",
                    "internalLossPower",
                    "efficiency",
                    "maxExternalPower",
                    "resistanceForMaxPower",
                    "jouleHeat"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createVoltageSource, solveOhmsLawClosedCircuit } from 'fastelectromagnetics';\nreturn solveOhmsLawClosedCircuit(createVoltageSource('E', 9, 1), 5, { durationSeconds: 60 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ClosedCircuitResult."
            },
            {
              "id": "fastelectromagnetics-solvedcnetwork",
              "groupId": "fastelectromagnetics-em-dc",
              "name": "solveDcNetwork",
              "title": "solveDcNetwork (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "DcNetwork"
              },
              "summary": "Điện thế nút của mạch hai vòng.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveDcNetwork(branches: readonly DcNetworkBranchInput[], referenceNode?: string): DcNetworkResult",
                "parameters": [
                  {
                    "name": "branches",
                    "type": "readonly DcNetworkBranchInput[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "referenceNode",
                    "type": "string",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "DcNetworkResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DcNetworkResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"dc-network-solution\""
                  },
                  {
                    "name": "referenceNode",
                    "type": "string"
                  },
                  {
                    "name": "nodeVoltages",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "branchResults",
                    "type": "readonly { readonly id: string; readonly fromNode: string; readonly toNode: string; readonly current: number; readonly voltageDrop: number; readonly power: number; }[]"
                  },
                  {
                    "name": "totalPowerDelivered",
                    "type": "number"
                  },
                  {
                    "name": "totalPowerDissipated",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "referenceNode",
                    "nodeVoltages",
                    "branchResults",
                    "totalPowerDelivered",
                    "totalPowerDissipated"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveDcNetwork } from 'fastelectromagnetics';\nreturn solveDcNetwork([\n  { id: 'b1', fromNode: 'GND', toNode: 'A', resistance: 2, emf: 12 },\n  { id: 'b2', fromNode: 'GND', toNode: 'A', resistance: 4, emf: 6 },\n  { id: 'b3', fromNode: 'A', toNode: 'GND', resistance: 8 },\n], 'GND');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DcNetworkResult."
            },
            {
              "id": "fastelectromagnetics-solvecircuitbranch",
              "groupId": "fastelectromagnetics-em-dc",
              "name": "solveCircuitBranch",
              "title": "solveCircuitBranch (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "CircuitBranch"
              },
              "summary": "Dòng trong đoạn mạch chứa nguồn.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveCircuitBranch(options: { readonly voltageAB: number; readonly resistances: readonly number[]; readonly sources?: readonly { readonly source: VoltageSource; readonly orientation: 'aiding' | 'opposing'; }[] | undefined; }): CircuitBranchResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly voltageAB: number; readonly resistances: readonly number[]; readonly sources?: readonly { readonly source: VoltageSource; readonly orientation: 'aiding' | 'opposing'; }[] | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "CircuitBranchResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CircuitBranchResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"circuit-branch-ohms-law\""
                  },
                  {
                    "name": "current",
                    "type": "number"
                  },
                  {
                    "name": "voltageAB",
                    "type": "number"
                  },
                  {
                    "name": "totalResistance",
                    "type": "number"
                  },
                  {
                    "name": "netEmf",
                    "type": "number"
                  },
                  {
                    "name": "netBackEmf",
                    "type": "number"
                  },
                  {
                    "name": "powerDissipated",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "current",
                    "voltageAB",
                    "totalResistance",
                    "netEmf",
                    "netBackEmf",
                    "powerDissipated"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createVoltageSource, solveCircuitBranch } from 'fastelectromagnetics';\nreturn solveCircuitBranch({ voltageAB: 6, resistances: [3, 5], sources: [{ source: createVoltageSource('E', 10, 2), orientation: 'aiding' }] });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CircuitBranchResult."
            },
            {
              "id": "fastelectromagnetics-combinesources",
              "groupId": "fastelectromagnetics-em-dc",
              "name": "combineSources",
              "title": "combineSources (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "combineSources"
              },
              "summary": "Bộ 4 pin ghép nối tiếp.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "combineSources(sources: readonly VoltageSource[], topology: 'series' | 'parallel' | 'mixed', options?: { readonly parallelBranches?: number | undefined; readonly seriesPerBranch?: number | undefined; }): SourceCombinationResult",
                "parameters": [
                  {
                    "name": "sources",
                    "type": "readonly VoltageSource[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "topology",
                    "type": "'series' | 'parallel' | 'mixed'",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly parallelBranches?: number | undefined; readonly seriesPerBranch?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "SourceCombinationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SourceCombinationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"source-combination\""
                  },
                  {
                    "name": "topology",
                    "type": "\"series\" | \"parallel\" | \"mixed\""
                  },
                  {
                    "name": "equivalentEmf",
                    "type": "number"
                  },
                  {
                    "name": "equivalentInternalResistance",
                    "type": "number"
                  },
                  {
                    "name": "count",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "topology",
                    "equivalentEmf",
                    "equivalentInternalResistance",
                    "count"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createVoltageSource, combineSources } from 'fastelectromagnetics';\nconst cells = [1, 2, 3, 4].map((k) => createVoltageSource('pin' + k, 1.5, 0.3));\nreturn combineSources(cells, 'series');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SourceCombinationResult."
            },
            {
              "id": "fastelectromagnetics-iswheatstonebalanced",
              "groupId": "fastelectromagnetics-em-dc",
              "name": "isWheatstoneBalanced",
              "title": "isWheatstoneBalanced (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "check",
                "targetObject": "WheatstoneBalanced"
              },
              "summary": "Cầu Wheatstone có cân bằng không.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isWheatstoneBalanced(r1: number, r2: number, r3: number, r4: number, tolerance?: number): boolean",
                "parameters": [
                  {
                    "name": "r1",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "r2",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "r3",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "r4",
                    "type": "number",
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
              "exampleCode": "import { isWheatstoneBalanced } from 'fastelectromagnetics';\nreturn isWheatstoneBalanced(10, 20, 15, 30);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastelectromagnetics-computefaradayelectrolysis",
              "groupId": "fastelectromagnetics-em-dc",
              "name": "computeFaradayElectrolysis",
              "title": "computeFaradayElectrolysis (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "FaradayElectrolysis"
              },
              "summary": "Khối lượng đồng bám ở catôt.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeFaradayElectrolysis(options: { readonly atomicMass: number; readonly valence: number; readonly current: number; readonly durationSeconds: number; }): ElectrolysisResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly atomicMass: number; readonly valence: number; readonly current: number; readonly durationSeconds: number; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ElectrolysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ElectrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"faraday-electrolysis\""
                  },
                  {
                    "name": "massGrams",
                    "type": "number"
                  },
                  {
                    "name": "massKg",
                    "type": "number"
                  },
                  {
                    "name": "totalCharge",
                    "type": "number"
                  },
                  {
                    "name": "molesDeposited",
                    "type": "number"
                  },
                  {
                    "name": "electrochemicalEquivalent",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "massGrams",
                    "massKg",
                    "totalCharge",
                    "molesDeposited",
                    "electrochemicalEquivalent"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeFaradayElectrolysis } from 'fastelectromagnetics';\nreturn computeFaradayElectrolysis({ atomicMass: 63.5, valence: 2, current: 5, durationSeconds: 965 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ElectrolysisResult."
            }
          ]
        },
        {
          "id": "fastelectromagnetics-em-magnetism",
          "name": "Từ trường & Lực Lorentz",
          "description": "Cảm ứng từ, lực từ, lực Lorentz và cảm ứng điện từ.",
          "items": [
            {
              "id": "fastelectromagnetics-createcurrentwire",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "createCurrentWire",
              "title": "createCurrentWire (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "CurrentWire"
              },
              "summary": "Ống dây 500 vòng mang dòng 2 A.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createCurrentWire(id: Identifier, options: { readonly geometry: WireGeometry; readonly current: number; readonly position?: Vector2D | undefined; readonly radius?: number | undefined; readonly turns?: number | undefined; readonly length?: number | undefined; readonly direction?: Vector3D | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): CurrentWire",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly geometry: WireGeometry; readonly current: number; readonly position?: Vector2D | undefined; readonly radius?: number | undefined; readonly turns?: number | undefined; readonly length?: number | undefined; readonly direction?: Vector3D | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "CurrentWire"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "CurrentWire",
                "fields": [
                  {
                    "name": "geometry",
                    "type": "WireGeometry"
                  },
                  {
                    "name": "current",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "Vector2D"
                  },
                  {
                    "name": "radius",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "turns",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "length",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "direction",
                    "type": "Vector3D | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"current-wire\""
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
                    "geometry",
                    "current",
                    "position",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCurrentWire } from 'fastelectromagnetics';\nreturn createCurrentWire('sol', { geometry: 'solenoid', current: 2, turns: 500, length: 0.4 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CurrentWire."
            },
            {
              "id": "fastelectromagnetics-createmagneticfield",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "createMagneticField",
              "title": "createMagneticField (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "MagneticField"
              },
              "summary": "Từ trường đều nghiêng trong mặt yz.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createMagneticField(id: Identifier, vector: Vector3D, options?: { readonly uniform?: boolean | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): MagneticField",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "vector",
                    "type": "Vector3D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly uniform?: boolean | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MagneticField"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "MagneticField",
                "fields": [
                  {
                    "name": "vector",
                    "type": "Vector3D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "uniform",
                    "type": "boolean"
                  },
                  {
                    "name": "kind",
                    "type": "\"magnetic-field\""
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
                    "vector",
                    "magnitude",
                    "uniform",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createMagneticField } from 'fastelectromagnetics';\nreturn createMagneticField('B', [0, 0.3, 0.4]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MagneticField."
            },
            {
              "id": "fastelectromagnetics-createcoilloop",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "createCoilLoop",
              "title": "createCoilLoop (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "CoilLoop"
              },
              "summary": "Khung dây 200 vòng diện tích 50 cm².",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createCoilLoop(id: Identifier, options: { readonly turns: number; readonly area: number; readonly angleRad?: number | undefined; readonly resistance?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): CoilLoop",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly turns: number; readonly area: number; readonly angleRad?: number | undefined; readonly resistance?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "CoilLoop"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "CoilLoop",
                "fields": [
                  {
                    "name": "turns",
                    "type": "number"
                  },
                  {
                    "name": "area",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "resistance",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"coil-loop\""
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
                    "turns",
                    "area",
                    "angleRad",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCoilLoop } from 'fastelectromagnetics';\nreturn createCoilLoop('coil', { turns: 200, area: 0.005, resistance: 4 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CoilLoop."
            },
            {
              "id": "fastelectromagnetics-computewiremagneticfield",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "computeWireMagneticField",
              "title": "computeWireMagneticField (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "WireMagneticField"
              },
              "summary": "Cảm ứng từ cách dây thẳng 5 cm.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeWireMagneticField(wire: CurrentWire, point?: Vector2D, options?: { readonly relativePermeability?: number | undefined; }): WireMagneticFieldResult",
                "parameters": [
                  {
                    "name": "wire",
                    "type": "CurrentWire",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "point",
                    "type": "Vector2D",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly relativePermeability?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "WireMagneticFieldResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "WireMagneticFieldResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"wire-magnetic-field\""
                  },
                  {
                    "name": "wireId",
                    "type": "string"
                  },
                  {
                    "name": "geometry",
                    "type": "WireGeometry"
                  },
                  {
                    "name": "point",
                    "type": "Vector2D"
                  },
                  {
                    "name": "vector",
                    "type": "Vector3D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "directionLabel",
                    "type": "\"out-of-page\" | \"into-page\" | \"in-plane\" | \"zero\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "wireId",
                    "geometry",
                    "point",
                    "vector",
                    "magnitude",
                    "directionLabel"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCurrentWire, computeWireMagneticField } from 'fastelectromagnetics';\nreturn computeWireMagneticField(createCurrentWire('w', { geometry: 'straight', current: 10 }), [0.05, 0]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả WireMagneticFieldResult."
            },
            {
              "id": "fastelectromagnetics-superposemagneticfields",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "superposeMagneticFields",
              "title": "superposeMagneticFields (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "superposeMagneticFields"
              },
              "summary": "Điểm giữa hai dây ngược chiều dòng điện.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "superposeMagneticFields(wires: readonly CurrentWire[], point: Vector2D, options?: { readonly relativePermeability?: number | undefined; }): MagneticSuperpositionResult",
                "parameters": [
                  {
                    "name": "wires",
                    "type": "readonly CurrentWire[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "point",
                    "type": "Vector2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly relativePermeability?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MagneticSuperpositionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MagneticSuperpositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"magnetic-superposition\""
                  },
                  {
                    "name": "point",
                    "type": "Vector2D"
                  },
                  {
                    "name": "vector",
                    "type": "Vector3D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "contributions",
                    "type": "readonly WireMagneticFieldResult[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "point",
                    "vector",
                    "magnitude",
                    "contributions"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCurrentWire, superposeMagneticFields } from 'fastelectromagnetics';\nconst left = createCurrentWire('I1', { geometry: 'straight', current: 6, position: [-0.04, 0] });\nconst right = createCurrentWire('I2', { geometry: 'straight', current: -6, position: [0.04, 0] });\nreturn superposeMagneticFields([left, right], [0, 0]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MagneticSuperpositionResult."
            },
            {
              "id": "fastelectromagnetics-computeampereforce",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "computeAmpereForce",
              "title": "computeAmpereForce (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "AmpereForce"
              },
              "summary": "Lực từ lên đoạn dây 20 cm.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeAmpereForce(options: { readonly current: number; readonly lengthVector: Vector3D; readonly magneticField: MagneticField | Vector3D; }): AmpereForceResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly current: number; readonly lengthVector: Vector3D; readonly magneticField: MagneticField | Vector3D; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "AmpereForceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AmpereForceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ampere-force\""
                  },
                  {
                    "name": "force",
                    "type": "Vector3D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "force",
                    "magnitude",
                    "angleRad"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeAmpereForce } from 'fastelectromagnetics';\nreturn computeAmpereForce({ current: 4, lengthVector: [0.2, 0, 0], magneticField: [0, 0, 0.5] });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AmpereForceResult."
            },
            {
              "id": "fastelectromagnetics-computeparallelwiresforce",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "computeParallelWiresForce",
              "title": "computeParallelWiresForce (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "ParallelWiresForce"
              },
              "summary": "Hai dây song song hút nhau.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeParallelWiresForce(options: { readonly current1: number; readonly current2: number; readonly distance: number; readonly length?: number | undefined; }): ParallelWiresForceResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly current1: number; readonly current2: number; readonly distance: number; readonly length?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ParallelWiresForceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ParallelWiresForceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"parallel-wires-force\""
                  },
                  {
                    "name": "forcePerMeter",
                    "type": "number"
                  },
                  {
                    "name": "totalForce",
                    "type": "number"
                  },
                  {
                    "name": "interaction",
                    "type": "\"attractive\" | \"repulsive\" | \"zero\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "forcePerMeter",
                    "totalForce",
                    "interaction"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeParallelWiresForce } from 'fastelectromagnetics';\nreturn computeParallelWiresForce({ current1: 5, current2: 8, distance: 0.1, length: 2 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ParallelWiresForceResult."
            },
            {
              "id": "fastelectromagnetics-computemagnetictorque",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "computeMagneticTorque",
              "title": "computeMagneticTorque (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "MagneticTorque"
              },
              "summary": "Mô-men lực lên khung dây trong động cơ.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeMagneticTorque(coil: CoilLoop, current: number, magneticFieldMagnitude: number): MagneticTorqueResult",
                "parameters": [
                  {
                    "name": "coil",
                    "type": "CoilLoop",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "current",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "magneticFieldMagnitude",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "MagneticTorqueResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MagneticTorqueResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"magnetic-torque\""
                  },
                  {
                    "name": "torque",
                    "type": "number"
                  },
                  {
                    "name": "magneticMoment",
                    "type": "number"
                  },
                  {
                    "name": "potentialEnergy",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "torque",
                    "magneticMoment",
                    "potentialEnergy"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCoilLoop, computeMagneticTorque } from 'fastelectromagnetics';\nreturn computeMagneticTorque(createCoilLoop('motor', { turns: 50, area: 0.01, angleRad: Math.PI / 2 }), 1.5, 0.4);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MagneticTorqueResult."
            },
            {
              "id": "fastelectromagnetics-computelorentzforce",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "computeLorentzForce",
              "title": "computeLorentzForce (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "LorentzForce"
              },
              "summary": "Bán kính quỹ đạo proton trong từ trường.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeLorentzForce(particle: ChargedParticle, magneticField: MagneticField, options?: { readonly sampleCount?: number | undefined; }): LorentzMotionResult",
                "parameters": [
                  {
                    "name": "particle",
                    "type": "ChargedParticle",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "magneticField",
                    "type": "MagneticField",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly sampleCount?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "LorentzMotionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LorentzMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lorentz-motion\""
                  },
                  {
                    "name": "force",
                    "type": "Vector3D"
                  },
                  {
                    "name": "forceMagnitude",
                    "type": "number"
                  },
                  {
                    "name": "vParallel",
                    "type": "number"
                  },
                  {
                    "name": "vPerpendicular",
                    "type": "number"
                  },
                  {
                    "name": "orbitRadius",
                    "type": "number | null"
                  },
                  {
                    "name": "cyclotronPeriod",
                    "type": "number | null"
                  },
                  {
                    "name": "cyclotronFrequency",
                    "type": "number | null"
                  },
                  {
                    "name": "helicalPitch",
                    "type": "number | null"
                  },
                  {
                    "name": "trajectoryType",
                    "type": "\"straight\" | \"circular\" | \"helical\""
                  },
                  {
                    "name": "samplePoints",
                    "type": "readonly Vector2D[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "force",
                    "forceMagnitude",
                    "vParallel",
                    "vPerpendicular",
                    "orbitRadius",
                    "cyclotronPeriod",
                    "cyclotronFrequency",
                    "helicalPitch",
                    "trajectoryType",
                    "samplePoints"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createChargedParticle, createMagneticField, computeLorentzForce } from 'fastelectromagnetics';\nconst proton = createChargedParticle('p', { mass: 1.67e-27, charge: 1.6e-19, velocity: [4e6, 0, 0] });\nreturn computeLorentzForce(proton, createMagneticField('B', [0, 0, 1.2]), { sampleCount: 16 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LorentzMotionResult."
            },
            {
              "id": "fastelectromagnetics-solvevelocityselector",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "solveVelocitySelector",
              "title": "solveVelocitySelector (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "VelocitySelector"
              },
              "summary": "Bộ lọc vận tốc và khối phổ kế.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveVelocitySelector(options: { readonly electricField: number; readonly magneticField: number; readonly particle?: ChargedParticle | undefined; readonly spectrometerMagneticField?: number | undefined; }): VelocitySelectorResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly electricField: number; readonly magneticField: number; readonly particle?: ChargedParticle | undefined; readonly spectrometerMagneticField?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "VelocitySelectorResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "VelocitySelectorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"velocity-selector\""
                  },
                  {
                    "name": "selectedVelocity",
                    "type": "number"
                  },
                  {
                    "name": "massSpectrometerRadius",
                    "type": "number | null"
                  },
                  {
                    "name": "chargeToMassRatio",
                    "type": "number | null"
                  },
                  {
                    "name": "netForce",
                    "type": "number"
                  },
                  {
                    "name": "isUndeflected",
                    "type": "boolean"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "selectedVelocity",
                    "massSpectrometerRadius",
                    "chargeToMassRatio",
                    "netForce",
                    "isUndeflected"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveVelocitySelector, createChargedParticle } from 'fastelectromagnetics';\nconst ion = createChargedParticle('ion', { mass: 3.3e-26, charge: 1.6e-19, velocity: [2e5, 0, 0] });\nreturn solveVelocitySelector({ electricField: 4e4, magneticField: 0.2, particle: ion, spectrometerMagneticField: 0.5 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả VelocitySelectorResult."
            },
            {
              "id": "fastelectromagnetics-computemagneticflux",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "computeMagneticFlux",
              "title": "computeMagneticFlux (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "MagneticFlux"
              },
              "summary": "Từ thông qua khung nghiêng 60°.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeMagneticFlux(coil: CoilLoop, magneticFieldMagnitude: number, angleOverrideRad?: number): MagneticFluxResult",
                "parameters": [
                  {
                    "name": "coil",
                    "type": "CoilLoop",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "magneticFieldMagnitude",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "angleOverrideRad",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MagneticFluxResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MagneticFluxResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"magnetic-flux\""
                  },
                  {
                    "name": "flux",
                    "type": "number"
                  },
                  {
                    "name": "fluxPerTurn",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "flux",
                    "fluxPerTurn",
                    "angleRad"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCoilLoop, computeMagneticFlux } from 'fastelectromagnetics';\nreturn computeMagneticFlux(createCoilLoop('frame', { turns: 1, area: 0.04 }), 0.25, Math.PI / 3);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MagneticFluxResult."
            },
            {
              "id": "fastelectromagnetics-computeinducedemf",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "computeInducedEmf",
              "title": "computeInducedEmf (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "InducedEmf"
              },
              "summary": "Suất điện động khi B giảm về 0.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeInducedEmf(coil: CoilLoop, options: { readonly initialB: number; readonly finalB: number; readonly deltaTime: number; readonly initialAngleRad?: number | undefined; readonly finalAngleRad?: number | undefined; }): InducedEmfResult",
                "parameters": [
                  {
                    "name": "coil",
                    "type": "CoilLoop",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly initialB: number; readonly finalB: number; readonly deltaTime: number; readonly initialAngleRad?: number | undefined; readonly finalAngleRad?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "InducedEmfResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "InducedEmfResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"induced-emf\""
                  },
                  {
                    "name": "initialFlux",
                    "type": "number"
                  },
                  {
                    "name": "finalFlux",
                    "type": "number"
                  },
                  {
                    "name": "deltaFlux",
                    "type": "number"
                  },
                  {
                    "name": "emf",
                    "type": "number"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "inducedCurrent",
                    "type": "number | null"
                  },
                  {
                    "name": "transferredCharge",
                    "type": "number | null"
                  },
                  {
                    "name": "lenzDirection",
                    "type": "\"opposes-increase\" | \"opposes-decrease\" | \"none\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "initialFlux",
                    "finalFlux",
                    "deltaFlux",
                    "emf",
                    "magnitude",
                    "inducedCurrent",
                    "transferredCharge",
                    "lenzDirection"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCoilLoop, computeInducedEmf } from 'fastelectromagnetics';\nconst coil = createCoilLoop('c', { turns: 100, area: 0.002, resistance: 5 });\nreturn computeInducedEmf(coil, { initialB: 0.6, finalB: 0, deltaTime: 0.02 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InducedEmfResult."
            },
            {
              "id": "fastelectromagnetics-solveslidingrodonrails",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "solveSlidingRodOnRails",
              "title": "solveSlidingRodOnRails (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "SlidingRodOnRails"
              },
              "summary": "Thanh trượt trên ray trong từ trường.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveSlidingRodOnRails(options: { readonly magneticField: number; readonly rodLength: number; readonly velocity: number; readonly resistance: number; readonly angleRad?: number | undefined; readonly mass?: number | undefined; readonly externalForce?: number | undefined; readonly frictionCoeff?: number | undefined; readonly slopeAngleRad?: number | undefined; readonly sourceEmf?: number | undefined; }): SlidingRodResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly magneticField: number; readonly rodLength: number; readonly velocity: number; readonly resistance: number; readonly angleRad?: number | undefined; readonly mass?: number | undefined; readonly externalForce?: number | undefined; readonly frictionCoeff?: number | undefined; readonly slopeAngleRad?: number | undefined; readonly sourceEmf?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "SlidingRodResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SlidingRodResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"sliding-rod-rails\""
                  },
                  {
                    "name": "inducedEmf",
                    "type": "number"
                  },
                  {
                    "name": "inducedCurrent",
                    "type": "number"
                  },
                  {
                    "name": "ampereBrakingForce",
                    "type": "number"
                  },
                  {
                    "name": "netAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "terminalVelocity",
                    "type": "number | null"
                  },
                  {
                    "name": "thermalPower",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "inducedEmf",
                    "inducedCurrent",
                    "ampereBrakingForce",
                    "netAcceleration",
                    "terminalVelocity",
                    "thermalPower"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveSlidingRodOnRails } from 'fastelectromagnetics';\nreturn solveSlidingRodOnRails({ magneticField: 0.5, rodLength: 0.4, velocity: 3, resistance: 2, mass: 0.1 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SlidingRodResult."
            },
            {
              "id": "fastelectromagnetics-computeselfinductance",
              "groupId": "fastelectromagnetics-em-magnetism",
              "name": "computeSelfInductance",
              "title": "computeSelfInductance (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "SelfInductance"
              },
              "summary": "Độ tự cảm của ống dây.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSelfInductance(options: { readonly inductance?: number | undefined; readonly turns?: number | undefined; readonly area?: number | undefined; readonly length?: number | undefined; readonly relativePermeability?: number | undefined; readonly current: number; readonly deltaCurrent?: number | undefined; readonly deltaTime?: number | undefined; }): SelfInductanceResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly inductance?: number | undefined; readonly turns?: number | undefined; readonly area?: number | undefined; readonly length?: number | undefined; readonly relativePermeability?: number | undefined; readonly current: number; readonly deltaCurrent?: number | undefined; readonly deltaTime?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "SelfInductanceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SelfInductanceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"self-inductance\""
                  },
                  {
                    "name": "inductance",
                    "type": "number"
                  },
                  {
                    "name": "selfInducedEmf",
                    "type": "number"
                  },
                  {
                    "name": "magneticEnergy",
                    "type": "number"
                  },
                  {
                    "name": "energyDensity",
                    "type": "number | null"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "inductance",
                    "selfInducedEmf",
                    "magneticEnergy",
                    "energyDensity"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeSelfInductance } from 'fastelectromagnetics';\nreturn computeSelfInductance({ turns: 1000, area: 0.001, length: 0.25, current: 2 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SelfInductanceResult."
            }
          ]
        },
        {
          "id": "fastelectromagnetics-em-ac",
          "name": "Dòng điện Xoay chiều & Sóng ĐT",
          "description": "Mạch RLC nối tiếp, cộng hưởng điện, máy biến áp và sóng điện từ.",
          "items": [
            {
              "id": "fastelectromagnetics-createrlccircuit",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "createRlcCircuit",
              "title": "createRlcCircuit (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "RlcCircuit"
              },
              "summary": "Mạch RLC nối tiếp 220 V – 50 Hz.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createRlcCircuit(id: Identifier, options: { readonly resistance: number; readonly inductance: number; readonly capacitance: number; readonly voltageRms: number; readonly frequency: number; readonly initialPhaseRad?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): RlcCircuit",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly resistance: number; readonly inductance: number; readonly capacitance: number; readonly voltageRms: number; readonly frequency: number; readonly initialPhaseRad?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "RlcCircuit"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "RlcCircuit",
                "fields": [
                  {
                    "name": "resistance",
                    "type": "number"
                  },
                  {
                    "name": "inductance",
                    "type": "number"
                  },
                  {
                    "name": "capacitance",
                    "type": "number"
                  },
                  {
                    "name": "voltageRms",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "initialPhaseRad",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"rlc-circuit\""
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
                    "resistance",
                    "inductance",
                    "capacitance",
                    "voltageRms",
                    "frequency",
                    "initialPhaseRad",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRlcCircuit } from 'fastelectromagnetics';\nreturn createRlcCircuit('main', { resistance: 100, inductance: 0.5, capacitance: 2e-5, voltageRms: 220, frequency: 50 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RlcCircuit."
            },
            {
              "id": "fastelectromagnetics-createtransformer",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "createTransformer",
              "title": "createTransformer (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "Transformer"
              },
              "summary": "Biến áp hạ 220 V xuống 12 V.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createTransformer(id: Identifier, options: { readonly primaryTurns: number; readonly secondaryTurns: number; readonly primaryVoltage: number; readonly efficiency?: number | undefined; readonly loadResistance?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): Transformer",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly primaryTurns: number; readonly secondaryTurns: number; readonly primaryVoltage: number; readonly efficiency?: number | undefined; readonly loadResistance?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Transformer"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Transformer",
                "fields": [
                  {
                    "name": "primaryTurns",
                    "type": "number"
                  },
                  {
                    "name": "secondaryTurns",
                    "type": "number"
                  },
                  {
                    "name": "primaryVoltage",
                    "type": "number"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  },
                  {
                    "name": "loadResistance",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"transformer\""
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
                    "primaryTurns",
                    "secondaryTurns",
                    "primaryVoltage",
                    "efficiency",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createTransformer } from 'fastelectromagnetics';\nreturn createTransformer('T', { primaryTurns: 1100, secondaryTurns: 60, primaryVoltage: 220, efficiency: 0.95 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Transformer."
            },
            {
              "id": "fastelectromagnetics-createacgenerator",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "createAcGenerator",
              "title": "createAcGenerator (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "AcGenerator"
              },
              "summary": "Máy phát ba pha 2 cặp cực.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createAcGenerator(id: Identifier, options: { readonly phases?: 1 | 3 | undefined; readonly polePairs: number; readonly speedRps: number; readonly coilTurns: number; readonly magneticField: number; readonly coilArea: number; readonly connection?: 'star' | 'delta' | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): AcGenerator",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly phases?: 1 | 3 | undefined; readonly polePairs: number; readonly speedRps: number; readonly coilTurns: number; readonly magneticField: number; readonly coilArea: number; readonly connection?: 'star' | 'delta' | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "AcGenerator"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "AcGenerator",
                "fields": [
                  {
                    "name": "phases",
                    "type": "3 | 1"
                  },
                  {
                    "name": "polePairs",
                    "type": "number"
                  },
                  {
                    "name": "speedRps",
                    "type": "number"
                  },
                  {
                    "name": "coilTurns",
                    "type": "number"
                  },
                  {
                    "name": "magneticField",
                    "type": "number"
                  },
                  {
                    "name": "coilArea",
                    "type": "number"
                  },
                  {
                    "name": "connection",
                    "type": "\"star\" | \"delta\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"ac-generator\""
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
                    "phases",
                    "polePairs",
                    "speedRps",
                    "coilTurns",
                    "magneticField",
                    "coilArea",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createAcGenerator } from 'fastelectromagnetics';\nreturn createAcGenerator('G', { phases: 3, polePairs: 2, speedRps: 25, coilTurns: 100, magneticField: 0.2, coilArea: 0.02, connection: 'star' });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AcGenerator."
            },
            {
              "id": "fastelectromagnetics-createlcoscillator",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "createLcOscillator",
              "title": "createLcOscillator (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "LcOscillator"
              },
              "summary": "Khung LC phát sóng.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createLcOscillator(id: Identifier, options: { readonly inductance: number; readonly capacitance: number; readonly maxCharge: number; readonly resistance?: number | undefined; readonly initialPhaseRad?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): LcOscillator",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly inductance: number; readonly capacitance: number; readonly maxCharge: number; readonly resistance?: number | undefined; readonly initialPhaseRad?: number | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "LcOscillator"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "LcOscillator",
                "fields": [
                  {
                    "name": "inductance",
                    "type": "number"
                  },
                  {
                    "name": "capacitance",
                    "type": "number"
                  },
                  {
                    "name": "maxCharge",
                    "type": "number"
                  },
                  {
                    "name": "resistance",
                    "type": "number"
                  },
                  {
                    "name": "initialPhaseRad",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"lc-oscillator\""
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
                    "inductance",
                    "capacitance",
                    "maxCharge",
                    "resistance",
                    "initialPhaseRad",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createLcOscillator } from 'fastelectromagnetics';\nreturn createLcOscillator('lc', { inductance: 2e-3, capacitance: 5e-9, maxCharge: 1e-8 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LcOscillator."
            },
            {
              "id": "fastelectromagnetics-createemwave",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "createEmWave",
              "title": "createEmWave (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "EmWave"
              },
              "summary": "Sóng vi ba 2,45 GHz.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createEmWave(id: Identifier, options: { readonly frequency: number; readonly electricAmplitude: number; readonly refractiveIndex?: number | undefined; readonly propagationAxis?: 'x' | 'y' | 'z' | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): EmWave",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly frequency: number; readonly electricAmplitude: number; readonly refractiveIndex?: number | undefined; readonly propagationAxis?: 'x' | 'y' | 'z' | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "EmWave"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "EmWave",
                "fields": [
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "electricAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "refractiveIndex",
                    "type": "number"
                  },
                  {
                    "name": "propagationAxis",
                    "type": "\"x\" | \"y\" | \"z\""
                  },
                  {
                    "name": "kind",
                    "type": "\"em-wave\""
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
                    "frequency",
                    "electricAmplitude",
                    "refractiveIndex",
                    "propagationAxis",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createEmWave } from 'fastelectromagnetics';\nreturn createEmWave('oven', { frequency: 2.45e9, electricAmplitude: 2000 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả EmWave."
            },
            {
              "id": "fastelectromagnetics-solverlcseries",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "solveRlcSeries",
              "title": "solveRlcSeries (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "RlcSeries"
              },
              "summary": "Tổng trở và độ lệch pha mạch RLC.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveRlcSeries(circuit: RlcCircuit, options?: { readonly samples?: number | undefined; readonly periods?: number | undefined; }): RlcSeriesResult",
                "parameters": [
                  {
                    "name": "circuit",
                    "type": "RlcCircuit",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly samples?: number | undefined; readonly periods?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "RlcSeriesResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RlcSeriesResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"rlc-series-ac\""
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "zL",
                    "type": "number"
                  },
                  {
                    "name": "zC",
                    "type": "number"
                  },
                  {
                    "name": "impedance",
                    "type": "number"
                  },
                  {
                    "name": "phaseAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "phaseAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "currentRms",
                    "type": "number"
                  },
                  {
                    "name": "currentPeak",
                    "type": "number"
                  },
                  {
                    "name": "voltagePeak",
                    "type": "number"
                  },
                  {
                    "name": "uR",
                    "type": "number"
                  },
                  {
                    "name": "uL",
                    "type": "number"
                  },
                  {
                    "name": "uC",
                    "type": "number"
                  },
                  {
                    "name": "activePower",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "omega",
                    "zL",
                    "zC",
                    "impedance",
                    "phaseAngleRad",
                    "phaseAngleDeg",
                    "currentRms",
                    "currentPeak",
                    "voltagePeak",
                    "uR",
                    "uL",
                    "uC",
                    "activePower",
                    "reactivePower",
                    "apparentPower",
                    "powerFactor",
                    "resonanceFrequency",
                    "qualityFactor",
                    "isResonant",
                    "regime",
                    "phasors",
                    "waveform"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRlcCircuit, solveRlcSeries } from 'fastelectromagnetics';\nconst circuit = createRlcCircuit('rlc', { resistance: 30, inductance: 0.2, capacitance: 1e-4, voltageRms: 110, frequency: 50 });\nreturn solveRlcSeries(circuit, { samples: 8, periods: 1 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RlcSeriesResult."
            },
            {
              "id": "fastelectromagnetics-isrlcresonant",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "isRlcResonant",
              "title": "isRlcResonant (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "check",
                "targetObject": "RlcResonant"
              },
              "summary": "Mạch có đang cộng hưởng ở 50 Hz không.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isRlcResonant(circuit: RlcCircuit, tolerance?: number): boolean",
                "parameters": [
                  {
                    "name": "circuit",
                    "type": "RlcCircuit",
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
              "exampleCode": "import { createRlcCircuit, isRlcResonant } from 'fastelectromagnetics';\nconst tuned = createRlcCircuit('t', { resistance: 10, inductance: 0.1013211836, capacitance: 1e-4, voltageRms: 12, frequency: 50 });\nreturn isRlcResonant(tuned, 1e-3);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastelectromagnetics-computeacgenerator",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "computeAcGenerator",
              "title": "computeAcGenerator (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "AcGenerator"
              },
              "summary": "Tần số và suất điện động hiệu dụng.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeAcGenerator(generator: AcGenerator): AcGeneratorResult",
                "parameters": [
                  {
                    "name": "generator",
                    "type": "AcGenerator",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "AcGeneratorResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AcGeneratorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ac-generator-output\""
                  },
                  {
                    "name": "phases",
                    "type": "3 | 1"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "angularFrequency",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "peakEmf",
                    "type": "number"
                  },
                  {
                    "name": "rmsEmf",
                    "type": "number"
                  },
                  {
                    "name": "lineVoltageRms",
                    "type": "number"
                  },
                  {
                    "name": "phaseVoltageRms",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "phases",
                    "frequency",
                    "angularFrequency",
                    "period",
                    "peakEmf",
                    "rmsEmf",
                    "lineVoltageRms",
                    "phaseVoltageRms"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createAcGenerator, computeAcGenerator } from 'fastelectromagnetics';\nreturn computeAcGenerator(createAcGenerator('hydro', { polePairs: 12, speedRps: 4.1667, coilTurns: 60, magneticField: 0.8, coilArea: 0.15 }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AcGeneratorResult."
            },
            {
              "id": "fastelectromagnetics-solvetransformer",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "solveTransformer",
              "title": "solveTransformer (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "Transformer"
              },
              "summary": "Dòng sơ cấp khi tải 6 Ω.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveTransformer(transformer: Transformer): TransformerResult",
                "parameters": [
                  {
                    "name": "transformer",
                    "type": "Transformer",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "TransformerResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TransformerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"transformer-analysis\""
                  },
                  {
                    "name": "turnsRatio",
                    "type": "number"
                  },
                  {
                    "name": "mode",
                    "type": "\"step-up\" | \"step-down\" | \"isolation\""
                  },
                  {
                    "name": "secondaryVoltage",
                    "type": "number"
                  },
                  {
                    "name": "secondaryCurrent",
                    "type": "number | null"
                  },
                  {
                    "name": "primaryCurrent",
                    "type": "number | null"
                  },
                  {
                    "name": "outputPower",
                    "type": "number | null"
                  },
                  {
                    "name": "inputPower",
                    "type": "number | null"
                  },
                  {
                    "name": "powerLoss",
                    "type": "number | null"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "turnsRatio",
                    "mode",
                    "secondaryVoltage",
                    "secondaryCurrent",
                    "primaryCurrent",
                    "outputPower",
                    "inputPower",
                    "powerLoss",
                    "efficiency"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createTransformer, solveTransformer } from 'fastelectromagnetics';\nreturn solveTransformer(createTransformer('charger', { primaryTurns: 2000, secondaryTurns: 110, primaryVoltage: 220, efficiency: 0.9, loadResistance: 6 }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TransformerResult."
            },
            {
              "id": "fastelectromagnetics-solvepowertransmission",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "solvePowerTransmission",
              "title": "solvePowerTransmission (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "PowerTransmission"
              },
              "summary": "Hao phí đường dây và cách giảm 100 lần.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solvePowerTransmission(options: { readonly transmittedPower: number; readonly lineVoltage: number; readonly lineResistance: number; readonly powerFactor?: number | undefined; readonly targetLossReductionFactor?: number | undefined; }): PowerTransmissionResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly transmittedPower: number; readonly lineVoltage: number; readonly lineResistance: number; readonly powerFactor?: number | undefined; readonly targetLossReductionFactor?: number | undefined; }",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PowerTransmissionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PowerTransmissionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"power-transmission\""
                  },
                  {
                    "name": "current",
                    "type": "number"
                  },
                  {
                    "name": "powerLoss",
                    "type": "number"
                  },
                  {
                    "name": "deliveredPower",
                    "type": "number"
                  },
                  {
                    "name": "voltageDrop",
                    "type": "number"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  },
                  {
                    "name": "requiredVoltageBoostForTargetLoss",
                    "type": "number | null"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "current",
                    "powerLoss",
                    "deliveredPower",
                    "voltageDrop",
                    "efficiency",
                    "requiredVoltageBoostForTargetLoss"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solvePowerTransmission } from 'fastelectromagnetics';\nreturn solvePowerTransmission({ transmittedPower: 1e6, lineVoltage: 10000, lineResistance: 8, powerFactor: 0.9, targetLossReductionFactor: 100 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PowerTransmissionResult."
            },
            {
              "id": "fastelectromagnetics-solvelcoscillator",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "solveLcOscillator",
              "title": "solveLcOscillator (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "LcOscillator"
              },
              "summary": "Dao động điện từ tắt dần.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveLcOscillator(oscillator: LcOscillator, options?: { readonly samples?: number | undefined; readonly periods?: number | undefined; }): LcOscillatorResult",
                "parameters": [
                  {
                    "name": "oscillator",
                    "type": "LcOscillator",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly samples?: number | undefined; readonly periods?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "LcOscillatorResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LcOscillatorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lc-oscillator-analysis\""
                  },
                  {
                    "name": "angularFrequency",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "maxCurrent",
                    "type": "number"
                  },
                  {
                    "name": "maxVoltage",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergy",
                    "type": "number"
                  },
                  {
                    "name": "dampingCoefficient",
                    "type": "number"
                  },
                  {
                    "name": "dampedAngularFrequency",
                    "type": "number | null"
                  },
                  {
                    "name": "regime",
                    "type": "\"ideal\" | \"underdamped\" | \"critically-damped\" | \"overdamped\""
                  },
                  {
                    "name": "sampleSeries",
                    "type": "readonly { readonly t: number; readonly q: number; readonly i: number; readonly electricEnergy: number; readonly magneticEnergy: number; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "angularFrequency",
                    "period",
                    "frequency",
                    "maxCurrent",
                    "maxVoltage",
                    "totalEnergy",
                    "dampingCoefficient",
                    "dampedAngularFrequency",
                    "regime",
                    "sampleSeries"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createLcOscillator, solveLcOscillator } from 'fastelectromagnetics';\nconst damped = createLcOscillator('d', { inductance: 0.01, capacitance: 1e-6, maxCharge: 2e-6, resistance: 20 });\nreturn solveLcOscillator(damped, { samples: 8, periods: 1 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LcOscillatorResult."
            },
            {
              "id": "fastelectromagnetics-classifyemspectrum",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "classifyEmSpectrum",
              "title": "classifyEmSpectrum (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "classifyEmSpectrum"
              },
              "summary": "Phân loại ba tần số trên thang sóng điện từ.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "classifyEmSpectrum(frequencyHz: number): EmSpectrumBand",
                "parameters": [
                  {
                    "name": "frequencyHz",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "EmSpectrumBand"
              },
              "outputContract": {
                "kind": "string",
                "typeName": "EmSpectrumBand",
                "fields": [],
                "runtime": {
                  "types": [
                    "string"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { classifyEmSpectrum } from 'fastelectromagnetics';\nreturn { fm: classifyEmSpectrum(1e8), greenLight: classifyEmSpectrum(5.6e14), medical: classifyEmSpectrum(3e18) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả EmSpectrumBand."
            },
            {
              "id": "fastelectromagnetics-analyzeemwave",
              "groupId": "fastelectromagnetics-em-ac",
              "name": "analyzeEmWave",
              "title": "analyzeEmWave (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "analyze",
                "targetObject": "EmWave"
              },
              "summary": "Bước sóng, cường độ của sóng Wi-Fi.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeEmWave(wave: EmWave): EmWaveResult",
                "parameters": [
                  {
                    "name": "wave",
                    "type": "EmWave",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "EmWaveResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EmWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"em-wave-analysis\""
                  },
                  {
                    "name": "speed",
                    "type": "number"
                  },
                  {
                    "name": "wavelength",
                    "type": "number"
                  },
                  {
                    "name": "wavenumber",
                    "type": "number"
                  },
                  {
                    "name": "angularFrequency",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "electricAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "magneticAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "averageIntensity",
                    "type": "number"
                  },
                  {
                    "name": "radiationPressureAbsorbed",
                    "type": "number"
                  },
                  {
                    "name": "band",
                    "type": "EmSpectrumBand"
                  },
                  {
                    "name": "photonEnergyEv",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "speed",
                    "wavelength",
                    "wavenumber",
                    "angularFrequency",
                    "period",
                    "electricAmplitude",
                    "magneticAmplitude",
                    "averageIntensity",
                    "radiationPressureAbsorbed",
                    "band",
                    "photonEnergyEv"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createEmWave, analyzeEmWave } from 'fastelectromagnetics';\nreturn analyzeEmWave(createEmWave('wifi', { frequency: 5e9, electricAmplitude: 3 }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả EmWaveResult."
            }
          ]
        },
        {
          "id": "fastelectromagnetics-compute-units",
          "name": "Quy đổi Đơn vị & Thang đo",
          "description": "Chuyển đổi đơn vị đo lường vật lý, hóa học và thang nhiệt độ.",
          "items": [
            {
              "id": "fastelectromagnetics-convertunit",
              "groupId": "fastelectromagnetics-compute-units",
              "name": "convertUnit",
              "title": "convertUnit (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "convert",
                "targetObject": "Unit"
              },
              "summary": "Đổi 470 µF sang fara.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "convertUnit(value: number, from: PhysicalUnit, to: PhysicalUnit): UnitConversionResult",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "from",
                    "type": "PhysicalUnit",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "to",
                    "type": "PhysicalUnit",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "UnitConversionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "UnitConversionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"unit-conversion\""
                  },
                  {
                    "name": "input",
                    "type": "number"
                  },
                  {
                    "name": "from",
                    "type": "PhysicalUnit"
                  },
                  {
                    "name": "to",
                    "type": "PhysicalUnit"
                  },
                  {
                    "name": "value",
                    "type": "number"
                  },
                  {
                    "name": "quantity",
                    "type": "string"
                  },
                  {
                    "name": "display",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "input",
                    "from",
                    "to",
                    "value",
                    "quantity",
                    "display"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { convertUnit } from 'fastelectromagnetics';\nreturn convertUnit(470, 'uF', 'F');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả UnitConversionResult."
            }
          ]
        }
      ]
    },
    {
      "id": "fastelectromagnetics-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "fastelectromagnetics-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": [
            {
              "id": "fastelectromagnetics-axeslayer",
              "groupId": "fastelectromagnetics-graphics-scenes",
              "name": "axesLayer",
              "title": "axesLayer (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Lớp trục u–t.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "axesLayer(viewport: Viewport, themeOrId?: ThemeId | ThemeSpec, options?: { readonly grid?: boolean | undefined; readonly showAxes?: boolean | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; }): SceneLayer",
                "parameters": [
                  {
                    "name": "viewport",
                    "type": "Viewport",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "themeOrId",
                    "type": "ThemeId | ThemeSpec",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly grid?: boolean | undefined; readonly showAxes?: boolean | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; }",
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
                    "name": "primitives",
                    "type": "readonly ScenePrimitive[]"
                  },
                  {
                    "name": "labels",
                    "type": "readonly LatexLabel[] | undefined",
                    "optional": true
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
              "exampleCode": "import { axesLayer, fitViewport, buildScene } from 'fastelectromagnetics/ir';\nimport { renderSvg } from 'fastelectromagnetics/svg';\nconst bounds = { x: [0, 40], y: [-320, 320] };\nconst axes = axesLayer(fitViewport(bounds, { width: 480, height: 280 }), 'ams-classic', { xLabel: 't (ms)', yLabel: 'u (V)' });\nreturn renderSvg(buildScene([axes], { width: 480, height: 280 }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastelectromagnetics-legendlayer",
              "groupId": "fastelectromagnetics-graphics-scenes",
              "name": "legendLayer",
              "title": "legendLayer (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Chú giải điện áp và dòng điện.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "legendLayer(entries: readonly { readonly label: string; readonly color: string; readonly latex?: string | undefined; }[], viewport: Viewport, themeOrId?: ThemeId | ThemeSpec): SceneLayer",
                "parameters": [
                  {
                    "name": "entries",
                    "type": "readonly { readonly label: string; readonly color: string; readonly latex?: string | undefined; }[]",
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
                    "type": "ThemeId | ThemeSpec",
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
                    "name": "primitives",
                    "type": "readonly ScenePrimitive[]"
                  },
                  {
                    "name": "labels",
                    "type": "readonly LatexLabel[] | undefined",
                    "optional": true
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
              "exampleCode": "import { legendLayer, fitViewport, buildScene } from 'fastelectromagnetics/ir';\nimport { renderSvg } from 'fastelectromagnetics/svg';\nconst viewport = fitViewport({ x: [0, 10], y: [0, 5] });\nconst legend = legendLayer([{ label: 'u(t)', color: '#1d4ed8' }, { label: 'i(t)', color: '#b91c1c' }], viewport);\nreturn renderSvg(buildScene([legend]));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastelectromagnetics-createscenebuilder",
              "groupId": "fastelectromagnetics-graphics-scenes",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Tự dựng hình thanh ray và thanh trượt.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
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
                    "type": "(bounds: Bounds, padding?: Partial<Padding> | undefined) => SceneBuilder"
                  },
                  {
                    "name": "addLayer",
                    "type": "(layer: SceneLayer) => SceneBuilder"
                  },
                  {
                    "name": "addLine",
                    "type": "(primitive: Omit<LinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArrow",
                    "type": "(primitive: Omit<ArrowPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(primitive: Omit<PolylinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolygon",
                    "type": "(primitive: Omit<PolygonPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(primitive: Omit<CirclePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArc",
                    "type": "(primitive: Omit<ArcPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(primitive: Omit<RectPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(primitive: Omit<TextPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addSymbol",
                    "type": "(primitive: Omit<SymbolPrimitive, \"kind\">) => SceneBuilder"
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
              "exampleCode": "import { createSceneBuilder } from 'fastelectromagnetics/ir';\nimport { renderSvg } from 'fastelectromagnetics/svg';\nconst scene = createSceneBuilder({ width: 460, height: 260 })\n  .setViewport({ x: [0, 10], y: [0, 6] })\n  .addLine({ id: 'railTop', from: [1, 5], to: [9, 5] })\n  .addLine({ id: 'railBottom', from: [1, 1], to: [9, 1] })\n  .addLine({ id: 'rod', from: [6, 1], to: [6, 5] })\n  .addArrow({ id: 'v', from: [6, 3], to: [8, 3] })\n  .addText({ id: 'label', at: [6.2, 3.5], text: 'v' })\n  .build();\nreturn renderSvg(scene);",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastelectromagnetics-buildscene",
              "groupId": "fastelectromagnetics-graphics-scenes",
              "name": "buildScene",
              "title": "Dựng SceneIR và render SVG điện từ học",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Tạo SceneIR chuẩn hóa và xuất chuỗi SVG an toàn qua renderSvg.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildScene(layers: readonly SceneLayer[], options?: SceneBuilderOptions): SceneIR",
                "parameters": [
                  {
                    "name": "layers",
                    "type": "readonly SceneLayer[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "SceneBuilderOptions",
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
                    "type": "\"fastelectromagnetics\""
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
              "exampleCode": "import { buildScene, fitViewport, axesLayer } from 'fastelectromagnetics/ir';\nimport { renderSvg } from 'fastelectromagnetics/svg';\nconst viewport = fitViewport({ x: [0, 10], y: [0, 6] }, { width: 480, height: 300 });\nconst axes = axesLayer(viewport, 'sgk-vietnam');\nreturn renderSvg(buildScene([axes], { width: 480, height: 300 }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastelectromagnetics-buildelectricfieldscene",
              "groupId": "fastelectromagnetics-graphics-scenes",
              "name": "buildElectricFieldScene",
              "title": "buildElectricFieldScene (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "ElectricFieldScene"
              },
              "summary": "Điện trường của hai điện tích cùng dấu.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildElectricFieldScene(charges: readonly PointCharge[], options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly bounds?: Bounds | undefined; readonly gridDensity?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "charges",
                    "type": "readonly PointCharge[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly bounds?: Bounds | undefined; readonly gridDensity?: number | undefined; }",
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
                    "type": "\"fastelectromagnetics\""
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
              "exampleCode": "import { createPointCharge } from 'fastelectromagnetics';\nimport { buildElectricFieldScene } from 'fastelectromagnetics/ir';\nconst q1 = createPointCharge('q1', 3e-9, [-1.5, 0]);\nconst q2 = createPointCharge('q2', 3e-9, [1.5, 0]);\nreturn buildElectricFieldScene([q1, q2], { bounds: { x: [-4, 4], y: [-3, 3] }, gridDensity: 11 });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
            },
            {
              "id": "fastelectromagnetics-buildlorentzorbitscene",
              "groupId": "fastelectromagnetics-graphics-scenes",
              "name": "buildLorentzOrbitScene",
              "title": "buildLorentzOrbitScene (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "LorentzOrbitScene"
              },
              "summary": "Quỹ đạo xoắn ốc của electron.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildLorentzOrbitScene(particle: ChargedParticle, magneticField: MagneticField, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "particle",
                    "type": "ChargedParticle",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "magneticField",
                    "type": "MagneticField",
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
                    "type": "\"fastelectromagnetics\""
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
              "exampleCode": "import { createChargedParticle, createMagneticField } from 'fastelectromagnetics';\nimport { buildLorentzOrbitScene } from 'fastelectromagnetics/ir';\nconst electron = createChargedParticle('e', { mass: 9.11e-31, charge: -1.6e-19, velocity: [3e6, 0, 1e6] });\nreturn buildLorentzOrbitScene(electron, createMagneticField('B', [0, 0, 0.01]));",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
            },
            {
              "id": "fastelectromagnetics-buildrlcfresnelscene",
              "groupId": "fastelectromagnetics-graphics-scenes",
              "name": "buildRlcFresnelScene",
              "title": "buildRlcFresnelScene (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "RlcFresnelScene"
              },
              "summary": "Giản đồ vectơ quay khi mạch cộng hưởng.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildRlcFresnelScene(rlc: RlcSeriesResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "rlc",
                    "type": "RlcSeriesResult",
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
                    "type": "\"fastelectromagnetics\""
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
              "exampleCode": "import { createRlcCircuit, solveRlcSeries } from 'fastelectromagnetics';\nimport { buildRlcFresnelScene } from 'fastelectromagnetics/ir';\nconst resonant = createRlcCircuit('res', { resistance: 50, inductance: 0.3183, capacitance: 3.183e-5, voltageRms: 220, frequency: 50 });\nreturn buildRlcFresnelScene(solveRlcSeries(resonant), { theme: 'exam-universal' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
            },
            {
              "id": "fastelectromagnetics-buildemwavescene",
              "groupId": "fastelectromagnetics-graphics-scenes",
              "name": "buildEmWaveScene",
              "title": "buildEmWaveScene (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "EmWaveScene"
              },
              "summary": "Sóng điện từ ánh sáng đỏ.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildEmWaveScene(wave: EmWaveResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "wave",
                    "type": "EmWaveResult",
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
                    "type": "\"fastelectromagnetics\""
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
              "exampleCode": "import { createEmWave, analyzeEmWave } from 'fastelectromagnetics';\nimport { buildEmWaveScene } from 'fastelectromagnetics/ir';\nconst red = createEmWave('red', { frequency: 4.5e14, electricAmplitude: 100 });\nreturn buildEmWaveScene(analyzeEmWave(red));",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
            },
            {
              "id": "fastelectromagnetics-buildcircuitschematicscene",
              "groupId": "fastelectromagnetics-graphics-scenes",
              "name": "buildCircuitSchematicScene",
              "title": "buildCircuitSchematicScene (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "CircuitSchematicScene"
              },
              "summary": "Sơ đồ máy biến áp.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildCircuitSchematicScene(topology: 'dc' | 'rlc' | 'lc' | 'transformer', labels?: Readonly<Record<string, string>>, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "topology",
                    "type": "'dc' | 'rlc' | 'lc' | 'transformer'",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "labels",
                    "type": "Readonly<Record<string, string>>",
                    "required": false,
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
                    "type": "\"fastelectromagnetics\""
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
              "exampleCode": "import { buildCircuitSchematicScene } from 'fastelectromagnetics/ir';\nreturn buildCircuitSchematicScene('transformer', { primary: 'N1 = 1000', secondary: 'N2 = 50' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
            },
            {
              "id": "fastelectromagnetics-buildwaveformplotscene",
              "groupId": "fastelectromagnetics-graphics-scenes",
              "name": "buildWaveformPlotScene",
              "title": "buildWaveformPlotScene (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "WaveformPlotScene"
              },
              "summary": "Đồ thị u, i lệch pha 90°.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildWaveformPlotScene(series: readonly { readonly id: Identifier; readonly label: string; readonly latex?: string | undefined; readonly points: readonly Vector2D[]; readonly color?: string | undefined; readonly dash?: readonly number[] | undefined; }[], options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; readonly title?: string | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "series",
                    "type": "readonly { readonly id: Identifier; readonly label: string; readonly latex?: string | undefined; readonly points: readonly Vector2D[]; readonly color?: string | undefined; readonly dash?: readonly number[] | undefined; }[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; readonly title?: string | undefined; }",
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
                    "type": "\"fastelectromagnetics\""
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
              "exampleCode": "import { buildWaveformPlotScene } from 'fastelectromagnetics/ir';\nconst sample = (phase, peak) => Array.from({ length: 41 }, (_, k) => [k, peak * Math.sin((2 * Math.PI * k) / 20 + phase)]);\nreturn buildWaveformPlotScene([{ id: 'u', label: 'u', points: sample(0, 10) }, { id: 'i', label: 'i', points: sample(-Math.PI / 2, 6), dash: [4, 3] }], { xLabel: 't (ms)', title: 'Mạch thuần cảm' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
            }
          ]
        },
        {
          "id": "fastelectromagnetics-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": [
            {
              "id": "fastelectromagnetics-rendercanvas",
              "groupId": "fastelectromagnetics-graphics-drivers",
              "name": "renderCanvas",
              "title": "renderCanvas (fastelectromagnetics/canvas)",
              "kind": "function",
              "subpath": "fastelectromagnetics/canvas",
              "exportSubpaths": [
                "fastelectromagnetics/canvas"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Vẽ quỹ đạo Lorentz lên Canvas 2D.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/canvas) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/canvas",
                  "purpose": "Subpath export fastelectromagnetics/canvas"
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
              "exampleCode": "import { createChargedParticle, createMagneticField } from 'fastelectromagnetics';\nimport { buildLorentzOrbitScene } from 'fastelectromagnetics/ir';\nimport { renderCanvas } from 'fastelectromagnetics/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst proton = createChargedParticle('p', { mass: 1.67e-27, charge: 1.6e-19, velocity: [2e6, 0, 0] });\nconst scene = buildLorentzOrbitScene(proton, createMagneticField('B', [0, 0, 0.5]));\nreturn { summary: renderCanvas(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
            },
            {
              "id": "fastelectromagnetics-canvasdriver",
              "groupId": "fastelectromagnetics-graphics-drivers",
              "name": "CanvasDriver",
              "title": "CanvasDriver (fastelectromagnetics/canvas)",
              "kind": "class",
              "subpath": "fastelectromagnetics/canvas",
              "exportSubpaths": [
                "fastelectromagnetics/canvas"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Driver Canvas vẽ giản đồ Fresnel.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/canvas) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/canvas",
                  "purpose": "Subpath export fastelectromagnetics/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "new CanvasDriver(options?: CanvasRenderOptions)",
                "parameters": [
                  {
                    "name": "options",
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
              "exampleCode": "import { createRlcCircuit, solveRlcSeries } from 'fastelectromagnetics';\nimport { buildRlcFresnelScene } from 'fastelectromagnetics/ir';\nimport { CanvasDriver } from 'fastelectromagnetics/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst circuit = createRlcCircuit('rlc', { resistance: 30, inductance: 0.2, capacitance: 1e-4, voltageRms: 110, frequency: 50 });\nconst scene = buildRlcFresnelScene(solveRlcSeries(circuit));\nconst driver = new CanvasDriver({ scale: 1.5 });\nreturn { summary: driver.render(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
            },
            {
              "id": "fastelectromagnetics-fitviewport",
              "groupId": "fastelectromagnetics-graphics-drivers",
              "name": "fitViewport",
              "title": "fitViewport (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Khớp mặt phẳng chứa hai điện tích.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport(bounds: Bounds, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly padding?: Partial<Padding> | undefined; }): Viewport",
                "parameters": [
                  {
                    "name": "bounds",
                    "type": "Bounds",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly padding?: Partial<Padding> | undefined; }",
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
                    "name": "bounds",
                    "type": "Bounds"
                  },
                  {
                    "name": "padding",
                    "type": "Padding"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "width",
                    "height",
                    "bounds",
                    "padding"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { fitViewport } from 'fastelectromagnetics/ir';\nreturn fitViewport({ x: [-4, 4], y: [-3, 3] }, { width: 480, height: 360 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Viewport."
            },
            {
              "id": "fastelectromagnetics-toviewportpoint",
              "groupId": "fastelectromagnetics-graphics-drivers",
              "name": "toViewportPoint",
              "title": "toViewportPoint (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Đổi vị trí điện tích sang pixel.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toViewportPoint(worldPoint: Vector2D, viewport: Viewport): Vector2D",
                "parameters": [
                  {
                    "name": "worldPoint",
                    "type": "Vector2D",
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
                "returnType": "Vector2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Vector2D",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastelectromagnetics/ir';\nconst viewport = fitViewport({ x: [-4, 4], y: [-3, 3] }, { width: 480, height: 360 });\nreturn { chargeA: toViewportPoint([-1, 0], viewport), chargeB: toViewportPoint([1, 0], viewport) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Vector2D."
            },
            {
              "id": "fastelectromagnetics-niceticks",
              "groupId": "fastelectromagnetics-graphics-drivers",
              "name": "niceTicks",
              "title": "niceTicks (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Chia vạch trục thời gian của dòng xoay chiều (ms).",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "niceTicks(min: number, max: number, targetCount?: number): readonly number[]",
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
                    "name": "targetCount",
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
              "exampleCode": "import { niceTicks } from 'fastelectromagnetics/ir';\nreturn { timeMs: niceTicks(0, 40, 5), voltage: niceTicks(-311, 311, 6) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly number[]."
            },
            {
              "id": "fastelectromagnetics-getscenelatexlabels",
              "groupId": "fastelectromagnetics-graphics-drivers",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Lấy nhãn LaTeX trên giản đồ Fresnel.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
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
              "exampleCode": "import { createRlcCircuit, solveRlcSeries } from 'fastelectromagnetics';\nimport { buildRlcFresnelScene, getSceneLatexLabels } from 'fastelectromagnetics/ir';\nconst circuit = createRlcCircuit('rlc', { resistance: 30, inductance: 0.2, capacitance: 1e-4, voltageRms: 110, frequency: 50 });\nreturn { latex: getSceneLatexLabels(buildRlcFresnelScene(solveRlcSeries(circuit))).map((l) => l.latex) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly LatexLabel[]."
            },
            {
              "id": "fastelectromagnetics-hittestscene",
              "groupId": "fastelectromagnetics-graphics-drivers",
              "name": "hitTestScene",
              "title": "hitTestScene (fastelectromagnetics/ir)",
              "kind": "function",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Chọn điện tích dưới con trỏ.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "hitTestScene(scene: SceneIR, screenPoint: Vector2D, tolerancePx?: number): HitTestResult",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "screenPoint",
                    "type": "Vector2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "tolerancePx",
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
                    "type": "string | null"
                  },
                  {
                    "name": "primitiveId",
                    "type": "string | null"
                  },
                  {
                    "name": "primitiveKind",
                    "type": "\"symbol\" | \"line\" | \"arrow\" | \"polyline\" | \"polygon\" | \"circle\" | \"arc\" | \"rect\" | \"text\" | null"
                  },
                  {
                    "name": "distancePx",
                    "type": "number | null"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "hit",
                    "layerId",
                    "primitiveId",
                    "primitiveKind",
                    "distancePx"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createSceneBuilder, hitTestScene, fitViewport, toViewportPoint } from 'fastelectromagnetics/ir';\nconst bounds = { x: [-5, 5], y: [-5, 5] };\nconst scene = createSceneBuilder({ width: 400, height: 400 })\n  .setViewport(bounds)\n  .addCircle({ id: 'q1', center: [2, -1], radius: 8, radiusInPixels: true })\n  .build();\nconst [top, right, bottom, left] = scene.viewport.padding;\nconst viewport = fitViewport(bounds, { width: 400, height: 400, padding: { top, right, bottom, left } });\nreturn hitTestScene(scene, toViewportPoint([2, -1], viewport), 10);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HitTestResult."
            },
            {
              "id": "fastelectromagnetics-rendersvg",
              "groupId": "fastelectromagnetics-graphics-drivers",
              "name": "renderSvg",
              "title": "renderSvg (fastelectromagnetics/svg)",
              "kind": "function",
              "subpath": "fastelectromagnetics/svg",
              "exportSubpaths": [
                "fastelectromagnetics/svg"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Xuất điện phổ của lưỡng cực thành SVG.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/svg) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/svg",
                  "purpose": "Subpath export fastelectromagnetics/svg"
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
              "exampleCode": "import { createPointCharge } from 'fastelectromagnetics';\nimport { buildElectricFieldScene } from 'fastelectromagnetics/ir';\nimport { renderSvg } from 'fastelectromagnetics/svg';\nconst plus = createPointCharge('plus', 2e-9, [-1, 0]);\nconst minus = createPointCharge('minus', -2e-9, [1, 0]);\nreturn renderSvg(buildElectricFieldScene([plus, minus], { gridDensity: 9 }), { title: 'Lưỡng cực điện' });",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastelectromagnetics-svgdriver",
              "groupId": "fastelectromagnetics-graphics-drivers",
              "name": "SvgDriver",
              "title": "SvgDriver (fastelectromagnetics/svg)",
              "kind": "class",
              "subpath": "fastelectromagnetics/svg",
              "exportSubpaths": [
                "fastelectromagnetics/svg"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Driver SVG cho sơ đồ mạch RLC.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/svg) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/svg",
                  "purpose": "Subpath export fastelectromagnetics/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "new SvgDriver(options?: SvgRenderOptions)",
                "parameters": [
                  {
                    "name": "options",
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
              "exampleCode": "import { buildCircuitSchematicScene } from 'fastelectromagnetics/ir';\nimport { SvgDriver } from 'fastelectromagnetics/svg';\nconst driver = new SvgDriver({ background: '#ffffff' });\nreturn driver.renderToString(buildCircuitSchematicScene('rlc', { r: '30 Ω', l: '0,2 H', c: '100 µF' }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            }
          ]
        },
        {
          "id": "fastelectromagnetics-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": [
            {
              "id": "fastelectromagnetics-encodejson",
              "groupId": "fastelectromagnetics-graphics-tables-io",
              "name": "encodeJson",
              "title": "encodeJson (fastelectromagnetics/serialization)",
              "kind": "function",
              "subpath": "fastelectromagnetics/serialization",
              "exportSubpaths": [
                "fastelectromagnetics/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Mã hóa nguồn điện thành JSON.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/serialization) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/serialization",
                  "purpose": "Subpath export fastelectromagnetics/serialization"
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
              "exampleCode": "import { createVoltageSource } from 'fastelectromagnetics';\nimport { encodeJson } from 'fastelectromagnetics/serialization';\nreturn { json: encodeJson(createVoltageSource('E', 12, 0.5)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            },
            {
              "id": "fastelectromagnetics-decodejsonenvelope",
              "groupId": "fastelectromagnetics-graphics-tables-io",
              "name": "decodeJsonEnvelope",
              "title": "decodeJsonEnvelope (fastelectromagnetics/serialization)",
              "kind": "function",
              "subpath": "fastelectromagnetics/serialization",
              "exportSubpaths": [
                "fastelectromagnetics/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "format",
                "targetObject": "JsonEnvelope"
              },
              "summary": "Đọc envelope phiên bản của một tụ điện đã lưu.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/serialization) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/serialization",
                  "purpose": "Subpath export fastelectromagnetics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "decodeJsonEnvelope(json: string): SerializedEnvelope<T>",
                "parameters": [
                  {
                    "name": "json",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "SerializedEnvelope<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SerializedEnvelope<T>",
                "fields": [
                  {
                    "name": "schemaVersion",
                    "type": "\"2.0\""
                  },
                  {
                    "name": "package",
                    "type": "\"fastelectromagnetics\""
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "schemaVersion",
                    "package",
                    "data"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCapacitor } from 'fastelectromagnetics';\nimport { encodeJson, decodeJsonEnvelope } from 'fastelectromagnetics/serialization';\nconst envelope = decodeJsonEnvelope(encodeJson(createCapacitor('C1', { capacitance: 4.7e-6, voltage: 9 })));\nreturn envelope;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SerializedEnvelope<T>."
            },
            {
              "id": "fastelectromagnetics-decodejson",
              "groupId": "fastelectromagnetics-graphics-tables-io",
              "name": "decodeJson",
              "title": "decodeJson (fastelectromagnetics/serialization)",
              "kind": "function",
              "subpath": "fastelectromagnetics/serialization",
              "exportSubpaths": [
                "fastelectromagnetics/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Khôi phục điện trở từ JSON.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/serialization) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/serialization",
                  "purpose": "Subpath export fastelectromagnetics/serialization"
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
              "exampleCode": "import { createResistor } from 'fastelectromagnetics';\nimport { encodeJson, decodeJson } from 'fastelectromagnetics/serialization';\nconst restored = decodeJson(encodeJson(createResistor('R1', 220)));\nreturn { kind: restored.kind, id: restored.id, resistance: restored.resistance };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<T>."
            },
            {
              "id": "fastelectromagnetics-totable",
              "groupId": "fastelectromagnetics-graphics-tables-io",
              "name": "toTable",
              "title": "toTable (fastelectromagnetics/serialization)",
              "kind": "function",
              "subpath": "fastelectromagnetics/serialization",
              "exportSubpaths": [
                "fastelectromagnetics/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "toTable"
              },
              "summary": "Bảng số liệu định luật Ohm.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/serialization) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/serialization",
                  "purpose": "Subpath export fastelectromagnetics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toTable(rows: readonly Record<string, string | number | boolean | null>[], options?: { readonly title?: string | undefined; readonly columns?: readonly TableColumn[] | undefined; }): TableData",
                "parameters": [
                  {
                    "name": "rows",
                    "type": "readonly Record<string, string | number | boolean | null>[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly title?: string | undefined; readonly columns?: readonly TableColumn[] | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "TableData"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "TableData",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"table\""
                  },
                  {
                    "name": "title",
                    "type": "string | undefined",
                    "optional": true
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
                    "columns",
                    "rows"
                  ]
                },
                "consumerHint": "Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown."
              },
              "exampleCode": "import { toTable } from 'fastelectromagnetics/serialization';\nreturn toTable([{ U: 2, I: 0.1 }, { U: 4, I: 0.2 }, { U: 6, I: 0.3 }], { title: 'U–I của điện trở 20 Ω' });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TableData."
            },
            {
              "id": "fastelectromagnetics-tocsv",
              "groupId": "fastelectromagnetics-graphics-tables-io",
              "name": "toCsv",
              "title": "toCsv (fastelectromagnetics/serialization)",
              "kind": "function",
              "subpath": "fastelectromagnetics/serialization",
              "exportSubpaths": [
                "fastelectromagnetics/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Xuất bảng cảm kháng theo tần số.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/serialization) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/serialization",
                  "purpose": "Subpath export fastelectromagnetics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toCsv(table: TableData): string",
                "parameters": [
                  {
                    "name": "table",
                    "type": "TableData",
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
              "exampleCode": "import { toTable, toCsv } from 'fastelectromagnetics/serialization';\nconst table = toTable([50, 100, 200].map((f) => ({ f, zL: Math.round(2 * Math.PI * f * 0.1) })), { title: 'ZL' });\nreturn { csv: toCsv(table) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            },
            {
              "id": "fastelectromagnetics-formatmathvalue",
              "groupId": "fastelectromagnetics-graphics-tables-io",
              "name": "formatMathValue",
              "title": "formatMathValue (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "format",
                "targetObject": "MathValue"
              },
              "summary": "Định dạng cường độ điện trường.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "formatMathValue(value: number, unit: string, precision?: number, exact?: string): MathValue",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "unit",
                    "type": "string",
                    "required": true,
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
              "exampleCode": "import { formatMathValue } from 'fastelectromagnetics';\nreturn formatMathValue(45000, 'V/m', 3);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MathValue."
            }
          ]
        }
      ]
    },
    {
      "id": "fastelectromagnetics-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "fastelectromagnetics-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": [
            {
              "id": "fastelectromagnetics-version",
              "groupId": "fastelectromagnetics-sdk-config",
              "name": "VERSION",
              "title": "VERSION (fastelectromagnetics)",
              "kind": "const",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "sdk",
                "targetObject": "VERSION"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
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
              "exampleCode": "import { VERSION } from 'fastelectromagnetics';\n\nreturn { version: VERSION };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2.0.0\"."
            },
            {
              "id": "fastelectromagnetics-version-date",
              "groupId": "fastelectromagnetics-sdk-config",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (fastelectromagnetics)",
              "kind": "const",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "sdk",
                "targetObject": "VERSION_DATE"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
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
              "exampleCode": "import { VERSION_DATE } from 'fastelectromagnetics';\n\nreturn { versionDate: VERSION_DATE };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2026-12-12\"."
            },
            {
              "id": "fastelectromagnetics-requireversion",
              "groupId": "fastelectromagnetics-sdk-config",
              "name": "requireVersion",
              "title": "requireVersion (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "sdk",
                "targetObject": "requireVersion"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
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
              "exampleCode": "import { VERSION, requireVersion } from 'fastelectromagnetics';\n\nrequireVersion('1.0.0');\nreturn { required: '>=1.0.0', current: VERSION, ok: true };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả true."
            },
            {
              "id": "fastelectromagnetics-configureglobal",
              "groupId": "fastelectromagnetics-sdk-config",
              "name": "configureGlobal",
              "title": "configureGlobal (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "sdk",
                "targetObject": "configureGlobal"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "configureGlobal(options: GlobalSetupOptions): ResolvedGlobalSetup",
                "parameters": [
                  {
                    "name": "options",
                    "type": "GlobalSetupOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ResolvedGlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ResolvedGlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "Locale"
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
                    "precision"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastelectromagnetics';\nconst { theme, tolerance } = getGlobalSetup();\nconst applied = configureGlobal({ theme: 'exam-universal', tolerance: 1e-6 });\nconst result = { theme: applied.theme, tolerance: applied.tolerance };\nconfigureGlobal({ theme, tolerance });\nreturn result;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ResolvedGlobalSetup."
            },
            {
              "id": "fastelectromagnetics-getglobalsetup",
              "groupId": "fastelectromagnetics-sdk-config",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "sdk",
                "targetObject": "GlobalSetup"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "getGlobalSetup(): ResolvedGlobalSetup",
                "parameters": [],
                "returnType": "ResolvedGlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ResolvedGlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "Locale"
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
                    "precision"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { getGlobalSetup } from 'fastelectromagnetics';\nconst { locale, theme, tolerance } = getGlobalSetup();\nreturn { locale, theme, tolerance };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ResolvedGlobalSetup."
            },
            {
              "id": "fastelectromagnetics-createcontext",
              "groupId": "fastelectromagnetics-sdk-config",
              "name": "createContext",
              "title": "createContext (fastelectromagnetics)",
              "kind": "function",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createContext(options?: ContextOptions): FastElectromagneticsContext",
                "parameters": [
                  {
                    "name": "options",
                    "type": "ContextOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastElectromagneticsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastElectromagneticsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"em-context\""
                  },
                  {
                    "name": "locale",
                    "type": "Locale"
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
                    "name": "mediumPermittivity",
                    "type": "number"
                  },
                  {
                    "name": "mediumPermeability",
                    "type": "number"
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
                    "mediumPermittivity",
                    "mediumPermeability"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createContext } from 'fastelectromagnetics';\n\nconst ctx = createContext();\nreturn { created: true, methods: Object.getOwnPropertyNames(Object.getPrototypeOf(ctx)).filter((m) => m !== 'constructor').length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastElectromagneticsContext."
            },
            {
              "id": "fastelectromagnetics-defaultcontext",
              "groupId": "fastelectromagnetics-sdk-config",
              "name": "defaultContext",
              "title": "defaultContext (fastelectromagnetics)",
              "kind": "const",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "sdk",
                "targetObject": "defaultContext"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const defaultContext: FastElectromagneticsContext",
                "parameters": [],
                "returnType": "FastElectromagneticsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastElectromagneticsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"em-context\""
                  },
                  {
                    "name": "locale",
                    "type": "Locale"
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
                    "name": "mediumPermittivity",
                    "type": "number"
                  },
                  {
                    "name": "mediumPermeability",
                    "type": "number"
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
                    "mediumPermittivity",
                    "mediumPermeability"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { defaultContext } from 'fastelectromagnetics';\n\nreturn { hasDefaultContext: Boolean(defaultContext), keys: Object.keys(defaultContext ?? {}).slice(0, 6) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastElectromagneticsContext."
            },
            {
              "id": "fastelectromagnetics-physical-constants",
              "groupId": "fastelectromagnetics-sdk-config",
              "name": "PHYSICAL_CONSTANTS",
              "title": "PHYSICAL_CONSTANTS (fastelectromagnetics)",
              "kind": "const",
              "subpath": "fastelectromagnetics",
              "exportSubpaths": [
                "fastelectromagnetics"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "sdk",
                "targetObject": "PHYSICAL_CONSTANTS"
              },
              "summary": "Đọc hằng số Coulomb và điện tích nguyên tố.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const PHYSICAL_CONSTANTS: Readonly<{ readonly k: 8987551792.3; readonly epsilon0: 8.8541878128e-12; readonly mu0: number; readonly e: 1.602176634e-19; readonly m_e: 9.1093837015e-31; readonly m_p: 1.67262192369e-27; readonly c: 299792458; readonly h: 6.62607015e-34; readonly g: 9.80665; readonly faraday: 96485.33212; }>",
                "parameters": [],
                "returnType": "Readonly<{ readonly k: 8987551792.3; readonly epsilon0: 8.8541878128e-12; readonly mu0: number; readonly e: 1.602176634e-19; readonly m_e: 9.1093837015e-31; readonly m_p: 1.67262192369e-27; readonly c: 299792458; readonly h: 6.62607015e-34; readonly g: 9.80665; readonly faraday: 96485.33212; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly k: 8987551792.3; readonly epsilon0: 8.8541878128e-12; readonly mu0: number; readonly e: 1.602176634e-19; readonly m_e: 9.1093837015e-31; readonly m_p: 1.67262192369e-27; readonly c: 299792458; readonly h: 6.62607015e-34; readonly g: 9.80665; readonly faraday: 96485.33212; }>",
                "fields": [
                  {
                    "name": "k",
                    "type": "8987551792.3"
                  },
                  {
                    "name": "epsilon0",
                    "type": "8.8541878128e-12"
                  },
                  {
                    "name": "mu0",
                    "type": "number"
                  },
                  {
                    "name": "e",
                    "type": "1.602176634e-19"
                  },
                  {
                    "name": "m_e",
                    "type": "9.1093837015e-31"
                  },
                  {
                    "name": "m_p",
                    "type": "1.67262192369e-27"
                  },
                  {
                    "name": "c",
                    "type": "299792458"
                  },
                  {
                    "name": "h",
                    "type": "6.62607015e-34"
                  },
                  {
                    "name": "g",
                    "type": "9.80665"
                  },
                  {
                    "name": "faraday",
                    "type": "96485.33212"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "k",
                    "epsilon0",
                    "mu0",
                    "e",
                    "m_e",
                    "m_p",
                    "c",
                    "h",
                    "g",
                    "faraday"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { PHYSICAL_CONSTANTS } from 'fastelectromagnetics';\nreturn { k: PHYSICAL_CONSTANTS.k, e: PHYSICAL_CONSTANTS.e, epsilon0: PHYSICAL_CONSTANTS.epsilon0 };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly k: 8987551792.3; readonly epsilon0: 8.8541878128e-12; readonly mu0: number; readonly e: 1.602176634e-19; readonly m_e: 9.1093837015e-31; readonly m_p: 1.67262192369e-27; readonly c: 299792458; readonly h: 6.62607015e-34; readonly g: 9.80665; readonly faraday: 96485.33212; }>."
            }
          ]
        },
        {
          "id": "fastelectromagnetics-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": [
            {
              "id": "fastelectromagnetics-relativeluminance",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "relativeLuminance",
              "title": "relativeLuminance (fastelectromagnetics/themes)",
              "kind": "function",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "relativeLuminance"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastelectromagnetics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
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
              "exampleCode": "import { relativeLuminance } from 'fastelectromagnetics/themes';\n\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  slate900: relativeLuminance('#0F172A'),\n  blue600: relativeLuminance('#2563EB'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
            },
            {
              "id": "fastelectromagnetics-contrastratio",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "contrastRatio",
              "title": "contrastRatio (fastelectromagnetics/themes)",
              "kind": "function",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "contrastRatio"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastelectromagnetics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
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
              "exampleCode": "import { contrastRatio } from 'fastelectromagnetics/themes';\n\nreturn {\n  blackOnWhite: contrastRatio('#000000', '#FFFFFF'),\n  blueOnWhite: contrastRatio('#2563EB', '#FFFFFF'),\n  amberOnDark: contrastRatio('#F59E0B', '#0F172A'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
            },
            {
              "id": "fastelectromagnetics-iswcagaacompliant",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "isWcagAaCompliant",
              "title": "isWcagAaCompliant (fastelectromagnetics/themes)",
              "kind": "function",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "WcagAaCompliant"
              },
              "summary": "Kiểm tra màu đường sức trên nền bảng đen.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isWcagAaCompliant(foregroundHex: string, backgroundHex: string, largeText?: boolean): boolean",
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
              "exampleCode": "import { isWcagAaCompliant } from 'fastelectromagnetics/themes';\nreturn { fieldLineOnBoard: isWcagAaCompliant('#fde047', '#14532d'), axisOnBoard: isWcagAaCompliant('#475569', '#14532d') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastelectromagnetics-definetheme",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "defineTheme",
              "title": "defineTheme (fastelectromagnetics/themes)",
              "kind": "function",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "defineTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastelectromagnetics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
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
              "exampleCode": "import { defineTheme, getTheme, THEME_IDS } from 'fastelectromagnetics/themes';\n\nconst base = getTheme(THEME_IDS[0]);\nconst custom = typeof defineTheme === 'function' && defineTheme.length >= 2\n  ? defineTheme('atlas-custom', base)\n  : defineTheme({ ...base, id: 'atlas-custom', name: 'Atlas Custom' });\nreturn custom ?? base;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastelectromagnetics-isthemeid",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "isThemeId",
              "title": "isThemeId (fastelectromagnetics/themes)",
              "kind": "function",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "ThemeId"
              },
              "summary": "Lọc id theme hợp lệ trước khi dựng mạch điện.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isThemeId(value: unknown): boolean",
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
              "exampleCode": "import { isThemeId } from 'fastelectromagnetics/themes';\nreturn ['blueprint-cad', 'neon-circuit'].filter((id) => isThemeId(id));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastelectromagnetics-gettheme",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "getTheme",
              "title": "getTheme (fastelectromagnetics/themes)",
              "kind": "function",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "Theme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastelectromagnetics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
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
              "exampleCode": "import { getTheme, THEME_IDS } from 'fastelectromagnetics/themes';\n\nreturn getTheme(THEME_IDS[0]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastelectromagnetics-resolvetheme",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "resolveTheme",
              "title": "resolveTheme (fastelectromagnetics/themes)",
              "kind": "function",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "resolveTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastelectromagnetics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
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
              "exampleCode": "import { resolveTheme, THEME_IDS } from 'fastelectromagnetics/themes';\n\nreturn resolveTheme(THEME_IDS[0]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastelectromagnetics-withtheme",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "withTheme",
              "title": "withTheme (fastelectromagnetics/themes)",
              "kind": "function",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "withTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastelectromagnetics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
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
              "exampleCode": "import { withTheme, THEME_IDS } from 'fastelectromagnetics/themes';\n\nreturn withTheme(THEME_IDS[0], (scope) => ({ activeTheme: THEME_IDS[0], scope }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
            },
            {
              "id": "fastelectromagnetics-resolvecontrastsafecolor",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastelectromagnetics/themes)",
              "kind": "function",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "resolveContrastSafeColor"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastelectromagnetics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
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
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastelectromagnetics/themes';\n\nconst safe = resolveContrastSafeColor('#94A3B8', '#0F172A', '#FFFFFF', 4.5);\nreturn { safeColor: safe, contrastWithWhite: contrastRatio(safe, '#FFFFFF') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            },
            {
              "id": "fastelectromagnetics-tothemecssvars",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastelectromagnetics/themes)",
              "kind": "function",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "toThemeCssVars"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastelectromagnetics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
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
              "exampleCode": "import { toThemeCssVars, getTheme, THEME_IDS } from 'fastelectromagnetics/themes';\n\nreturn toThemeCssVars(getTheme(THEME_IDS[0]));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
            },
            {
              "id": "fastelectromagnetics-listthemes",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "listThemes",
              "title": "listThemes (fastelectromagnetics/themes)",
              "kind": "function",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "listThemes"
              },
              "summary": "Liệt kê theme tối cho mô phỏng từ trường.",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "listThemes(mode?: 'light' | 'dark'): readonly ThemeSpec[]",
                "parameters": [
                  {
                    "name": "mode",
                    "type": "'light' | 'dark'",
                    "required": false,
                    "description": ""
                  }
                ],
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
              "exampleCode": "import { listThemes } from 'fastelectromagnetics/themes';\nreturn listThemes('dark').map((t) => t.id);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeSpec[]."
            },
            {
              "id": "fastelectromagnetics-theme-ids",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "THEME_IDS",
              "title": "THEME_IDS (fastelectromagnetics/themes)",
              "kind": "const",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "_IDS"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastelectromagnetics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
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
              "exampleCode": "import { THEME_IDS } from 'fastelectromagnetics/themes';\n\nreturn { count: THEME_IDS.length, ids: THEME_IDS };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly [\"sgk-vietnam\", \"nordic-textbook\", \"ams-classic\", \"swiss-editorial\", \"architect-sketch\", \"manuscript-parchment\", \"exam-universal\", \"blueprint-cad\", \"chalkboard-atelier\", \"cinema-dark\", \"obsidian-glass\", \"risograph-studio\"]."
            },
            {
              "id": "fastelectromagnetics-themes",
              "groupId": "fastelectromagnetics-sdk-themes",
              "name": "THEMES",
              "title": "THEMES (fastelectromagnetics/themes)",
              "kind": "const",
              "subpath": "fastelectromagnetics/themes",
              "exportSubpaths": [
                "fastelectromagnetics/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastelectromagnetics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/themes) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/themes",
                  "purpose": "Subpath export fastelectromagnetics/themes"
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
              "exampleCode": "import { THEMES, THEME_IDS } from 'fastelectromagnetics/themes';\n\nconst first = THEMES[THEME_IDS[0]];\nreturn { totalThemes: THEME_IDS.length, firstTheme: THEME_IDS[0], ...first };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
            }
          ]
        },
        {
          "id": "fastelectromagnetics-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": [
            {
              "id": "fastelectromagnetics-isfastelectromagneticserrorcode",
              "groupId": "fastelectromagnetics-sdk-errors",
              "name": "isFastElectromagneticsErrorCode",
              "title": "isFastElectromagneticsErrorCode (fastelectromagnetics/errors)",
              "kind": "function",
              "subpath": "fastelectromagnetics/errors",
              "exportSubpaths": [
                "fastelectromagnetics/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "error",
                "targetObject": "boolean"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastelectromagnetics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/errors) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/errors",
                  "purpose": "Subpath export fastelectromagnetics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isFastElectromagneticsErrorCode(value: unknown): boolean",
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
              "exampleCode": "import { isFastElectromagneticsErrorCode } from 'fastelectromagnetics/errors';\n\nreturn { api: 'isFastElectromagneticsErrorCode', checkPlainError: isFastElectromagneticsErrorCode(new Error('demo')) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastelectromagnetics-isfastelectromagneticserror",
              "groupId": "fastelectromagnetics-sdk-errors",
              "name": "isFastElectromagneticsError",
              "title": "isFastElectromagneticsError (fastelectromagnetics/errors)",
              "kind": "function",
              "subpath": "fastelectromagnetics/errors",
              "exportSubpaths": [
                "fastelectromagnetics/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "error",
                "targetObject": "boolean"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastelectromagnetics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/errors) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/errors",
                  "purpose": "Subpath export fastelectromagnetics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isFastElectromagneticsError(value: unknown): boolean",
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
              "exampleCode": "import { isFastElectromagneticsError } from 'fastelectromagnetics/errors';\n\nreturn { api: 'isFastElectromagneticsError', checkPlainError: isFastElectromagneticsError(new Error('demo')) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastelectromagnetics-fastelectromagnetics-error-codes",
              "groupId": "fastelectromagnetics-sdk-errors",
              "name": "FASTELECTROMAGNETICS_ERROR_CODES",
              "title": "FASTELECTROMAGNETICS_ERROR_CODES (fastelectromagnetics/errors)",
              "kind": "const",
              "subpath": "fastelectromagnetics/errors",
              "exportSubpaths": [
                "fastelectromagnetics/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "error",
                "targetObject": "FASTELECTROMAGNETICS_ERROR_CODES"
              },
              "summary": "Biểu tượng const thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastelectromagnetics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/errors) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/errors",
                  "purpose": "Subpath export fastelectromagnetics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const FASTELECTROMAGNETICS_ERROR_CODES: readonly [\"INVALID_OPTION\", \"INVALID_SCENE\", \"SCHEMA_VERSION_UNSUPPORTED\", \"PACKAGE_ID_MISMATCH\", \"INVALID_CANVAS_TARGET\", \"UNSUPPORTED_LAYER\", \"RENDER_FAILED\", \"INVALID_ID\", \"MISSING_FIELD\", \"NOT_FOUND\", \"DUPLICATE_ID\", \"WRONG_KIND\", \"INVALID_INPUT\", \"PARSE_ERROR\", \"COMPUTATION_FAILED\", \"LIMIT_EXCEEDED\", \"ABORTED\", \"IO_ERROR\"]",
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
              "exampleCode": "import { FASTELECTROMAGNETICS_ERROR_CODES } from 'fastelectromagnetics/errors';\n\nconst keys = typeof FASTELECTROMAGNETICS_ERROR_CODES === 'object' && FASTELECTROMAGNETICS_ERROR_CODES ? Object.keys(FASTELECTROMAGNETICS_ERROR_CODES) : [];\nreturn { totalCodes: keys.length, sample: keys.slice(0, 8) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly [\"INVALID_OPTION\", \"INVALID_SCENE\", \"SCHEMA_VERSION_UNSUPPORTED\", \"PACKAGE_ID_MISMATCH\", \"INVALID_CANVAS_TARGET\", \"UNSUPPORTED_LAYER\", \"RENDER_FAILED\", \"INVALID_ID\", \"MISSING_FIELD\", \"NOT_FOUND\", \"DUPLICATE_ID\", \"WRONG_KIND\", \"INVALID_INPUT\", \"PARSE_ERROR\", \"COMPUTATION_FAILED\", \"LIMIT_EXCEEDED\", \"ABORTED\", \"IO_ERROR\"]."
            },
            {
              "id": "fastelectromagnetics-fastelectromagneticserror",
              "groupId": "fastelectromagnetics-sdk-errors",
              "name": "FastElectromagneticsError",
              "title": "FastElectromagneticsError (fastelectromagnetics/errors)",
              "kind": "class",
              "subpath": "fastelectromagnetics/errors",
              "exportSubpaths": [
                "fastelectromagnetics/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "error",
                "targetObject": "FastElectromagneticsError"
              },
              "summary": "Biểu tượng class thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastelectromagnetics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/errors) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/errors",
                  "purpose": "Subpath export fastelectromagnetics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "new FastElectromagneticsError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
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
                "returnType": "FastElectromagneticsError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastElectromagneticsError",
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
              "exampleCode": "import { FastElectromagneticsError } from 'fastelectromagnetics/errors';\nconst error = new FastElectromagneticsError('INVALID_INPUT', 'demo', 'Khối lượng phải dương', { field: 'mass' });\nreturn { name: error.name, code: error.code, operation: error.operation, message: error.message };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastElectromagneticsError."
            }
          ]
        },
        {
          "id": "fastelectromagnetics-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": [
            {
              "id": "fastelectromagnetics-canvasrenderoptions",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastelectromagnetics/canvas)",
              "kind": "type",
              "subpath": "fastelectromagnetics/canvas",
              "exportSubpaths": [
                "fastelectromagnetics/canvas",
                "fastelectromagnetics/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "CanvasRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/canvas) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/canvas",
                  "purpose": "Subpath export fastelectromagnetics/canvas"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasRenderOptions } from 'fastelectromagnetics/canvas';",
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
              "exampleCode": "import type { CanvasRenderOptions } from 'fastelectromagnetics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-canvasrendersummary",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastelectromagnetics/canvas)",
              "kind": "type",
              "subpath": "fastelectromagnetics/canvas",
              "exportSubpaths": [
                "fastelectromagnetics/canvas",
                "fastelectromagnetics/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "CanvasRenderSummary"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/canvas) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/canvas",
                  "purpose": "Subpath export fastelectromagnetics/canvas"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasRenderSummary } from 'fastelectromagnetics/canvas';",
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
              "exampleCode": "import type { CanvasRenderSummary } from 'fastelectromagnetics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-canvaslike",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "CanvasLike",
              "title": "CanvasLike (fastelectromagnetics/canvas)",
              "kind": "type",
              "subpath": "fastelectromagnetics/canvas",
              "exportSubpaths": [
                "fastelectromagnetics/canvas",
                "fastelectromagnetics/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "CanvasLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/canvas) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/canvas",
                  "purpose": "Subpath export fastelectromagnetics/canvas"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasLike } from 'fastelectromagnetics/canvas';",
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
              "exampleCode": "import type { CanvasLike } from 'fastelectromagnetics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-canvas2dcontextlike",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastelectromagnetics/canvas)",
              "kind": "type",
              "subpath": "fastelectromagnetics/canvas",
              "exportSubpaths": [
                "fastelectromagnetics/canvas",
                "fastelectromagnetics/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Canvas2DContextLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/canvas) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/canvas",
                  "purpose": "Subpath export fastelectromagnetics/canvas"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Canvas2DContextLike } from 'fastelectromagnetics/canvas';",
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
                    "type": "\"center\" | \"left\" | \"right\" | \"start\" | \"end\""
                  },
                  {
                    "name": "textBaseline",
                    "type": "\"top\" | \"hanging\" | \"middle\" | \"alphabetic\" | \"ideographic\" | \"bottom\""
                  },
                  {
                    "name": "lineCap",
                    "type": "\"butt\" | \"round\" | \"square\""
                  },
                  {
                    "name": "lineJoin",
                    "type": "\"round\" | \"bevel\" | \"miter\""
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
                    "name": "translate",
                    "type": "(x: number, y: number) => void"
                  },
                  {
                    "name": "rotate",
                    "type": "(angle: number) => void"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Canvas2DContextLike } from 'fastelectromagnetics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-renderoptions",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "RenderOptions",
              "title": "RenderOptions (fastelectromagnetics/canvas)",
              "kind": "type",
              "subpath": "fastelectromagnetics/canvas",
              "exportSubpaths": [
                "fastelectromagnetics/canvas",
                "fastelectromagnetics/svg",
                "fastelectromagnetics/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "RenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/canvas) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/canvas",
                  "purpose": "Subpath export fastelectromagnetics/canvas"
                },
                {
                  "name": "fastelectromagnetics/svg",
                  "purpose": "Subpath export fastelectromagnetics/svg"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RenderOptions } from 'fastelectromagnetics/canvas';",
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
              "exampleCode": "import type { RenderOptions } from 'fastelectromagnetics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-packageid",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "PackageId",
              "title": "PackageId (fastelectromagnetics/ir)",
              "kind": "type",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir",
                "fastelectromagnetics/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "PackageId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PackageId } from 'fastelectromagnetics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PackageId } from 'fastelectromagnetics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-sceneir",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SceneIR",
              "title": "SceneIR (fastelectromagnetics/ir)",
              "kind": "type",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir",
                "fastelectromagnetics/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SceneIR"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneIR } from 'fastelectromagnetics/ir';",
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
                    "type": "\"fastelectromagnetics\""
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
              "exampleCode": "import type { SceneIR } from 'fastelectromagnetics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-sceneviewport",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SceneViewport",
              "title": "SceneViewport (fastelectromagnetics/ir)",
              "kind": "type",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir",
                "fastelectromagnetics/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SceneViewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneViewport } from 'fastelectromagnetics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneViewport",
                "fields": [
                  {
                    "name": "x",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "y",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "padding",
                    "type": "readonly [number, number, number, number]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneViewport } from 'fastelectromagnetics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-scenelayer",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SceneLayer",
              "title": "SceneLayer (fastelectromagnetics/ir)",
              "kind": "type",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir",
                "fastelectromagnetics/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SceneLayer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneLayer } from 'fastelectromagnetics/ir';",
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
                    "name": "primitives",
                    "type": "readonly ScenePrimitive[]"
                  },
                  {
                    "name": "labels",
                    "type": "readonly LatexLabel[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "visible",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneLayer } from 'fastelectromagnetics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-scenelayerbase",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SceneLayerBase",
              "title": "SceneLayerBase (fastelectromagnetics/ir)",
              "kind": "type",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir",
                "fastelectromagnetics/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SceneLayerBase"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneLayerBase } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import type { SceneLayerBase } from 'fastelectromagnetics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-scenemetadatavalue",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SceneMetadataValue",
              "title": "SceneMetadataValue (fastelectromagnetics/ir)",
              "kind": "type",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir",
                "fastelectromagnetics/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SceneMetadataValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneMetadataValue } from 'fastelectromagnetics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneMetadataValue } from 'fastelectromagnetics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-scenebuilder",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SceneBuilder",
              "title": "SceneBuilder (fastelectromagnetics/ir)",
              "kind": "type",
              "subpath": "fastelectromagnetics/ir",
              "exportSubpaths": [
                "fastelectromagnetics/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneBuilder } from 'fastelectromagnetics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "setViewport",
                    "type": "(bounds: Bounds, padding?: Partial<Padding> | undefined) => SceneBuilder"
                  },
                  {
                    "name": "addLayer",
                    "type": "(layer: SceneLayer) => SceneBuilder"
                  },
                  {
                    "name": "addLine",
                    "type": "(primitive: Omit<LinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArrow",
                    "type": "(primitive: Omit<ArrowPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(primitive: Omit<PolylinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolygon",
                    "type": "(primitive: Omit<PolygonPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(primitive: Omit<CirclePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArc",
                    "type": "(primitive: Omit<ArcPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(primitive: Omit<RectPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(primitive: Omit<TextPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addSymbol",
                    "type": "(primitive: Omit<SymbolPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "build",
                    "type": "() => SceneIR"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilder } from 'fastelectromagnetics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-svgrenderoptions",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastelectromagnetics/svg)",
              "kind": "type",
              "subpath": "fastelectromagnetics/svg",
              "exportSubpaths": [
                "fastelectromagnetics/svg",
                "fastelectromagnetics/types"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SvgRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/svg) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/svg",
                  "purpose": "Subpath export fastelectromagnetics/svg"
                },
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SvgRenderOptions } from 'fastelectromagnetics/svg';",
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
              "exampleCode": "import type { SvgRenderOptions } from 'fastelectromagnetics/svg';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-identifier",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Identifier",
              "title": "Identifier (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Identifier"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Identifier } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Identifier } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-angleunit",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "AngleUnit",
              "title": "AngleUnit (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "AngleUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AngleUnit } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AngleUnit } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-locale",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Locale",
              "title": "Locale (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Locale"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Locale } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Locale",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Locale } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-vector2d",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Vector2D",
              "title": "Vector2D (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Vector2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Vector2D } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Vector2D",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Vector2D } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-vector3d",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Vector3D",
              "title": "Vector3D (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Vector3D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Vector3D } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Vector3D",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Vector3D } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-baseentity",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "BaseEntity",
              "title": "BaseEntity (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "BaseEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BaseEntity } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import type { BaseEntity } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-payload",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Payload",
              "title": "Payload (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Payload"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Payload } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import type { Payload } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-mathvalue",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "MathValue",
              "title": "MathValue (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "MathValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MathValue } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import type { MathValue } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-bigrat",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "BigRat",
              "title": "BigRat (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "BigRat"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BigRat } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import type { BigRat } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-globalsetupoptions",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "GlobalSetupOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { GlobalSetupOptions } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GlobalSetupOptions",
                "fields": [
                  {
                    "name": "locale",
                    "type": "Locale | undefined",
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GlobalSetupOptions } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-resolvedglobalsetup",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ResolvedGlobalSetup",
              "title": "ResolvedGlobalSetup (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ResolvedGlobalSetup"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ResolvedGlobalSetup } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ResolvedGlobalSetup",
                "fields": [
                  {
                    "name": "locale",
                    "type": "Locale"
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ResolvedGlobalSetup } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-fastelectromagneticscontext",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "FastElectromagneticsContext",
              "title": "FastElectromagneticsContext (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "FastElectromagneticsContext"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FastElectromagneticsContext } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FastElectromagneticsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"em-context\""
                  },
                  {
                    "name": "locale",
                    "type": "Locale"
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
                    "name": "mediumPermittivity",
                    "type": "number"
                  },
                  {
                    "name": "mediumPermeability",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FastElectromagneticsContext } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-contextoptions",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ContextOptions",
              "title": "ContextOptions (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ContextOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ContextOptions } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ContextOptions",
                "fields": [
                  {
                    "name": "mediumPermittivity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "mediumPermeability",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "locale",
                    "type": "Locale | undefined",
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ContextOptions } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-errorcode",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ErrorCode",
              "title": "ErrorCode (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ErrorCode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ErrorCode } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorCode } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-errordetails",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ErrorDetails"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ErrorDetails } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorDetails",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorDetails } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-physicalunit",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "PhysicalUnit",
              "title": "PhysicalUnit (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "PhysicalUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PhysicalUnit } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PhysicalUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhysicalUnit } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-unitconversionresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "UnitConversionResult",
              "title": "UnitConversionResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "UnitConversionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { UnitConversionResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "UnitConversionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"unit-conversion\""
                  },
                  {
                    "name": "input",
                    "type": "number"
                  },
                  {
                    "name": "from",
                    "type": "PhysicalUnit"
                  },
                  {
                    "name": "to",
                    "type": "PhysicalUnit"
                  },
                  {
                    "name": "value",
                    "type": "number"
                  },
                  {
                    "name": "quantity",
                    "type": "string"
                  },
                  {
                    "name": "display",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { UnitConversionResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-pointcharge",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "PointCharge",
              "title": "PointCharge (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "PointCharge"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PointCharge } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PointCharge",
                "fields": [
                  {
                    "name": "q",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "Vector2D"
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"point-charge\""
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
              "exampleCode": "import type { PointCharge } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-electricdipole",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ElectricDipole",
              "title": "ElectricDipole (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ElectricDipole"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ElectricDipole } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElectricDipole",
                "fields": [
                  {
                    "name": "q",
                    "type": "number"
                  },
                  {
                    "name": "separation",
                    "type": "number"
                  },
                  {
                    "name": "center",
                    "type": "Vector2D"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "moment",
                    "type": "number"
                  },
                  {
                    "name": "positiveCharge",
                    "type": "PointCharge"
                  },
                  {
                    "name": "negativeCharge",
                    "type": "PointCharge"
                  },
                  {
                    "name": "kind",
                    "type": "\"electric-dipole\""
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
              "exampleCode": "import type { ElectricDipole } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-capacitor",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Capacitor",
              "title": "Capacitor (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Capacitor"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Capacitor } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Capacitor",
                "fields": [
                  {
                    "name": "capacitance",
                    "type": "number"
                  },
                  {
                    "name": "voltage",
                    "type": "number"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "permittivity",
                    "type": "number"
                  },
                  {
                    "name": "area",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"capacitor\""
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
              "exampleCode": "import type { Capacitor } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-resistor",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Resistor",
              "title": "Resistor (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Resistor"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Resistor } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Resistor",
                "fields": [
                  {
                    "name": "resistance",
                    "type": "number"
                  },
                  {
                    "name": "maxPower",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"resistor\""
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
              "exampleCode": "import type { Resistor } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-voltagesource",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "VoltageSource",
              "title": "VoltageSource (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "VoltageSource"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { VoltageSource } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "VoltageSource",
                "fields": [
                  {
                    "name": "emf",
                    "type": "number"
                  },
                  {
                    "name": "internalResistance",
                    "type": "number"
                  },
                  {
                    "name": "isReceiver",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"voltage-source\""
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
              "exampleCode": "import type { VoltageSource } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-wiregeometry",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "WireGeometry",
              "title": "WireGeometry (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "WireGeometry"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { WireGeometry } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "WireGeometry",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { WireGeometry } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-currentwire",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "CurrentWire",
              "title": "CurrentWire (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "CurrentWire"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CurrentWire } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CurrentWire",
                "fields": [
                  {
                    "name": "geometry",
                    "type": "WireGeometry"
                  },
                  {
                    "name": "current",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "Vector2D"
                  },
                  {
                    "name": "radius",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "turns",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "length",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "direction",
                    "type": "Vector3D | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"current-wire\""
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
              "exampleCode": "import type { CurrentWire } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-magneticfield",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "MagneticField",
              "title": "MagneticField (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "MagneticField"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MagneticField } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MagneticField",
                "fields": [
                  {
                    "name": "vector",
                    "type": "Vector3D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "uniform",
                    "type": "boolean"
                  },
                  {
                    "name": "kind",
                    "type": "\"magnetic-field\""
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
              "exampleCode": "import type { MagneticField } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-coilloop",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "CoilLoop",
              "title": "CoilLoop (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "CoilLoop"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CoilLoop } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CoilLoop",
                "fields": [
                  {
                    "name": "turns",
                    "type": "number"
                  },
                  {
                    "name": "area",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "resistance",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"coil-loop\""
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
              "exampleCode": "import type { CoilLoop } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-chargedparticle",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ChargedParticle",
              "title": "ChargedParticle (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ChargedParticle"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ChargedParticle } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ChargedParticle",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "Vector3D"
                  },
                  {
                    "name": "velocity",
                    "type": "Vector3D"
                  },
                  {
                    "name": "kind",
                    "type": "\"charged-particle\""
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
              "exampleCode": "import type { ChargedParticle } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-rlccircuit",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "RlcCircuit",
              "title": "RlcCircuit (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "RlcCircuit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RlcCircuit } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RlcCircuit",
                "fields": [
                  {
                    "name": "resistance",
                    "type": "number"
                  },
                  {
                    "name": "inductance",
                    "type": "number"
                  },
                  {
                    "name": "capacitance",
                    "type": "number"
                  },
                  {
                    "name": "voltageRms",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "initialPhaseRad",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"rlc-circuit\""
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
              "exampleCode": "import type { RlcCircuit } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-transformer",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Transformer",
              "title": "Transformer (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Transformer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Transformer } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Transformer",
                "fields": [
                  {
                    "name": "primaryTurns",
                    "type": "number"
                  },
                  {
                    "name": "secondaryTurns",
                    "type": "number"
                  },
                  {
                    "name": "primaryVoltage",
                    "type": "number"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  },
                  {
                    "name": "loadResistance",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"transformer\""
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
              "exampleCode": "import type { Transformer } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-acgenerator",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "AcGenerator",
              "title": "AcGenerator (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "AcGenerator"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AcGenerator } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AcGenerator",
                "fields": [
                  {
                    "name": "phases",
                    "type": "3 | 1"
                  },
                  {
                    "name": "polePairs",
                    "type": "number"
                  },
                  {
                    "name": "speedRps",
                    "type": "number"
                  },
                  {
                    "name": "coilTurns",
                    "type": "number"
                  },
                  {
                    "name": "magneticField",
                    "type": "number"
                  },
                  {
                    "name": "coilArea",
                    "type": "number"
                  },
                  {
                    "name": "connection",
                    "type": "\"star\" | \"delta\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"ac-generator\""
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
              "exampleCode": "import type { AcGenerator } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-lcoscillator",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "LcOscillator",
              "title": "LcOscillator (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "LcOscillator"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LcOscillator } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LcOscillator",
                "fields": [
                  {
                    "name": "inductance",
                    "type": "number"
                  },
                  {
                    "name": "capacitance",
                    "type": "number"
                  },
                  {
                    "name": "maxCharge",
                    "type": "number"
                  },
                  {
                    "name": "resistance",
                    "type": "number"
                  },
                  {
                    "name": "initialPhaseRad",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"lc-oscillator\""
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
              "exampleCode": "import type { LcOscillator } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-emwave",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "EmWave",
              "title": "EmWave (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "EmWave"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { EmWave } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EmWave",
                "fields": [
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "electricAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "refractiveIndex",
                    "type": "number"
                  },
                  {
                    "name": "propagationAxis",
                    "type": "\"x\" | \"y\" | \"z\""
                  },
                  {
                    "name": "kind",
                    "type": "\"em-wave\""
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
              "exampleCode": "import type { EmWave } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-coulombforceresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "CoulombForceResult",
              "title": "CoulombForceResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "CoulombForceResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CoulombForceResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CoulombForceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"coulomb-force\""
                  },
                  {
                    "name": "targetId",
                    "type": "string"
                  },
                  {
                    "name": "force",
                    "type": "Vector2D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "permittivity",
                    "type": "number"
                  },
                  {
                    "name": "components",
                    "type": "readonly { readonly sourceId: string; readonly force: Vector2D; readonly magnitude: number; readonly distance: number; readonly interaction: \"attractive\" | \"repulsive\"; }[]"
                  },
                  {
                    "name": "display",
                    "type": "MathValue"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CoulombForceResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-chargeequilibriumresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ChargeEquilibriumResult",
              "title": "ChargeEquilibriumResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ChargeEquilibriumResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ChargeEquilibriumResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ChargeEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"charge-equilibrium\""
                  },
                  {
                    "name": "position",
                    "type": "Vector2D"
                  },
                  {
                    "name": "equilibriumCharge",
                    "type": "number"
                  },
                  {
                    "name": "distanceFromFirst",
                    "type": "number"
                  },
                  {
                    "name": "distanceFromSecond",
                    "type": "number"
                  },
                  {
                    "name": "stability",
                    "type": "\"unstable-electrostatic\""
                  },
                  {
                    "name": "locationType",
                    "type": "\"between\" | \"outside-near-first\" | \"outside-near-second\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ChargeEquilibriumResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-chargedpendulumresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ChargedPendulumResult",
              "title": "ChargedPendulumResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ChargedPendulumResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ChargedPendulumResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ChargedPendulumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"charged-pendulum\""
                  },
                  {
                    "name": "equilibriumAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "equilibriumAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "tension",
                    "type": "number"
                  },
                  {
                    "name": "effectiveGravity",
                    "type": "number"
                  },
                  {
                    "name": "smallOscillationPeriod",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ChargedPendulumResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-electricfieldresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ElectricFieldResult",
              "title": "ElectricFieldResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ElectricFieldResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ElectricFieldResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElectricFieldResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"electric-field\""
                  },
                  {
                    "name": "point",
                    "type": "Vector2D"
                  },
                  {
                    "name": "vector",
                    "type": "Vector2D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "potential",
                    "type": "number"
                  },
                  {
                    "name": "contributions",
                    "type": "readonly { readonly chargeId: string; readonly vector: Vector2D; readonly magnitude: number; }[]"
                  },
                  {
                    "name": "display",
                    "type": "MathValue"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElectricFieldResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-zeroelectricfieldresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ZeroElectricFieldResult",
              "title": "ZeroElectricFieldResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ZeroElectricFieldResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ZeroElectricFieldResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ZeroElectricFieldResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"zero-electric-field\""
                  },
                  {
                    "name": "exists",
                    "type": "boolean"
                  },
                  {
                    "name": "point",
                    "type": "Vector2D | null"
                  },
                  {
                    "name": "distanceFromFirst",
                    "type": "number | null"
                  },
                  {
                    "name": "residualFieldMagnitude",
                    "type": "number | null"
                  },
                  {
                    "name": "reason",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ZeroElectricFieldResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-electricpotentialworkresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ElectricPotentialWorkResult",
              "title": "ElectricPotentialWorkResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ElectricPotentialWorkResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ElectricPotentialWorkResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElectricPotentialWorkResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"electric-potential-work\""
                  },
                  {
                    "name": "potentialM",
                    "type": "number"
                  },
                  {
                    "name": "potentialN",
                    "type": "number"
                  },
                  {
                    "name": "voltageMN",
                    "type": "number"
                  },
                  {
                    "name": "work",
                    "type": "number"
                  },
                  {
                    "name": "potentialEnergyM",
                    "type": "number"
                  },
                  {
                    "name": "potentialEnergyN",
                    "type": "number"
                  },
                  {
                    "name": "deltaPotentialEnergy",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElectricPotentialWorkResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-particleelectricmotionresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ParticleElectricMotionResult",
              "title": "ParticleElectricMotionResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ParticleElectricMotionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ParticleElectricMotionResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ParticleElectricMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"particle-electric-motion\""
                  },
                  {
                    "name": "acceleration",
                    "type": "Vector2D"
                  },
                  {
                    "name": "transitTime",
                    "type": "number"
                  },
                  {
                    "name": "exitPosition",
                    "type": "Vector2D"
                  },
                  {
                    "name": "exitVelocity",
                    "type": "Vector2D"
                  },
                  {
                    "name": "exitSpeed",
                    "type": "number"
                  },
                  {
                    "name": "deflectionAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "hitPlate",
                    "type": "boolean"
                  },
                  {
                    "name": "trajectory",
                    "type": "readonly Vector2D[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ParticleElectricMotionResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-parallelplatecapacitorresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ParallelPlateCapacitorResult",
              "title": "ParallelPlateCapacitorResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ParallelPlateCapacitorResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ParallelPlateCapacitorResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ParallelPlateCapacitorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"parallel-plate-capacitor\""
                  },
                  {
                    "name": "capacitance",
                    "type": "number"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "voltage",
                    "type": "number"
                  },
                  {
                    "name": "electricField",
                    "type": "number"
                  },
                  {
                    "name": "energy",
                    "type": "number"
                  },
                  {
                    "name": "energyDensity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ParallelPlateCapacitorResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-capacitornetworknode",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "CapacitorNetworkNode",
              "title": "CapacitorNetworkNode (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "CapacitorNetworkNode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CapacitorNetworkNode } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CapacitorNetworkNode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CapacitorNetworkNode } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-capacitorcombinationresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "CapacitorCombinationResult",
              "title": "CapacitorCombinationResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "CapacitorCombinationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CapacitorCombinationResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CapacitorCombinationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"capacitor-combination\""
                  },
                  {
                    "name": "equivalentCapacitance",
                    "type": "number"
                  },
                  {
                    "name": "appliedVoltage",
                    "type": "number"
                  },
                  {
                    "name": "totalCharge",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergy",
                    "type": "number"
                  },
                  {
                    "name": "branchStates",
                    "type": "readonly { readonly id: string; readonly capacitance: number; readonly voltage: number; readonly charge: number; readonly energy: number; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CapacitorCombinationResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-capacitorredistributionresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "CapacitorRedistributionResult",
              "title": "CapacitorRedistributionResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "CapacitorRedistributionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CapacitorRedistributionResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CapacitorRedistributionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"capacitor-redistribution\""
                  },
                  {
                    "name": "polarity",
                    "type": "\"same\" | \"opposite\""
                  },
                  {
                    "name": "finalVoltage",
                    "type": "number"
                  },
                  {
                    "name": "finalCharge1",
                    "type": "number"
                  },
                  {
                    "name": "finalCharge2",
                    "type": "number"
                  },
                  {
                    "name": "initialEnergy",
                    "type": "number"
                  },
                  {
                    "name": "finalEnergy",
                    "type": "number"
                  },
                  {
                    "name": "energyLoss",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CapacitorRedistributionResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-closedcircuitresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ClosedCircuitResult",
              "title": "ClosedCircuitResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ClosedCircuitResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ClosedCircuitResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ClosedCircuitResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"closed-circuit-ohms-law\""
                  },
                  {
                    "name": "current",
                    "type": "number"
                  },
                  {
                    "name": "terminalVoltage",
                    "type": "number"
                  },
                  {
                    "name": "internalVoltageDrop",
                    "type": "number"
                  },
                  {
                    "name": "sourcePower",
                    "type": "number"
                  },
                  {
                    "name": "externalPower",
                    "type": "number"
                  },
                  {
                    "name": "internalLossPower",
                    "type": "number"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  },
                  {
                    "name": "maxExternalPower",
                    "type": "number"
                  },
                  {
                    "name": "resistanceForMaxPower",
                    "type": "number"
                  },
                  {
                    "name": "jouleHeat",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ClosedCircuitResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-circuitbranchresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "CircuitBranchResult",
              "title": "CircuitBranchResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "CircuitBranchResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CircuitBranchResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CircuitBranchResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"circuit-branch-ohms-law\""
                  },
                  {
                    "name": "current",
                    "type": "number"
                  },
                  {
                    "name": "voltageAB",
                    "type": "number"
                  },
                  {
                    "name": "totalResistance",
                    "type": "number"
                  },
                  {
                    "name": "netEmf",
                    "type": "number"
                  },
                  {
                    "name": "netBackEmf",
                    "type": "number"
                  },
                  {
                    "name": "powerDissipated",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CircuitBranchResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-sourcecombinationresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SourceCombinationResult",
              "title": "SourceCombinationResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SourceCombinationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SourceCombinationResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SourceCombinationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"source-combination\""
                  },
                  {
                    "name": "topology",
                    "type": "\"series\" | \"parallel\" | \"mixed\""
                  },
                  {
                    "name": "equivalentEmf",
                    "type": "number"
                  },
                  {
                    "name": "equivalentInternalResistance",
                    "type": "number"
                  },
                  {
                    "name": "count",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SourceCombinationResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-dcnetworkbranchinput",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "DcNetworkBranchInput",
              "title": "DcNetworkBranchInput (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "DcNetworkBranchInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { DcNetworkBranchInput } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DcNetworkBranchInput",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "fromNode",
                    "type": "string"
                  },
                  {
                    "name": "toNode",
                    "type": "string"
                  },
                  {
                    "name": "resistance",
                    "type": "number"
                  },
                  {
                    "name": "emf",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DcNetworkBranchInput } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-dcnetworkresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "DcNetworkResult",
              "title": "DcNetworkResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "DcNetworkResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { DcNetworkResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DcNetworkResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"dc-network-solution\""
                  },
                  {
                    "name": "referenceNode",
                    "type": "string"
                  },
                  {
                    "name": "nodeVoltages",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "branchResults",
                    "type": "readonly { readonly id: string; readonly fromNode: string; readonly toNode: string; readonly current: number; readonly voltageDrop: number; readonly power: number; }[]"
                  },
                  {
                    "name": "totalPowerDelivered",
                    "type": "number"
                  },
                  {
                    "name": "totalPowerDissipated",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DcNetworkResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-electrolysisresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ElectrolysisResult",
              "title": "ElectrolysisResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ElectrolysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ElectrolysisResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElectrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"faraday-electrolysis\""
                  },
                  {
                    "name": "massGrams",
                    "type": "number"
                  },
                  {
                    "name": "massKg",
                    "type": "number"
                  },
                  {
                    "name": "totalCharge",
                    "type": "number"
                  },
                  {
                    "name": "molesDeposited",
                    "type": "number"
                  },
                  {
                    "name": "electrochemicalEquivalent",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElectrolysisResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-wiremagneticfieldresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "WireMagneticFieldResult",
              "title": "WireMagneticFieldResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "WireMagneticFieldResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { WireMagneticFieldResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "WireMagneticFieldResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"wire-magnetic-field\""
                  },
                  {
                    "name": "wireId",
                    "type": "string"
                  },
                  {
                    "name": "geometry",
                    "type": "WireGeometry"
                  },
                  {
                    "name": "point",
                    "type": "Vector2D"
                  },
                  {
                    "name": "vector",
                    "type": "Vector3D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "directionLabel",
                    "type": "\"out-of-page\" | \"into-page\" | \"in-plane\" | \"zero\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { WireMagneticFieldResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-magneticsuperpositionresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "MagneticSuperpositionResult",
              "title": "MagneticSuperpositionResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "MagneticSuperpositionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MagneticSuperpositionResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MagneticSuperpositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"magnetic-superposition\""
                  },
                  {
                    "name": "point",
                    "type": "Vector2D"
                  },
                  {
                    "name": "vector",
                    "type": "Vector3D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "contributions",
                    "type": "readonly WireMagneticFieldResult[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MagneticSuperpositionResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-ampereforceresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "AmpereForceResult",
              "title": "AmpereForceResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "AmpereForceResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AmpereForceResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AmpereForceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ampere-force\""
                  },
                  {
                    "name": "force",
                    "type": "Vector3D"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AmpereForceResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-parallelwiresforceresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ParallelWiresForceResult",
              "title": "ParallelWiresForceResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ParallelWiresForceResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ParallelWiresForceResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ParallelWiresForceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"parallel-wires-force\""
                  },
                  {
                    "name": "forcePerMeter",
                    "type": "number"
                  },
                  {
                    "name": "totalForce",
                    "type": "number"
                  },
                  {
                    "name": "interaction",
                    "type": "\"attractive\" | \"repulsive\" | \"zero\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ParallelWiresForceResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-magnetictorqueresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "MagneticTorqueResult",
              "title": "MagneticTorqueResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "MagneticTorqueResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MagneticTorqueResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MagneticTorqueResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"magnetic-torque\""
                  },
                  {
                    "name": "torque",
                    "type": "number"
                  },
                  {
                    "name": "magneticMoment",
                    "type": "number"
                  },
                  {
                    "name": "potentialEnergy",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MagneticTorqueResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-lorentzmotionresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "LorentzMotionResult",
              "title": "LorentzMotionResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "LorentzMotionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LorentzMotionResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LorentzMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lorentz-motion\""
                  },
                  {
                    "name": "force",
                    "type": "Vector3D"
                  },
                  {
                    "name": "forceMagnitude",
                    "type": "number"
                  },
                  {
                    "name": "vParallel",
                    "type": "number"
                  },
                  {
                    "name": "vPerpendicular",
                    "type": "number"
                  },
                  {
                    "name": "orbitRadius",
                    "type": "number | null"
                  },
                  {
                    "name": "cyclotronPeriod",
                    "type": "number | null"
                  },
                  {
                    "name": "cyclotronFrequency",
                    "type": "number | null"
                  },
                  {
                    "name": "helicalPitch",
                    "type": "number | null"
                  },
                  {
                    "name": "trajectoryType",
                    "type": "\"straight\" | \"circular\" | \"helical\""
                  },
                  {
                    "name": "samplePoints",
                    "type": "readonly Vector2D[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LorentzMotionResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-velocityselectorresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "VelocitySelectorResult",
              "title": "VelocitySelectorResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "VelocitySelectorResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { VelocitySelectorResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "VelocitySelectorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"velocity-selector\""
                  },
                  {
                    "name": "selectedVelocity",
                    "type": "number"
                  },
                  {
                    "name": "massSpectrometerRadius",
                    "type": "number | null"
                  },
                  {
                    "name": "chargeToMassRatio",
                    "type": "number | null"
                  },
                  {
                    "name": "netForce",
                    "type": "number"
                  },
                  {
                    "name": "isUndeflected",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { VelocitySelectorResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-magneticfluxresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "MagneticFluxResult",
              "title": "MagneticFluxResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "MagneticFluxResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MagneticFluxResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MagneticFluxResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"magnetic-flux\""
                  },
                  {
                    "name": "flux",
                    "type": "number"
                  },
                  {
                    "name": "fluxPerTurn",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MagneticFluxResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-inducedemfresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "InducedEmfResult",
              "title": "InducedEmfResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "InducedEmfResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { InducedEmfResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "InducedEmfResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"induced-emf\""
                  },
                  {
                    "name": "initialFlux",
                    "type": "number"
                  },
                  {
                    "name": "finalFlux",
                    "type": "number"
                  },
                  {
                    "name": "deltaFlux",
                    "type": "number"
                  },
                  {
                    "name": "emf",
                    "type": "number"
                  },
                  {
                    "name": "magnitude",
                    "type": "number"
                  },
                  {
                    "name": "inducedCurrent",
                    "type": "number | null"
                  },
                  {
                    "name": "transferredCharge",
                    "type": "number | null"
                  },
                  {
                    "name": "lenzDirection",
                    "type": "\"opposes-increase\" | \"opposes-decrease\" | \"none\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { InducedEmfResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-slidingrodresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SlidingRodResult",
              "title": "SlidingRodResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SlidingRodResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SlidingRodResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SlidingRodResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"sliding-rod-rails\""
                  },
                  {
                    "name": "inducedEmf",
                    "type": "number"
                  },
                  {
                    "name": "inducedCurrent",
                    "type": "number"
                  },
                  {
                    "name": "ampereBrakingForce",
                    "type": "number"
                  },
                  {
                    "name": "netAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "terminalVelocity",
                    "type": "number | null"
                  },
                  {
                    "name": "thermalPower",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SlidingRodResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-selfinductanceresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SelfInductanceResult",
              "title": "SelfInductanceResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SelfInductanceResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SelfInductanceResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SelfInductanceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"self-inductance\""
                  },
                  {
                    "name": "inductance",
                    "type": "number"
                  },
                  {
                    "name": "selfInducedEmf",
                    "type": "number"
                  },
                  {
                    "name": "magneticEnergy",
                    "type": "number"
                  },
                  {
                    "name": "energyDensity",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SelfInductanceResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-rlcseriesresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "RlcSeriesResult",
              "title": "RlcSeriesResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "RlcSeriesResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RlcSeriesResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RlcSeriesResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"rlc-series-ac\""
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "zL",
                    "type": "number"
                  },
                  {
                    "name": "zC",
                    "type": "number"
                  },
                  {
                    "name": "impedance",
                    "type": "number"
                  },
                  {
                    "name": "phaseAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "phaseAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "currentRms",
                    "type": "number"
                  },
                  {
                    "name": "currentPeak",
                    "type": "number"
                  },
                  {
                    "name": "voltagePeak",
                    "type": "number"
                  },
                  {
                    "name": "uR",
                    "type": "number"
                  },
                  {
                    "name": "uL",
                    "type": "number"
                  },
                  {
                    "name": "uC",
                    "type": "number"
                  },
                  {
                    "name": "activePower",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RlcSeriesResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-acgeneratorresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "AcGeneratorResult",
              "title": "AcGeneratorResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "AcGeneratorResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AcGeneratorResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AcGeneratorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ac-generator-output\""
                  },
                  {
                    "name": "phases",
                    "type": "3 | 1"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "angularFrequency",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "peakEmf",
                    "type": "number"
                  },
                  {
                    "name": "rmsEmf",
                    "type": "number"
                  },
                  {
                    "name": "lineVoltageRms",
                    "type": "number"
                  },
                  {
                    "name": "phaseVoltageRms",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AcGeneratorResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-transformerresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "TransformerResult",
              "title": "TransformerResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "TransformerResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { TransformerResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TransformerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"transformer-analysis\""
                  },
                  {
                    "name": "turnsRatio",
                    "type": "number"
                  },
                  {
                    "name": "mode",
                    "type": "\"step-up\" | \"step-down\" | \"isolation\""
                  },
                  {
                    "name": "secondaryVoltage",
                    "type": "number"
                  },
                  {
                    "name": "secondaryCurrent",
                    "type": "number | null"
                  },
                  {
                    "name": "primaryCurrent",
                    "type": "number | null"
                  },
                  {
                    "name": "outputPower",
                    "type": "number | null"
                  },
                  {
                    "name": "inputPower",
                    "type": "number | null"
                  },
                  {
                    "name": "powerLoss",
                    "type": "number | null"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TransformerResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-powertransmissionresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "PowerTransmissionResult",
              "title": "PowerTransmissionResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "PowerTransmissionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PowerTransmissionResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PowerTransmissionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"power-transmission\""
                  },
                  {
                    "name": "current",
                    "type": "number"
                  },
                  {
                    "name": "powerLoss",
                    "type": "number"
                  },
                  {
                    "name": "deliveredPower",
                    "type": "number"
                  },
                  {
                    "name": "voltageDrop",
                    "type": "number"
                  },
                  {
                    "name": "efficiency",
                    "type": "number"
                  },
                  {
                    "name": "requiredVoltageBoostForTargetLoss",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PowerTransmissionResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-lcoscillatorresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "LcOscillatorResult",
              "title": "LcOscillatorResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "LcOscillatorResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LcOscillatorResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LcOscillatorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lc-oscillator-analysis\""
                  },
                  {
                    "name": "angularFrequency",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "maxCurrent",
                    "type": "number"
                  },
                  {
                    "name": "maxVoltage",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergy",
                    "type": "number"
                  },
                  {
                    "name": "dampingCoefficient",
                    "type": "number"
                  },
                  {
                    "name": "dampedAngularFrequency",
                    "type": "number | null"
                  },
                  {
                    "name": "regime",
                    "type": "\"ideal\" | \"underdamped\" | \"critically-damped\" | \"overdamped\""
                  },
                  {
                    "name": "sampleSeries",
                    "type": "readonly { readonly t: number; readonly q: number; readonly i: number; readonly electricEnergy: number; readonly magneticEnergy: number; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LcOscillatorResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-emspectrumband",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "EmSpectrumBand",
              "title": "EmSpectrumBand (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "EmSpectrumBand"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { EmSpectrumBand } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EmSpectrumBand",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EmSpectrumBand } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-emwaveresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "EmWaveResult",
              "title": "EmWaveResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "EmWaveResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { EmWaveResult } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EmWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"em-wave-analysis\""
                  },
                  {
                    "name": "speed",
                    "type": "number"
                  },
                  {
                    "name": "wavelength",
                    "type": "number"
                  },
                  {
                    "name": "wavenumber",
                    "type": "number"
                  },
                  {
                    "name": "angularFrequency",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "electricAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "magneticAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "averageIntensity",
                    "type": "number"
                  },
                  {
                    "name": "radiationPressureAbsorbed",
                    "type": "number"
                  },
                  {
                    "name": "band",
                    "type": "EmSpectrumBand"
                  },
                  {
                    "name": "photonEnergyEv",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EmWaveResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-themeid",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ThemeId",
              "title": "ThemeId (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ThemeId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeId } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeId } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-thememeta",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ThemeMeta"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeMeta } from 'fastelectromagnetics/types';",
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
                    "type": "\"textbook\" | \"editorial\" | \"technical\" | \"presentation\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeMeta } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-themeslots",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ThemeSlots"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeSlots } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import type { ThemeSlots } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-themespec",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ThemeSpec",
              "title": "ThemeSpec (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ThemeSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeSpec } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import type { ThemeSpec } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-bounds",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Bounds",
              "title": "Bounds (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Bounds"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Bounds } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import type { Bounds } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-padding",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Padding",
              "title": "Padding (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Padding"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Padding } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Padding",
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
              "exampleCode": "import type { Padding } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-viewport",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "Viewport",
              "title": "Viewport (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "Viewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Viewport } from 'fastelectromagnetics/types';",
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
                    "name": "bounds",
                    "type": "Bounds"
                  },
                  {
                    "name": "padding",
                    "type": "Padding"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Viewport } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-primitiverole",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "PrimitiveRole",
              "title": "PrimitiveRole (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "PrimitiveRole"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PrimitiveRole } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PrimitiveRole",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PrimitiveRole } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-baseprimitive",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "BasePrimitive",
              "title": "BasePrimitive (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "BasePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BasePrimitive } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BasePrimitive",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "role",
                    "type": "PrimitiveRole | undefined",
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
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BasePrimitive } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-lineprimitive",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "LinePrimitive",
              "title": "LinePrimitive (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "LinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LinePrimitive } from 'fastelectromagnetics/types';",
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
                    "name": "from",
                    "type": "Vector2D"
                  },
                  {
                    "name": "to",
                    "type": "Vector2D"
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "role",
                    "type": "PrimitiveRole | undefined",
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
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LinePrimitive } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-arrowprimitive",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ArrowPrimitive",
              "title": "ArrowPrimitive (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ArrowPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ArrowPrimitive } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ArrowPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"arrow\""
                  },
                  {
                    "name": "from",
                    "type": "Vector2D"
                  },
                  {
                    "name": "to",
                    "type": "Vector2D"
                  },
                  {
                    "name": "headSize",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "role",
                    "type": "PrimitiveRole | undefined",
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
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ArrowPrimitive } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-polylineprimitive",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "PolylinePrimitive",
              "title": "PolylinePrimitive (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "PolylinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PolylinePrimitive } from 'fastelectromagnetics/types';",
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
                    "name": "points",
                    "type": "readonly Vector2D[]"
                  },
                  {
                    "name": "closed",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "role",
                    "type": "PrimitiveRole | undefined",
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
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolylinePrimitive } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-polygonprimitive",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "PolygonPrimitive",
              "title": "PolygonPrimitive (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "PolygonPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PolygonPrimitive } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PolygonPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"polygon\""
                  },
                  {
                    "name": "points",
                    "type": "readonly Vector2D[]"
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "role",
                    "type": "PrimitiveRole | undefined",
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
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolygonPrimitive } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-circleprimitive",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "CirclePrimitive",
              "title": "CirclePrimitive (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "CirclePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CirclePrimitive } from 'fastelectromagnetics/types';",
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
                    "name": "center",
                    "type": "Vector2D"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  },
                  {
                    "name": "radiusSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "role",
                    "type": "PrimitiveRole | undefined",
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
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CirclePrimitive } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-arcprimitive",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ArcPrimitive",
              "title": "ArcPrimitive (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ArcPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ArcPrimitive } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ArcPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"arc\""
                  },
                  {
                    "name": "center",
                    "type": "Vector2D"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  },
                  {
                    "name": "startAngle",
                    "type": "number"
                  },
                  {
                    "name": "endAngle",
                    "type": "number"
                  },
                  {
                    "name": "radiusSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "role",
                    "type": "PrimitiveRole | undefined",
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
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ArcPrimitive } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-rectprimitive",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "RectPrimitive",
              "title": "RectPrimitive (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "RectPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RectPrimitive } from 'fastelectromagnetics/types';",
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
                    "name": "at",
                    "type": "Vector2D"
                  },
                  {
                    "name": "rectWidth",
                    "type": "number"
                  },
                  {
                    "name": "rectHeight",
                    "type": "number"
                  },
                  {
                    "name": "rx",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "role",
                    "type": "PrimitiveRole | undefined",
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
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RectPrimitive } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-textprimitive",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "TextPrimitive",
              "title": "TextPrimitive (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "TextPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { TextPrimitive } from 'fastelectromagnetics/types';",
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
                    "name": "at",
                    "type": "Vector2D"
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
                    "name": "fontSize",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "align",
                    "type": "\"start\" | \"end\" | \"middle\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "baseline",
                    "type": "\"hanging\" | \"middle\" | \"alphabetic\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "fontWeight",
                    "type": "\"normal\" | \"medium\" | \"semibold\" | \"bold\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "role",
                    "type": "PrimitiveRole | undefined",
                    "optional": true
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TextPrimitive } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-emsymboltype",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "EmSymbolType",
              "title": "EmSymbolType (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "EmSymbolType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { EmSymbolType } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EmSymbolType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EmSymbolType } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-symbolprimitive",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SymbolPrimitive",
              "title": "SymbolPrimitive (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SymbolPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SymbolPrimitive } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SymbolPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"symbol\""
                  },
                  {
                    "name": "symbol",
                    "type": "EmSymbolType"
                  },
                  {
                    "name": "at",
                    "type": "Vector2D"
                  },
                  {
                    "name": "size",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "role",
                    "type": "PrimitiveRole | undefined",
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
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SymbolPrimitive } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-sceneprimitive",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "ScenePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ScenePrimitive } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ScenePrimitive } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-latexlabel",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "LatexLabel",
              "title": "LatexLabel (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "LatexLabel"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LatexLabel } from 'fastelectromagnetics/types';",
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
                    "name": "text",
                    "type": "string"
                  },
                  {
                    "name": "latex",
                    "type": "string"
                  },
                  {
                    "name": "at",
                    "type": "Vector2D"
                  },
                  {
                    "name": "screenPoint",
                    "type": "Vector2D"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LatexLabel } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-scenebuilderoptions",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SceneBuilderOptions",
              "title": "SceneBuilderOptions (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SceneBuilderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneBuilderOptions } from 'fastelectromagnetics/types';",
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
                    "name": "bounds",
                    "type": "Bounds | undefined",
                    "optional": true
                  },
                  {
                    "name": "padding",
                    "type": "Partial<Padding> | undefined",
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilderOptions } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-hittestresult",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "HitTestResult",
              "title": "HitTestResult (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "HitTestResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HitTestResult } from 'fastelectromagnetics/types';",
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
                    "type": "string | null"
                  },
                  {
                    "name": "primitiveId",
                    "type": "string | null"
                  },
                  {
                    "name": "primitiveKind",
                    "type": "\"symbol\" | \"line\" | \"arrow\" | \"polyline\" | \"polygon\" | \"circle\" | \"arc\" | \"rect\" | \"text\" | null"
                  },
                  {
                    "name": "distancePx",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HitTestResult } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-tablecolumn",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "TableColumn",
              "title": "TableColumn (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "TableColumn"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { TableColumn } from 'fastelectromagnetics/types';",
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
                    "type": "\"center\" | \"left\" | \"right\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TableColumn } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-tabledata",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "TableData",
              "title": "TableData (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "TableData"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { TableData } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TableData",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"table\""
                  },
                  {
                    "name": "title",
                    "type": "string | undefined",
                    "optional": true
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
              "exampleCode": "import type { TableData } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastelectromagnetics-serializedenvelope",
              "groupId": "fastelectromagnetics-sdk-types",
              "name": "SerializedEnvelope",
              "title": "SerializedEnvelope (fastelectromagnetics/types)",
              "kind": "type",
              "subpath": "fastelectromagnetics/types",
              "exportSubpaths": [
                "fastelectromagnetics/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "type",
                "targetObject": "SerializedEnvelope"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastelectromagnetics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/types) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/types",
                  "purpose": "Subpath export fastelectromagnetics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SerializedEnvelope } from 'fastelectromagnetics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SerializedEnvelope",
                "fields": [
                  {
                    "name": "schemaVersion",
                    "type": "\"2.0\""
                  },
                  {
                    "name": "package",
                    "type": "\"fastelectromagnetics\""
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SerializedEnvelope } from 'fastelectromagnetics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            }
          ]
        }
      ]
    },
    {
      "id": "fastelectromagnetics-internal",
      "scope": "internal",
      "pillarKind": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastelectromagnetics-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "fastelectromagnetics-internal-scene-ir-ts",
              "groupId": "fastelectromagnetics-internal-modules",
              "name": "internal/scene-ir.ts",
              "title": "Module nội bộ scene-ir.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/scene-ir.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastelectromagnetics.",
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
              "id": "fastelectromagnetics-internal-utils-freeze-ts",
              "groupId": "fastelectromagnetics-internal-modules",
              "name": "internal/utils/freeze.ts",
              "title": "Module nội bộ utils/freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastelectromagnetics.",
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
              "id": "fastelectromagnetics-internal-validation-index-ts",
              "groupId": "fastelectromagnetics-internal-modules",
              "name": "internal/validation/index.ts",
              "title": "Module nội bộ validation/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastelectromagnetics.",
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
