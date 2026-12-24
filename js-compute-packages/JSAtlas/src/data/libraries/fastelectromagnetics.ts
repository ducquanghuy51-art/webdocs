import type { JsLibrary } from '../../types/atlas';

export const fastelectromagneticsLibrary: JsLibrary = {
  "id": "fastelectromagnetics",
  "name": "FastElectromagnetics",
  "packageName": "fastelectromagnetics",
  "version": "2.0.0",
  "description": "Tĩnh điện học, mạch điện DC/AC, từ trường, lực Lorentz, cảm ứng điện từ & sóng điện từ kèm SceneIR.",
  "stats": {
    "computeCount": 50,
    "sceneBuilderCount": 22,
    "typeCount": 106,
    "internalCount": 3,
    "visualExampleCount": 3,
    "handwrittenMweCount": 3,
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
              "entryPointRole": "core",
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
                "signature": "createPointCharge(id: Identifier, q: number, position: Vector2D, options?: PointChargeOptions): PointCharge",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createPointCharge } from 'fastelectromagnetics';\n\nconst q1 = createPointCharge('q1', 4e-6, [0, 0]);\nreturn q1;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "ElectricDipole"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createElectricDipole } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createElectricDipole } from 'fastelectromagnetics';\n\nreturn { exported: typeof createElectricDipole, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "Capacitor"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createCapacitor } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCapacitor } from 'fastelectromagnetics';\n\nreturn { exported: typeof createCapacitor, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "ChargedParticle"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createChargedParticle } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createChargedParticle } from 'fastelectromagnetics';\n\nreturn { exported: typeof createChargedParticle, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "computeCoulombForce(target: PointCharge, sources: readonly PointCharge[]): CoulombForceResult",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createPointCharge, computeCoulombForce } from 'fastelectromagnetics';\n\nconst q1 = createPointCharge('q1', 4e-6, [0, 0]);\nconst q2 = createPointCharge('q2', 1e-6, [0.3, 0]);\nconst res = computeCoulombForce(q2, [q1]);\nreturn { magnitude: res.magnitude, fx: res.force[0], fy: res.force[1] };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến.",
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
                  "code": "import { createPointCharge, computeCoulombForce } from 'fastelectromagnetics';\nimport { createSceneBuilder } from 'fastelectromagnetics/ir';\nimport { renderSvg } from 'fastelectromagnetics/svg';\n\nconst q1 = createPointCharge('q1', 4e-6, [0, 0]);\nconst q2 = createPointCharge('q2', 1e-6, [0.3, 0]);\nconst res = computeCoulombForce(q2, [q1]);\nconst scene = createSceneBuilder({ width: 520, height: 240, theme: 'sgk-vietnam' })\n  .setViewport({ x: [-0.2, 0.6], y: [-0.2, 0.2] })\n  .addCircle({ id: 'q1', center: [0, 0], radiusPx: 10, fill: '#ef4444' })\n  .addCircle({ id: 'q2', center: [0.3, 0], radiusPx: 8, fill: '#f97316' })\n  .addLine({ id: 'force', from: [0.3, 0], to: [0.3 + res.force[0] * 0.4, 0], stroke: '#0284c7', width: 3 })\n  .build();\nconst svg = renderSvg(scene, { includeBackground: true });\nreturn { svg, scene };",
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "ChargeEquilibrium"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveChargeEquilibrium } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "ChargeEquilibriumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ChargeEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'charge-equilibrium'"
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
                    "type": "'unstable-electrostatic'"
                  },
                  {
                    "name": "locationType",
                    "type": "'between' | 'outside-near-first' | 'outside-near-second'"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveChargeEquilibrium } from 'fastelectromagnetics';\n\nreturn { exported: typeof solveChargeEquilibrium, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ChargeEquilibriumResult (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "ChargedPendulum"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveChargedPendulum } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveChargedPendulum } from 'fastelectromagnetics';\n\nreturn { exported: typeof solveChargedPendulum, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "ElectricField"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeElectricField } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeElectricField } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeElectricField, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "findZeroElectricField"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { findZeroElectricField } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "ZeroElectricFieldResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ZeroElectricFieldResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'zero-electric-field'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { findZeroElectricField } from 'fastelectromagnetics';\n\nreturn { exported: typeof findZeroElectricField, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ZeroElectricFieldResult (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "ElectricPotential"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeElectricPotential } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeElectricPotential } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeElectricPotential, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "simulate",
                "targetObject": "ParticleInElectricField"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { simulateParticleInElectricField } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { simulateParticleInElectricField } from 'fastelectromagnetics';\n\nreturn { exported: typeof simulateParticleInElectricField, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "ParallelPlateCapacitor"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeParallelPlateCapacitor } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeParallelPlateCapacitor } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeParallelPlateCapacitor, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "combineCapacitors"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { combineCapacitors } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "CapacitorCombinationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CapacitorCombinationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'capacitor-combination'"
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
                    "type": "readonly {"
                  },
                  {
                    "name": "id",
                    "type": "Identifier"
                  },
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
                    "name": "energy",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { combineCapacitors } from 'fastelectromagnetics';\n\nreturn { exported: typeof combineCapacitors, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CapacitorCombinationResult (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "CapacitorRedistribution"
              },
              "summary": "Biểu tượng function thuộc nhóm Tĩnh điện học, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveCapacitorRedistribution } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "CapacitorRedistributionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CapacitorRedistributionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'capacitor-redistribution'"
                  },
                  {
                    "name": "polarity",
                    "type": "'same' | 'opposite'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveCapacitorRedistribution } from 'fastelectromagnetics';\n\nreturn { exported: typeof solveCapacitorRedistribution, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CapacitorRedistributionResult (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "Resistor"
              },
              "summary": "Biểu tượng function thuộc nhóm Mạch điện Một chiều (DC), export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createResistor } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createResistor } from 'fastelectromagnetics';\n\nreturn { exported: typeof createResistor, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "VoltageSource"
              },
              "summary": "Biểu tượng function thuộc nhóm Mạch điện Một chiều (DC), export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createVoltageSource } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createVoltageSource } from 'fastelectromagnetics';\n\nreturn { exported: typeof createVoltageSource, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "OhmsLawClosedCircuit"
              },
              "summary": "Biểu tượng function thuộc nhóm Mạch điện Một chiều (DC), export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveOhmsLawClosedCircuit } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveOhmsLawClosedCircuit } from 'fastelectromagnetics';\n\nreturn { exported: typeof solveOhmsLawClosedCircuit, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "DcNetwork"
              },
              "summary": "Biểu tượng function thuộc nhóm Mạch điện Một chiều (DC), export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveDcNetwork } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "DcNetworkResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DcNetworkResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'dc-network-solution'"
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
                    "type": "readonly {"
                  },
                  {
                    "name": "id",
                    "type": "Identifier"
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
                    "name": "current",
                    "type": "number"
                  },
                  {
                    "name": "voltageDrop",
                    "type": "number"
                  },
                  {
                    "name": "power",
                    "type": "number"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveDcNetwork } from 'fastelectromagnetics';\n\nreturn { exported: typeof solveDcNetwork, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DcNetworkResult (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "CircuitBranch"
              },
              "summary": "Biểu tượng function thuộc nhóm Mạch điện Một chiều (DC), export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveCircuitBranch } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveCircuitBranch } from 'fastelectromagnetics';\n\nreturn { exported: typeof solveCircuitBranch, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "combineSources"
              },
              "summary": "Biểu tượng function thuộc nhóm Mạch điện Một chiều (DC), export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { combineSources } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { combineSources } from 'fastelectromagnetics';\n\nreturn { exported: typeof combineSources, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "check",
                "targetObject": "WheatstoneBalanced"
              },
              "summary": "Biểu tượng function thuộc nhóm Mạch điện Một chiều (DC), export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isWheatstoneBalanced } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isWheatstoneBalanced } from 'fastelectromagnetics';\n\nreturn { exported: typeof isWheatstoneBalanced, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "FaradayElectrolysis"
              },
              "summary": "Biểu tượng function thuộc nhóm Mạch điện Một chiều (DC), export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeFaradayElectrolysis } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeFaradayElectrolysis } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeFaradayElectrolysis, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "CurrentWire"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createCurrentWire } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCurrentWire } from 'fastelectromagnetics';\n\nreturn { exported: typeof createCurrentWire, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "MagneticField"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createMagneticField } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createMagneticField } from 'fastelectromagnetics';\n\nreturn { exported: typeof createMagneticField, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "CoilLoop"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createCoilLoop } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCoilLoop } from 'fastelectromagnetics';\n\nreturn { exported: typeof createCoilLoop, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "WireMagneticField"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeWireMagneticField } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeWireMagneticField } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeWireMagneticField, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "superposeMagneticFields"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { superposeMagneticFields } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { superposeMagneticFields } from 'fastelectromagnetics';\n\nreturn { exported: typeof superposeMagneticFields, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "AmpereForce"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeAmpereForce } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeAmpereForce } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeAmpereForce, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "ParallelWiresForce"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeParallelWiresForce } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeParallelWiresForce } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeParallelWiresForce, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "MagneticTorque"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeMagneticTorque } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "MagneticTorqueResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MagneticTorqueResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'magnetic-torque'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeMagneticTorque } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeMagneticTorque, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MagneticTorqueResult (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "LorentzForce"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeLorentzForce } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeLorentzForce } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeLorentzForce, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "VelocitySelector"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveVelocitySelector } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveVelocitySelector } from 'fastelectromagnetics';\n\nreturn { exported: typeof solveVelocitySelector, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "MagneticFlux"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeMagneticFlux } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "MagneticFluxResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MagneticFluxResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'magnetic-flux'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeMagneticFlux } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeMagneticFlux, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MagneticFluxResult (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "InducedEmf"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeInducedEmf } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeInducedEmf } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeInducedEmf, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "SlidingRodOnRails"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveSlidingRodOnRails } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveSlidingRodOnRails } from 'fastelectromagnetics';\n\nreturn { exported: typeof solveSlidingRodOnRails, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "SelfInductance"
              },
              "summary": "Biểu tượng function thuộc nhóm Từ trường & Lực Lorentz, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSelfInductance } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeSelfInductance } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeSelfInductance, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "RlcCircuit"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRlcCircuit } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRlcCircuit } from 'fastelectromagnetics';\n\nreturn { exported: typeof createRlcCircuit, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "Transformer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createTransformer } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "json",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createTransformer } from 'fastelectromagnetics';\n\nreturn { exported: typeof createTransformer, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (json) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "AcGenerator"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createAcGenerator } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createAcGenerator } from 'fastelectromagnetics';\n\nreturn { exported: typeof createAcGenerator, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "LcOscillator"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createLcOscillator } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createLcOscillator } from 'fastelectromagnetics';\n\nreturn { exported: typeof createLcOscillator, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "create",
                "targetObject": "EmWave"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createEmWave } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createEmWave } from 'fastelectromagnetics';\n\nreturn { exported: typeof createEmWave, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (entity) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "RlcSeries"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveRlcSeries } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveRlcSeries } from 'fastelectromagnetics';\n\nreturn { exported: typeof solveRlcSeries, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "check",
                "targetObject": "RlcResonant"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isRlcResonant } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isRlcResonant } from 'fastelectromagnetics';\n\nreturn { exported: typeof isRlcResonant, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "AcGenerator"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeAcGenerator } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "AcGeneratorResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AcGeneratorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ac-generator-output'"
                  },
                  {
                    "name": "phases",
                    "type": "1 | 3"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeAcGenerator } from 'fastelectromagnetics';\n\nreturn { exported: typeof computeAcGenerator, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AcGeneratorResult (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "Transformer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveTransformer } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "TransformerResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TransformerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'transformer-analysis'"
                  },
                  {
                    "name": "turnsRatio",
                    "type": "number"
                  },
                  {
                    "name": "mode",
                    "type": "'step-up' | 'step-down' | 'isolation'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveTransformer } from 'fastelectromagnetics';\n\nreturn { exported: typeof solveTransformer, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TransformerResult (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "PowerTransmission"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solvePowerTransmission } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solvePowerTransmission } from 'fastelectromagnetics';\n\nreturn { exported: typeof solvePowerTransmission, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "solve",
                "targetObject": "LcOscillator"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveLcOscillator } from 'fastelectromagnetics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveLcOscillator } from 'fastelectromagnetics';\n\nreturn { exported: typeof solveLcOscillator, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (metrics) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "classifyEmSpectrum"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { classifyEmSpectrum } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "EmSpectrumBand"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EmSpectrumBand",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { classifyEmSpectrum } from 'fastelectromagnetics';\n\nreturn { exported: typeof classifyEmSpectrum, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EmSpectrumBand (metrics) bất biến."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "analyze",
                "targetObject": "EmWave"
              },
              "summary": "Biểu tượng function thuộc nhóm Dòng điện Xoay chiều & Sóng ĐT, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeEmWave } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "EmWaveResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EmWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'em-wave-analysis'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeEmWave } from 'fastelectromagnetics';\n\nreturn { exported: typeof analyzeEmWave, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EmWaveResult (metrics) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "convert",
                "targetObject": "Unit"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convertUnit } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "UnitConversionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "UnitConversionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'unit-conversion'"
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
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { convertUnit } from 'fastelectromagnetics';\n\nreturn { exported: typeof convertUnit, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: UnitConversionResult (metrics) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { axesLayer } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { axesLayer } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof axesLayer, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { legendLayer } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { legendLayer } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof legendLayer, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSceneBuilder } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { createSceneBuilder } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof createSceneBuilder, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { createSceneBuilder } from 'fastelectromagnetics/ir';\nimport { renderSvg } from 'fastelectromagnetics/svg';\n\nconst scene = createSceneBuilder({ width: 480, height: 280, theme: 'sgk-vietnam' })\n  .setViewport({ x: [-3, 3], y: [-2, 2] })\n  .addCircle({ id: 'q1', center: [-1, 0], radiusPx: 10, fill: '#dc2626' })\n  .addCircle({ id: 'q2', center: [1, 0], radiusPx: 10, fill: '#2563eb' })\n  .build();\nreturn { svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "ElectricFieldScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildElectricFieldScene } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { buildElectricFieldScene } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof buildElectricFieldScene, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "LorentzOrbitScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildLorentzOrbitScene } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { buildLorentzOrbitScene } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof buildLorentzOrbitScene, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "RlcFresnelScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildRlcFresnelScene } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { buildRlcFresnelScene } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof buildRlcFresnelScene, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "EmWaveScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildEmWaveScene } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { buildEmWaveScene } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof buildEmWaveScene, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "CircuitSchematicScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildCircuitSchematicScene } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { buildCircuitSchematicScene } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof buildCircuitSchematicScene, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "scene",
                "targetObject": "WaveformPlotScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildWaveformPlotScene } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { buildWaveformPlotScene } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof buildWaveformPlotScene, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastelectromagnetics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/canvas) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/canvas",
                  "purpose": "Subpath export fastelectromagnetics/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'fastelectromagnetics/canvas';",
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
              "exampleCode": "import { renderCanvas } from 'fastelectromagnetics/canvas';\n\nreturn { exported: typeof renderCanvas, from: 'fastelectromagnetics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (canvas) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastelectromagnetics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/canvas) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/canvas",
                  "purpose": "Subpath export fastelectromagnetics/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'fastelectromagnetics/canvas';",
                "parameters": []
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { CanvasDriver } from 'fastelectromagnetics/canvas';\n\nreturn { exported: typeof CanvasDriver, from: 'fastelectromagnetics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (canvas) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { fitViewport } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { fitViewport } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof fitViewport, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toViewportPoint } from 'fastelectromagnetics/ir';",
                "parameters": [],
                "returnType": "Vector2D"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "Vector2D",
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
              "exampleCode": "import { toViewportPoint } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof toViewportPoint, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { niceTicks } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { niceTicks } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof niceTicks, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getSceneLatexLabels } from 'fastelectromagnetics/ir';",
                "parameters": [],
                "returnType": "readonly LatexLabel[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly LatexLabel[]",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier"
                  },
                  {
                    "name": "layerId",
                    "type": "Identifier"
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
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { getSceneLatexLabels } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof getSceneLatexLabels, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastelectromagnetics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/ir) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/ir",
                  "purpose": "Subpath export fastelectromagnetics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTestScene } from 'fastelectromagnetics/ir';",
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
                    "type": "Identifier | null"
                  },
                  {
                    "name": "primitiveId",
                    "type": "Identifier | null"
                  },
                  {
                    "name": "primitiveKind",
                    "type": "ScenePrimitive['kind'] | null"
                  },
                  {
                    "name": "distancePx",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { hitTestScene } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof hitTestScene, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastelectromagnetics/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/svg) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/svg",
                  "purpose": "Subpath export fastelectromagnetics/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderSvg } from 'fastelectromagnetics/svg';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { renderSvg } from 'fastelectromagnetics/svg';\n\nreturn { exported: typeof renderSvg, from: 'fastelectromagnetics/svg' };",
              "exampleCaption": "Đầu vào: tham số mẫu của renderSvg → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastelectromagnetics/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/svg) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/svg",
                  "purpose": "Subpath export fastelectromagnetics/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'fastelectromagnetics/svg';",
                "parameters": []
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { SvgDriver } from 'fastelectromagnetics/svg';\n\nreturn { exported: typeof SvgDriver, from: 'fastelectromagnetics/svg' };",
              "exampleCaption": "Đầu vào: tham số mẫu của SvgDriver → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastelectromagnetics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/serialization) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/serialization",
                  "purpose": "Subpath export fastelectromagnetics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { encodeJson } from 'fastelectromagnetics/serialization';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { encodeJson } from 'fastelectromagnetics/serialization';\n\nreturn { exported: typeof encodeJson, from: 'fastelectromagnetics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "format",
                "targetObject": "JsonEnvelope"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastelectromagnetics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/serialization) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/serialization",
                  "purpose": "Subpath export fastelectromagnetics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJsonEnvelope } from 'fastelectromagnetics/serialization';",
                "parameters": [],
                "returnType": "SerializedEnvelope<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SerializedEnvelope<T>",
                "fields": [
                  {
                    "name": "schemaVersion",
                    "type": "'2.0'"
                  },
                  {
                    "name": "package",
                    "type": "'fastelectromagnetics'"
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { decodeJsonEnvelope } from 'fastelectromagnetics/serialization';\n\nreturn { exported: typeof decodeJsonEnvelope, from: 'fastelectromagnetics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SerializedEnvelope<T> (json) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastelectromagnetics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/serialization) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/serialization",
                  "purpose": "Subpath export fastelectromagnetics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJson } from 'fastelectromagnetics/serialization';",
                "parameters": [],
                "returnType": "Readonly<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<T>",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { decodeJson } from 'fastelectromagnetics/serialization';\n\nreturn { exported: typeof decodeJson, from: 'fastelectromagnetics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Readonly<T> (json) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "compute",
                "targetObject": "toTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastelectromagnetics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/serialization) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/serialization",
                  "purpose": "Subpath export fastelectromagnetics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toTable } from 'fastelectromagnetics/serialization';",
                "parameters": []
              },
              "outputContract": {
                "kind": "table",
                "typeName": "unknown",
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
              "exampleCode": "import { toTable } from 'fastelectromagnetics/serialization';\n\nreturn { exported: typeof toTable, from: 'fastelectromagnetics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastelectromagnetics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics/serialization) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics/serialization",
                  "purpose": "Subpath export fastelectromagnetics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toCsv } from 'fastelectromagnetics/serialization';",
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
              "exampleCode": "import { toCsv } from 'fastelectromagnetics/serialization';\n\nreturn { exported: typeof toCsv, from: 'fastelectromagnetics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "format",
                "targetObject": "MathValue"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastelectromagnetics\".",
              "definition": "Thuộc hợp đồng công khai (fastelectromagnetics) của fastelectromagnetics v2.0.0.",
              "modules": [
                {
                  "name": "fastelectromagnetics",
                  "purpose": "Subpath export fastelectromagnetics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { formatMathValue } from 'fastelectromagnetics';",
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
              "exampleCode": "import { formatMathValue } from 'fastelectromagnetics';\n\nreturn { exported: typeof formatMathValue, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { VERSION } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION } from 'fastelectromagnetics';\n\nreturn { version: VERSION };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { VERSION_DATE } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION_DATE } from 'fastelectromagnetics';\n\nreturn { versionDate: VERSION_DATE };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { requireVersion } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "true"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "true",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, requireVersion } from 'fastelectromagnetics';\n\nrequireVersion('1.0.0');\nreturn { required: '>=1.0.0', current: VERSION, ok: true };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: true (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { configureGlobal } from 'fastelectromagnetics';",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastelectromagnetics';\n\nconfigureGlobal({ precision: 6 });\nreturn getGlobalSetup();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ResolvedGlobalSetup (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { getGlobalSetup } from 'fastelectromagnetics';",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastelectromagnetics';\n\nconfigureGlobal({ precision: 6 });\nreturn getGlobalSetup();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ResolvedGlobalSetup (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { createContext } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "FastElectromagneticsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastElectromagneticsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'em-context'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext } from 'fastelectromagnetics';\n\nconst ctx = createContext();\nreturn { created: true, methods: Object.getOwnPropertyNames(Object.getPrototypeOf(ctx)).filter((m) => m !== 'constructor').length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastElectromagneticsContext (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { defaultContext } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { defaultContext } from 'fastelectromagnetics';\n\nreturn { hasDefaultContext: Boolean(defaultContext), keys: Object.keys(defaultContext ?? {}).slice(0, 6) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "sdk",
                "targetObject": "PHYSICAL_CONSTANTS"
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
                "signature": "import { PHYSICAL_CONSTANTS } from 'fastelectromagnetics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { PHYSICAL_CONSTANTS } from 'fastelectromagnetics';\n\nreturn { exported: typeof PHYSICAL_CONSTANTS, from: 'fastelectromagnetics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { relativeLuminance } from 'fastelectromagnetics/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { relativeLuminance } from 'fastelectromagnetics/themes';\n\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  slate900: relativeLuminance('#0F172A'),\n  blue600: relativeLuminance('#2563EB'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { contrastRatio } from 'fastelectromagnetics/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { contrastRatio } from 'fastelectromagnetics/themes';\n\nreturn {\n  blackOnWhite: contrastRatio('#000000', '#FFFFFF'),\n  blueOnWhite: contrastRatio('#2563EB', '#FFFFFF'),\n  amberOnDark: contrastRatio('#F59E0B', '#0F172A'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "WcagAaCompliant"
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
                "signature": "import { isWcagAaCompliant } from 'fastelectromagnetics/themes';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isWcagAaCompliant } from 'fastelectromagnetics/themes';\n\nreturn { exported: typeof isWcagAaCompliant, from: 'fastelectromagnetics/themes' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "helper",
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
                "signature": "import { defineTheme } from 'fastelectromagnetics/themes';",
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
              "exampleCode": "import { defineTheme, getTheme, THEME_IDS } from 'fastelectromagnetics/themes';\n\nconst base = getTheme(THEME_IDS[0]);\nconst custom = typeof defineTheme === 'function' && defineTheme.length >= 2\n  ? defineTheme('atlas-custom', base)\n  : defineTheme({ ...base, id: 'atlas-custom', name: 'Atlas Custom' });\nreturn custom ?? base;",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "ThemeId"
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
                "signature": "import { isThemeId } from 'fastelectromagnetics/themes';",
                "parameters": [],
                "returnType": "value is ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "value is ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { isThemeId } from 'fastelectromagnetics/themes';\n\nreturn { exported: typeof isThemeId, from: 'fastelectromagnetics/themes' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { getTheme } from 'fastelectromagnetics/themes';",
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
              "exampleCode": "import { getTheme, THEME_IDS } from 'fastelectromagnetics/themes';\n\nreturn getTheme(THEME_IDS[0]);",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { resolveTheme } from 'fastelectromagnetics/themes';",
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
              "exampleCode": "import { resolveTheme, THEME_IDS } from 'fastelectromagnetics/themes';\n\nreturn resolveTheme(THEME_IDS[0]);",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { withTheme } from 'fastelectromagnetics/themes';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { withTheme, THEME_IDS } from 'fastelectromagnetics/themes';\n\nreturn withTheme(THEME_IDS[0], (scope) => ({ activeTheme: THEME_IDS[0], scope }));",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { resolveContrastSafeColor } from 'fastelectromagnetics/themes';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastelectromagnetics/themes';\n\nconst safe = resolveContrastSafeColor('#94A3B8', '#0F172A', '#FFFFFF', 4.5);\nreturn { safeColor: safe, contrastWithWhite: contrastRatio(safe, '#FFFFFF') };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { toThemeCssVars } from 'fastelectromagnetics/themes';",
                "parameters": [],
                "returnType": "Readonly<Record<string, string>>"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "Readonly<Record<string, string>>",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { toThemeCssVars, getTheme, THEME_IDS } from 'fastelectromagnetics/themes';\n\nreturn toThemeCssVars(getTheme(THEME_IDS[0]));",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "listThemes"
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
                "signature": "import { listThemes } from 'fastelectromagnetics/themes';",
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
              "exampleCode": "import { listThemes } from 'fastelectromagnetics/themes';\n\nreturn { exported: typeof listThemes, from: 'fastelectromagnetics/themes' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { THEME_IDS } from 'fastelectromagnetics/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEME_IDS } from 'fastelectromagnetics/themes';\n\nreturn { count: THEME_IDS.length, ids: THEME_IDS };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "theme",
                "targetObject": "readonly constant"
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
                "signature": "import { THEMES } from 'fastelectromagnetics/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEMES, THEME_IDS } from 'fastelectromagnetics/themes';\n\nconst first = THEMES[THEME_IDS[0]];\nreturn { totalThemes: THEME_IDS.length, firstTheme: THEME_IDS[0], ...first };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "error",
                "targetObject": "value is ErrorCode"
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
                "signature": "import { isFastElectromagneticsErrorCode } from 'fastelectromagnetics/errors';",
                "parameters": [],
                "returnType": "value is ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastElectromagneticsErrorCode } from 'fastelectromagnetics/errors';\n\nreturn { api: 'isFastElectromagneticsErrorCode', checkPlainError: isFastElectromagneticsErrorCode(new Error('demo')) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "em",
                "intent": "error",
                "targetObject": "value is FastElectromagneticsError"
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
                "signature": "import { isFastElectromagneticsError } from 'fastelectromagnetics/errors';",
                "parameters": [],
                "returnType": "value is FastElectromagneticsError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is FastElectromagneticsError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastElectromagneticsError } from 'fastelectromagnetics/errors';\n\nreturn { api: 'isFastElectromagneticsError', checkPlainError: isFastElectromagneticsError(new Error('demo')) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { FASTELECTROMAGNETICS_ERROR_CODES } from 'fastelectromagnetics/errors';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTELECTROMAGNETICS_ERROR_CODES } from 'fastelectromagnetics/errors';\n\nconst keys = typeof FASTELECTROMAGNETICS_ERROR_CODES === 'object' && FASTELECTROMAGNETICS_ERROR_CODES ? Object.keys(FASTELECTROMAGNETICS_ERROR_CODES) : [];\nreturn { totalCodes: keys.length, sample: keys.slice(0, 8) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { FastElectromagneticsError } from 'fastelectromagnetics/errors';",
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FastElectromagneticsError } from 'fastelectromagnetics/errors';\n\nreturn { errorClass: 'FastElectromagneticsError', isErrorSubclass: FastElectromagneticsError.prototype instanceof Error };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasRenderOptions } from 'fastelectromagnetics/canvas';",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastelectromagnetics/canvas';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastelectromagnetics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasRenderSummary } from 'fastelectromagnetics/canvas';",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastelectromagnetics/canvas';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastelectromagnetics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasLike } from 'fastelectromagnetics/canvas';",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasLike } from 'fastelectromagnetics/canvas';\n\nreturn { exported: typeof CanvasLike, from: 'fastelectromagnetics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasLike (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Canvas2DContextLike } from 'fastelectromagnetics/canvas';",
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
                  },
                  {
                    "name": "lineCap",
                    "type": "'butt' | 'round' | 'square'"
                  },
                  {
                    "name": "lineJoin",
                    "type": "'bevel' | 'round' | 'miter'"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastelectromagnetics/canvas';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastelectromagnetics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Canvas2DContextLike (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RenderOptions } from 'fastelectromagnetics/canvas';",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderOptions } from 'fastelectromagnetics/canvas';\n\nreturn { exported: typeof RenderOptions, from: 'fastelectromagnetics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PackageId } from 'fastelectromagnetics/ir';",
                "parameters": [],
                "returnType": "PackageId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PackageId } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof PackageId, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PackageId (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneIR } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { SceneIR } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof SceneIR, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneViewport } from 'fastelectromagnetics/ir';",
                "parameters": [],
                "returnType": "SceneViewport"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneViewport } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof SceneViewport, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneViewport (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLayer } from 'fastelectromagnetics/ir';",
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
                    "type": "Identifier"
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
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneLayer } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof SceneLayer, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLayerBase } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { SceneLayerBase } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof SceneLayerBase, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneMetadataValue } from 'fastelectromagnetics/ir';",
                "parameters": [],
                "returnType": "SceneMetadataValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneMetadataValue } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof SceneMetadataValue, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneMetadataValue (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneBuilder } from 'fastelectromagnetics/ir';",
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
              "exampleCode": "import { SceneBuilder } from 'fastelectromagnetics/ir';\n\nreturn { exported: typeof SceneBuilder, from: 'fastelectromagnetics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SvgRenderOptions } from 'fastelectromagnetics/svg';",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastelectromagnetics/svg';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastelectromagnetics/svg' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SvgRenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Identifier } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "Identifier"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Identifier } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof Identifier, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Identifier (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AngleUnit } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "AngleUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AngleUnit } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof AngleUnit, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AngleUnit (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Locale } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "Locale"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Locale",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Locale } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof Locale, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Locale (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Vector2D } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "Vector2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Vector2D",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Vector2D } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof Vector2D, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Vector2D (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Vector3D } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "Vector3D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Vector3D",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Vector3D } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof Vector3D, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Vector3D (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BaseEntity } from 'fastelectromagnetics/types';",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BaseEntity } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BaseEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Payload } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "Payload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Payload",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Payload } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof Payload, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Payload (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MathValue } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import { MathValue } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof MathValue, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BigRat } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import { BigRat } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof BigRat, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BigRat (math-value) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { GlobalSetupOptions } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "GlobalSetupOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetupOptions } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ResolvedGlobalSetup } from 'fastelectromagnetics/types';",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ResolvedGlobalSetup } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ResolvedGlobalSetup, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ResolvedGlobalSetup (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FastElectromagneticsContext } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "FastElectromagneticsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastElectromagneticsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'em-context'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FastElectromagneticsContext } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof FastElectromagneticsContext, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastElectromagneticsContext (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ContextOptions } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ContextOptions"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ContextOptions } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ContextOptions, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ContextOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ErrorCode } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorCode } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { ErrorDetails } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ErrorDetails"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorDetails",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorDetails } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { PhysicalUnit } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "PhysicalUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhysicalUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhysicalUnit } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof PhysicalUnit, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhysicalUnit (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { UnitConversionResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "UnitConversionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "UnitConversionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'unit-conversion'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { UnitConversionResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof UnitConversionResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: UnitConversionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PointCharge } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "PointCharge"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PointCharge } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof PointCharge, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PointCharge (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ElectricDipole } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ElectricDipole"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectricDipole } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ElectricDipole, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectricDipole (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Capacitor } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "Capacitor"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Capacitor } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof Capacitor, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Capacitor (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Resistor } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "Resistor"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Resistor } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof Resistor, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Resistor (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { VoltageSource } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "VoltageSource"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VoltageSource } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof VoltageSource, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: VoltageSource (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { WireGeometry } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "WireGeometry"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "WireGeometry",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { WireGeometry } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof WireGeometry, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: WireGeometry (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CurrentWire } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "CurrentWire"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CurrentWire } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof CurrentWire, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CurrentWire (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MagneticField } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "MagneticField"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MagneticField } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof MagneticField, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MagneticField (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CoilLoop } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "CoilLoop"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CoilLoop } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof CoilLoop, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoilLoop (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ChargedParticle } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ChargedParticle"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ChargedParticle } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ChargedParticle, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ChargedParticle (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RlcCircuit } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "RlcCircuit"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RlcCircuit } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof RlcCircuit, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RlcCircuit (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Transformer } from 'fastelectromagnetics/types';",
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Transformer } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof Transformer, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Transformer (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AcGenerator } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "AcGenerator"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AcGenerator",
                "fields": [
                  {
                    "name": "phases",
                    "type": "1 | 3"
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
                    "type": "'star' | 'delta' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AcGenerator } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof AcGenerator, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AcGenerator (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LcOscillator } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "LcOscillator"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LcOscillator } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof LcOscillator, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LcOscillator (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { EmWave } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "EmWave"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'x' | 'y' | 'z'"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EmWave } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof EmWave, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EmWave (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CoulombForceResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "CoulombForceResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CoulombForceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'coulomb-force'"
                  },
                  {
                    "name": "targetId",
                    "type": "Identifier"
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
                    "type": "readonly {"
                  },
                  {
                    "name": "sourceId",
                    "type": "Identifier"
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
                    "name": "distance",
                    "type": "number"
                  },
                  {
                    "name": "interaction",
                    "type": "'attractive' | 'repulsive'"
                  },
                  {
                    "name": "display",
                    "type": "MathValue"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CoulombForceResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof CoulombForceResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoulombForceResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ChargeEquilibriumResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ChargeEquilibriumResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ChargeEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'charge-equilibrium'"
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
                    "type": "'unstable-electrostatic'"
                  },
                  {
                    "name": "locationType",
                    "type": "'between' | 'outside-near-first' | 'outside-near-second'"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ChargeEquilibriumResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ChargeEquilibriumResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ChargeEquilibriumResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ChargedPendulumResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ChargedPendulumResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ChargedPendulumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'charged-pendulum'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ChargedPendulumResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ChargedPendulumResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ChargedPendulumResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ElectricFieldResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ElectricFieldResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectricFieldResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'electric-field'"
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
                    "type": "readonly {"
                  },
                  {
                    "name": "chargeId",
                    "type": "Identifier"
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
                    "name": "display",
                    "type": "MathValue"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectricFieldResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ElectricFieldResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectricFieldResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ZeroElectricFieldResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ZeroElectricFieldResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ZeroElectricFieldResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'zero-electric-field'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ZeroElectricFieldResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ZeroElectricFieldResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ZeroElectricFieldResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ElectricPotentialWorkResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ElectricPotentialWorkResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectricPotentialWorkResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'electric-potential-work'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectricPotentialWorkResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ElectricPotentialWorkResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectricPotentialWorkResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ParticleElectricMotionResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ParticleElectricMotionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ParticleElectricMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'particle-electric-motion'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ParticleElectricMotionResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ParticleElectricMotionResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ParticleElectricMotionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ParallelPlateCapacitorResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ParallelPlateCapacitorResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ParallelPlateCapacitorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'parallel-plate-capacitor'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ParallelPlateCapacitorResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ParallelPlateCapacitorResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ParallelPlateCapacitorResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CapacitorNetworkNode } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "CapacitorNetworkNode"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CapacitorNetworkNode",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CapacitorNetworkNode } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof CapacitorNetworkNode, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CapacitorNetworkNode (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CapacitorCombinationResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "CapacitorCombinationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CapacitorCombinationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'capacitor-combination'"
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
                    "type": "readonly {"
                  },
                  {
                    "name": "id",
                    "type": "Identifier"
                  },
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
                    "name": "energy",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CapacitorCombinationResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof CapacitorCombinationResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CapacitorCombinationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CapacitorRedistributionResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "CapacitorRedistributionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CapacitorRedistributionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'capacitor-redistribution'"
                  },
                  {
                    "name": "polarity",
                    "type": "'same' | 'opposite'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CapacitorRedistributionResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof CapacitorRedistributionResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CapacitorRedistributionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ClosedCircuitResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ClosedCircuitResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ClosedCircuitResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'closed-circuit-ohms-law'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ClosedCircuitResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ClosedCircuitResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ClosedCircuitResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CircuitBranchResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "CircuitBranchResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CircuitBranchResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'circuit-branch-ohms-law'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CircuitBranchResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof CircuitBranchResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CircuitBranchResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SourceCombinationResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "SourceCombinationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SourceCombinationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'source-combination'"
                  },
                  {
                    "name": "topology",
                    "type": "'series' | 'parallel' | 'mixed'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SourceCombinationResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof SourceCombinationResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SourceCombinationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { DcNetworkBranchInput } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "DcNetworkBranchInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DcNetworkBranchInput",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DcNetworkBranchInput } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof DcNetworkBranchInput, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DcNetworkBranchInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { DcNetworkResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "DcNetworkResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DcNetworkResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'dc-network-solution'"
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
                    "type": "readonly {"
                  },
                  {
                    "name": "id",
                    "type": "Identifier"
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
                    "name": "current",
                    "type": "number"
                  },
                  {
                    "name": "voltageDrop",
                    "type": "number"
                  },
                  {
                    "name": "power",
                    "type": "number"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DcNetworkResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof DcNetworkResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DcNetworkResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ElectrolysisResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ElectrolysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectrolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'faraday-electrolysis'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectrolysisResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ElectrolysisResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectrolysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { WireMagneticFieldResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "WireMagneticFieldResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "WireMagneticFieldResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'wire-magnetic-field'"
                  },
                  {
                    "name": "wireId",
                    "type": "Identifier"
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
                    "type": "'out-of-page' | 'into-page' | 'in-plane' | 'zero'"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { WireMagneticFieldResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof WireMagneticFieldResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: WireMagneticFieldResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MagneticSuperpositionResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "MagneticSuperpositionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MagneticSuperpositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'magnetic-superposition'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MagneticSuperpositionResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof MagneticSuperpositionResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MagneticSuperpositionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AmpereForceResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "AmpereForceResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AmpereForceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ampere-force'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AmpereForceResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof AmpereForceResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AmpereForceResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ParallelWiresForceResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ParallelWiresForceResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ParallelWiresForceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'parallel-wires-force'"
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
                    "type": "'attractive' | 'repulsive' | 'zero'"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ParallelWiresForceResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ParallelWiresForceResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ParallelWiresForceResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MagneticTorqueResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "MagneticTorqueResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MagneticTorqueResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'magnetic-torque'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MagneticTorqueResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof MagneticTorqueResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MagneticTorqueResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LorentzMotionResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "LorentzMotionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LorentzMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'lorentz-motion'"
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
                    "type": "'straight' | 'circular' | 'helical'"
                  },
                  {
                    "name": "samplePoints",
                    "type": "readonly Vector2D[]"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LorentzMotionResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof LorentzMotionResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LorentzMotionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { VelocitySelectorResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "VelocitySelectorResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "VelocitySelectorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'velocity-selector'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VelocitySelectorResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof VelocitySelectorResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: VelocitySelectorResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MagneticFluxResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "MagneticFluxResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MagneticFluxResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'magnetic-flux'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MagneticFluxResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof MagneticFluxResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MagneticFluxResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { InducedEmfResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "InducedEmfResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InducedEmfResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'induced-emf'"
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
                    "type": "'opposes-increase' | 'opposes-decrease' | 'none'"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { InducedEmfResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof InducedEmfResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InducedEmfResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SlidingRodResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "SlidingRodResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SlidingRodResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'sliding-rod-rails'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SlidingRodResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof SlidingRodResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SlidingRodResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SelfInductanceResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "SelfInductanceResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SelfInductanceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'self-inductance'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SelfInductanceResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof SelfInductanceResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SelfInductanceResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RlcSeriesResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "RlcSeriesResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RlcSeriesResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'rlc-series-ac'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RlcSeriesResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof RlcSeriesResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RlcSeriesResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AcGeneratorResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "AcGeneratorResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AcGeneratorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ac-generator-output'"
                  },
                  {
                    "name": "phases",
                    "type": "1 | 3"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AcGeneratorResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof AcGeneratorResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AcGeneratorResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TransformerResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "TransformerResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TransformerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'transformer-analysis'"
                  },
                  {
                    "name": "turnsRatio",
                    "type": "number"
                  },
                  {
                    "name": "mode",
                    "type": "'step-up' | 'step-down' | 'isolation'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TransformerResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof TransformerResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TransformerResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PowerTransmissionResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "PowerTransmissionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PowerTransmissionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'power-transmission'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PowerTransmissionResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof PowerTransmissionResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PowerTransmissionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LcOscillatorResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "LcOscillatorResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LcOscillatorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'lc-oscillator-analysis'"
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
                    "type": "'ideal' | 'underdamped' | 'critically-damped' | 'overdamped'"
                  },
                  {
                    "name": "sampleSeries",
                    "type": "readonly {"
                  },
                  {
                    "name": "t",
                    "type": "number"
                  },
                  {
                    "name": "q",
                    "type": "number"
                  },
                  {
                    "name": "i",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LcOscillatorResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof LcOscillatorResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LcOscillatorResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { EmSpectrumBand } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "EmSpectrumBand"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EmSpectrumBand",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EmSpectrumBand } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof EmSpectrumBand, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EmSpectrumBand (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { EmWaveResult } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "EmWaveResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EmWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'em-wave-analysis'"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EmWaveResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof EmWaveResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EmWaveResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeId } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeId } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ThemeId, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeMeta } from 'fastelectromagnetics/types';",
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
                    "type": "'textbook' | 'editorial' | 'technical' | 'presentation'"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMeta } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeSlots } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import { ThemeSlots } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeSpec } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import { ThemeSpec } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ThemeSpec, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { Bounds } from 'fastelectromagnetics/types';",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Bounds } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof Bounds, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Bounds (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Padding } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "Padding"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Padding } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof Padding, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Padding (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Viewport } from 'fastelectromagnetics/types';",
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
                    "name": "bounds",
                    "type": "Bounds"
                  },
                  {
                    "name": "padding",
                    "type": "Padding"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Viewport } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof Viewport, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Viewport (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PrimitiveRole } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "PrimitiveRole"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PrimitiveRole",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PrimitiveRole } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof PrimitiveRole, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PrimitiveRole (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BasePrimitive } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "BasePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BasePrimitive",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BasePrimitive } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof BasePrimitive, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BasePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LinePrimitive } from 'fastelectromagnetics/types';",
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
                    "name": "from",
                    "type": "Vector2D"
                  },
                  {
                    "name": "to",
                    "type": "Vector2D"
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinePrimitive } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof LinePrimitive, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ArrowPrimitive } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ArrowPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ArrowPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'arrow'"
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
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ArrowPrimitive } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ArrowPrimitive, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ArrowPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PolylinePrimitive } from 'fastelectromagnetics/types';",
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
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolylinePrimitive } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof PolylinePrimitive, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolylinePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PolygonPrimitive } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "PolygonPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PolygonPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'polygon'"
                  },
                  {
                    "name": "points",
                    "type": "readonly Vector2D[]"
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolygonPrimitive } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof PolygonPrimitive, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolygonPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CirclePrimitive } from 'fastelectromagnetics/types';",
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
                    "name": "center",
                    "type": "Vector2D"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  },
                  {
                    "name": "radiusSpace",
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CirclePrimitive } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof CirclePrimitive, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CirclePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ArcPrimitive } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ArcPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ArcPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'arc'"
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
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ArcPrimitive } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ArcPrimitive, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ArcPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RectPrimitive } from 'fastelectromagnetics/types';",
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
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RectPrimitive } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof RectPrimitive, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RectPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TextPrimitive } from 'fastelectromagnetics/types';",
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
                    "type": "'start' | 'middle' | 'end' | undefined",
                    "optional": true
                  },
                  {
                    "name": "baseline",
                    "type": "'alphabetic' | 'middle' | 'hanging' | undefined",
                    "optional": true
                  },
                  {
                    "name": "fontWeight",
                    "type": "'normal' | 'medium' | 'semibold' | 'bold' | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TextPrimitive } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof TextPrimitive, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TextPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { EmSymbolType } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "EmSymbolType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EmSymbolType",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EmSymbolType } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof EmSymbolType, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EmSymbolType (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SymbolPrimitive } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "SymbolPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SymbolPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'symbol'"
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
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SymbolPrimitive } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof SymbolPrimitive, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SymbolPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ScenePrimitive } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "ScenePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ScenePrimitive } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScenePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LatexLabel } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "LatexLabel"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LatexLabel",
                "fields": [
                  {
                    "name": "id",
                    "type": "Identifier"
                  },
                  {
                    "name": "layerId",
                    "type": "Identifier"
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
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LatexLabel } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof LatexLabel, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatexLabel (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneBuilderOptions } from 'fastelectromagnetics/types';",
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
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilderOptions } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof SceneBuilderOptions, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { HitTestResult } from 'fastelectromagnetics/types';",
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
                    "type": "Identifier | null"
                  },
                  {
                    "name": "primitiveId",
                    "type": "Identifier | null"
                  },
                  {
                    "name": "primitiveKind",
                    "type": "ScenePrimitive['kind'] | null"
                  },
                  {
                    "name": "distancePx",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HitTestResult } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof HitTestResult, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HitTestResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TableColumn } from 'fastelectromagnetics/types';",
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
              "exampleCode": "import { TableColumn } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof TableColumn, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { TableData } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "TableData"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "TableData",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'table'"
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
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { TableData } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof TableData, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { SerializedEnvelope } from 'fastelectromagnetics/types';",
                "parameters": [],
                "returnType": "SerializedEnvelope"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SerializedEnvelope",
                "fields": [
                  {
                    "name": "schemaVersion",
                    "type": "'2.0'"
                  },
                  {
                    "name": "package",
                    "type": "'fastelectromagnetics'"
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Import từ 'fastelectromagnetics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SerializedEnvelope } from 'fastelectromagnetics/types';\n\nreturn { exported: typeof SerializedEnvelope, from: 'fastelectromagnetics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SerializedEnvelope (json) bất biến."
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
