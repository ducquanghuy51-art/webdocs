import type { JsLibrary } from '../../types/atlas';

export const fastmechanicdynamicsLibrary: JsLibrary = {
  "id": "fastmechanicdynamics",
  "name": "FastMechanicDynamics",
  "packageName": "fastmechanicdynamics",
  "version": "2.0.0",
  "description": "Động học, Động lực học chất điểm & vật rắn, Năng lượng–Bảo toàn và Dao động & Sóng cơ kèm SceneIR đa lớp.",
  "stats": {
    "computeCount": 44,
    "sceneBuilderCount": 24,
    "typeCount": 137,
    "internalCount": 3,
    "visualExampleCount": 3,
    "handwrittenMweCount": 3,
    "exampleCount": 0
  },
  "capabilities": {
    "supported": [
      {
        "id": "mech-kinematics",
        "title": "Động học, Ném xiên & Chuyển động tròn",
        "summary": "Chuyển động thẳng biến đổi đều, rơi tự do, ném ngang/ném xiên, chuyển động tương đối.",
        "apiIds": [
          "fastmechanicdynamics-createbody",
          "fastmechanicdynamics-solveprojectilemotion",
          "fastmechanicdynamics-buildscene"
        ],
        "outputs": [
          "number",
          "table",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "mech-dynamics",
        "title": "Động lực học, Công–Năng lượng, Va chạm & Vật rắn",
        "summary": "Định luật II Newton, mặt phẳng nghiêng, ròng rọc, mô-men quán tính, va chạm đàn hồi/mềm.",
        "apiIds": [],
        "outputs": [
          "number",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "mech-waves",
        "title": "Dao động điều hòa, Con lắc & Sóng cơ",
        "summary": "Dao động tắt dần/cưỡng bức, giao thoa sóng, sóng dừng và hiệu ứng Doppler.",
        "apiIds": [],
        "outputs": [
          "number",
          "svg",
          "scene-ir"
        ]
      }
    ],
    "constraints": [
      "Mô phỏng cơ học cổ điển 2D; hệ nhiều vật giải bằng hệ phương trình tuyến tính/tích phân số xác định."
    ],
    "gaps": [
      "Chưa hỗ trợ động lực học chất lưu (CFD) hay cơ học tương đối tính."
    ],
    "roadmap": [
      "Bổ sung thêm nhiều ví dụ vẽ hình quỹ đạo ném xiên, giản đồ lực & sóng dừng bằng buildScene + renderSvg."
    ]
  },
  "examples": [],
  "majorGroups": [
    {
      "id": "fastmechanicdynamics-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "fastmechanicdynamics-mech-kinematics",
          "name": "Động học & Vector",
          "description": "Chuyển động thẳng, rơi tự do, ném xiên, chuyển động tròn và phép toán vector.",
          "items": [
            {
              "id": "fastmechanicdynamics-createforcevector",
              "groupId": "fastmechanicdynamics-mech-kinematics",
              "name": "createForceVector",
              "title": "createForceVector (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "ForceVector"
              },
              "summary": "Biểu tượng function thuộc nhóm Động học & Vector, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createForceVector } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "ForceVectorEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "ForceVectorEntity",
                "fields": [
                  {
                    "name": "forceType",
                    "type": "ForceCategory"
                  },
                  {
                    "name": "components",
                    "type": "Vec3"
                  },
                  {
                    "name": "dimension",
                    "type": "2 | 3"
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
                    "name": "label",
                    "type": "string"
                  },
                  {
                    "name": "latex",
                    "type": "string"
                  },
                  {
                    "name": "applicationPoint",
                    "type": "Vec3"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createForceVector } from 'fastmechanicdynamics';\n\nreturn { exported: typeof createForceVector, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ForceVectorEntity (entity) bất biến."
            },
            {
              "id": "fastmechanicdynamics-sumforces",
              "groupId": "fastmechanicdynamics-mech-kinematics",
              "name": "sumForces",
              "title": "sumForces (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "sumForces"
              },
              "summary": "Biểu tượng function thuộc nhóm Động học & Vector, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { sumForces } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "ForceSumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ForceSumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'force-sum'"
                  },
                  {
                    "name": "resultant",
                    "type": "ForceVectorEntity"
                  },
                  {
                    "name": "forceCount",
                    "type": "number"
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
                    "name": "angleDeg",
                    "type": "number"
                  },
                  {
                    "name": "isEquilibrium",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { sumForces } from 'fastmechanicdynamics';\n\nreturn { exported: typeof sumForces, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ForceSumResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-decomposeforce",
              "groupId": "fastmechanicdynamics-mech-kinematics",
              "name": "decomposeForce",
              "title": "decomposeForce (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "decomposeForce"
              },
              "summary": "Biểu tượng function thuộc nhóm Động học & Vector, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decomposeForce } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "ForceDecompositionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ForceDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'force-decomposition'"
                  },
                  {
                    "name": "axisAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "axisAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "parallelComponent",
                    "type": "number"
                  },
                  {
                    "name": "perpendicularComponent",
                    "type": "number"
                  },
                  {
                    "name": "parallelVector",
                    "type": "Vec2"
                  },
                  {
                    "name": "perpendicularVector",
                    "type": "Vec2"
                  },
                  {
                    "name": "originalMagnitude",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { decomposeForce } from 'fastmechanicdynamics';\n\nreturn { exported: typeof decomposeForce, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ForceDecompositionResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-isinstaticequilibrium",
              "groupId": "fastmechanicdynamics-mech-kinematics",
              "name": "isInStaticEquilibrium",
              "title": "isInStaticEquilibrium (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "check",
                "targetObject": "InStaticEquilibrium"
              },
              "summary": "Biểu tượng function thuộc nhóm Động học & Vector, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isInStaticEquilibrium } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isInStaticEquilibrium } from 'fastmechanicdynamics';\n\nreturn { exported: typeof isInStaticEquilibrium, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastmechanicdynamics-computemomentofinertia",
              "groupId": "fastmechanicdynamics-mech-kinematics",
              "name": "computeMomentOfInertia",
              "title": "computeMomentOfInertia (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "MomentOfInertia"
              },
              "summary": "Biểu tượng function thuộc nhóm Động học & Vector, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeMomentOfInertia } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "MomentOfInertiaResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MomentOfInertiaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'moment-of-inertia'"
                  },
                  {
                    "name": "shape",
                    "type": "RigidShapeKind"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "centerOfMassInertia",
                    "type": "number"
                  },
                  {
                    "name": "parallelAxisShift",
                    "type": "number"
                  },
                  {
                    "name": "totalInertia",
                    "type": "number"
                  },
                  {
                    "name": "gyrationRadius",
                    "type": "number"
                  },
                  {
                    "name": "formulaLatex",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeMomentOfInertia } from 'fastmechanicdynamics';\n\nreturn { exported: typeof computeMomentOfInertia, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MomentOfInertiaResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvelinearmotion",
              "groupId": "fastmechanicdynamics-mech-kinematics",
              "name": "solveLinearMotion",
              "title": "solveLinearMotion (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "LinearMotion"
              },
              "summary": "Biểu tượng function thuộc nhóm Động học & Vector, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveLinearMotion } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "LinearMotionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LinearMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'linear-motion'"
                  },
                  {
                    "name": "x0",
                    "type": "number"
                  },
                  {
                    "name": "v0",
                    "type": "number"
                  },
                  {
                    "name": "a",
                    "type": "number"
                  },
                  {
                    "name": "time",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "number"
                  },
                  {
                    "name": "displacement",
                    "type": "number"
                  },
                  {
                    "name": "distanceTraveled",
                    "type": "number"
                  },
                  {
                    "name": "velocity",
                    "type": "number"
                  },
                  {
                    "name": "averageVelocity",
                    "type": "number"
                  },
                  {
                    "name": "turningTime",
                    "type": "number | null"
                  },
                  {
                    "name": "samples",
                    "type": "readonly LinearMotionSample[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveLinearMotion } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveLinearMotion, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinearMotionResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvefreefall",
              "groupId": "fastmechanicdynamics-mech-kinematics",
              "name": "solveFreeFall",
              "title": "solveFreeFall (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "FreeFall"
              },
              "summary": "Biểu tượng function thuộc nhóm Động học & Vector, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveFreeFall } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "FreeFallResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FreeFallResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'free-fall'"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "v0",
                    "type": "number"
                  },
                  {
                    "name": "gravity",
                    "type": "number"
                  },
                  {
                    "name": "fallTime",
                    "type": "number"
                  },
                  {
                    "name": "impactVelocity",
                    "type": "number"
                  },
                  {
                    "name": "lastSecondDistance",
                    "type": "number"
                  },
                  {
                    "name": "samples",
                    "type": "readonly LinearMotionSample[]"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveFreeFall } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveFreeFall, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FreeFallResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveprojectilemotion",
              "groupId": "fastmechanicdynamics-mech-kinematics",
              "name": "solveProjectileMotion",
              "title": "Giải bài toán chuyển động ném xiên",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "ProjectileMotion"
              },
              "summary": "Tính tầm xa, độ cao cực đại và thời gian bay của vật ném xiên.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveProjectileMotion(options: SolveProjectileMotionOptions): ProjectileMotionResult",
                "parameters": [],
                "returnType": "ProjectileMotionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ProjectileMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'projectile-motion'"
                  },
                  {
                    "name": "v0",
                    "type": "number"
                  },
                  {
                    "name": "launchAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "launchAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "initialHeight",
                    "type": "number"
                  },
                  {
                    "name": "gravity",
                    "type": "number"
                  },
                  {
                    "name": "vx0",
                    "type": "number"
                  },
                  {
                    "name": "vy0",
                    "type": "number"
                  },
                  {
                    "name": "timeToApex",
                    "type": "number"
                  },
                  {
                    "name": "maxHeight",
                    "type": "number"
                  },
                  {
                    "name": "flightTime",
                    "type": "number"
                  },
                  {
                    "name": "range",
                    "type": "number"
                  },
                  {
                    "name": "impactSpeed",
                    "type": "number"
                  },
                  {
                    "name": "impactAngleDeg",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveProjectileMotion } from 'fastmechanicdynamics';\n\nconst res = solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 });\nreturn { range: res.range, maxHeight: res.maxHeight, flightTime: res.flightTime };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProjectileMotionResult (metrics) bất biến.",
              "scenarios": [
                {
                  "id": "compute",
                  "label": "Tính toán chuẩn",
                  "kind": "compute",
                  "code": "import { solveProjectileMotion } from 'fastmechanicdynamics';\n\nconst res = solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 });\nreturn { range: res.range, maxHeight: res.maxHeight, flightTime: res.flightTime };",
                  "expectedOutput": "range: 40m, maxHeight: 10m, flightTime ≈ 2.828s"
                },
                {
                  "id": "visual",
                  "label": "Vẽ quỹ đạo parabol SVG",
                  "kind": "visual",
                  "code": "import { solveProjectileMotion } from 'fastmechanicdynamics';\nimport { createSceneBuilder } from 'fastmechanicdynamics/ir';\nimport { renderSvg } from 'fastmechanicdynamics/svg';\n\nconst res = solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 });\nconst pts = Array.from({ length: 21 }, (_, k) => {\n  const t = (res.flightTime * k) / 20;\n  return [20 * Math.SQRT1_2 * t, 20 * Math.SQRT1_2 * t - 5 * t * t];\n});\nconst scene = createSceneBuilder({ width: 520, height: 280, theme: 'sgk-vietnam' })\n  .setViewport({ x: [-2, 45], y: [-2, 15] })\n  .addLine({ id: 'ground', from: [0, 0], to: [42, 0], stroke: '#64748b' })\n  .addPolyline({ id: 'traj', points: pts, stroke: '#0284c7', width: 2.5 })\n  .build();\nconst svg = renderSvg(scene, { includeBackground: true });\nreturn { svg, scene, points: pts.length };",
                  "expectedOutput": "SVG quỹ đạo ném xiên 21 điểm (tầm xa 40m, cao max 10m)"
                },
                {
                  "id": "edge",
                  "label": "Ném gần thẳng đứng 89.9°",
                  "kind": "edge",
                  "code": "import { solveProjectileMotion } from 'fastmechanicdynamics';\n\nconst res = solveProjectileMotion({ v0: 20, angleDeg: 89.9, gravity: 10 });\nreturn { range: Number(res.range.toFixed(4)), maxHeight: Number(res.maxHeight.toFixed(3)), flightTime: Number(res.flightTime.toFixed(3)) };",
                  "expectedOutput": "range ≈ 0.14m, maxHeight ≈ 20m, flightTime ≈ 4s"
                }
              ]
            },
            {
              "id": "fastmechanicdynamics-addrelativevelocity",
              "groupId": "fastmechanicdynamics-mech-kinematics",
              "name": "addRelativeVelocity",
              "title": "addRelativeVelocity (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "addRelativeVelocity"
              },
              "summary": "Biểu tượng function thuộc nhóm Động học & Vector, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { addRelativeVelocity } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "RelativeVelocityResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RelativeVelocityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'relative-velocity'"
                  },
                  {
                    "name": "v12",
                    "type": "Vec2"
                  },
                  {
                    "name": "v23",
                    "type": "Vec2"
                  },
                  {
                    "name": "v13",
                    "type": "Vec2"
                  },
                  {
                    "name": "speed13",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { addRelativeVelocity } from 'fastmechanicdynamics';\n\nreturn { exported: typeof addRelativeVelocity, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RelativeVelocityResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvecircularmotion",
              "groupId": "fastmechanicdynamics-mech-kinematics",
              "name": "solveCircularMotion",
              "title": "solveCircularMotion (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "CircularMotion"
              },
              "summary": "Biểu tượng function thuộc nhóm Động học & Vector, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveCircularMotion } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "CircularMotionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CircularMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'circular-motion'"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  },
                  {
                    "name": "omega0",
                    "type": "number"
                  },
                  {
                    "name": "alpha",
                    "type": "number"
                  },
                  {
                    "name": "time",
                    "type": "number"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "theta",
                    "type": "number"
                  },
                  {
                    "name": "arcLength",
                    "type": "number"
                  },
                  {
                    "name": "linearSpeed",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number | null"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "centripetalAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "tangentialAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "totalAcceleration",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveCircularMotion } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveCircularMotion, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CircularMotionResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastmechanicdynamics-mech-dynamics",
          "name": "Động lực học & Hệ cơ",
          "description": "Định luật Newton, lực ma sát, lực đàn hồi, mặt phẳng nghiêng và hệ ròng rọc.",
          "items": [
            {
              "id": "fastmechanicdynamics-createbody",
              "groupId": "fastmechanicdynamics-mech-dynamics",
              "name": "createBody",
              "title": "Khởi tạo chất điểm (Body)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "Body"
              },
              "summary": "Tạo thực thể chất điểm bất biến với khối lượng, vị trí và vận tốc ban đầu.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createBody(id: Identifier, options: CreateBodyOptions): Body",
                "parameters": [],
                "returnType": "BodyEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "BodyEntity",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "Vec3"
                  },
                  {
                    "name": "velocity",
                    "type": "Vec3"
                  },
                  {
                    "name": "acceleration",
                    "type": "Vec3"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createBody } from 'fastmechanicdynamics';\n\nconst body = createBody('m1', { mass: 4, position: { x: 0, y: 0 }, velocity: { x: 3, y: 4 } });\nreturn body;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BodyEntity (entity) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createinclinedplane",
              "groupId": "fastmechanicdynamics-mech-dynamics",
              "name": "createInclinedPlane",
              "title": "createInclinedPlane (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "InclinedPlane"
              },
              "summary": "Biểu tượng function thuộc nhóm Động lực học & Hệ cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createInclinedPlane } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "InclinedPlaneEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "InclinedPlaneEntity",
                "fields": [
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number"
                  },
                  {
                    "name": "length",
                    "type": "number"
                  },
                  {
                    "name": "muStatic",
                    "type": "number"
                  },
                  {
                    "name": "muKinetic",
                    "type": "number"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createInclinedPlane } from 'fastmechanicdynamics';\n\nreturn { exported: typeof createInclinedPlane, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InclinedPlaneEntity (entity) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createmechanicalsystem",
              "groupId": "fastmechanicdynamics-mech-dynamics",
              "name": "createMechanicalSystem",
              "title": "createMechanicalSystem (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "MechanicalSystem"
              },
              "summary": "Biểu tượng function thuộc nhóm Động lực học & Hệ cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createMechanicalSystem } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "MechanicalSystemEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "MechanicalSystemEntity",
                "fields": [
                  {
                    "name": "topology",
                    "type": "MechanicalSystemTopology"
                  },
                  {
                    "name": "bodies",
                    "type": "readonly BodyEntity[]"
                  },
                  {
                    "name": "forces",
                    "type": "readonly ForceVectorEntity[]"
                  },
                  {
                    "name": "springs",
                    "type": "readonly SpringEntity[]"
                  },
                  {
                    "name": "inclinedPlane",
                    "type": "InclinedPlaneEntity | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createMechanicalSystem } from 'fastmechanicdynamics';\n\nreturn { exported: typeof createMechanicalSystem, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanicalSystemEntity (entity) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvenewtonsecondlaw",
              "groupId": "fastmechanicdynamics-mech-dynamics",
              "name": "solveNewtonSecondLaw",
              "title": "solveNewtonSecondLaw (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "NewtonSecondLaw"
              },
              "summary": "Biểu tượng function thuộc nhóm Động lực học & Hệ cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveNewtonSecondLaw } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "NewtonSecondLawResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "NewtonSecondLawResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'newton-second-law'"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "netForce",
                    "type": "Vec3"
                  },
                  {
                    "name": "netForceMagnitude",
                    "type": "number"
                  },
                  {
                    "name": "acceleration",
                    "type": "Vec3"
                  },
                  {
                    "name": "accelerationMagnitude",
                    "type": "number"
                  },
                  {
                    "name": "isEquilibrium",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveNewtonSecondLaw } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveNewtonSecondLaw, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NewtonSecondLawResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvefrictionforce",
              "groupId": "fastmechanicdynamics-mech-dynamics",
              "name": "solveFrictionForce",
              "title": "solveFrictionForce (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "FrictionForce"
              },
              "summary": "Biểu tượng function thuộc nhóm Động lực học & Hệ cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveFrictionForce } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "FrictionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FrictionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'friction-force'"
                  },
                  {
                    "name": "normalForce",
                    "type": "number"
                  },
                  {
                    "name": "maxStaticFriction",
                    "type": "number"
                  },
                  {
                    "name": "kineticFriction",
                    "type": "number"
                  },
                  {
                    "name": "rollingFriction",
                    "type": "number"
                  },
                  {
                    "name": "appliedTangentialForce",
                    "type": "number"
                  },
                  {
                    "name": "actualFriction",
                    "type": "number"
                  },
                  {
                    "name": "regime",
                    "type": "'static' | 'impending-slip' | 'kinetic'"
                  },
                  {
                    "name": "netTangentialForce",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveFrictionForce } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveFrictionForce, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FrictionResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvehookespring",
              "groupId": "fastmechanicdynamics-mech-dynamics",
              "name": "solveHookeSpring",
              "title": "solveHookeSpring (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "HookeSpring"
              },
              "summary": "Biểu tượng function thuộc nhóm Động lực học & Hệ cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveHookeSpring } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "HookeSpringResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HookeSpringResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'hooke-spring'"
                  },
                  {
                    "name": "equivalentStiffness",
                    "type": "number"
                  },
                  {
                    "name": "extension",
                    "type": "number"
                  },
                  {
                    "name": "restoringForce",
                    "type": "number"
                  },
                  {
                    "name": "elasticPotentialEnergy",
                    "type": "number"
                  },
                  {
                    "name": "combinationMode",
                    "type": "'single' | 'series' | 'parallel'"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveHookeSpring } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveHookeSpring, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HookeSpringResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveuniversalgravitation",
              "groupId": "fastmechanicdynamics-mech-dynamics",
              "name": "solveUniversalGravitation",
              "title": "solveUniversalGravitation (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "UniversalGravitation"
              },
              "summary": "Biểu tượng function thuộc nhóm Động lực học & Hệ cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveUniversalGravitation } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "GravitationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GravitationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'universal-gravitation'"
                  },
                  {
                    "name": "gravitationalForce",
                    "type": "number"
                  },
                  {
                    "name": "surfaceGravity",
                    "type": "number"
                  },
                  {
                    "name": "gravityAtAltitude",
                    "type": "number"
                  },
                  {
                    "name": "orbitalSpeed",
                    "type": "number"
                  },
                  {
                    "name": "orbitalPeriod",
                    "type": "number"
                  },
                  {
                    "name": "firstCosmicVelocity",
                    "type": "number"
                  },
                  {
                    "name": "secondCosmicVelocity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveUniversalGravitation } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveUniversalGravitation, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GravitationResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveinclinedplane",
              "groupId": "fastmechanicdynamics-mech-dynamics",
              "name": "solveInclinedPlane",
              "title": "solveInclinedPlane (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "InclinedPlane"
              },
              "summary": "Biểu tượng function thuộc nhóm Động lực học & Hệ cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveInclinedPlane } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "InclinedPlaneResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "InclinedPlaneResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'inclined-plane-dynamics'"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "weight",
                    "type": "number"
                  },
                  {
                    "name": "weightParallel",
                    "type": "number"
                  },
                  {
                    "name": "weightPerpendicular",
                    "type": "number"
                  },
                  {
                    "name": "normalForce",
                    "type": "number"
                  },
                  {
                    "name": "maxStaticFriction",
                    "type": "number"
                  },
                  {
                    "name": "actualFriction",
                    "type": "number"
                  },
                  {
                    "name": "appliedForce",
                    "type": "number"
                  },
                  {
                    "name": "pullAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "netForceParallel",
                    "type": "number"
                  },
                  {
                    "name": "acceleration",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveInclinedPlane } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveInclinedPlane, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InclinedPlaneResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvepulleysystem",
              "groupId": "fastmechanicdynamics-mech-dynamics",
              "name": "solvePulleySystem",
              "title": "solvePulleySystem (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "PulleySystem"
              },
              "summary": "Biểu tượng function thuộc nhóm Động lực học & Hệ cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solvePulleySystem } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "PulleySystemResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PulleySystemResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'pulley-system'"
                  },
                  {
                    "name": "mode",
                    "type": "'atwood' | 'table' | 'inclined' | 'movable'"
                  },
                  {
                    "name": "m1",
                    "type": "number"
                  },
                  {
                    "name": "m2",
                    "type": "number"
                  },
                  {
                    "name": "acceleration",
                    "type": "number"
                  },
                  {
                    "name": "tension",
                    "type": "number"
                  },
                  {
                    "name": "pulleyReactionForce",
                    "type": "number"
                  },
                  {
                    "name": "direction",
                    "type": "'m1-down' | 'm2-down' | 'stationary'"
                  },
                  {
                    "name": "normalForce",
                    "type": "number"
                  },
                  {
                    "name": "frictionForce",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solvePulleySystem } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solvePulleySystem, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PulleySystemResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvecentripetaldynamics",
              "groupId": "fastmechanicdynamics-mech-dynamics",
              "name": "solveCentripetalDynamics",
              "title": "solveCentripetalDynamics (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "CentripetalDynamics"
              },
              "summary": "Biểu tượng function thuộc nhóm Động lực học & Hệ cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveCentripetalDynamics } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "CentripetalDynamicsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CentripetalDynamicsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'centripetal-dynamics'"
                  },
                  {
                    "name": "scenario",
                    "type": "'convex-bridge' | 'concave-bridge' | 'conical-pendulum' | 'banked-curve'"
                  },
                  {
                    "name": "centripetalForce",
                    "type": "number"
                  },
                  {
                    "name": "normalOrTensionForce",
                    "type": "number"
                  },
                  {
                    "name": "criticalSpeed",
                    "type": "number"
                  },
                  {
                    "name": "optimalBankAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number | null"
                  },
                  {
                    "name": "losesContact",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveCentripetalDynamics } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveCentripetalDynamics, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CentripetalDynamicsResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvenoninertialframe",
              "groupId": "fastmechanicdynamics-mech-dynamics",
              "name": "solveNonInertialFrame",
              "title": "solveNonInertialFrame (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "NonInertialFrame"
              },
              "summary": "Biểu tượng function thuộc nhóm Động lực học & Hệ cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveNonInertialFrame } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "NonInertialFrameResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "NonInertialFrameResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'non-inertial-frame'"
                  },
                  {
                    "name": "scenario",
                    "type": "'elevator' | 'accelerating-vehicle'"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "frameAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "inertialForce",
                    "type": "number"
                  },
                  {
                    "name": "apparentWeight",
                    "type": "number"
                  },
                  {
                    "name": "apparentGravity",
                    "type": "number"
                  },
                  {
                    "name": "pendulumTiltAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "isWeightless",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveNonInertialFrame } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveNonInertialFrame, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NonInertialFrameResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastmechanicdynamics-mech-rigid-body",
          "name": "Vật rắn & Momen lực",
          "description": "Momen lực, cân bằng vật rắn, momen quán tính và động lực học quay.",
          "items": [
            {
              "id": "fastmechanicdynamics-createrigidbody",
              "groupId": "fastmechanicdynamics-mech-rigid-body",
              "name": "createRigidBody",
              "title": "createRigidBody (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "RigidBody"
              },
              "summary": "Biểu tượng function thuộc nhóm Vật rắn & Momen lực, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRigidBody } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "RigidBodyEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "RigidBodyEntity",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "shape",
                    "type": "RigidShapeKind"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  },
                  {
                    "name": "length",
                    "type": "number"
                  },
                  {
                    "name": "axisOffset",
                    "type": "number"
                  },
                  {
                    "name": "momentOfInertia",
                    "type": "number"
                  },
                  {
                    "name": "angle",
                    "type": "number"
                  },
                  {
                    "name": "angularVelocity",
                    "type": "number"
                  },
                  {
                    "name": "angularAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRigidBody } from 'fastmechanicdynamics';\n\nreturn { exported: typeof createRigidBody, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RigidBodyEntity (entity) bất biến."
            },
            {
              "id": "fastmechanicdynamics-computetorque",
              "groupId": "fastmechanicdynamics-mech-rigid-body",
              "name": "computeTorque",
              "title": "computeTorque (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "Torque"
              },
              "summary": "Biểu tượng function thuộc nhóm Vật rắn & Momen lực, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeTorque } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "TorqueResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TorqueResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'torque'"
                  },
                  {
                    "name": "leverArm",
                    "type": "number"
                  },
                  {
                    "name": "torque",
                    "type": "number"
                  },
                  {
                    "name": "torqueVector",
                    "type": "Vec3"
                  },
                  {
                    "name": "rotationSense",
                    "type": "'ccw' | 'cw' | 'none'"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeTorque } from 'fastmechanicdynamics';\n\nreturn { exported: typeof computeTorque, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TorqueResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solverigidequilibrium",
              "groupId": "fastmechanicdynamics-mech-rigid-body",
              "name": "solveRigidEquilibrium",
              "title": "solveRigidEquilibrium (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "RigidEquilibrium"
              },
              "summary": "Biểu tượng function thuộc nhóm Vật rắn & Momen lực, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveRigidEquilibrium } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "RigidEquilibriumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RigidEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'rigid-equilibrium'"
                  },
                  {
                    "name": "scenario",
                    "type": "'lever' | 'wall-ladder'"
                  },
                  {
                    "name": "netTorque",
                    "type": "number"
                  },
                  {
                    "name": "isEquilibrium",
                    "type": "boolean"
                  },
                  {
                    "name": "pivotReactionForce",
                    "type": "number"
                  },
                  {
                    "name": "wallNormalForce",
                    "type": "number"
                  },
                  {
                    "name": "floorNormalForce",
                    "type": "number"
                  },
                  {
                    "name": "requiredFrictionForce",
                    "type": "number"
                  },
                  {
                    "name": "minFrictionCoefficient",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveRigidEquilibrium } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveRigidEquilibrium, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RigidEquilibriumResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-isrigidequilibrium",
              "groupId": "fastmechanicdynamics-mech-rigid-body",
              "name": "isRigidEquilibrium",
              "title": "isRigidEquilibrium (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "check",
                "targetObject": "RigidEquilibrium"
              },
              "summary": "Biểu tượng function thuộc nhóm Vật rắn & Momen lực, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isRigidEquilibrium } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isRigidEquilibrium } from 'fastmechanicdynamics';\n\nreturn { exported: typeof isRigidEquilibrium, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastmechanicdynamics-solverotationaldynamics",
              "groupId": "fastmechanicdynamics-mech-rigid-body",
              "name": "solveRotationalDynamics",
              "title": "solveRotationalDynamics (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "RotationalDynamics"
              },
              "summary": "Biểu tượng function thuộc nhóm Vật rắn & Momen lực, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveRotationalDynamics } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "RotationalDynamicsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RotationalDynamicsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'rotational-dynamics'"
                  },
                  {
                    "name": "scenario",
                    "type": "'fixed-axis' | 'rolling-incline' | 'massive-pulley'"
                  },
                  {
                    "name": "momentOfInertia",
                    "type": "number"
                  },
                  {
                    "name": "netTorque",
                    "type": "number"
                  },
                  {
                    "name": "angularAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "linearAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "tension1",
                    "type": "number"
                  },
                  {
                    "name": "tension2",
                    "type": "number"
                  },
                  {
                    "name": "frictionForce",
                    "type": "number"
                  },
                  {
                    "name": "rotationalKineticEnergy",
                    "type": "number"
                  },
                  {
                    "name": "translationalKineticEnergy",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveRotationalDynamics } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveRotationalDynamics, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RotationalDynamicsResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastmechanicdynamics-mech-energy",
          "name": "Công, Năng lượng & Động lượng",
          "description": "Công cơ học, bảo toàn năng lượng, xung lượng và va chạm 1D/2D.",
          "items": [
            {
              "id": "fastmechanicdynamics-computemechanicalwork",
              "groupId": "fastmechanicdynamics-mech-energy",
              "name": "computeMechanicalWork",
              "title": "computeMechanicalWork (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "MechanicalWork"
              },
              "summary": "Biểu tượng function thuộc nhóm Công, Năng lượng & Động lượng, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeMechanicalWork } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "MechanicalWorkResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MechanicalWorkResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'mechanical-work'"
                  },
                  {
                    "name": "work",
                    "type": "number"
                  },
                  {
                    "name": "averagePower",
                    "type": "number"
                  },
                  {
                    "name": "instantaneousPower",
                    "type": "number"
                  },
                  {
                    "name": "displacement",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number"
                  },
                  {
                    "name": "mode",
                    "type": "'constant' | 'variable-linear' | 'variable-samples'"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeMechanicalWork } from 'fastmechanicdynamics';\n\nreturn { exported: typeof computeMechanicalWork, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanicalWorkResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveenergyconservation",
              "groupId": "fastmechanicdynamics-mech-energy",
              "name": "solveEnergyConservation",
              "title": "solveEnergyConservation (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "EnergyConservation"
              },
              "summary": "Biểu tượng function thuộc nhóm Công, Năng lượng & Động lượng, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveEnergyConservation } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "EnergyConservationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EnergyConservationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'energy-conservation'"
                  },
                  {
                    "name": "initialKinetic",
                    "type": "number"
                  },
                  {
                    "name": "initialPotential",
                    "type": "number"
                  },
                  {
                    "name": "initialMechanical",
                    "type": "number"
                  },
                  {
                    "name": "finalKinetic",
                    "type": "number"
                  },
                  {
                    "name": "finalPotential",
                    "type": "number"
                  },
                  {
                    "name": "finalMechanical",
                    "type": "number"
                  },
                  {
                    "name": "frictionWorkLoss",
                    "type": "number"
                  },
                  {
                    "name": "finalSpeed",
                    "type": "number"
                  },
                  {
                    "name": "isConserved",
                    "type": "boolean"
                  },
                  {
                    "name": "samples",
                    "type": "readonly {"
                  },
                  {
                    "name": "step",
                    "type": "number"
                  },
                  {
                    "name": "kinetic",
                    "type": "number"
                  },
                  {
                    "name": "potential",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveEnergyConservation } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveEnergyConservation, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EnergyConservationResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveimpulsemomentum",
              "groupId": "fastmechanicdynamics-mech-energy",
              "name": "solveImpulseMomentum",
              "title": "solveImpulseMomentum (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "ImpulseMomentum"
              },
              "summary": "Biểu tượng function thuộc nhóm Công, Năng lượng & Động lượng, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveImpulseMomentum } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "ImpulseMomentumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ImpulseMomentumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'impulse-momentum'"
                  },
                  {
                    "name": "initialMomentum",
                    "type": "Vec2"
                  },
                  {
                    "name": "finalMomentum",
                    "type": "Vec2"
                  },
                  {
                    "name": "deltaMomentum",
                    "type": "Vec2"
                  },
                  {
                    "name": "impulseMagnitude",
                    "type": "number"
                  },
                  {
                    "name": "averageForce",
                    "type": "Vec2"
                  },
                  {
                    "name": "averageForceMagnitude",
                    "type": "number"
                  },
                  {
                    "name": "duration",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveImpulseMomentum } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveImpulseMomentum, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ImpulseMomentumResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvecollision1d",
              "groupId": "fastmechanicdynamics-mech-energy",
              "name": "solveCollision1D",
              "title": "solveCollision1D (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "Collision1D"
              },
              "summary": "Biểu tượng function thuộc nhóm Công, Năng lượng & Động lượng, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveCollision1D } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "Collision1DResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Collision1DResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'collision-1d'"
                  },
                  {
                    "name": "mode",
                    "type": "'elastic' | 'inelastic' | 'perfectly-inelastic'"
                  },
                  {
                    "name": "restitution",
                    "type": "number"
                  },
                  {
                    "name": "v1Initial",
                    "type": "number"
                  },
                  {
                    "name": "v2Initial",
                    "type": "number"
                  },
                  {
                    "name": "v1Final",
                    "type": "number"
                  },
                  {
                    "name": "v2Final",
                    "type": "number"
                  },
                  {
                    "name": "momentumInitial",
                    "type": "number"
                  },
                  {
                    "name": "momentumFinal",
                    "type": "number"
                  },
                  {
                    "name": "kineticInitial",
                    "type": "number"
                  },
                  {
                    "name": "kineticFinal",
                    "type": "number"
                  },
                  {
                    "name": "energyLoss",
                    "type": "number"
                  },
                  {
                    "name": "energyLossPercent",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveCollision1D } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveCollision1D, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Collision1DResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvecollision2d",
              "groupId": "fastmechanicdynamics-mech-energy",
              "name": "solveCollision2D",
              "title": "solveCollision2D (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "Collision2D"
              },
              "summary": "Biểu tượng function thuộc nhóm Công, Năng lượng & Động lượng, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveCollision2D } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "Collision2DResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Collision2DResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'collision-2d'"
                  },
                  {
                    "name": "restitution",
                    "type": "number"
                  },
                  {
                    "name": "v1Final",
                    "type": "Vec2"
                  },
                  {
                    "name": "v2Final",
                    "type": "Vec2"
                  },
                  {
                    "name": "momentumInitial",
                    "type": "Vec2"
                  },
                  {
                    "name": "momentumFinal",
                    "type": "Vec2"
                  },
                  {
                    "name": "kineticInitial",
                    "type": "number"
                  },
                  {
                    "name": "kineticFinal",
                    "type": "number"
                  },
                  {
                    "name": "energyLoss",
                    "type": "number"
                  },
                  {
                    "name": "scatteringAngle1Deg",
                    "type": "number"
                  },
                  {
                    "name": "scatteringAngle2Deg",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveCollision2D } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveCollision2D, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Collision2DResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solverecoilexplosion",
              "groupId": "fastmechanicdynamics-mech-energy",
              "name": "solveRecoilExplosion",
              "title": "solveRecoilExplosion (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "RecoilExplosion"
              },
              "summary": "Biểu tượng function thuộc nhóm Công, Năng lượng & Động lượng, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveRecoilExplosion } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "RecoilExplosionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RecoilExplosionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'recoil-explosion'"
                  },
                  {
                    "name": "totalMass",
                    "type": "number"
                  },
                  {
                    "name": "m1",
                    "type": "number"
                  },
                  {
                    "name": "m2",
                    "type": "number"
                  },
                  {
                    "name": "v1",
                    "type": "Vec2"
                  },
                  {
                    "name": "v2",
                    "type": "Vec2"
                  },
                  {
                    "name": "speed1",
                    "type": "number"
                  },
                  {
                    "name": "speed2",
                    "type": "number"
                  },
                  {
                    "name": "releasedEnergy",
                    "type": "number"
                  },
                  {
                    "name": "angleBetweenFragmentsDeg",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveRecoilExplosion } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveRecoilExplosion, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RecoilExplosionResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastmechanicdynamics-mech-waves",
          "name": "Dao động & Sóng cơ",
          "description": "Con lắc lò xo, con lắc đơn, tổng hợp dao động, giao thoa và sóng dừng.",
          "items": [
            {
              "id": "fastmechanicdynamics-createharmonicoscillator",
              "groupId": "fastmechanicdynamics-mech-waves",
              "name": "createHarmonicOscillator",
              "title": "createHarmonicOscillator (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "HarmonicOscillator"
              },
              "summary": "Biểu tượng function thuộc nhóm Dao động & Sóng cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createHarmonicOscillator } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "HarmonicOscillatorEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HarmonicOscillatorEntity",
                "fields": [
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "initialPhase",
                    "type": "number"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "damping",
                    "type": "number"
                  },
                  {
                    "name": "drivingAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "drivingOmega",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createHarmonicOscillator } from 'fastmechanicdynamics';\n\nreturn { exported: typeof createHarmonicOscillator, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HarmonicOscillatorEntity (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createmechanicalwave",
              "groupId": "fastmechanicdynamics-mech-waves",
              "name": "createMechanicalWave",
              "title": "createMechanicalWave (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "MechanicalWave"
              },
              "summary": "Biểu tượng function thuộc nhóm Dao động & Sóng cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createMechanicalWave } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "MechanicalWaveEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "MechanicalWaveEntity",
                "fields": [
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "waveSpeed",
                    "type": "number"
                  },
                  {
                    "name": "wavelength",
                    "type": "number"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "waveNumber",
                    "type": "number"
                  },
                  {
                    "name": "initialPhase",
                    "type": "number"
                  },
                  {
                    "name": "direction",
                    "type": "1 | -1"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createMechanicalWave } from 'fastmechanicdynamics';\n\nreturn { exported: typeof createMechanicalWave, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanicalWaveEntity (entity) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createspring",
              "groupId": "fastmechanicdynamics-mech-waves",
              "name": "createSpring",
              "title": "createSpring (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "Spring"
              },
              "summary": "Biểu tượng function thuộc nhóm Dao động & Sóng cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSpring } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SpringEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "SpringEntity",
                "fields": [
                  {
                    "name": "stiffness",
                    "type": "number"
                  },
                  {
                    "name": "naturalLength",
                    "type": "number"
                  },
                  {
                    "name": "extension",
                    "type": "number"
                  },
                  {
                    "name": "damping",
                    "type": "number"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createSpring } from 'fastmechanicdynamics';\n\nreturn { exported: typeof createSpring, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpringEntity (entity) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveharmonicmotion",
              "groupId": "fastmechanicdynamics-mech-waves",
              "name": "solveHarmonicMotion",
              "title": "solveHarmonicMotion (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "HarmonicMotion"
              },
              "summary": "Biểu tượng function thuộc nhóm Dao động & Sóng cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveHarmonicMotion } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "HarmonicMotionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HarmonicMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'harmonic-motion'"
                  },
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "initialPhase",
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
                    "name": "time",
                    "type": "number"
                  },
                  {
                    "name": "phase",
                    "type": "number"
                  },
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "v",
                    "type": "number"
                  },
                  {
                    "name": "a",
                    "type": "number"
                  },
                  {
                    "name": "restoringForce",
                    "type": "number"
                  },
                  {
                    "name": "maxSpeed",
                    "type": "number"
                  },
                  {
                    "name": "maxAcceleration",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveHarmonicMotion } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveHarmonicMotion, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HarmonicMotionResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-superposeharmonicmotions",
              "groupId": "fastmechanicdynamics-mech-waves",
              "name": "superposeHarmonicMotions",
              "title": "superposeHarmonicMotions (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "superposeHarmonicMotions"
              },
              "summary": "Biểu tượng function thuộc nhóm Dao động & Sóng cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { superposeHarmonicMotions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "HarmonicSuperpositionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HarmonicSuperpositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'harmonic-superposition'"
                  },
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "phaseRad",
                    "type": "number"
                  },
                  {
                    "name": "phaseDeg",
                    "type": "number"
                  },
                  {
                    "name": "phaseDifferenceRad",
                    "type": "number"
                  },
                  {
                    "name": "interferenceType",
                    "type": "'constructive' | 'destructive' | 'quadrature' | 'general'"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { superposeHarmonicMotions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof superposeHarmonicMotions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HarmonicSuperpositionResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvependulumsystem",
              "groupId": "fastmechanicdynamics-mech-waves",
              "name": "solvePendulumSystem",
              "title": "solvePendulumSystem (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "PendulumSystem"
              },
              "summary": "Biểu tượng function thuộc nhóm Dao động & Sóng cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solvePendulumSystem } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "PendulumSystemResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PendulumSystemResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'pendulum-system'"
                  },
                  {
                    "name": "mode",
                    "type": "'spring-horizontal' | 'spring-vertical' | 'spring-inclined' | 'simple-pendulum'"
                  },
                  {
                    "name": "omega",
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
                    "name": "equilibriumExtension",
                    "type": "number"
                  },
                  {
                    "name": "maxForce",
                    "type": "number"
                  },
                  {
                    "name": "minForce",
                    "type": "number"
                  },
                  {
                    "name": "maxSpeed",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergy",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solvePendulumSystem } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solvePendulumSystem, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PendulumSystemResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvedampedforcedoscillation",
              "groupId": "fastmechanicdynamics-mech-waves",
              "name": "solveDampedForcedOscillation",
              "title": "solveDampedForcedOscillation (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "DampedForcedOscillation"
              },
              "summary": "Biểu tượng function thuộc nhóm Dao động & Sóng cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveDampedForcedOscillation } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "DampedForcedResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DampedForcedResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'damped-forced-oscillation'"
                  },
                  {
                    "name": "naturalOmega",
                    "type": "number"
                  },
                  {
                    "name": "dampingRatio",
                    "type": "number"
                  },
                  {
                    "name": "regime",
                    "type": "'underdamped' | 'critically-damped' | 'overdamped'"
                  },
                  {
                    "name": "dampedOmega",
                    "type": "number"
                  },
                  {
                    "name": "envelopeAtTime",
                    "type": "number"
                  },
                  {
                    "name": "steadyStateAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "steadyStatePhaseRad",
                    "type": "number"
                  },
                  {
                    "name": "resonanceOmega",
                    "type": "number"
                  },
                  {
                    "name": "resonanceAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "resonanceCurve",
                    "type": "readonly {"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "amplitude",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveDampedForcedOscillation } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveDampedForcedOscillation, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DampedForcedResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvemechanicalwave",
              "groupId": "fastmechanicdynamics-mech-waves",
              "name": "solveMechanicalWave",
              "title": "solveMechanicalWave (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "MechanicalWave"
              },
              "summary": "Biểu tượng function thuộc nhóm Dao động & Sóng cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveMechanicalWave } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "MechanicalWaveResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MechanicalWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'mechanical-wave'"
                  },
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "waveSpeed",
                    "type": "number"
                  },
                  {
                    "name": "wavelength",
                    "type": "number"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "waveNumber",
                    "type": "number"
                  },
                  {
                    "name": "displacementAtPoint",
                    "type": "number"
                  },
                  {
                    "name": "particleVelocityAtPoint",
                    "type": "number"
                  },
                  {
                    "name": "phaseDifferenceRad",
                    "type": "number"
                  },
                  {
                    "name": "profile",
                    "type": "readonly {"
                  },
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "u",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveMechanicalWave } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveMechanicalWave, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanicalWaveResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvewaveinterference",
              "groupId": "fastmechanicdynamics-mech-waves",
              "name": "solveWaveInterference",
              "title": "solveWaveInterference (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "WaveInterference"
              },
              "summary": "Biểu tượng function thuộc nhóm Dao động & Sóng cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveWaveInterference } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "WaveInterferenceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "WaveInterferenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'wave-interference'"
                  },
                  {
                    "name": "wavelength",
                    "type": "number"
                  },
                  {
                    "name": "d1",
                    "type": "number"
                  },
                  {
                    "name": "d2",
                    "type": "number"
                  },
                  {
                    "name": "pathDifference",
                    "type": "number"
                  },
                  {
                    "name": "phaseDifferenceRad",
                    "type": "number"
                  },
                  {
                    "name": "resultantAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "interferenceType",
                    "type": "'maximum' | 'minimum' | 'intermediate'"
                  },
                  {
                    "name": "maximaCountOnSegment",
                    "type": "number"
                  },
                  {
                    "name": "minimaCountOnSegment",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveWaveInterference } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveWaveInterference, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: WaveInterferenceResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvestandingwave",
              "groupId": "fastmechanicdynamics-mech-waves",
              "name": "solveStandingWave",
              "title": "solveStandingWave (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "StandingWave"
              },
              "summary": "Biểu tượng function thuộc nhóm Dao động & Sóng cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveStandingWave } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "StandingWaveResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "StandingWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'standing-wave'"
                  },
                  {
                    "name": "boundary",
                    "type": "'fixed-fixed' | 'fixed-free' | 'open-pipe' | 'closed-pipe'"
                  },
                  {
                    "name": "length",
                    "type": "number"
                  },
                  {
                    "name": "harmonic",
                    "type": "number"
                  },
                  {
                    "name": "wavelength",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "nodeCount",
                    "type": "number"
                  },
                  {
                    "name": "antinodeCount",
                    "type": "number"
                  },
                  {
                    "name": "nodePositions",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "antinodePositions",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "envelope",
                    "type": "readonly {"
                  },
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "upper",
                    "type": "number"
                  },
                  {
                    "name": "lower",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveStandingWave } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveStandingWave, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StandingWaveResult (metrics) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveacousticsdoppler",
              "groupId": "fastmechanicdynamics-mech-waves",
              "name": "solveAcousticsDoppler",
              "title": "solveAcousticsDoppler (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "AcousticsDoppler"
              },
              "summary": "Biểu tượng function thuộc nhóm Dao động & Sóng cơ, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { solveAcousticsDoppler } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "AcousticsDopplerResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AcousticsDopplerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'acoustics-doppler'"
                  },
                  {
                    "name": "intensity",
                    "type": "number"
                  },
                  {
                    "name": "intensityLevelDb",
                    "type": "number"
                  },
                  {
                    "name": "referenceIntensity",
                    "type": "number"
                  },
                  {
                    "name": "sourceFrequency",
                    "type": "number"
                  },
                  {
                    "name": "observedFrequency",
                    "type": "number"
                  },
                  {
                    "name": "frequencyShift",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthAhead",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthBehind",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveAcousticsDoppler } from 'fastmechanicdynamics';\n\nreturn { exported: typeof solveAcousticsDoppler, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AcousticsDopplerResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastmechanicdynamics-compute-units",
          "name": "Quy đổi Đơn vị & Thang đo",
          "description": "Chuyển đổi đơn vị đo lường vật lý, hóa học và thang nhiệt độ.",
          "items": [
            {
              "id": "fastmechanicdynamics-convertunit",
              "groupId": "fastmechanicdynamics-compute-units",
              "name": "convertUnit",
              "title": "convertUnit (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "convert",
                "targetObject": "Unit"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convertUnit } from 'fastmechanicdynamics';",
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
                    "name": "value",
                    "type": "number"
                  },
                  {
                    "name": "fromUnit",
                    "type": "string"
                  },
                  {
                    "name": "toUnit",
                    "type": "string"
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
              "exampleCode": "import { convertUnit } from 'fastmechanicdynamics';\n\nreturn { exported: typeof convertUnit, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: UnitConversionResult (metrics) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "fastmechanicdynamics-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "fastmechanicdynamics-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": [
            {
              "id": "fastmechanicdynamics-axeslayer",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "axesLayer",
              "title": "axesLayer (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { axesLayer } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { axesLayer } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof axesLayer, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-legendlayer",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "legendLayer",
              "title": "legendLayer (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { legendLayer } from 'fastmechanicdynamics/ir';",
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
                    "name": "labels",
                    "type": "readonly SceneMetadataValue[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "primitives",
                    "type": "readonly ScenePrimitive[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { legendLayer } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof legendLayer, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-createscenebuilder",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSceneBuilder } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { createSceneBuilder } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof createSceneBuilder, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-buildscene",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "buildScene",
              "title": "Dựng SceneIR và render SVG cơ học",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Tạo SceneIR chuẩn hóa và xuất chuỗi SVG an toàn qua renderSvg.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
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
              "exampleCode": "import { createSceneBuilder } from 'fastmechanicdynamics/ir';\nimport { renderSvg } from 'fastmechanicdynamics/svg';\n\nconst scene = createSceneBuilder({ width: 480, height: 280, theme: 'sgk-vietnam' })\n  .setViewport({ x: [-1, 6], y: [-1, 4] })\n  .addLine({ id: 'incline', from: [0, 0], to: [5, 2.5], width: 2 })\n  .build();\nreturn { svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastmechanicdynamics-buildfreebodyscene",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "buildFreeBodyScene",
              "title": "buildFreeBodyScene (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "FreeBodyScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildFreeBodyScene } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { buildFreeBodyScene } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof buildFreeBodyScene, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-buildinclinedplanescene",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "buildInclinedPlaneScene",
              "title": "buildInclinedPlaneScene (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "InclinedPlaneScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildInclinedPlaneScene } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { buildInclinedPlaneScene } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof buildInclinedPlaneScene, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-buildpulleyscene",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "buildPulleyScene",
              "title": "buildPulleyScene (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "PulleyScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildPulleyScene } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { buildPulleyScene } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof buildPulleyScene, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-buildprojectilescene",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "buildProjectileScene",
              "title": "buildProjectileScene (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "ProjectileScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildProjectileScene } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { buildProjectileScene } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof buildProjectileScene, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-buildcollisionscene",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "buildCollisionScene",
              "title": "buildCollisionScene (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "CollisionScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildCollisionScene } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { buildCollisionScene } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof buildCollisionScene, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-buildkinematicsgraphscene",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "buildKinematicsGraphScene",
              "title": "buildKinematicsGraphScene (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "KinematicsGraphScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildKinematicsGraphScene } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { buildKinematicsGraphScene } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof buildKinematicsGraphScene, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-buildphasecirclescene",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "buildPhaseCircleScene",
              "title": "buildPhaseCircleScene (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "PhaseCircleScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildPhaseCircleScene } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { buildPhaseCircleScene } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof buildPhaseCircleScene, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-buildwavescene",
              "groupId": "fastmechanicdynamics-graphics-scenes",
              "name": "buildWaveScene",
              "title": "buildWaveScene (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "WaveScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildWaveScene } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { buildWaveScene } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof buildWaveScene, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            }
          ]
        },
        {
          "id": "fastmechanicdynamics-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": [
            {
              "id": "fastmechanicdynamics-rendercanvas",
              "groupId": "fastmechanicdynamics-graphics-drivers",
              "name": "renderCanvas",
              "title": "renderCanvas (fastmechanicdynamics/canvas)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/canvas",
              "exportSubpaths": [
                "fastmechanicdynamics/canvas"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastmechanicdynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/canvas) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/canvas",
                  "purpose": "Subpath export fastmechanicdynamics/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'fastmechanicdynamics/canvas';",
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
              "exampleCode": "import { renderCanvas } from 'fastmechanicdynamics/canvas';\n\nreturn { exported: typeof renderCanvas, from: 'fastmechanicdynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (canvas) bất biến."
            },
            {
              "id": "fastmechanicdynamics-canvasdriver",
              "groupId": "fastmechanicdynamics-graphics-drivers",
              "name": "CanvasDriver",
              "title": "CanvasDriver (fastmechanicdynamics/canvas)",
              "kind": "class",
              "subpath": "fastmechanicdynamics/canvas",
              "exportSubpaths": [
                "fastmechanicdynamics/canvas"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastmechanicdynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/canvas) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/canvas",
                  "purpose": "Subpath export fastmechanicdynamics/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'fastmechanicdynamics/canvas';",
                "parameters": []
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { CanvasDriver } from 'fastmechanicdynamics/canvas';\n\nreturn { exported: typeof CanvasDriver, from: 'fastmechanicdynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (canvas) bất biến."
            },
            {
              "id": "fastmechanicdynamics-niceticks",
              "groupId": "fastmechanicdynamics-graphics-drivers",
              "name": "niceTicks",
              "title": "niceTicks (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { niceTicks } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { niceTicks } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof niceTicks, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-fitviewport",
              "groupId": "fastmechanicdynamics-graphics-drivers",
              "name": "fitViewport",
              "title": "fitViewport (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { fitViewport } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { fitViewport } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof fitViewport, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-toviewportpoint",
              "groupId": "fastmechanicdynamics-graphics-drivers",
              "name": "toViewportPoint",
              "title": "toViewportPoint (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toViewportPoint } from 'fastmechanicdynamics/ir';",
                "parameters": [],
                "returnType": "readonly [number, number]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly [number, number]",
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
              "exampleCode": "import { toViewportPoint } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof toViewportPoint, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-getscenelatexlabels",
              "groupId": "fastmechanicdynamics-graphics-drivers",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getSceneLatexLabels } from 'fastmechanicdynamics/ir';",
                "parameters": [],
                "returnType": "readonly LatexLabelEntry[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly LatexLabelEntry[]",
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
                    "name": "at",
                    "type": "readonly [number, number]"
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
              "exampleCode": "import { getSceneLatexLabels } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof getSceneLatexLabels, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-hittestscene",
              "groupId": "fastmechanicdynamics-graphics-drivers",
              "name": "hitTestScene",
              "title": "hitTestScene (fastmechanicdynamics/ir)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTestScene } from 'fastmechanicdynamics/ir';",
                "parameters": [],
                "returnType": "readonly HitTestMatch[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly HitTestMatch[]",
                "fields": [
                  {
                    "name": "layerId",
                    "type": "Identifier"
                  },
                  {
                    "name": "primitiveId",
                    "type": "Identifier"
                  },
                  {
                    "name": "kind",
                    "type": "ScenePrimitive['kind']"
                  },
                  {
                    "name": "distancePx",
                    "type": "number"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { hitTestScene } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof hitTestScene, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-rendersvg",
              "groupId": "fastmechanicdynamics-graphics-drivers",
              "name": "renderSvg",
              "title": "renderSvg (fastmechanicdynamics/svg)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/svg",
              "exportSubpaths": [
                "fastmechanicdynamics/svg"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastmechanicdynamics/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/svg) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/svg",
                  "purpose": "Subpath export fastmechanicdynamics/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderSvg } from 'fastmechanicdynamics/svg';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { renderSvg } from 'fastmechanicdynamics/svg';\n\nreturn { exported: typeof renderSvg, from: 'fastmechanicdynamics/svg' };",
              "exampleCaption": "Đầu vào: tham số mẫu của renderSvg → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastmechanicdynamics-svgdriver",
              "groupId": "fastmechanicdynamics-graphics-drivers",
              "name": "SvgDriver",
              "title": "SvgDriver (fastmechanicdynamics/svg)",
              "kind": "class",
              "subpath": "fastmechanicdynamics/svg",
              "exportSubpaths": [
                "fastmechanicdynamics/svg"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastmechanicdynamics/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/svg) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/svg",
                  "purpose": "Subpath export fastmechanicdynamics/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'fastmechanicdynamics/svg';",
                "parameters": []
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { SvgDriver } from 'fastmechanicdynamics/svg';\n\nreturn { exported: typeof SvgDriver, from: 'fastmechanicdynamics/svg' };",
              "exampleCaption": "Đầu vào: tham số mẫu của SvgDriver → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            }
          ]
        },
        {
          "id": "fastmechanicdynamics-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": [
            {
              "id": "fastmechanicdynamics-encodejson",
              "groupId": "fastmechanicdynamics-graphics-tables-io",
              "name": "encodeJson",
              "title": "encodeJson (fastmechanicdynamics/serialization)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/serialization",
              "exportSubpaths": [
                "fastmechanicdynamics/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastmechanicdynamics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/serialization) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/serialization",
                  "purpose": "Subpath export fastmechanicdynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { encodeJson } from 'fastmechanicdynamics/serialization';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { encodeJson } from 'fastmechanicdynamics/serialization';\n\nreturn { exported: typeof encodeJson, from: 'fastmechanicdynamics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-decodejson",
              "groupId": "fastmechanicdynamics-graphics-tables-io",
              "name": "decodeJson",
              "title": "decodeJson (fastmechanicdynamics/serialization)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/serialization",
              "exportSubpaths": [
                "fastmechanicdynamics/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastmechanicdynamics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/serialization) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/serialization",
                  "purpose": "Subpath export fastmechanicdynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJson } from 'fastmechanicdynamics/serialization';",
                "parameters": [],
                "returnType": "Readonly<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<T>",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { decodeJson } from 'fastmechanicdynamics/serialization';\n\nreturn { exported: typeof decodeJson, from: 'fastmechanicdynamics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Readonly<T> (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-totable",
              "groupId": "fastmechanicdynamics-graphics-tables-io",
              "name": "toTable",
              "title": "toTable (fastmechanicdynamics/serialization)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/serialization",
              "exportSubpaths": [
                "fastmechanicdynamics/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "toTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastmechanicdynamics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/serialization) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/serialization",
                  "purpose": "Subpath export fastmechanicdynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toTable } from 'fastmechanicdynamics/serialization';",
                "parameters": [],
                "returnType": "DataTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "DataTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'table'"
                  },
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "columns",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "rows",
                    "type": "readonly (readonly (string | number | boolean | null)[])[]"
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { toTable } from 'fastmechanicdynamics/serialization';\n\nreturn { exported: typeof toTable, from: 'fastmechanicdynamics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastmechanicdynamics-tocsv",
              "groupId": "fastmechanicdynamics-graphics-tables-io",
              "name": "toCsv",
              "title": "toCsv (fastmechanicdynamics/serialization)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/serialization",
              "exportSubpaths": [
                "fastmechanicdynamics/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastmechanicdynamics/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/serialization) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/serialization",
                  "purpose": "Subpath export fastmechanicdynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toCsv } from 'fastmechanicdynamics/serialization';",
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
              "exampleCode": "import { toCsv } from 'fastmechanicdynamics/serialization';\n\nreturn { exported: typeof toCsv, from: 'fastmechanicdynamics/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            }
          ]
        }
      ]
    },
    {
      "id": "fastmechanicdynamics-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "fastmechanicdynamics-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": [
            {
              "id": "fastmechanicdynamics-version",
              "groupId": "fastmechanicdynamics-sdk-config",
              "name": "VERSION",
              "title": "VERSION (fastmechanicdynamics)",
              "kind": "const",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "sdk",
                "targetObject": "VERSION"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION } from 'fastmechanicdynamics';\n\nreturn { version: VERSION };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-version-date",
              "groupId": "fastmechanicdynamics-sdk-config",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (fastmechanicdynamics)",
              "kind": "const",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "sdk",
                "targetObject": "VERSION_DATE"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION_DATE } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION_DATE } from 'fastmechanicdynamics';\n\nreturn { versionDate: VERSION_DATE };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-requireversion",
              "groupId": "fastmechanicdynamics-sdk-config",
              "name": "requireVersion",
              "title": "requireVersion (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "sdk",
                "targetObject": "requireVersion"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { requireVersion } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, requireVersion } from 'fastmechanicdynamics';\n\nrequireVersion('1.0.0');\nreturn { required: '>=1.0.0', current: VERSION, ok: true };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastmechanicdynamics-configureglobal",
              "groupId": "fastmechanicdynamics-sdk-config",
              "name": "configureGlobal",
              "title": "configureGlobal (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "sdk",
                "targetObject": "configureGlobal"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { configureGlobal } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "ResolvedGlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ResolvedGlobalSetup",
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
                    "name": "gravity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastmechanicdynamics';\n\nconfigureGlobal({ precision: 6 });\nreturn getGlobalSetup();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ResolvedGlobalSetup (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-getglobalsetup",
              "groupId": "fastmechanicdynamics-sdk-config",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "sdk",
                "targetObject": "GlobalSetup"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getGlobalSetup } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "ResolvedGlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ResolvedGlobalSetup",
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
                    "name": "gravity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastmechanicdynamics';\n\nconfigureGlobal({ precision: 6 });\nreturn getGlobalSetup();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ResolvedGlobalSetup (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createcontext",
              "groupId": "fastmechanicdynamics-sdk-config",
              "name": "createContext",
              "title": "createContext (fastmechanicdynamics)",
              "kind": "function",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContext } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "FastMechanicDynamicsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastMechanicDynamicsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'fastmechanicdynamics-context'"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext } from 'fastmechanicdynamics';\n\nconst ctx = createContext();\nreturn { created: true, methods: Object.getOwnPropertyNames(Object.getPrototypeOf(ctx)).filter((m) => m !== 'constructor').length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastMechanicDynamicsContext (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-defaultcontext",
              "groupId": "fastmechanicdynamics-sdk-config",
              "name": "defaultContext",
              "title": "defaultContext (fastmechanicdynamics)",
              "kind": "const",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "sdk",
                "targetObject": "defaultContext"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defaultContext } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { defaultContext } from 'fastmechanicdynamics';\n\nreturn { hasDefaultContext: Boolean(defaultContext), keys: Object.keys(defaultContext ?? {}).slice(0, 6) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-physics-constants",
              "groupId": "fastmechanicdynamics-sdk-config",
              "name": "PHYSICS_CONSTANTS",
              "title": "PHYSICS_CONSTANTS (fastmechanicdynamics)",
              "kind": "const",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "sdk",
                "targetObject": "PHYSICS_CONSTANTS"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PHYSICS_CONSTANTS } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { PHYSICS_CONSTANTS } from 'fastmechanicdynamics';\n\nreturn { exported: typeof PHYSICS_CONSTANTS, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastmechanicdynamics-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": [
            {
              "id": "fastmechanicdynamics-relativeluminance",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "relativeLuminance",
              "title": "relativeLuminance (fastmechanicdynamics/themes)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "relativeLuminance"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { relativeLuminance } from 'fastmechanicdynamics/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { relativeLuminance } from 'fastmechanicdynamics/themes';\n\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  slate900: relativeLuminance('#0F172A'),\n  blue600: relativeLuminance('#2563EB'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-contrastratio",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "contrastRatio",
              "title": "contrastRatio (fastmechanicdynamics/themes)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "contrastRatio"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { contrastRatio } from 'fastmechanicdynamics/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { contrastRatio } from 'fastmechanicdynamics/themes';\n\nreturn {\n  blackOnWhite: contrastRatio('#000000', '#FFFFFF'),\n  blueOnWhite: contrastRatio('#2563EB', '#FFFFFF'),\n  amberOnDark: contrastRatio('#F59E0B', '#0F172A'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-iswcagaa",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "isWcagAA",
              "title": "isWcagAA (fastmechanicdynamics/themes)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "WcagAA"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isWcagAA } from 'fastmechanicdynamics/themes';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isWcagAA } from 'fastmechanicdynamics/themes';\n\nreturn { exported: typeof isWcagAA, from: 'fastmechanicdynamics/themes' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastmechanicdynamics-definetheme",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "defineTheme",
              "title": "defineTheme (fastmechanicdynamics/themes)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "defineTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defineTheme } from 'fastmechanicdynamics/themes';",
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
              "exampleCode": "import { defineTheme, getTheme, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nconst base = getTheme(THEME_IDS[0]);\nconst custom = typeof defineTheme === 'function' && defineTheme.length >= 2\n  ? defineTheme('atlas-custom', base)\n  : defineTheme({ ...base, id: 'atlas-custom', name: 'Atlas Custom' });\nreturn custom ?? base;",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-gettheme",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "getTheme",
              "title": "getTheme (fastmechanicdynamics/themes)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "Theme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getTheme } from 'fastmechanicdynamics/themes';",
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
              "exampleCode": "import { getTheme, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nreturn getTheme(THEME_IDS[0]);",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-resolvetheme",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "resolveTheme",
              "title": "resolveTheme (fastmechanicdynamics/themes)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "resolveTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveTheme } from 'fastmechanicdynamics/themes';",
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
              "exampleCode": "import { resolveTheme, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nreturn resolveTheme(THEME_IDS[0]);",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-withtheme",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "withTheme",
              "title": "withTheme (fastmechanicdynamics/themes)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "withTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { withTheme } from 'fastmechanicdynamics/themes';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { withTheme, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nreturn withTheme(THEME_IDS[0], (scope) => ({ activeTheme: THEME_IDS[0], scope }));",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-resolvecontrastsafecolor",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastmechanicdynamics/themes)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "resolveContrastSafeColor"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveContrastSafeColor } from 'fastmechanicdynamics/themes';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastmechanicdynamics/themes';\n\nconst safe = resolveContrastSafeColor('#94A3B8', '#0F172A', '#FFFFFF', 4.5);\nreturn { safeColor: safe, contrastWithWhite: contrastRatio(safe, '#FFFFFF') };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-tothemecssvars",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastmechanicdynamics/themes)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "toThemeCssVars"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toThemeCssVars } from 'fastmechanicdynamics/themes';",
                "parameters": [],
                "returnType": "Readonly<Record<string, string>>"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "Readonly<Record<string, string>>",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { toThemeCssVars, getTheme, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nreturn toThemeCssVars(getTheme(THEME_IDS[0]));",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-listthemes",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "listThemes",
              "title": "listThemes (fastmechanicdynamics/themes)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "listThemes"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { listThemes } from 'fastmechanicdynamics/themes';",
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
              "exampleCode": "import { listThemes } from 'fastmechanicdynamics/themes';\n\nreturn { exported: typeof listThemes, from: 'fastmechanicdynamics/themes' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-theme-ids",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "THEME_IDS",
              "title": "THEME_IDS (fastmechanicdynamics/themes)",
              "kind": "const",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "_IDS"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEME_IDS } from 'fastmechanicdynamics/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEME_IDS } from 'fastmechanicdynamics/themes';\n\nreturn { count: THEME_IDS.length, ids: THEME_IDS };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-themes",
              "groupId": "fastmechanicdynamics-sdk-themes",
              "name": "THEMES",
              "title": "THEMES (fastmechanicdynamics/themes)",
              "kind": "const",
              "subpath": "fastmechanicdynamics/themes",
              "exportSubpaths": [
                "fastmechanicdynamics/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "readonly constant"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastmechanicdynamics/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEMES } from 'fastmechanicdynamics/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEMES, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nconst first = THEMES[THEME_IDS[0]];\nreturn { totalThemes: THEME_IDS.length, firstTheme: THEME_IDS[0], ...first };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            }
          ]
        },
        {
          "id": "fastmechanicdynamics-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": [
            {
              "id": "fastmechanicdynamics-isfastmechanicdynamicserror",
              "groupId": "fastmechanicdynamics-sdk-errors",
              "name": "isFastMechanicDynamicsError",
              "title": "isFastMechanicDynamicsError (fastmechanicdynamics/errors)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/errors",
              "exportSubpaths": [
                "fastmechanicdynamics/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "error",
                "targetObject": "value is FastMechanicDynamicsError"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastmechanicdynamics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/errors) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/errors",
                  "purpose": "Subpath export fastmechanicdynamics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastMechanicDynamicsError } from 'fastmechanicdynamics/errors';",
                "parameters": [],
                "returnType": "value is FastMechanicDynamicsError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is FastMechanicDynamicsError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastMechanicDynamicsError } from 'fastmechanicdynamics/errors';\n\nreturn { api: 'isFastMechanicDynamicsError', checkPlainError: isFastMechanicDynamicsError(new Error('demo')) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastmechanicdynamics-isfastmechanicdynamicserrorcode",
              "groupId": "fastmechanicdynamics-sdk-errors",
              "name": "isFastMechanicDynamicsErrorCode",
              "title": "isFastMechanicDynamicsErrorCode (fastmechanicdynamics/errors)",
              "kind": "function",
              "subpath": "fastmechanicdynamics/errors",
              "exportSubpaths": [
                "fastmechanicdynamics/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "error",
                "targetObject": "value is ErrorCode"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastmechanicdynamics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/errors) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/errors",
                  "purpose": "Subpath export fastmechanicdynamics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastMechanicDynamicsErrorCode } from 'fastmechanicdynamics/errors';",
                "parameters": [],
                "returnType": "value is ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastMechanicDynamicsErrorCode } from 'fastmechanicdynamics/errors';\n\nreturn { api: 'isFastMechanicDynamicsErrorCode', checkPlainError: isFastMechanicDynamicsErrorCode(new Error('demo')) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastmechanicdynamics-fastmechanicdynamics-error-codes",
              "groupId": "fastmechanicdynamics-sdk-errors",
              "name": "FASTMECHANICDYNAMICS_ERROR_CODES",
              "title": "FASTMECHANICDYNAMICS_ERROR_CODES (fastmechanicdynamics/errors)",
              "kind": "const",
              "subpath": "fastmechanicdynamics/errors",
              "exportSubpaths": [
                "fastmechanicdynamics/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "error",
                "targetObject": "FASTMECHANICDYNAMICS_ERROR_CODES"
              },
              "summary": "Biểu tượng const thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastmechanicdynamics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/errors) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/errors",
                  "purpose": "Subpath export fastmechanicdynamics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FASTMECHANICDYNAMICS_ERROR_CODES } from 'fastmechanicdynamics/errors';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTMECHANICDYNAMICS_ERROR_CODES } from 'fastmechanicdynamics/errors';\n\nconst keys = typeof FASTMECHANICDYNAMICS_ERROR_CODES === 'object' && FASTMECHANICDYNAMICS_ERROR_CODES ? Object.keys(FASTMECHANICDYNAMICS_ERROR_CODES) : [];\nreturn { totalCodes: keys.length, sample: keys.slice(0, 8) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastmechanicdynamics-fastmechanicdynamicserror",
              "groupId": "fastmechanicdynamics-sdk-errors",
              "name": "FastMechanicDynamicsError",
              "title": "FastMechanicDynamicsError (fastmechanicdynamics/errors)",
              "kind": "class",
              "subpath": "fastmechanicdynamics/errors",
              "exportSubpaths": [
                "fastmechanicdynamics/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "error",
                "targetObject": "FastMechanicDynamicsError"
              },
              "summary": "Biểu tượng class thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastmechanicdynamics/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/errors) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/errors",
                  "purpose": "Subpath export fastmechanicdynamics/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastMechanicDynamicsError } from 'fastmechanicdynamics/errors';",
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FastMechanicDynamicsError } from 'fastmechanicdynamics/errors';\n\nreturn { errorClass: 'FastMechanicDynamicsError', isErrorSubclass: FastMechanicDynamicsError.prototype instanceof Error };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            }
          ]
        },
        {
          "id": "fastmechanicdynamics-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": [
            {
              "id": "fastmechanicdynamics-canvasrenderoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastmechanicdynamics/canvas)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/canvas",
              "exportSubpaths": [
                "fastmechanicdynamics/canvas",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CanvasRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/canvas) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/canvas",
                  "purpose": "Subpath export fastmechanicdynamics/canvas"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderOptions } from 'fastmechanicdynamics/canvas';",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastmechanicdynamics/canvas';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastmechanicdynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-canvasrendersummary",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastmechanicdynamics/canvas)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/canvas",
              "exportSubpaths": [
                "fastmechanicdynamics/canvas",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CanvasRenderSummary"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/canvas) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/canvas",
                  "purpose": "Subpath export fastmechanicdynamics/canvas"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderSummary } from 'fastmechanicdynamics/canvas';",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastmechanicdynamics/canvas';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastmechanicdynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-canvaslike",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CanvasLike",
              "title": "CanvasLike (fastmechanicdynamics/canvas)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/canvas",
              "exportSubpaths": [
                "fastmechanicdynamics/canvas",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CanvasLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/canvas) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/canvas",
                  "purpose": "Subpath export fastmechanicdynamics/canvas"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasLike } from 'fastmechanicdynamics/canvas';",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasLike } from 'fastmechanicdynamics/canvas';\n\nreturn { exported: typeof CanvasLike, from: 'fastmechanicdynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasLike (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-canvas2dcontextlike",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastmechanicdynamics/canvas)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/canvas",
              "exportSubpaths": [
                "fastmechanicdynamics/canvas",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "Canvas2DContextLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/canvas) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/canvas",
                  "purpose": "Subpath export fastmechanicdynamics/canvas"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Canvas2DContextLike } from 'fastmechanicdynamics/canvas';",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastmechanicdynamics/canvas';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastmechanicdynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Canvas2DContextLike (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-renderoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "RenderOptions",
              "title": "RenderOptions (fastmechanicdynamics/canvas)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/canvas",
              "exportSubpaths": [
                "fastmechanicdynamics/canvas",
                "fastmechanicdynamics/svg",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "RenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/canvas) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/canvas",
                  "purpose": "Subpath export fastmechanicdynamics/canvas"
                },
                {
                  "name": "fastmechanicdynamics/svg",
                  "purpose": "Subpath export fastmechanicdynamics/svg"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderOptions } from 'fastmechanicdynamics/canvas';",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderOptions } from 'fastmechanicdynamics/canvas';\n\nreturn { exported: typeof RenderOptions, from: 'fastmechanicdynamics/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-packageid",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "PackageId",
              "title": "PackageId (fastmechanicdynamics/ir)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "PackageId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PackageId } from 'fastmechanicdynamics/ir';",
                "parameters": [],
                "returnType": "PackageId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PackageId } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof PackageId, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PackageId (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-sceneir",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SceneIR",
              "title": "SceneIR (fastmechanicdynamics/ir)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SceneIR"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneIR } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { SceneIR } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof SceneIR, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-sceneviewport",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SceneViewport",
              "title": "SceneViewport (fastmechanicdynamics/ir)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SceneViewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneViewport } from 'fastmechanicdynamics/ir';",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneViewport } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof SceneViewport, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneViewport (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-scenelayer",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SceneLayer",
              "title": "SceneLayer (fastmechanicdynamics/ir)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SceneLayer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneLayer } from 'fastmechanicdynamics/ir';",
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
                    "name": "labels",
                    "type": "readonly SceneMetadataValue[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "primitives",
                    "type": "readonly ScenePrimitive[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneLayer } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof SceneLayer, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-scenelayerbase",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SceneLayerBase",
              "title": "SceneLayerBase (fastmechanicdynamics/ir)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SceneLayerBase"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneLayerBase } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { SceneLayerBase } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof SceneLayerBase, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-scenemetadatavalue",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SceneMetadataValue",
              "title": "SceneMetadataValue (fastmechanicdynamics/ir)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SceneMetadataValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneMetadataValue } from 'fastmechanicdynamics/ir';",
                "parameters": [],
                "returnType": "SceneMetadataValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneMetadataValue } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof SceneMetadataValue, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneMetadataValue (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-legenditem",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "LegendItem",
              "title": "LegendItem (fastmechanicdynamics/ir)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "LegendItem"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LegendItem } from 'fastmechanicdynamics/ir';",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LegendItem } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof LegendItem, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LegendItem (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-hittestmatch",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "HitTestMatch",
              "title": "HitTestMatch (fastmechanicdynamics/ir)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "HitTestMatch"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HitTestMatch } from 'fastmechanicdynamics/ir';",
                "parameters": [],
                "returnType": "HitTestMatch"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HitTestMatch",
                "fields": [
                  {
                    "name": "layerId",
                    "type": "Identifier"
                  },
                  {
                    "name": "primitiveId",
                    "type": "Identifier"
                  },
                  {
                    "name": "kind",
                    "type": "ScenePrimitive['kind']"
                  },
                  {
                    "name": "distancePx",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HitTestMatch } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof HitTestMatch, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HitTestMatch (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-scenebuilder",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SceneBuilder",
              "title": "SceneBuilder (fastmechanicdynamics/ir)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneBuilder } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import { SceneBuilder } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof SceneBuilder, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-diagramoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "DiagramOptions",
              "title": "DiagramOptions (fastmechanicdynamics/ir)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "DiagramOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DiagramOptions } from 'fastmechanicdynamics/ir';",
                "parameters": [],
                "returnType": "DiagramOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DiagramOptions",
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
                    "name": "title",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DiagramOptions } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof DiagramOptions, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DiagramOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-kinematicsseries",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "KinematicsSeries",
              "title": "KinematicsSeries (fastmechanicdynamics/ir)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/ir",
              "exportSubpaths": [
                "fastmechanicdynamics/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "KinematicsSeries"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { KinematicsSeries } from 'fastmechanicdynamics/ir';",
                "parameters": [],
                "returnType": "KinematicsSeries"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "KinematicsSeries",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  },
                  {
                    "name": "points",
                    "type": "readonly (readonly [number, number])[]"
                  },
                  {
                    "name": "dash",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { KinematicsSeries } from 'fastmechanicdynamics/ir';\n\nreturn { exported: typeof KinematicsSeries, from: 'fastmechanicdynamics/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: KinematicsSeries (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-svgrenderoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastmechanicdynamics/svg)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/svg",
              "exportSubpaths": [
                "fastmechanicdynamics/svg",
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SvgRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/svg) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/svg",
                  "purpose": "Subpath export fastmechanicdynamics/svg"
                },
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgRenderOptions } from 'fastmechanicdynamics/svg';",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastmechanicdynamics/svg';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastmechanicdynamics/svg' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SvgRenderOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-identifier",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "Identifier",
              "title": "Identifier (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "Identifier"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Identifier } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "Identifier"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Identifier } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof Identifier, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Identifier (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-angleunit",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "AngleUnit",
              "title": "AngleUnit (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "AngleUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AngleUnit } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "AngleUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AngleUnit } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof AngleUnit, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AngleUnit (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-baseentity",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "BaseEntity",
              "title": "BaseEntity (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "BaseEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BaseEntity } from 'fastmechanicdynamics/types';",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BaseEntity } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BaseEntity (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-payload",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "Payload",
              "title": "Payload (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "Payload"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Payload } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "Payload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Payload",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Payload } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof Payload, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Payload (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-mathvalue",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "MathValue",
              "title": "MathValue (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "MathValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MathValue } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import { MathValue } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof MathValue, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastmechanicdynamics-bigrat",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "BigRat",
              "title": "BigRat (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "BigRat"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BigRat } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import { BigRat } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof BigRat, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BigRat (math-value) bất biến."
            },
            {
              "id": "fastmechanicdynamics-globalsetupoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "GlobalSetupOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GlobalSetupOptions } from 'fastmechanicdynamics/types';",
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
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetupOptions } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-resolvedglobalsetup",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ResolvedGlobalSetup",
              "title": "ResolvedGlobalSetup (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ResolvedGlobalSetup"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ResolvedGlobalSetup } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "ResolvedGlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ResolvedGlobalSetup",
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
                    "name": "gravity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ResolvedGlobalSetup } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ResolvedGlobalSetup, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ResolvedGlobalSetup (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-errorcode",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ErrorCode",
              "title": "ErrorCode (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ErrorCode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorCode } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorCode } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastmechanicdynamics-errordetails",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ErrorDetails"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorDetails } from 'fastmechanicdynamics/types';",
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
                    "name": "actual",
                    "type": "unknown",
                    "optional": true
                  },
                  {
                    "name": "keys",
                    "type": "readonly string[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "context",
                    "type": "Readonly<Record<string, unknown>> | undefined",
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
              "exampleCode": "import { ErrorDetails } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastmechanicdynamics-themeid",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ThemeId",
              "title": "ThemeId (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ThemeId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeId } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeId } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ThemeId, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-thememeta",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ThemeMeta"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeMeta } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import { ThemeMeta } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-themeslots",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ThemeSlots"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlots } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import { ThemeSlots } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-themespec",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ThemeSpec",
              "title": "ThemeSpec (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ThemeSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSpec } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import { ThemeSpec } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ThemeSpec, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastmechanicdynamics-vec2",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "Vec2",
              "title": "Vec2 (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "Vec2"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Vec2 } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "Vec2"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Vec2",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Vec2 } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof Vec2, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Vec2 (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-vec3",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "Vec3",
              "title": "Vec3 (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "Vec3"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Vec3 } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "Vec3"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Vec3",
                "fields": [
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "y",
                    "type": "number"
                  },
                  {
                    "name": "z",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Vec3 } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof Vec3, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Vec3 (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-forcecategory",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ForceCategory",
              "title": "ForceCategory (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ForceCategory"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ForceCategory } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "ForceCategory"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ForceCategory",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ForceCategory } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ForceCategory, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ForceCategory (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-forcevectorentity",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ForceVectorEntity",
              "title": "ForceVectorEntity (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ForceVectorEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ForceVectorEntity } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "ForceVectorEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ForceVectorEntity",
                "fields": [
                  {
                    "name": "forceType",
                    "type": "ForceCategory"
                  },
                  {
                    "name": "components",
                    "type": "Vec3"
                  },
                  {
                    "name": "dimension",
                    "type": "2 | 3"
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
                    "name": "label",
                    "type": "string"
                  },
                  {
                    "name": "latex",
                    "type": "string"
                  },
                  {
                    "name": "applicationPoint",
                    "type": "Vec3"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ForceVectorEntity } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ForceVectorEntity, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ForceVectorEntity (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-bodyentity",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "BodyEntity",
              "title": "BodyEntity (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "BodyEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BodyEntity } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "BodyEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BodyEntity",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "Vec3"
                  },
                  {
                    "name": "velocity",
                    "type": "Vec3"
                  },
                  {
                    "name": "acceleration",
                    "type": "Vec3"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BodyEntity } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof BodyEntity, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BodyEntity (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-rigidshapekind",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "RigidShapeKind",
              "title": "RigidShapeKind (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "RigidShapeKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RigidShapeKind } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "RigidShapeKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RigidShapeKind",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RigidShapeKind } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof RigidShapeKind, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RigidShapeKind (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-rigidbodyentity",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "RigidBodyEntity",
              "title": "RigidBodyEntity (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "RigidBodyEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RigidBodyEntity } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "RigidBodyEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RigidBodyEntity",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "shape",
                    "type": "RigidShapeKind"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  },
                  {
                    "name": "length",
                    "type": "number"
                  },
                  {
                    "name": "axisOffset",
                    "type": "number"
                  },
                  {
                    "name": "momentOfInertia",
                    "type": "number"
                  },
                  {
                    "name": "angle",
                    "type": "number"
                  },
                  {
                    "name": "angularVelocity",
                    "type": "number"
                  },
                  {
                    "name": "angularAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RigidBodyEntity } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof RigidBodyEntity, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RigidBodyEntity (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-springentity",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SpringEntity",
              "title": "SpringEntity (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SpringEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SpringEntity } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "SpringEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SpringEntity",
                "fields": [
                  {
                    "name": "stiffness",
                    "type": "number"
                  },
                  {
                    "name": "naturalLength",
                    "type": "number"
                  },
                  {
                    "name": "extension",
                    "type": "number"
                  },
                  {
                    "name": "damping",
                    "type": "number"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SpringEntity } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof SpringEntity, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpringEntity (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-inclinedplaneentity",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "InclinedPlaneEntity",
              "title": "InclinedPlaneEntity (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "InclinedPlaneEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { InclinedPlaneEntity } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "InclinedPlaneEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InclinedPlaneEntity",
                "fields": [
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number"
                  },
                  {
                    "name": "length",
                    "type": "number"
                  },
                  {
                    "name": "muStatic",
                    "type": "number"
                  },
                  {
                    "name": "muKinetic",
                    "type": "number"
                  },
                  {
                    "name": "label",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { InclinedPlaneEntity } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof InclinedPlaneEntity, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InclinedPlaneEntity (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-mechanicalsystemtopology",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "MechanicalSystemTopology",
              "title": "MechanicalSystemTopology (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "MechanicalSystemTopology"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MechanicalSystemTopology } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "MechanicalSystemTopology"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MechanicalSystemTopology",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MechanicalSystemTopology } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof MechanicalSystemTopology, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanicalSystemTopology (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-mechanicalsystementity",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "MechanicalSystemEntity",
              "title": "MechanicalSystemEntity (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "MechanicalSystemEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MechanicalSystemEntity } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "MechanicalSystemEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MechanicalSystemEntity",
                "fields": [
                  {
                    "name": "topology",
                    "type": "MechanicalSystemTopology"
                  },
                  {
                    "name": "bodies",
                    "type": "readonly BodyEntity[]"
                  },
                  {
                    "name": "forces",
                    "type": "readonly ForceVectorEntity[]"
                  },
                  {
                    "name": "springs",
                    "type": "readonly SpringEntity[]"
                  },
                  {
                    "name": "inclinedPlane",
                    "type": "InclinedPlaneEntity | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MechanicalSystemEntity } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof MechanicalSystemEntity, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanicalSystemEntity (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-harmonicoscillatorentity",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "HarmonicOscillatorEntity",
              "title": "HarmonicOscillatorEntity (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "HarmonicOscillatorEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HarmonicOscillatorEntity } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "HarmonicOscillatorEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HarmonicOscillatorEntity",
                "fields": [
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "initialPhase",
                    "type": "number"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "damping",
                    "type": "number"
                  },
                  {
                    "name": "drivingAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "drivingOmega",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HarmonicOscillatorEntity } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof HarmonicOscillatorEntity, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HarmonicOscillatorEntity (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-mechanicalwaveentity",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "MechanicalWaveEntity",
              "title": "MechanicalWaveEntity (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "MechanicalWaveEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MechanicalWaveEntity } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "MechanicalWaveEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MechanicalWaveEntity",
                "fields": [
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "waveSpeed",
                    "type": "number"
                  },
                  {
                    "name": "wavelength",
                    "type": "number"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "waveNumber",
                    "type": "number"
                  },
                  {
                    "name": "initialPhase",
                    "type": "number"
                  },
                  {
                    "name": "direction",
                    "type": "1 | -1"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MechanicalWaveEntity } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof MechanicalWaveEntity, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanicalWaveEntity (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-unitconversionresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "UnitConversionResult",
              "title": "UnitConversionResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "UnitConversionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { UnitConversionResult } from 'fastmechanicdynamics/types';",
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
                    "name": "value",
                    "type": "number"
                  },
                  {
                    "name": "fromUnit",
                    "type": "string"
                  },
                  {
                    "name": "toUnit",
                    "type": "string"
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { UnitConversionResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof UnitConversionResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: UnitConversionResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-forcesumresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ForceSumResult",
              "title": "ForceSumResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ForceSumResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ForceSumResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "ForceSumResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ForceSumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'force-sum'"
                  },
                  {
                    "name": "resultant",
                    "type": "ForceVectorEntity"
                  },
                  {
                    "name": "forceCount",
                    "type": "number"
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
                    "name": "angleDeg",
                    "type": "number"
                  },
                  {
                    "name": "isEquilibrium",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ForceSumResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ForceSumResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ForceSumResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-forcedecompositionresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ForceDecompositionResult",
              "title": "ForceDecompositionResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ForceDecompositionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ForceDecompositionResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "ForceDecompositionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ForceDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'force-decomposition'"
                  },
                  {
                    "name": "axisAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "axisAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "parallelComponent",
                    "type": "number"
                  },
                  {
                    "name": "perpendicularComponent",
                    "type": "number"
                  },
                  {
                    "name": "parallelVector",
                    "type": "Vec2"
                  },
                  {
                    "name": "perpendicularVector",
                    "type": "Vec2"
                  },
                  {
                    "name": "originalMagnitude",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ForceDecompositionResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ForceDecompositionResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ForceDecompositionResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-momentofinertiaresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "MomentOfInertiaResult",
              "title": "MomentOfInertiaResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "MomentOfInertiaResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MomentOfInertiaResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "MomentOfInertiaResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MomentOfInertiaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'moment-of-inertia'"
                  },
                  {
                    "name": "shape",
                    "type": "RigidShapeKind"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "centerOfMassInertia",
                    "type": "number"
                  },
                  {
                    "name": "parallelAxisShift",
                    "type": "number"
                  },
                  {
                    "name": "totalInertia",
                    "type": "number"
                  },
                  {
                    "name": "gyrationRadius",
                    "type": "number"
                  },
                  {
                    "name": "formulaLatex",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MomentOfInertiaResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof MomentOfInertiaResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MomentOfInertiaResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-linearmotionsample",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "LinearMotionSample",
              "title": "LinearMotionSample (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "LinearMotionSample"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearMotionSample } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "LinearMotionSample"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LinearMotionSample",
                "fields": [
                  {
                    "name": "t",
                    "type": "number"
                  },
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "v",
                    "type": "number"
                  },
                  {
                    "name": "a",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinearMotionSample } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof LinearMotionSample, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinearMotionSample (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-linearmotionresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "LinearMotionResult",
              "title": "LinearMotionResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "LinearMotionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinearMotionResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "LinearMotionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LinearMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'linear-motion'"
                  },
                  {
                    "name": "x0",
                    "type": "number"
                  },
                  {
                    "name": "v0",
                    "type": "number"
                  },
                  {
                    "name": "a",
                    "type": "number"
                  },
                  {
                    "name": "time",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "number"
                  },
                  {
                    "name": "displacement",
                    "type": "number"
                  },
                  {
                    "name": "distanceTraveled",
                    "type": "number"
                  },
                  {
                    "name": "velocity",
                    "type": "number"
                  },
                  {
                    "name": "averageVelocity",
                    "type": "number"
                  },
                  {
                    "name": "turningTime",
                    "type": "number | null"
                  },
                  {
                    "name": "samples",
                    "type": "readonly LinearMotionSample[]"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinearMotionResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof LinearMotionResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinearMotionResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-freefallresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "FreeFallResult",
              "title": "FreeFallResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "FreeFallResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FreeFallResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "FreeFallResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FreeFallResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'free-fall'"
                  },
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "v0",
                    "type": "number"
                  },
                  {
                    "name": "gravity",
                    "type": "number"
                  },
                  {
                    "name": "fallTime",
                    "type": "number"
                  },
                  {
                    "name": "impactVelocity",
                    "type": "number"
                  },
                  {
                    "name": "lastSecondDistance",
                    "type": "number"
                  },
                  {
                    "name": "samples",
                    "type": "readonly LinearMotionSample[]"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FreeFallResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof FreeFallResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FreeFallResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-projectilepoint",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ProjectilePoint",
              "title": "ProjectilePoint (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ProjectilePoint"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProjectilePoint } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "ProjectilePoint"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ProjectilePoint",
                "fields": [
                  {
                    "name": "t",
                    "type": "number"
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
                    "name": "vx",
                    "type": "number"
                  },
                  {
                    "name": "vy",
                    "type": "number"
                  },
                  {
                    "name": "speed",
                    "type": "number"
                  },
                  {
                    "name": "ax",
                    "type": "number"
                  },
                  {
                    "name": "ay",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ProjectilePoint } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ProjectilePoint, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProjectilePoint (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-projectilemotionresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ProjectileMotionResult",
              "title": "ProjectileMotionResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ProjectileMotionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ProjectileMotionResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "ProjectileMotionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ProjectileMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'projectile-motion'"
                  },
                  {
                    "name": "v0",
                    "type": "number"
                  },
                  {
                    "name": "launchAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "launchAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "initialHeight",
                    "type": "number"
                  },
                  {
                    "name": "gravity",
                    "type": "number"
                  },
                  {
                    "name": "vx0",
                    "type": "number"
                  },
                  {
                    "name": "vy0",
                    "type": "number"
                  },
                  {
                    "name": "timeToApex",
                    "type": "number"
                  },
                  {
                    "name": "maxHeight",
                    "type": "number"
                  },
                  {
                    "name": "flightTime",
                    "type": "number"
                  },
                  {
                    "name": "range",
                    "type": "number"
                  },
                  {
                    "name": "impactSpeed",
                    "type": "number"
                  },
                  {
                    "name": "impactAngleDeg",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ProjectileMotionResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ProjectileMotionResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ProjectileMotionResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-relativevelocityresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "RelativeVelocityResult",
              "title": "RelativeVelocityResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "RelativeVelocityResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RelativeVelocityResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "RelativeVelocityResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RelativeVelocityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'relative-velocity'"
                  },
                  {
                    "name": "v12",
                    "type": "Vec2"
                  },
                  {
                    "name": "v23",
                    "type": "Vec2"
                  },
                  {
                    "name": "v13",
                    "type": "Vec2"
                  },
                  {
                    "name": "speed13",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RelativeVelocityResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof RelativeVelocityResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RelativeVelocityResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-circularmotionresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CircularMotionResult",
              "title": "CircularMotionResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CircularMotionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CircularMotionResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "CircularMotionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CircularMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'circular-motion'"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  },
                  {
                    "name": "omega0",
                    "type": "number"
                  },
                  {
                    "name": "alpha",
                    "type": "number"
                  },
                  {
                    "name": "time",
                    "type": "number"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "theta",
                    "type": "number"
                  },
                  {
                    "name": "arcLength",
                    "type": "number"
                  },
                  {
                    "name": "linearSpeed",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number | null"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "centripetalAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "tangentialAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "totalAcceleration",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CircularMotionResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof CircularMotionResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CircularMotionResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-newtonsecondlawresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "NewtonSecondLawResult",
              "title": "NewtonSecondLawResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "NewtonSecondLawResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NewtonSecondLawResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "NewtonSecondLawResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NewtonSecondLawResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'newton-second-law'"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "netForce",
                    "type": "Vec3"
                  },
                  {
                    "name": "netForceMagnitude",
                    "type": "number"
                  },
                  {
                    "name": "acceleration",
                    "type": "Vec3"
                  },
                  {
                    "name": "accelerationMagnitude",
                    "type": "number"
                  },
                  {
                    "name": "isEquilibrium",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NewtonSecondLawResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof NewtonSecondLawResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NewtonSecondLawResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-frictionresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "FrictionResult",
              "title": "FrictionResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "FrictionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FrictionResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "FrictionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FrictionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'friction-force'"
                  },
                  {
                    "name": "normalForce",
                    "type": "number"
                  },
                  {
                    "name": "maxStaticFriction",
                    "type": "number"
                  },
                  {
                    "name": "kineticFriction",
                    "type": "number"
                  },
                  {
                    "name": "rollingFriction",
                    "type": "number"
                  },
                  {
                    "name": "appliedTangentialForce",
                    "type": "number"
                  },
                  {
                    "name": "actualFriction",
                    "type": "number"
                  },
                  {
                    "name": "regime",
                    "type": "'static' | 'impending-slip' | 'kinetic'"
                  },
                  {
                    "name": "netTangentialForce",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FrictionResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof FrictionResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FrictionResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-hookespringresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "HookeSpringResult",
              "title": "HookeSpringResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "HookeSpringResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HookeSpringResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "HookeSpringResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HookeSpringResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'hooke-spring'"
                  },
                  {
                    "name": "equivalentStiffness",
                    "type": "number"
                  },
                  {
                    "name": "extension",
                    "type": "number"
                  },
                  {
                    "name": "restoringForce",
                    "type": "number"
                  },
                  {
                    "name": "elasticPotentialEnergy",
                    "type": "number"
                  },
                  {
                    "name": "combinationMode",
                    "type": "'single' | 'series' | 'parallel'"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HookeSpringResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof HookeSpringResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HookeSpringResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-gravitationresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "GravitationResult",
              "title": "GravitationResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "GravitationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GravitationResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "GravitationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GravitationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'universal-gravitation'"
                  },
                  {
                    "name": "gravitationalForce",
                    "type": "number"
                  },
                  {
                    "name": "surfaceGravity",
                    "type": "number"
                  },
                  {
                    "name": "gravityAtAltitude",
                    "type": "number"
                  },
                  {
                    "name": "orbitalSpeed",
                    "type": "number"
                  },
                  {
                    "name": "orbitalPeriod",
                    "type": "number"
                  },
                  {
                    "name": "firstCosmicVelocity",
                    "type": "number"
                  },
                  {
                    "name": "secondCosmicVelocity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GravitationResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof GravitationResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GravitationResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-inclinedplaneresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "InclinedPlaneResult",
              "title": "InclinedPlaneResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "InclinedPlaneResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { InclinedPlaneResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "InclinedPlaneResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InclinedPlaneResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'inclined-plane-dynamics'"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number"
                  },
                  {
                    "name": "angleRad",
                    "type": "number"
                  },
                  {
                    "name": "weight",
                    "type": "number"
                  },
                  {
                    "name": "weightParallel",
                    "type": "number"
                  },
                  {
                    "name": "weightPerpendicular",
                    "type": "number"
                  },
                  {
                    "name": "normalForce",
                    "type": "number"
                  },
                  {
                    "name": "maxStaticFriction",
                    "type": "number"
                  },
                  {
                    "name": "actualFriction",
                    "type": "number"
                  },
                  {
                    "name": "appliedForce",
                    "type": "number"
                  },
                  {
                    "name": "pullAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "netForceParallel",
                    "type": "number"
                  },
                  {
                    "name": "acceleration",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { InclinedPlaneResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof InclinedPlaneResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InclinedPlaneResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-pulleysystemresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "PulleySystemResult",
              "title": "PulleySystemResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "PulleySystemResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PulleySystemResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "PulleySystemResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PulleySystemResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'pulley-system'"
                  },
                  {
                    "name": "mode",
                    "type": "'atwood' | 'table' | 'inclined' | 'movable'"
                  },
                  {
                    "name": "m1",
                    "type": "number"
                  },
                  {
                    "name": "m2",
                    "type": "number"
                  },
                  {
                    "name": "acceleration",
                    "type": "number"
                  },
                  {
                    "name": "tension",
                    "type": "number"
                  },
                  {
                    "name": "pulleyReactionForce",
                    "type": "number"
                  },
                  {
                    "name": "direction",
                    "type": "'m1-down' | 'm2-down' | 'stationary'"
                  },
                  {
                    "name": "normalForce",
                    "type": "number"
                  },
                  {
                    "name": "frictionForce",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PulleySystemResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof PulleySystemResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PulleySystemResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-centripetaldynamicsresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CentripetalDynamicsResult",
              "title": "CentripetalDynamicsResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CentripetalDynamicsResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CentripetalDynamicsResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "CentripetalDynamicsResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CentripetalDynamicsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'centripetal-dynamics'"
                  },
                  {
                    "name": "scenario",
                    "type": "'convex-bridge' | 'concave-bridge' | 'conical-pendulum' | 'banked-curve'"
                  },
                  {
                    "name": "centripetalForce",
                    "type": "number"
                  },
                  {
                    "name": "normalOrTensionForce",
                    "type": "number"
                  },
                  {
                    "name": "criticalSpeed",
                    "type": "number"
                  },
                  {
                    "name": "optimalBankAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number | null"
                  },
                  {
                    "name": "losesContact",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CentripetalDynamicsResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof CentripetalDynamicsResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CentripetalDynamicsResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-noninertialframeresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "NonInertialFrameResult",
              "title": "NonInertialFrameResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "NonInertialFrameResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NonInertialFrameResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "NonInertialFrameResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NonInertialFrameResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'non-inertial-frame'"
                  },
                  {
                    "name": "scenario",
                    "type": "'elevator' | 'accelerating-vehicle'"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "frameAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "inertialForce",
                    "type": "number"
                  },
                  {
                    "name": "apparentWeight",
                    "type": "number"
                  },
                  {
                    "name": "apparentGravity",
                    "type": "number"
                  },
                  {
                    "name": "pendulumTiltAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "isWeightless",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NonInertialFrameResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof NonInertialFrameResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NonInertialFrameResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-mechanicalworkresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "MechanicalWorkResult",
              "title": "MechanicalWorkResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "MechanicalWorkResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MechanicalWorkResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "MechanicalWorkResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MechanicalWorkResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'mechanical-work'"
                  },
                  {
                    "name": "work",
                    "type": "number"
                  },
                  {
                    "name": "averagePower",
                    "type": "number"
                  },
                  {
                    "name": "instantaneousPower",
                    "type": "number"
                  },
                  {
                    "name": "displacement",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number"
                  },
                  {
                    "name": "mode",
                    "type": "'constant' | 'variable-linear' | 'variable-samples'"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MechanicalWorkResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof MechanicalWorkResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanicalWorkResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-energyconservationresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "EnergyConservationResult",
              "title": "EnergyConservationResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "EnergyConservationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EnergyConservationResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "EnergyConservationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EnergyConservationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'energy-conservation'"
                  },
                  {
                    "name": "initialKinetic",
                    "type": "number"
                  },
                  {
                    "name": "initialPotential",
                    "type": "number"
                  },
                  {
                    "name": "initialMechanical",
                    "type": "number"
                  },
                  {
                    "name": "finalKinetic",
                    "type": "number"
                  },
                  {
                    "name": "finalPotential",
                    "type": "number"
                  },
                  {
                    "name": "finalMechanical",
                    "type": "number"
                  },
                  {
                    "name": "frictionWorkLoss",
                    "type": "number"
                  },
                  {
                    "name": "finalSpeed",
                    "type": "number"
                  },
                  {
                    "name": "isConserved",
                    "type": "boolean"
                  },
                  {
                    "name": "samples",
                    "type": "readonly {"
                  },
                  {
                    "name": "step",
                    "type": "number"
                  },
                  {
                    "name": "kinetic",
                    "type": "number"
                  },
                  {
                    "name": "potential",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EnergyConservationResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof EnergyConservationResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EnergyConservationResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-impulsemomentumresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ImpulseMomentumResult",
              "title": "ImpulseMomentumResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ImpulseMomentumResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ImpulseMomentumResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "ImpulseMomentumResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ImpulseMomentumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'impulse-momentum'"
                  },
                  {
                    "name": "initialMomentum",
                    "type": "Vec2"
                  },
                  {
                    "name": "finalMomentum",
                    "type": "Vec2"
                  },
                  {
                    "name": "deltaMomentum",
                    "type": "Vec2"
                  },
                  {
                    "name": "impulseMagnitude",
                    "type": "number"
                  },
                  {
                    "name": "averageForce",
                    "type": "Vec2"
                  },
                  {
                    "name": "averageForceMagnitude",
                    "type": "number"
                  },
                  {
                    "name": "duration",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ImpulseMomentumResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ImpulseMomentumResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ImpulseMomentumResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-collision1dresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "Collision1DResult",
              "title": "Collision1DResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "Collision1DResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Collision1DResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "Collision1DResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Collision1DResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'collision-1d'"
                  },
                  {
                    "name": "mode",
                    "type": "'elastic' | 'inelastic' | 'perfectly-inelastic'"
                  },
                  {
                    "name": "restitution",
                    "type": "number"
                  },
                  {
                    "name": "v1Initial",
                    "type": "number"
                  },
                  {
                    "name": "v2Initial",
                    "type": "number"
                  },
                  {
                    "name": "v1Final",
                    "type": "number"
                  },
                  {
                    "name": "v2Final",
                    "type": "number"
                  },
                  {
                    "name": "momentumInitial",
                    "type": "number"
                  },
                  {
                    "name": "momentumFinal",
                    "type": "number"
                  },
                  {
                    "name": "kineticInitial",
                    "type": "number"
                  },
                  {
                    "name": "kineticFinal",
                    "type": "number"
                  },
                  {
                    "name": "energyLoss",
                    "type": "number"
                  },
                  {
                    "name": "energyLossPercent",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Collision1DResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof Collision1DResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Collision1DResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-collision2dresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "Collision2DResult",
              "title": "Collision2DResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "Collision2DResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Collision2DResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "Collision2DResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Collision2DResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'collision-2d'"
                  },
                  {
                    "name": "restitution",
                    "type": "number"
                  },
                  {
                    "name": "v1Final",
                    "type": "Vec2"
                  },
                  {
                    "name": "v2Final",
                    "type": "Vec2"
                  },
                  {
                    "name": "momentumInitial",
                    "type": "Vec2"
                  },
                  {
                    "name": "momentumFinal",
                    "type": "Vec2"
                  },
                  {
                    "name": "kineticInitial",
                    "type": "number"
                  },
                  {
                    "name": "kineticFinal",
                    "type": "number"
                  },
                  {
                    "name": "energyLoss",
                    "type": "number"
                  },
                  {
                    "name": "scatteringAngle1Deg",
                    "type": "number"
                  },
                  {
                    "name": "scatteringAngle2Deg",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Collision2DResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof Collision2DResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Collision2DResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-recoilexplosionresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "RecoilExplosionResult",
              "title": "RecoilExplosionResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "RecoilExplosionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RecoilExplosionResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "RecoilExplosionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RecoilExplosionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'recoil-explosion'"
                  },
                  {
                    "name": "totalMass",
                    "type": "number"
                  },
                  {
                    "name": "m1",
                    "type": "number"
                  },
                  {
                    "name": "m2",
                    "type": "number"
                  },
                  {
                    "name": "v1",
                    "type": "Vec2"
                  },
                  {
                    "name": "v2",
                    "type": "Vec2"
                  },
                  {
                    "name": "speed1",
                    "type": "number"
                  },
                  {
                    "name": "speed2",
                    "type": "number"
                  },
                  {
                    "name": "releasedEnergy",
                    "type": "number"
                  },
                  {
                    "name": "angleBetweenFragmentsDeg",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RecoilExplosionResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof RecoilExplosionResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RecoilExplosionResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-torqueresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "TorqueResult",
              "title": "TorqueResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "TorqueResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TorqueResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "TorqueResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TorqueResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'torque'"
                  },
                  {
                    "name": "leverArm",
                    "type": "number"
                  },
                  {
                    "name": "torque",
                    "type": "number"
                  },
                  {
                    "name": "torqueVector",
                    "type": "Vec3"
                  },
                  {
                    "name": "rotationSense",
                    "type": "'ccw' | 'cw' | 'none'"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TorqueResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof TorqueResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TorqueResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-rigidequilibriumresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "RigidEquilibriumResult",
              "title": "RigidEquilibriumResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "RigidEquilibriumResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RigidEquilibriumResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "RigidEquilibriumResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RigidEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'rigid-equilibrium'"
                  },
                  {
                    "name": "scenario",
                    "type": "'lever' | 'wall-ladder'"
                  },
                  {
                    "name": "netTorque",
                    "type": "number"
                  },
                  {
                    "name": "isEquilibrium",
                    "type": "boolean"
                  },
                  {
                    "name": "pivotReactionForce",
                    "type": "number"
                  },
                  {
                    "name": "wallNormalForce",
                    "type": "number"
                  },
                  {
                    "name": "floorNormalForce",
                    "type": "number"
                  },
                  {
                    "name": "requiredFrictionForce",
                    "type": "number"
                  },
                  {
                    "name": "minFrictionCoefficient",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RigidEquilibriumResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof RigidEquilibriumResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RigidEquilibriumResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-rotationaldynamicsresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "RotationalDynamicsResult",
              "title": "RotationalDynamicsResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "RotationalDynamicsResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RotationalDynamicsResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "RotationalDynamicsResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RotationalDynamicsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'rotational-dynamics'"
                  },
                  {
                    "name": "scenario",
                    "type": "'fixed-axis' | 'rolling-incline' | 'massive-pulley'"
                  },
                  {
                    "name": "momentOfInertia",
                    "type": "number"
                  },
                  {
                    "name": "netTorque",
                    "type": "number"
                  },
                  {
                    "name": "angularAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "linearAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "tension1",
                    "type": "number"
                  },
                  {
                    "name": "tension2",
                    "type": "number"
                  },
                  {
                    "name": "frictionForce",
                    "type": "number"
                  },
                  {
                    "name": "rotationalKineticEnergy",
                    "type": "number"
                  },
                  {
                    "name": "translationalKineticEnergy",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RotationalDynamicsResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof RotationalDynamicsResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RotationalDynamicsResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-harmonicsample",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "HarmonicSample",
              "title": "HarmonicSample (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "HarmonicSample"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HarmonicSample } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "HarmonicSample"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HarmonicSample",
                "fields": [
                  {
                    "name": "t",
                    "type": "number"
                  },
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "v",
                    "type": "number"
                  },
                  {
                    "name": "a",
                    "type": "number"
                  },
                  {
                    "name": "kineticEnergy",
                    "type": "number"
                  },
                  {
                    "name": "potentialEnergy",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HarmonicSample } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof HarmonicSample, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HarmonicSample (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-harmonicmotionresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "HarmonicMotionResult",
              "title": "HarmonicMotionResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "HarmonicMotionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HarmonicMotionResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "HarmonicMotionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HarmonicMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'harmonic-motion'"
                  },
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "initialPhase",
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
                    "name": "time",
                    "type": "number"
                  },
                  {
                    "name": "phase",
                    "type": "number"
                  },
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "v",
                    "type": "number"
                  },
                  {
                    "name": "a",
                    "type": "number"
                  },
                  {
                    "name": "restoringForce",
                    "type": "number"
                  },
                  {
                    "name": "maxSpeed",
                    "type": "number"
                  },
                  {
                    "name": "maxAcceleration",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HarmonicMotionResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof HarmonicMotionResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HarmonicMotionResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-harmonicsuperpositionresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "HarmonicSuperpositionResult",
              "title": "HarmonicSuperpositionResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "HarmonicSuperpositionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HarmonicSuperpositionResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "HarmonicSuperpositionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HarmonicSuperpositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'harmonic-superposition'"
                  },
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "phaseRad",
                    "type": "number"
                  },
                  {
                    "name": "phaseDeg",
                    "type": "number"
                  },
                  {
                    "name": "phaseDifferenceRad",
                    "type": "number"
                  },
                  {
                    "name": "interferenceType",
                    "type": "'constructive' | 'destructive' | 'quadrature' | 'general'"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HarmonicSuperpositionResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof HarmonicSuperpositionResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HarmonicSuperpositionResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-pendulumsystemresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "PendulumSystemResult",
              "title": "PendulumSystemResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "PendulumSystemResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PendulumSystemResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "PendulumSystemResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PendulumSystemResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'pendulum-system'"
                  },
                  {
                    "name": "mode",
                    "type": "'spring-horizontal' | 'spring-vertical' | 'spring-inclined' | 'simple-pendulum'"
                  },
                  {
                    "name": "omega",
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
                    "name": "equilibriumExtension",
                    "type": "number"
                  },
                  {
                    "name": "maxForce",
                    "type": "number"
                  },
                  {
                    "name": "minForce",
                    "type": "number"
                  },
                  {
                    "name": "maxSpeed",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergy",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PendulumSystemResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof PendulumSystemResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PendulumSystemResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-dampedforcedresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "DampedForcedResult",
              "title": "DampedForcedResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "DampedForcedResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DampedForcedResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "DampedForcedResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DampedForcedResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'damped-forced-oscillation'"
                  },
                  {
                    "name": "naturalOmega",
                    "type": "number"
                  },
                  {
                    "name": "dampingRatio",
                    "type": "number"
                  },
                  {
                    "name": "regime",
                    "type": "'underdamped' | 'critically-damped' | 'overdamped'"
                  },
                  {
                    "name": "dampedOmega",
                    "type": "number"
                  },
                  {
                    "name": "envelopeAtTime",
                    "type": "number"
                  },
                  {
                    "name": "steadyStateAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "steadyStatePhaseRad",
                    "type": "number"
                  },
                  {
                    "name": "resonanceOmega",
                    "type": "number"
                  },
                  {
                    "name": "resonanceAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "resonanceCurve",
                    "type": "readonly {"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "amplitude",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DampedForcedResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof DampedForcedResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DampedForcedResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-mechanicalwaveresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "MechanicalWaveResult",
              "title": "MechanicalWaveResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "MechanicalWaveResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MechanicalWaveResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "MechanicalWaveResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MechanicalWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'mechanical-wave'"
                  },
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "period",
                    "type": "number"
                  },
                  {
                    "name": "waveSpeed",
                    "type": "number"
                  },
                  {
                    "name": "wavelength",
                    "type": "number"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "waveNumber",
                    "type": "number"
                  },
                  {
                    "name": "displacementAtPoint",
                    "type": "number"
                  },
                  {
                    "name": "particleVelocityAtPoint",
                    "type": "number"
                  },
                  {
                    "name": "phaseDifferenceRad",
                    "type": "number"
                  },
                  {
                    "name": "profile",
                    "type": "readonly {"
                  },
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "u",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MechanicalWaveResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof MechanicalWaveResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanicalWaveResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-waveinterferenceresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "WaveInterferenceResult",
              "title": "WaveInterferenceResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "WaveInterferenceResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { WaveInterferenceResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "WaveInterferenceResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "WaveInterferenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'wave-interference'"
                  },
                  {
                    "name": "wavelength",
                    "type": "number"
                  },
                  {
                    "name": "d1",
                    "type": "number"
                  },
                  {
                    "name": "d2",
                    "type": "number"
                  },
                  {
                    "name": "pathDifference",
                    "type": "number"
                  },
                  {
                    "name": "phaseDifferenceRad",
                    "type": "number"
                  },
                  {
                    "name": "resultantAmplitude",
                    "type": "number"
                  },
                  {
                    "name": "interferenceType",
                    "type": "'maximum' | 'minimum' | 'intermediate'"
                  },
                  {
                    "name": "maximaCountOnSegment",
                    "type": "number"
                  },
                  {
                    "name": "minimaCountOnSegment",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { WaveInterferenceResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof WaveInterferenceResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: WaveInterferenceResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-standingwaveresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "StandingWaveResult",
              "title": "StandingWaveResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "StandingWaveResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { StandingWaveResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "StandingWaveResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "StandingWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'standing-wave'"
                  },
                  {
                    "name": "boundary",
                    "type": "'fixed-fixed' | 'fixed-free' | 'open-pipe' | 'closed-pipe'"
                  },
                  {
                    "name": "length",
                    "type": "number"
                  },
                  {
                    "name": "harmonic",
                    "type": "number"
                  },
                  {
                    "name": "wavelength",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number"
                  },
                  {
                    "name": "nodeCount",
                    "type": "number"
                  },
                  {
                    "name": "antinodeCount",
                    "type": "number"
                  },
                  {
                    "name": "nodePositions",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "antinodePositions",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "envelope",
                    "type": "readonly {"
                  },
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "upper",
                    "type": "number"
                  },
                  {
                    "name": "lower",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { StandingWaveResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof StandingWaveResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StandingWaveResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-acousticsdopplerresult",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "AcousticsDopplerResult",
              "title": "AcousticsDopplerResult (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "AcousticsDopplerResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AcousticsDopplerResult } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "AcousticsDopplerResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AcousticsDopplerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'acoustics-doppler'"
                  },
                  {
                    "name": "intensity",
                    "type": "number"
                  },
                  {
                    "name": "intensityLevelDb",
                    "type": "number"
                  },
                  {
                    "name": "referenceIntensity",
                    "type": "number"
                  },
                  {
                    "name": "sourceFrequency",
                    "type": "number"
                  },
                  {
                    "name": "observedFrequency",
                    "type": "number"
                  },
                  {
                    "name": "frequencyShift",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthAhead",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthBehind",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AcousticsDopplerResult } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof AcousticsDopplerResult, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AcousticsDopplerResult (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-bounds2d",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "Bounds2D",
              "title": "Bounds2D (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "Bounds2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Bounds2D } from 'fastmechanicdynamics/types';",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Bounds2D } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof Bounds2D, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Bounds2D (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-viewport",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "Viewport",
              "title": "Viewport (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "Viewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Viewport } from 'fastmechanicdynamics/types';",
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
                    "type": "{"
                  },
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
                  },
                  {
                    "name": "bounds",
                    "type": "Bounds2D"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Viewport } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof Viewport, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Viewport (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-scenestyle",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SceneStyle",
              "title": "SceneStyle (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SceneStyle"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneStyle } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "SceneStyle"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneStyle",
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
                    "name": "strokeWidth",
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
                  },
                  {
                    "name": "fontSize",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "fontWeight",
                    "type": "string | number | undefined",
                    "optional": true
                  },
                  {
                    "name": "textAnchor",
                    "type": "'start' | 'middle' | 'end' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneStyle } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof SceneStyle, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneStyle (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-lineprimitive",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "LinePrimitive",
              "title": "LinePrimitive (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "LinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinePrimitive } from 'fastmechanicdynamics/types';",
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
                    "type": "Identifier"
                  },
                  {
                    "name": "from",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "to",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "style",
                    "type": "SceneStyle | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinePrimitive } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof LinePrimitive, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinePrimitive (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-arrowprimitive",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ArrowPrimitive",
              "title": "ArrowPrimitive (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ArrowPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ArrowPrimitive } from 'fastmechanicdynamics/types';",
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
                    "name": "id",
                    "type": "Identifier"
                  },
                  {
                    "name": "from",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "to",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "headSize",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "style",
                    "type": "SceneStyle | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ArrowPrimitive } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ArrowPrimitive, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ArrowPrimitive (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-polylineprimitive",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "PolylinePrimitive",
              "title": "PolylinePrimitive (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "PolylinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolylinePrimitive } from 'fastmechanicdynamics/types';",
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
                    "type": "Identifier"
                  },
                  {
                    "name": "points",
                    "type": "readonly (readonly [number, number])[]"
                  },
                  {
                    "name": "closed",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "style",
                    "type": "SceneStyle | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolylinePrimitive } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof PolylinePrimitive, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolylinePrimitive (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-circleprimitive",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CirclePrimitive",
              "title": "CirclePrimitive (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CirclePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CirclePrimitive } from 'fastmechanicdynamics/types';",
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
                    "type": "Identifier"
                  },
                  {
                    "name": "center",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  },
                  {
                    "name": "radiusInPixels",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "style",
                    "type": "SceneStyle | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CirclePrimitive } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof CirclePrimitive, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CirclePrimitive (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-rectprimitive",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "RectPrimitive",
              "title": "RectPrimitive (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "RectPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RectPrimitive } from 'fastmechanicdynamics/types';",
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
                    "type": "Identifier"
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
                    "name": "rotationDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "style",
                    "type": "SceneStyle | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RectPrimitive } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof RectPrimitive, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RectPrimitive (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-arcprimitive",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ArcPrimitive",
              "title": "ArcPrimitive (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ArcPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ArcPrimitive } from 'fastmechanicdynamics/types';",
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
                    "name": "id",
                    "type": "Identifier"
                  },
                  {
                    "name": "center",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  },
                  {
                    "name": "startAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "endAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "style",
                    "type": "SceneStyle | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ArcPrimitive } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ArcPrimitive, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ArcPrimitive (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-textprimitive",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "TextPrimitive",
              "title": "TextPrimitive (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "TextPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TextPrimitive } from 'fastmechanicdynamics/types';",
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
                    "type": "Identifier"
                  },
                  {
                    "name": "at",
                    "type": "readonly [number, number]"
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
                    "name": "dx",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dy",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "style",
                    "type": "SceneStyle | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TextPrimitive } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof TextPrimitive, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TextPrimitive (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-sceneprimitive",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ScenePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ScenePrimitive } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "ScenePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ScenePrimitive } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScenePrimitive (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-latexlabelentry",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "LatexLabelEntry",
              "title": "LatexLabelEntry (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "LatexLabelEntry"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatexLabelEntry } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "LatexLabelEntry"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LatexLabelEntry",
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
                    "name": "at",
                    "type": "readonly [number, number]"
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LatexLabelEntry } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof LatexLabelEntry, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatexLabelEntry (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-scenebuilderoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SceneBuilderOptions",
              "title": "SceneBuilderOptions (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SceneBuilderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneBuilderOptions } from 'fastmechanicdynamics/types';",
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
                    "type": "Partial<Viewport['padding']> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilderOptions } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof SceneBuilderOptions, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastmechanicdynamics-datatable",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "DataTable",
              "title": "DataTable (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "DataTable"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DataTable } from 'fastmechanicdynamics/types';",
                "parameters": [],
                "returnType": "DataTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "DataTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'table'"
                  },
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "columns",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "rows",
                    "type": "readonly (readonly (string | number | boolean | null)[])[]"
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { DataTable } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof DataTable, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastmechanicdynamics-serializedenvelope",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SerializedEnvelope",
              "title": "SerializedEnvelope (fastmechanicdynamics/types)",
              "kind": "type",
              "subpath": "fastmechanicdynamics/types",
              "exportSubpaths": [
                "fastmechanicdynamics/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SerializedEnvelope"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics/types\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/types) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/types",
                  "purpose": "Subpath export fastmechanicdynamics/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SerializedEnvelope } from 'fastmechanicdynamics/types';",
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
                    "type": "'fastmechanicdynamics'"
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SerializedEnvelope } from 'fastmechanicdynamics/types';\n\nreturn { exported: typeof SerializedEnvelope, from: 'fastmechanicdynamics/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SerializedEnvelope (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-fastmechanicdynamicscontext",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "FastMechanicDynamicsContext",
              "title": "FastMechanicDynamicsContext (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "FastMechanicDynamicsContext"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastMechanicDynamicsContext } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "FastMechanicDynamicsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastMechanicDynamicsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'fastmechanicdynamics-context'"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FastMechanicDynamicsContext } from 'fastmechanicdynamics';\n\nreturn { exported: typeof FastMechanicDynamicsContext, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastMechanicDynamicsContext (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createforcevectoroptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CreateForceVectorOptions",
              "title": "CreateForceVectorOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CreateForceVectorOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CreateForceVectorOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "CreateForceVectorOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CreateForceVectorOptions",
                "fields": [
                  {
                    "name": "fx",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "fy",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "fz",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "magnitude",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angleRad",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "forceType",
                    "type": "ForceCategory | undefined",
                    "optional": true
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "latex",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "applicationPoint",
                    "type": "Vec2 | Vec3 | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateForceVectorOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof CreateForceVectorOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateForceVectorOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createbodyoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CreateBodyOptions",
              "title": "CreateBodyOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CreateBodyOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CreateBodyOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "CreateBodyOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CreateBodyOptions",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "Vec2 | Vec3 | undefined",
                    "optional": true
                  },
                  {
                    "name": "velocity",
                    "type": "Vec2 | Vec3 | undefined",
                    "optional": true
                  },
                  {
                    "name": "acceleration",
                    "type": "Vec2 | Vec3 | undefined",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateBodyOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof CreateBodyOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateBodyOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createrigidbodyoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CreateRigidBodyOptions",
              "title": "CreateRigidBodyOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CreateRigidBodyOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CreateRigidBodyOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "CreateRigidBodyOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CreateRigidBodyOptions",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "shape",
                    "type": "RigidShapeKind | undefined",
                    "optional": true
                  },
                  {
                    "name": "radius",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "length",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "axisOffset",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "momentOfInertia",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angle",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angularVelocity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angularAcceleration",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateRigidBodyOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof CreateRigidBodyOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateRigidBodyOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createspringoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CreateSpringOptions",
              "title": "CreateSpringOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CreateSpringOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CreateSpringOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "CreateSpringOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CreateSpringOptions",
                "fields": [
                  {
                    "name": "stiffness",
                    "type": "number"
                  },
                  {
                    "name": "naturalLength",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "extension",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "damping",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateSpringOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof CreateSpringOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateSpringOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createinclinedplaneoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CreateInclinedPlaneOptions",
              "title": "CreateInclinedPlaneOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CreateInclinedPlaneOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CreateInclinedPlaneOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "CreateInclinedPlaneOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CreateInclinedPlaneOptions",
                "fields": [
                  {
                    "name": "angleDeg",
                    "type": "number"
                  },
                  {
                    "name": "length",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "muStatic",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "muKinetic",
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
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateInclinedPlaneOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof CreateInclinedPlaneOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateInclinedPlaneOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createmechanicalsystemoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CreateMechanicalSystemOptions",
              "title": "CreateMechanicalSystemOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CreateMechanicalSystemOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CreateMechanicalSystemOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "CreateMechanicalSystemOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CreateMechanicalSystemOptions",
                "fields": [
                  {
                    "name": "topology",
                    "type": "MechanicalSystemTopology | undefined",
                    "optional": true
                  },
                  {
                    "name": "bodies",
                    "type": "readonly BodyEntity[]"
                  },
                  {
                    "name": "forces",
                    "type": "readonly ForceVectorEntity[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "springs",
                    "type": "readonly SpringEntity[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "inclinedPlane",
                    "type": "InclinedPlaneEntity | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateMechanicalSystemOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof CreateMechanicalSystemOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateMechanicalSystemOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createharmonicoscillatoroptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CreateHarmonicOscillatorOptions",
              "title": "CreateHarmonicOscillatorOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CreateHarmonicOscillatorOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CreateHarmonicOscillatorOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "CreateHarmonicOscillatorOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CreateHarmonicOscillatorOptions",
                "fields": [
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "omega",
                    "type": "number"
                  },
                  {
                    "name": "initialPhase",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "mass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "damping",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "drivingAmplitude",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "drivingOmega",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateHarmonicOscillatorOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof CreateHarmonicOscillatorOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateHarmonicOscillatorOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-createmechanicalwaveoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "CreateMechanicalWaveOptions",
              "title": "CreateMechanicalWaveOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "CreateMechanicalWaveOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CreateMechanicalWaveOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "CreateMechanicalWaveOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CreateMechanicalWaveOptions",
                "fields": [
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "frequency",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "waveSpeed",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "wavelength",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "initialPhase",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "direction",
                    "type": "1 | -1 | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateMechanicalWaveOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof CreateMechanicalWaveOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateMechanicalWaveOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-sumforcesoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SumForcesOptions",
              "title": "SumForcesOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SumForcesOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SumForcesOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SumForcesOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SumForcesOptions",
                "fields": [
                  {
                    "name": "id",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "tolerance",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SumForcesOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SumForcesOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SumForcesOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-decomposeforceoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "DecomposeForceOptions",
              "title": "DecomposeForceOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "DecomposeForceOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DecomposeForceOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "DecomposeForceOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DecomposeForceOptions",
                "fields": [
                  {
                    "name": "axisAngleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "axisAngleRad",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DecomposeForceOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof DecomposeForceOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DecomposeForceOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-computemomentofinertiaoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ComputeMomentOfInertiaOptions",
              "title": "ComputeMomentOfInertiaOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ComputeMomentOfInertiaOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeMomentOfInertiaOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "ComputeMomentOfInertiaOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ComputeMomentOfInertiaOptions",
                "fields": [
                  {
                    "name": "shape",
                    "type": "RigidShapeKind"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "radius",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "length",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "axisOffset",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ComputeMomentOfInertiaOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof ComputeMomentOfInertiaOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComputeMomentOfInertiaOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvelinearmotionoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveLinearMotionOptions",
              "title": "SolveLinearMotionOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveLinearMotionOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveLinearMotionOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveLinearMotionOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveLinearMotionOptions",
                "fields": [
                  {
                    "name": "x0",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "v0",
                    "type": "number"
                  },
                  {
                    "name": "a",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "time",
                    "type": "number"
                  },
                  {
                    "name": "steps",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveLinearMotionOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveLinearMotionOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveLinearMotionOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvefreefalloptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveFreeFallOptions",
              "title": "SolveFreeFallOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveFreeFallOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveFreeFallOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveFreeFallOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveFreeFallOptions",
                "fields": [
                  {
                    "name": "height",
                    "type": "number"
                  },
                  {
                    "name": "v0",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "steps",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveFreeFallOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveFreeFallOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveFreeFallOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveprojectilemotionoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveProjectileMotionOptions",
              "title": "SolveProjectileMotionOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveProjectileMotionOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveProjectileMotionOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveProjectileMotionOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveProjectileMotionOptions",
                "fields": [
                  {
                    "name": "v0",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "initialHeight",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "queryTime",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "steps",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveProjectileMotionOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveProjectileMotionOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveProjectileMotionOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvecircularmotionoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveCircularMotionOptions",
              "title": "SolveCircularMotionOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveCircularMotionOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveCircularMotionOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveCircularMotionOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveCircularMotionOptions",
                "fields": [
                  {
                    "name": "radius",
                    "type": "number"
                  },
                  {
                    "name": "omega0",
                    "type": "number"
                  },
                  {
                    "name": "alpha",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "time",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveCircularMotionOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveCircularMotionOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveCircularMotionOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvefrictionoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveFrictionOptions",
              "title": "SolveFrictionOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveFrictionOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveFrictionOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveFrictionOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveFrictionOptions",
                "fields": [
                  {
                    "name": "normalForce",
                    "type": "number"
                  },
                  {
                    "name": "muStatic",
                    "type": "number"
                  },
                  {
                    "name": "muKinetic",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "muRolling",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "appliedTangentialForce",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveFrictionOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveFrictionOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveFrictionOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvehookespringoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveHookeSpringOptions",
              "title": "SolveHookeSpringOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveHookeSpringOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveHookeSpringOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveHookeSpringOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveHookeSpringOptions",
                "fields": [
                  {
                    "name": "stiffnesses",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "mode",
                    "type": "'single' | 'series' | 'parallel' | undefined",
                    "optional": true
                  },
                  {
                    "name": "extension",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveHookeSpringOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveHookeSpringOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveHookeSpringOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveuniversalgravitationoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveUniversalGravitationOptions",
              "title": "SolveUniversalGravitationOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveUniversalGravitationOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveUniversalGravitationOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveUniversalGravitationOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveUniversalGravitationOptions",
                "fields": [
                  {
                    "name": "m1",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "m2",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "distance",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "planetMass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "planetRadius",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "altitude",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveUniversalGravitationOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveUniversalGravitationOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveUniversalGravitationOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveinclinedplaneoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveInclinedPlaneOptions",
              "title": "SolveInclinedPlaneOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveInclinedPlaneOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveInclinedPlaneOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveInclinedPlaneOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveInclinedPlaneOptions",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number"
                  },
                  {
                    "name": "muStatic",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "muKinetic",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "appliedForce",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "pullAngleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveInclinedPlaneOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveInclinedPlaneOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveInclinedPlaneOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvepulleysystemoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolvePulleySystemOptions",
              "title": "SolvePulleySystemOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolvePulleySystemOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolvePulleySystemOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolvePulleySystemOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolvePulleySystemOptions",
                "fields": [
                  {
                    "name": "mode",
                    "type": "'atwood' | 'table' | 'inclined' | 'movable'"
                  },
                  {
                    "name": "m1",
                    "type": "number"
                  },
                  {
                    "name": "m2",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "muKinetic",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolvePulleySystemOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolvePulleySystemOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolvePulleySystemOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvecentripetaldynamicsoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveCentripetalDynamicsOptions",
              "title": "SolveCentripetalDynamicsOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveCentripetalDynamicsOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveCentripetalDynamicsOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveCentripetalDynamicsOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveCentripetalDynamicsOptions",
                "fields": [
                  {
                    "name": "scenario",
                    "type": "'convex-bridge' | 'concave-bridge' | 'conical-pendulum' | 'banked-curve'"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "radius",
                    "type": "number"
                  },
                  {
                    "name": "speed",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "stringLength",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveCentripetalDynamicsOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveCentripetalDynamicsOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveCentripetalDynamicsOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvenoninertialframeoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveNonInertialFrameOptions",
              "title": "SolveNonInertialFrameOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveNonInertialFrameOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveNonInertialFrameOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveNonInertialFrameOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveNonInertialFrameOptions",
                "fields": [
                  {
                    "name": "scenario",
                    "type": "'elevator' | 'accelerating-vehicle'"
                  },
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "frameAcceleration",
                    "type": "number"
                  },
                  {
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveNonInertialFrameOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveNonInertialFrameOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveNonInertialFrameOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-computemechanicalworkoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ComputeMechanicalWorkOptions",
              "title": "ComputeMechanicalWorkOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ComputeMechanicalWorkOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeMechanicalWorkOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "ComputeMechanicalWorkOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ComputeMechanicalWorkOptions",
                "fields": [
                  {
                    "name": "mode",
                    "type": "'constant' | 'variable-linear' | 'variable-samples' | undefined",
                    "optional": true
                  },
                  {
                    "name": "force",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "forceStart",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "forceEnd",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "forceSamples",
                    "type": "readonly {",
                    "optional": true
                  },
                  {
                    "name": "x",
                    "type": "number"
                  },
                  {
                    "name": "f",
                    "type": "number"
                  },
                  {
                    "name": "displacement",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "duration",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "instantaneousSpeed",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ComputeMechanicalWorkOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof ComputeMechanicalWorkOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComputeMechanicalWorkOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveenergyconservationoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveEnergyConservationOptions",
              "title": "SolveEnergyConservationOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveEnergyConservationOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveEnergyConservationOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveEnergyConservationOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveEnergyConservationOptions",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "initialSpeed",
                    "type": "number"
                  },
                  {
                    "name": "initialHeight",
                    "type": "number"
                  },
                  {
                    "name": "finalHeight",
                    "type": "number"
                  },
                  {
                    "name": "springStiffness",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "initialExtension",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "finalExtension",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "frictionForce",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "pathLength",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "steps",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveEnergyConservationOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveEnergyConservationOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveEnergyConservationOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveimpulsemomentumoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveImpulseMomentumOptions",
              "title": "SolveImpulseMomentumOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveImpulseMomentumOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveImpulseMomentumOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveImpulseMomentumOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveImpulseMomentumOptions",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "initialVelocity",
                    "type": "Vec2"
                  },
                  {
                    "name": "finalVelocity",
                    "type": "Vec2"
                  },
                  {
                    "name": "duration",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveImpulseMomentumOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveImpulseMomentumOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveImpulseMomentumOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvecollision1doptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveCollision1DOptions",
              "title": "SolveCollision1DOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveCollision1DOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveCollision1DOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveCollision1DOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveCollision1DOptions",
                "fields": [
                  {
                    "name": "m1",
                    "type": "number"
                  },
                  {
                    "name": "m2",
                    "type": "number"
                  },
                  {
                    "name": "v1",
                    "type": "number"
                  },
                  {
                    "name": "v2",
                    "type": "number"
                  },
                  {
                    "name": "mode",
                    "type": "'elastic' | 'inelastic' | 'perfectly-inelastic' | undefined",
                    "optional": true
                  },
                  {
                    "name": "restitution",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveCollision1DOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveCollision1DOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveCollision1DOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvecollision2doptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveCollision2DOptions",
              "title": "SolveCollision2DOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveCollision2DOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveCollision2DOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveCollision2DOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveCollision2DOptions",
                "fields": [
                  {
                    "name": "m1",
                    "type": "number"
                  },
                  {
                    "name": "m2",
                    "type": "number"
                  },
                  {
                    "name": "v1",
                    "type": "Vec2"
                  },
                  {
                    "name": "v2",
                    "type": "Vec2"
                  },
                  {
                    "name": "normalAngleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "restitution",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveCollision2DOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveCollision2DOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveCollision2DOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solverecoilexplosionoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveRecoilExplosionOptions",
              "title": "SolveRecoilExplosionOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveRecoilExplosionOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveRecoilExplosionOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveRecoilExplosionOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveRecoilExplosionOptions",
                "fields": [
                  {
                    "name": "m1",
                    "type": "number"
                  },
                  {
                    "name": "m2",
                    "type": "number"
                  },
                  {
                    "name": "initialVelocity",
                    "type": "Vec2 | undefined",
                    "optional": true
                  },
                  {
                    "name": "fragment1Velocity",
                    "type": "Vec2"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveRecoilExplosionOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveRecoilExplosionOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveRecoilExplosionOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-computetorqueoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "ComputeTorqueOptions",
              "title": "ComputeTorqueOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "ComputeTorqueOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ComputeTorqueOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "ComputeTorqueOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ComputeTorqueOptions",
                "fields": [
                  {
                    "name": "r",
                    "type": "Vec3 | undefined",
                    "optional": true
                  },
                  {
                    "name": "force",
                    "type": "Vec3 | undefined",
                    "optional": true
                  },
                  {
                    "name": "radius",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "forceMagnitude",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angleDeg",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ComputeTorqueOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof ComputeTorqueOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComputeTorqueOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-leverforceentry",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "LeverForceEntry",
              "title": "LeverForceEntry (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "LeverForceEntry"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LeverForceEntry } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "LeverForceEntry"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LeverForceEntry",
                "fields": [
                  {
                    "name": "arm",
                    "type": "number"
                  },
                  {
                    "name": "force",
                    "type": "number"
                  },
                  {
                    "name": "angleDeg",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LeverForceEntry } from 'fastmechanicdynamics';\n\nreturn { exported: typeof LeverForceEntry, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LeverForceEntry (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solverigidequilibriumoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveRigidEquilibriumOptions",
              "title": "SolveRigidEquilibriumOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveRigidEquilibriumOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveRigidEquilibriumOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveRigidEquilibriumOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveRigidEquilibriumOptions",
                "fields": [
                  {
                    "name": "scenario",
                    "type": "'lever' | 'wall-ladder'"
                  },
                  {
                    "name": "forces",
                    "type": "readonly LeverForceEntry[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "mass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "length",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "loadMass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "loadFraction",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "tolerance",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveRigidEquilibriumOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveRigidEquilibriumOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveRigidEquilibriumOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solverotationaldynamicsoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveRotationalDynamicsOptions",
              "title": "SolveRotationalDynamicsOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveRotationalDynamicsOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveRotationalDynamicsOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveRotationalDynamicsOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveRotationalDynamicsOptions",
                "fields": [
                  {
                    "name": "scenario",
                    "type": "'fixed-axis' | 'rolling-incline' | 'massive-pulley'"
                  },
                  {
                    "name": "rigidBody",
                    "type": "RigidBodyEntity"
                  },
                  {
                    "name": "netTorque",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "m1",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "m2",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "time",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveRotationalDynamicsOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveRotationalDynamicsOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveRotationalDynamicsOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveharmonicmotionoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveHarmonicMotionOptions",
              "title": "SolveHarmonicMotionOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveHarmonicMotionOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveHarmonicMotionOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveHarmonicMotionOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveHarmonicMotionOptions",
                "fields": [
                  {
                    "name": "time",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "cycles",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "steps",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveHarmonicMotionOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveHarmonicMotionOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveHarmonicMotionOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-superposeharmonicoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SuperposeHarmonicOptions",
              "title": "SuperposeHarmonicOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SuperposeHarmonicOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SuperposeHarmonicOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SuperposeHarmonicOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SuperposeHarmonicOptions",
                "fields": [
                  {
                    "name": "a1",
                    "type": "number"
                  },
                  {
                    "name": "phi1Rad",
                    "type": "number"
                  },
                  {
                    "name": "a2",
                    "type": "number"
                  },
                  {
                    "name": "phi2Rad",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SuperposeHarmonicOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SuperposeHarmonicOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SuperposeHarmonicOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvependulumsystemoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolvePendulumSystemOptions",
              "title": "SolvePendulumSystemOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolvePendulumSystemOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolvePendulumSystemOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolvePendulumSystemOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolvePendulumSystemOptions",
                "fields": [
                  {
                    "name": "mode",
                    "type": "'spring-horizontal' | 'spring-vertical' | 'spring-inclined' | 'simple-pendulum'"
                  },
                  {
                    "name": "mass",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "stiffness",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "length",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "inclineAngleDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolvePendulumSystemOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolvePendulumSystemOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolvePendulumSystemOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvedampedforcedoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveDampedForcedOptions",
              "title": "SolveDampedForcedOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveDampedForcedOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveDampedForcedOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveDampedForcedOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveDampedForcedOptions",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "stiffness",
                    "type": "number"
                  },
                  {
                    "name": "damping",
                    "type": "number"
                  },
                  {
                    "name": "initialAmplitude",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "drivingForceAmplitude",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "drivingOmega",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "time",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveDampedForcedOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveDampedForcedOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveDampedForcedOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvemechanicalwaveoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveMechanicalWaveOptions",
              "title": "SolveMechanicalWaveOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveMechanicalWaveOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveMechanicalWaveOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveMechanicalWaveOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveMechanicalWaveOptions",
                "fields": [
                  {
                    "name": "x",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "x2",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "time",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "maxX",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "steps",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveMechanicalWaveOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveMechanicalWaveOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveMechanicalWaveOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvewaveinterferenceoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveWaveInterferenceOptions",
              "title": "SolveWaveInterferenceOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveWaveInterferenceOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveWaveInterferenceOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveWaveInterferenceOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveWaveInterferenceOptions",
                "fields": [
                  {
                    "name": "amplitude",
                    "type": "number"
                  },
                  {
                    "name": "wavelength",
                    "type": "number"
                  },
                  {
                    "name": "sourceDistance",
                    "type": "number"
                  },
                  {
                    "name": "d1",
                    "type": "number"
                  },
                  {
                    "name": "d2",
                    "type": "number"
                  },
                  {
                    "name": "sourcePhaseDiffRad",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveWaveInterferenceOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveWaveInterferenceOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveWaveInterferenceOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solvestandingwaveoptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveStandingWaveOptions",
              "title": "SolveStandingWaveOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveStandingWaveOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveStandingWaveOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveStandingWaveOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveStandingWaveOptions",
                "fields": [
                  {
                    "name": "boundary",
                    "type": "'fixed-fixed' | 'fixed-free' | 'open-pipe' | 'closed-pipe'"
                  },
                  {
                    "name": "length",
                    "type": "number"
                  },
                  {
                    "name": "waveSpeed",
                    "type": "number"
                  },
                  {
                    "name": "harmonic",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "amplitude",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "steps",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveStandingWaveOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveStandingWaveOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveStandingWaveOptions (json) bất biến."
            },
            {
              "id": "fastmechanicdynamics-solveacousticsdoppleroptions",
              "groupId": "fastmechanicdynamics-sdk-types",
              "name": "SolveAcousticsDopplerOptions",
              "title": "SolveAcousticsDopplerOptions (fastmechanicdynamics)",
              "kind": "type",
              "subpath": "fastmechanicdynamics",
              "exportSubpaths": [
                "fastmechanicdynamics"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "type",
                "targetObject": "SolveAcousticsDopplerOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastmechanicdynamics\".",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SolveAcousticsDopplerOptions } from 'fastmechanicdynamics';",
                "parameters": [],
                "returnType": "SolveAcousticsDopplerOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolveAcousticsDopplerOptions",
                "fields": [
                  {
                    "name": "sourcePower",
                    "type": "number"
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  },
                  {
                    "name": "sourceFrequency",
                    "type": "number"
                  },
                  {
                    "name": "observerSpeed",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "sourceSpeed",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "soundSpeed",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "referenceIntensity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastmechanicdynamics' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolveAcousticsDopplerOptions } from 'fastmechanicdynamics';\n\nreturn { exported: typeof SolveAcousticsDopplerOptions, from: 'fastmechanicdynamics' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolveAcousticsDopplerOptions (json) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "fastmechanicdynamics-internal",
      "scope": "internal",
      "pillarKind": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastmechanicdynamics-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "fastmechanicdynamics-internal-scene-ir-ts",
              "groupId": "fastmechanicdynamics-internal-modules",
              "name": "internal/scene-ir.ts",
              "title": "Module nội bộ scene-ir.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/scene-ir.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastmechanicdynamics.",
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
              "id": "fastmechanicdynamics-internal-utils-freeze-ts",
              "groupId": "fastmechanicdynamics-internal-modules",
              "name": "internal/utils/freeze.ts",
              "title": "Module nội bộ utils/freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastmechanicdynamics.",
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
              "id": "fastmechanicdynamics-internal-validation-index-ts",
              "groupId": "fastmechanicdynamics-internal-modules",
              "name": "internal/validation/index.ts",
              "title": "Module nội bộ validation/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastmechanicdynamics.",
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
