import type { JsLibrary } from '../../types/atlas';

export const fastmechanicdynamicsLibrary: JsLibrary = {
  "id": "fastmechanicdynamics",
  "name": "FastMechanicDynamics",
  "packageName": "fastmechanicdynamics",
  "version": "2.0.0",
  "description": "Động học, Động lực học chất điểm & vật rắn, Năng lượng–Bảo toàn và Dao động & Sóng cơ kèm SceneIR đa lớp.",
  "stats": {
    "computeCount": 44,
    "sceneBuilderCount": 11,
    "typeCount": 137,
    "internalCount": 3,
    "visualExampleCount": 16,
    "handwrittenMweCount": 75,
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "ForceVector"
              },
              "summary": "Tạo lực kéo 50 N hợp phương ngang 30°.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createForceVector(id: Identifier, options: CreateForceVectorOptions): ForceVectorEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateForceVectorOptions",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"force-vector\""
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
                    "forceType",
                    "components",
                    "dimension",
                    "magnitude",
                    "angleRad",
                    "label",
                    "latex",
                    "applicationPoint",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createForceVector } from 'fastmechanicdynamics';\nreturn createForceVector('F', { magnitude: 50, angleDeg: 30, forceType: 'applied' });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ForceVectorEntity."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "sumForces"
              },
              "summary": "Hợp ba lực đồng quy.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "sumForces(forces: readonly ForceVectorEntity[], options?: SumForcesOptions): ForceSumResult",
                "parameters": [
                  {
                    "name": "forces",
                    "type": "readonly ForceVectorEntity[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "SumForcesOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ForceSumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ForceSumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"force-sum\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "resultant",
                    "forceCount",
                    "magnitude",
                    "angleRad",
                    "angleDeg",
                    "isEquilibrium"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createForceVector, sumForces } from 'fastmechanicdynamics';\nconst sum = sumForces([\n  createForceVector('F1', { fx: 30, fy: 0 }),\n  createForceVector('F2', { fx: 0, fy: 40 }),\n  createForceVector('F3', { fx: -10, fy: -10 }),\n]);\nreturn sum;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ForceSumResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "decomposeForce"
              },
              "summary": "Phân tích trọng lực theo phương mặt nghiêng.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "decomposeForce(force: ForceVectorEntity, options?: DecomposeForceOptions): ForceDecompositionResult",
                "parameters": [
                  {
                    "name": "force",
                    "type": "ForceVectorEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DecomposeForceOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "ForceDecompositionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ForceDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"force-decomposition\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "axisAngleRad",
                    "axisAngleDeg",
                    "parallelComponent",
                    "perpendicularComponent",
                    "parallelVector",
                    "perpendicularVector",
                    "originalMagnitude"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createForceVector, decomposeForce } from 'fastmechanicdynamics';\nconst weight = createForceVector('P', { magnitude: 100, angleDeg: 270, forceType: 'gravity' });\nreturn decomposeForce(weight, { axisAngleDeg: 30 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ForceDecompositionResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "check",
                "targetObject": "InStaticEquilibrium"
              },
              "summary": "Vật treo cân bằng dưới hai dây.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isInStaticEquilibrium(forces: readonly ForceVectorEntity[], tolerance?: number): boolean",
                "parameters": [
                  {
                    "name": "forces",
                    "type": "readonly ForceVectorEntity[]",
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
              "exampleCode": "import { createForceVector, isInStaticEquilibrium } from 'fastmechanicdynamics';\nconst T1 = createForceVector('T1', { magnitude: 50, angleDeg: 90 });\nconst P = createForceVector('P', { magnitude: 50, angleDeg: 270 });\nreturn isInStaticEquilibrium([T1, P]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "MomentOfInertia"
              },
              "summary": "Thanh mảnh quay quanh một đầu.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeMomentOfInertia(options: ComputeMomentOfInertiaOptions): MomentOfInertiaResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "ComputeMomentOfInertiaOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "MomentOfInertiaResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MomentOfInertiaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"moment-of-inertia\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "shape",
                    "mass",
                    "centerOfMassInertia",
                    "parallelAxisShift",
                    "totalInertia",
                    "gyrationRadius",
                    "formulaLatex"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeMomentOfInertia } from 'fastmechanicdynamics';\nreturn computeMomentOfInertia({ shape: 'thin-rod-end', mass: 1.2, length: 0.8 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MomentOfInertiaResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "LinearMotion"
              },
              "summary": "Xe hãm phanh từ 20 m/s với a = -4 m/s².",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveLinearMotion(options: SolveLinearMotionOptions): LinearMotionResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveLinearMotionOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "LinearMotionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LinearMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"linear-motion\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "x0",
                    "v0",
                    "a",
                    "time",
                    "position",
                    "displacement",
                    "distanceTraveled",
                    "velocity",
                    "averageVelocity",
                    "turningTime",
                    "samples"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveLinearMotion } from 'fastmechanicdynamics';\nconst brake = solveLinearMotion({ v0: 20, a: -4, time: 6, steps: 3 });\nreturn brake;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả LinearMotionResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "FreeFall"
              },
              "summary": "Thả vật từ độ cao 80 m.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveFreeFall(options: SolveFreeFallOptions): FreeFallResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveFreeFallOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "FreeFallResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FreeFallResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"free-fall\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "height",
                    "v0",
                    "gravity",
                    "fallTime",
                    "impactVelocity",
                    "lastSecondDistance",
                    "samples"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveFreeFall } from 'fastmechanicdynamics';\nreturn solveFreeFall({ height: 80, gravity: 10, steps: 4 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FreeFallResult."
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
              "importSource": "package",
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
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveProjectileMotionOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ProjectileMotionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ProjectileMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"projectile-motion\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "v0",
                    "launchAngleDeg",
                    "launchAngleRad",
                    "initialHeight",
                    "gravity",
                    "vx0",
                    "vy0",
                    "timeToApex",
                    "maxHeight",
                    "flightTime",
                    "range",
                    "impactSpeed",
                    "impactAngleDeg",
                    "stateAtQueryTime",
                    "trajectory"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveProjectileMotion } from 'fastmechanicdynamics';\n\nconst res = solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 });\nreturn { range: res.range, maxHeight: res.maxHeight, flightTime: res.flightTime };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ProjectileMotionResult.",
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
                  "code": "import { solveProjectileMotion } from 'fastmechanicdynamics';\nimport { createSceneBuilder } from 'fastmechanicdynamics/ir';\nimport { renderSvg } from 'fastmechanicdynamics/svg';\n\nconst res = solveProjectileMotion({ v0: 20, angleDeg: 45, gravity: 10 });\nconst pts = Array.from({ length: 21 }, (_, k) => {\n  const t = (res.flightTime * k) / 20;\n  return [20 * Math.SQRT1_2 * t, 20 * Math.SQRT1_2 * t - 5 * t * t];\n});\nconst scene = createSceneBuilder({ width: 520, height: 280, theme: 'sgk-vietnam' })\n  .setViewport({ x: [-2, 45], y: [-2, 15] })\n  .addLine({ id: 'ground', from: [0, 0], to: [42, 0], style: { stroke: '#64748b' } })\n  .addPolyline({ id: 'traj', points: pts, style: { stroke: '#0284c7', strokeWidth: 2.5 } })\n  .build();\nconst svg = renderSvg(scene);\nreturn { svg, scene, points: pts.length };",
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "addRelativeVelocity"
              },
              "summary": "Thuyền sang sông: vận tốc so với bờ.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "addRelativeVelocity(v12: Vec2, v23: Vec2): RelativeVelocityResult",
                "parameters": [
                  {
                    "name": "v12",
                    "type": "Vec2",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "v23",
                    "type": "Vec2",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "RelativeVelocityResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RelativeVelocityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"relative-velocity\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "v12",
                    "v23",
                    "v13",
                    "speed13",
                    "angleDeg"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { addRelativeVelocity } from 'fastmechanicdynamics';\nreturn addRelativeVelocity({ x: 0, y: 4 }, { x: 3, y: 0 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RelativeVelocityResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "CircularMotion"
              },
              "summary": "Đĩa quay nhanh dần đều.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveCircularMotion(options: SolveCircularMotionOptions): CircularMotionResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveCircularMotionOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "CircularMotionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CircularMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"circular-motion\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "radius",
                    "omega0",
                    "alpha",
                    "time",
                    "omega",
                    "theta",
                    "arcLength",
                    "linearSpeed",
                    "period",
                    "frequency",
                    "centripetalAcceleration",
                    "tangentialAcceleration",
                    "totalAcceleration"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveCircularMotion } from 'fastmechanicdynamics';\nreturn solveCircularMotion({ radius: 0.5, omega0: 2, alpha: 1.5, time: 4 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CircularMotionResult."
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
              "importSource": "package",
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
                "signature": "createBody(id: Identifier, options: CreateBodyOptions): BodyEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateBodyOptions",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"body\""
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
                    "position",
                    "velocity",
                    "acceleration",
                    "label",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createBody } from 'fastmechanicdynamics';\n\nconst body = createBody('m1', { mass: 4, position: { x: 0, y: 0 }, velocity: { x: 3, y: 4 } });\nreturn body;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả BodyEntity."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "InclinedPlane"
              },
              "summary": "Mặt nghiêng 25° dài 2 m có ma sát.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createInclinedPlane(id: Identifier, options: CreateInclinedPlaneOptions): InclinedPlaneEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateInclinedPlaneOptions",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"inclined-plane\""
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
                    "angleRad",
                    "angleDeg",
                    "length",
                    "muStatic",
                    "muKinetic",
                    "label",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createInclinedPlane } from 'fastmechanicdynamics';\nreturn createInclinedPlane('ramp', { angleDeg: 25, length: 2, muStatic: 0.4, muKinetic: 0.3 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InclinedPlaneEntity."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "MechanicalSystem"
              },
              "summary": "Hệ hai vật nối qua ròng rọc Atwood.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createMechanicalSystem(id: Identifier, options: CreateMechanicalSystemOptions): MechanicalSystemEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateMechanicalSystemOptions",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"mechanical-system\""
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
                    "topology",
                    "bodies",
                    "forces",
                    "springs",
                    "gravity",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createBody, createMechanicalSystem } from 'fastmechanicdynamics';\nconst system = createMechanicalSystem('atwood', { topology: 'atwood-pulley', bodies: [createBody('m1', { mass: 3 }), createBody('m2', { mass: 1 })], gravity: 10 });\nreturn { topology: system.topology, bodies: system.bodies.map((b) => b.mass), kind: system.kind, id: system.id, forces: system.forces, springs: system.springs, gravity: system.gravity };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MechanicalSystemEntity."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "NewtonSecondLaw"
              },
              "summary": "Gia tốc của xe 800 kg dưới lực kéo và cản.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveNewtonSecondLaw(body: BodyEntity, forces: readonly ForceVectorEntity[], tolerance?: number): NewtonSecondLawResult",
                "parameters": [
                  {
                    "name": "body",
                    "type": "BodyEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "forces",
                    "type": "readonly ForceVectorEntity[]",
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
                "returnType": "NewtonSecondLawResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "NewtonSecondLawResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"newton-second-law\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mass",
                    "netForce",
                    "netForceMagnitude",
                    "acceleration",
                    "accelerationMagnitude",
                    "isEquilibrium"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createBody, createForceVector, solveNewtonSecondLaw } from 'fastmechanicdynamics';\nconst car = createBody('car', { mass: 800 });\nreturn solveNewtonSecondLaw(car, [createForceVector('Fk', { fx: 2400 }), createForceVector('Fc', { fx: -800 })]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả NewtonSecondLawResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "FrictionForce"
              },
              "summary": "Xét ma sát nghỉ hay trượt khi đẩy tủ.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveFrictionForce(options: SolveFrictionOptions): FrictionResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveFrictionOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "FrictionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FrictionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"friction-force\""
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
                    "type": "\"static\" | \"impending-slip\" | \"kinetic\""
                  },
                  {
                    "name": "netTangentialForce",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "normalForce",
                    "maxStaticFriction",
                    "kineticFriction",
                    "rollingFriction",
                    "appliedTangentialForce",
                    "actualFriction",
                    "regime",
                    "netTangentialForce"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveFrictionForce } from 'fastmechanicdynamics';\nreturn solveFrictionForce({ normalForce: 300, muStatic: 0.5, muKinetic: 0.4, appliedTangentialForce: 180 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FrictionResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "HookeSpring"
              },
              "summary": "Hai lò xo ghép nối tiếp.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveHookeSpring(options: SolveHookeSpringOptions): HookeSpringResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveHookeSpringOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "HookeSpringResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HookeSpringResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"hooke-spring\""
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
                    "type": "\"single\" | \"series\" | \"parallel\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "equivalentStiffness",
                    "extension",
                    "restoringForce",
                    "elasticPotentialEnergy",
                    "combinationMode"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveHookeSpring } from 'fastmechanicdynamics';\nreturn solveHookeSpring({ stiffnesses: [100, 150], mode: 'series', extension: 0.1 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HookeSpringResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "UniversalGravitation"
              },
              "summary": "Vệ tinh ở độ cao 400 km.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveUniversalGravitation(options: SolveUniversalGravitationOptions): GravitationResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveUniversalGravitationOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "GravitationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GravitationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"universal-gravitation\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "gravitationalForce",
                    "surfaceGravity",
                    "gravityAtAltitude",
                    "orbitalSpeed",
                    "orbitalPeriod",
                    "firstCosmicVelocity",
                    "secondCosmicVelocity"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveUniversalGravitation, PHYSICS_CONSTANTS } from 'fastmechanicdynamics';\nreturn solveUniversalGravitation({ planetMass: PHYSICS_CONSTANTS.earthMass, planetRadius: PHYSICS_CONSTANTS.earthRadius, altitude: 400000 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả GravitationResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "InclinedPlane"
              },
              "summary": "Kéo vật lên dốc 20° bằng lực hợp góc 10°.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveInclinedPlane(options: SolveInclinedPlaneOptions): InclinedPlaneResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveInclinedPlaneOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "InclinedPlaneResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "InclinedPlaneResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"inclined-plane-dynamics\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mass",
                    "angleDeg",
                    "angleRad",
                    "weight",
                    "weightParallel",
                    "weightPerpendicular",
                    "normalForce",
                    "maxStaticFriction",
                    "actualFriction",
                    "appliedForce",
                    "pullAngleDeg",
                    "netForceParallel",
                    "acceleration",
                    "motionState",
                    "optimalPullAngleDeg",
                    "minForceToMoveUp",
                    "minForceHorizontal"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveInclinedPlane } from 'fastmechanicdynamics';\nreturn solveInclinedPlane({ mass: 12, angleDeg: 20, muStatic: 0.35, muKinetic: 0.3, appliedForce: 90, pullAngleDeg: 10 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InclinedPlaneResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "PulleySystem"
              },
              "summary": "Ròng rọc động nâng vật.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solvePulleySystem(options: SolvePulleySystemOptions): PulleySystemResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolvePulleySystemOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PulleySystemResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PulleySystemResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"pulley-system\""
                  },
                  {
                    "name": "mode",
                    "type": "\"atwood\" | \"table\" | \"inclined\" | \"movable\""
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
                    "type": "\"m1-down\" | \"m2-down\" | \"stationary\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mode",
                    "m1",
                    "m2",
                    "acceleration",
                    "tension",
                    "pulleyReactionForce",
                    "direction",
                    "normalForce",
                    "frictionForce"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solvePulleySystem } from 'fastmechanicdynamics';\nreturn solvePulleySystem({ mode: 'movable', m1: 6, m2: 4 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PulleySystemResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "CentripetalDynamics"
              },
              "summary": "Ô tô qua đỉnh cầu vồng bán kính 40 m.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveCentripetalDynamics(options: SolveCentripetalDynamicsOptions): CentripetalDynamicsResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveCentripetalDynamicsOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "CentripetalDynamicsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CentripetalDynamicsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"centripetal-dynamics\""
                  },
                  {
                    "name": "scenario",
                    "type": "\"convex-bridge\" | \"concave-bridge\" | \"conical-pendulum\" | \"banked-curve\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "scenario",
                    "centripetalForce",
                    "normalOrTensionForce",
                    "criticalSpeed",
                    "optimalBankAngleDeg",
                    "period",
                    "losesContact"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveCentripetalDynamics } from 'fastmechanicdynamics';\nreturn solveCentripetalDynamics({ scenario: 'convex-bridge', mass: 1200, radius: 40, speed: 15 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CentripetalDynamicsResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "NonInertialFrame"
              },
              "summary": "Trọng lượng biểu kiến trong thang máy đi lên nhanh dần.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveNonInertialFrame(options: SolveNonInertialFrameOptions): NonInertialFrameResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveNonInertialFrameOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "NonInertialFrameResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "NonInertialFrameResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"non-inertial-frame\""
                  },
                  {
                    "name": "scenario",
                    "type": "\"elevator\" | \"accelerating-vehicle\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "scenario",
                    "mass",
                    "frameAcceleration",
                    "inertialForce",
                    "apparentWeight",
                    "apparentGravity",
                    "pendulumTiltAngleDeg",
                    "isWeightless"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveNonInertialFrame } from 'fastmechanicdynamics';\nreturn solveNonInertialFrame({ scenario: 'elevator', mass: 60, frameAcceleration: 2 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả NonInertialFrameResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "RigidBody"
              },
              "summary": "Đĩa đặc đồng chất làm ròng rọc.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createRigidBody(id: Identifier, options: CreateRigidBodyOptions): RigidBodyEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateRigidBodyOptions",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"rigid-body\""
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
                    "shape",
                    "radius",
                    "length",
                    "axisOffset",
                    "momentOfInertia",
                    "angle",
                    "angularVelocity",
                    "angularAcceleration",
                    "label",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRigidBody } from 'fastmechanicdynamics';\nconst disk = createRigidBody('pulley', { mass: 2, shape: 'solid-disk', radius: 0.15 });\nreturn disk;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RigidBodyEntity."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "Torque"
              },
              "summary": "Mô-men khi siết bu-lông bằng cờ lê.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeTorque(options: ComputeTorqueOptions): TorqueResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "ComputeTorqueOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "TorqueResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TorqueResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"torque\""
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
                    "type": "\"ccw\" | \"cw\" | \"none\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "leverArm",
                    "torque",
                    "torqueVector",
                    "rotationSense"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeTorque } from 'fastmechanicdynamics';\nreturn computeTorque({ radius: 0.25, forceMagnitude: 80, angleDeg: 90 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TorqueResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "RigidEquilibrium"
              },
              "summary": "Thang dựa tường nhẵn.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveRigidEquilibrium(options: SolveRigidEquilibriumOptions): RigidEquilibriumResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveRigidEquilibriumOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "RigidEquilibriumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RigidEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"rigid-equilibrium\""
                  },
                  {
                    "name": "scenario",
                    "type": "\"lever\" | \"wall-ladder\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "scenario",
                    "netTorque",
                    "isEquilibrium",
                    "pivotReactionForce",
                    "wallNormalForce",
                    "floorNormalForce",
                    "requiredFrictionForce",
                    "minFrictionCoefficient"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveRigidEquilibrium } from 'fastmechanicdynamics';\nreturn solveRigidEquilibrium({ scenario: 'wall-ladder', mass: 15, length: 4, angleDeg: 60, loadMass: 60, loadFraction: 0.75 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RigidEquilibriumResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "check",
                "targetObject": "RigidEquilibrium"
              },
              "summary": "Kiểm tra bập bênh cân bằng mô-men.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isRigidEquilibrium(forces: readonly LeverForceEntry[], tolerance?: number): boolean",
                "parameters": [
                  {
                    "name": "forces",
                    "type": "readonly LeverForceEntry[]",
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
              "exampleCode": "import { isRigidEquilibrium } from 'fastmechanicdynamics';\nreturn isRigidEquilibrium([{ arm: -1.5, force: 200, angleDeg: 90 }, { arm: 1, force: 300, angleDeg: 90 }]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "RotationalDynamics"
              },
              "summary": "Trụ đặc lăn không trượt xuống dốc.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveRotationalDynamics(options: SolveRotationalDynamicsOptions): RotationalDynamicsResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveRotationalDynamicsOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "RotationalDynamicsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RotationalDynamicsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"rotational-dynamics\""
                  },
                  {
                    "name": "scenario",
                    "type": "\"fixed-axis\" | \"rolling-incline\" | \"massive-pulley\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "scenario",
                    "momentOfInertia",
                    "netTorque",
                    "angularAcceleration",
                    "linearAcceleration",
                    "tension1",
                    "tension2",
                    "frictionForce",
                    "rotationalKineticEnergy",
                    "translationalKineticEnergy"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRigidBody, solveRotationalDynamics } from 'fastmechanicdynamics';\nconst roller = createRigidBody('cyl', { mass: 4, shape: 'solid-cylinder', radius: 0.1 });\nreturn solveRotationalDynamics({ scenario: 'rolling-incline', rigidBody: roller, angleDeg: 30 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RotationalDynamicsResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "MechanicalWork"
              },
              "summary": "Công của lực kéo nghiêng 60° trên quãng 8 m.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeMechanicalWork(options: ComputeMechanicalWorkOptions): MechanicalWorkResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "ComputeMechanicalWorkOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "MechanicalWorkResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MechanicalWorkResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"mechanical-work\""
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
                    "type": "\"constant\" | \"variable-linear\" | \"variable-samples\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "work",
                    "averagePower",
                    "instantaneousPower",
                    "displacement",
                    "angleDeg",
                    "mode"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeMechanicalWork } from 'fastmechanicdynamics';\nreturn computeMechanicalWork({ mode: 'constant', force: 50, displacement: 8, angleDeg: 60, duration: 4 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MechanicalWorkResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "EnergyConservation"
              },
              "summary": "Xe trượt xuống dốc có ma sát.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveEnergyConservation(options: SolveEnergyConservationOptions): EnergyConservationResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveEnergyConservationOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "EnergyConservationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EnergyConservationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"energy-conservation\""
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
                    "type": "readonly { readonly step: number; readonly kinetic: number; readonly potential: number; readonly mechanical: number; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "initialKinetic",
                    "initialPotential",
                    "initialMechanical",
                    "finalKinetic",
                    "finalPotential",
                    "finalMechanical",
                    "frictionWorkLoss",
                    "finalSpeed",
                    "isConserved",
                    "samples"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveEnergyConservation } from 'fastmechanicdynamics';\nreturn solveEnergyConservation({ mass: 2, initialSpeed: 0, initialHeight: 5, finalHeight: 0, frictionForce: 3, pathLength: 10, steps: 3 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả EnergyConservationResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "ImpulseMomentum"
              },
              "summary": "Bóng tennis bật lại khỏi vợt.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveImpulseMomentum(options: SolveImpulseMomentumOptions): ImpulseMomentumResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveImpulseMomentumOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "ImpulseMomentumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ImpulseMomentumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"impulse-momentum\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "initialMomentum",
                    "finalMomentum",
                    "deltaMomentum",
                    "impulseMagnitude",
                    "averageForce",
                    "averageForceMagnitude",
                    "duration"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveImpulseMomentum } from 'fastmechanicdynamics';\nreturn solveImpulseMomentum({ mass: 0.058, initialVelocity: { x: -30, y: 0 }, finalVelocity: { x: 40, y: 5 }, duration: 0.005 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ImpulseMomentumResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "Collision1D"
              },
              "summary": "Va chạm với hệ số hồi phục 0,6.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveCollision1D(options: SolveCollision1DOptions): Collision1DResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveCollision1DOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Collision1DResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Collision1DResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"collision-1d\""
                  },
                  {
                    "name": "mode",
                    "type": "\"elastic\" | \"inelastic\" | \"perfectly-inelastic\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mode",
                    "restitution",
                    "v1Initial",
                    "v2Initial",
                    "v1Final",
                    "v2Final",
                    "momentumInitial",
                    "momentumFinal",
                    "kineticInitial",
                    "kineticFinal",
                    "energyLoss",
                    "energyLossPercent"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveCollision1D } from 'fastmechanicdynamics';\nreturn solveCollision1D({ m1: 0.5, m2: 1.5, v1: 8, v2: 0, mode: 'inelastic', restitution: 0.6 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Collision1DResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "Collision2D"
              },
              "summary": "Hai bi-a va chạm xiên.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveCollision2D(options: SolveCollision2DOptions): Collision2DResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveCollision2DOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Collision2DResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Collision2DResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"collision-2d\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "restitution",
                    "v1Final",
                    "v2Final",
                    "momentumInitial",
                    "momentumFinal",
                    "kineticInitial",
                    "kineticFinal",
                    "energyLoss",
                    "scatteringAngle1Deg",
                    "scatteringAngle2Deg"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveCollision2D } from 'fastmechanicdynamics';\nreturn solveCollision2D({ m1: 0.17, m2: 0.17, v1: { x: 3, y: 0 }, v2: { x: 0, y: 0 }, normalAngleDeg: 30, restitution: 0.95 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Collision2DResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "RecoilExplosion"
              },
              "summary": "Súng giật khi bắn đạn.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveRecoilExplosion(options: SolveRecoilExplosionOptions): RecoilExplosionResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveRecoilExplosionOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "RecoilExplosionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RecoilExplosionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"recoil-explosion\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "totalMass",
                    "m1",
                    "m2",
                    "v1",
                    "v2",
                    "speed1",
                    "speed2",
                    "releasedEnergy",
                    "angleBetweenFragmentsDeg"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveRecoilExplosion } from 'fastmechanicdynamics';\nreturn solveRecoilExplosion({ m1: 0.01, m2: 4, fragment1Velocity: { x: 600, y: 0 } });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RecoilExplosionResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "HarmonicOscillator"
              },
              "summary": "Dao động x = 5cos(4πt + π/2) cm.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createHarmonicOscillator(id: Identifier, options: CreateHarmonicOscillatorOptions): HarmonicOscillatorEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateHarmonicOscillatorOptions",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"harmonic-oscillator\""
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
                    "amplitude",
                    "omega",
                    "initialPhase",
                    "mass",
                    "damping",
                    "drivingAmplitude",
                    "drivingOmega",
                    "period",
                    "frequency",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createHarmonicOscillator } from 'fastmechanicdynamics';\nreturn createHarmonicOscillator('x1', { amplitude: 5, omega: 4 * Math.PI, initialPhase: Math.PI / 2, mass: 0.2 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HarmonicOscillatorEntity."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "MechanicalWave"
              },
              "summary": "Sóng 50 Hz truyền trên dây với v = 20 m/s.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createMechanicalWave(id: Identifier, options: CreateMechanicalWaveOptions): MechanicalWaveEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateMechanicalWaveOptions",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"mechanical-wave\""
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
                    "amplitude",
                    "frequency",
                    "waveSpeed",
                    "wavelength",
                    "omega",
                    "waveNumber",
                    "initialPhase",
                    "direction",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createMechanicalWave } from 'fastmechanicdynamics';\nreturn createMechanicalWave('w', { amplitude: 0.02, frequency: 50, waveSpeed: 20 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MechanicalWaveEntity."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "create",
                "targetObject": "Spring"
              },
              "summary": "Lò xo k = 120 N/m đang giãn 4 cm.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createSpring(id: Identifier, options: CreateSpringOptions): SpringEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateSpringOptions",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"spring\""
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
                    "stiffness",
                    "naturalLength",
                    "extension",
                    "damping",
                    "label",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createSpring } from 'fastmechanicdynamics';\nreturn createSpring('k1', { stiffness: 120, naturalLength: 0.3, extension: 0.04 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SpringEntity."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "HarmonicMotion"
              },
              "summary": "Li độ, vận tốc con lắc lò xo tại t = 0,25 s.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveHarmonicMotion(oscillator: HarmonicOscillatorEntity, options?: SolveHarmonicMotionOptions): HarmonicMotionResult",
                "parameters": [
                  {
                    "name": "oscillator",
                    "type": "HarmonicOscillatorEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "SolveHarmonicMotionOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "HarmonicMotionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HarmonicMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"harmonic-motion\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "amplitude",
                    "omega",
                    "initialPhase",
                    "period",
                    "frequency",
                    "time",
                    "phase",
                    "x",
                    "v",
                    "a",
                    "restoringForce",
                    "maxSpeed",
                    "maxAcceleration",
                    "kineticEnergy",
                    "potentialEnergy",
                    "totalEnergy",
                    "samples"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createHarmonicOscillator, solveHarmonicMotion } from 'fastmechanicdynamics';\nconst osc = createHarmonicOscillator('spring', { amplitude: 0.06, omega: 10, mass: 0.4 });\nreturn solveHarmonicMotion(osc, { time: 0.25, steps: 8 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HarmonicMotionResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "superposeHarmonicMotions"
              },
              "summary": "Tổng hợp hai dao động lệch pha 90°.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "superposeHarmonicMotions(options: SuperposeHarmonicOptions): HarmonicSuperpositionResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SuperposeHarmonicOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "HarmonicSuperpositionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HarmonicSuperpositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"harmonic-superposition\""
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
                    "type": "\"constructive\" | \"destructive\" | \"quadrature\" | \"general\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "amplitude",
                    "phaseRad",
                    "phaseDeg",
                    "phaseDifferenceRad",
                    "interferenceType"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { superposeHarmonicMotions } from 'fastmechanicdynamics';\nreturn superposeHarmonicMotions({ a1: 3, phi1Rad: 0, a2: 4, phi2Rad: Math.PI / 2 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HarmonicSuperpositionResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "PendulumSystem"
              },
              "summary": "Chu kỳ con lắc đơn dài 1 m.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solvePendulumSystem(options: SolvePendulumSystemOptions): PendulumSystemResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolvePendulumSystemOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "PendulumSystemResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PendulumSystemResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"pendulum-system\""
                  },
                  {
                    "name": "mode",
                    "type": "\"spring-horizontal\" | \"spring-vertical\" | \"spring-inclined\" | \"simple-pendulum\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mode",
                    "omega",
                    "period",
                    "frequency",
                    "equilibriumExtension",
                    "maxForce",
                    "minForce",
                    "maxSpeed",
                    "totalEnergy"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solvePendulumSystem } from 'fastmechanicdynamics';\nreturn solvePendulumSystem({ mode: 'simple-pendulum', length: 1, mass: 0.1, amplitude: 0.1, gravity: 9.8 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PendulumSystemResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "DampedForcedOscillation"
              },
              "summary": "Giảm chấn chịu lực cưỡng bức gần cộng hưởng.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveDampedForcedOscillation(options: SolveDampedForcedOptions): DampedForcedResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveDampedForcedOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "DampedForcedResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DampedForcedResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"damped-forced-oscillation\""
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
                    "type": "\"underdamped\" | \"critically-damped\" | \"overdamped\""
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
                    "type": "readonly { readonly omega: number; readonly amplitude: number; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "naturalOmega",
                    "dampingRatio",
                    "regime",
                    "dampedOmega",
                    "envelopeAtTime",
                    "steadyStateAmplitude",
                    "steadyStatePhaseRad",
                    "resonanceOmega",
                    "resonanceAmplitude",
                    "resonanceCurve"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveDampedForcedOscillation } from 'fastmechanicdynamics';\nreturn solveDampedForcedOscillation({ mass: 1, stiffness: 100, damping: 1.5, drivingForceAmplitude: 2, drivingOmega: 9.5, time: 3 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DampedForcedResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "MechanicalWave"
              },
              "summary": "Li độ tại hai điểm trên phương truyền sóng.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveMechanicalWave(wave: MechanicalWaveEntity, options?: SolveMechanicalWaveOptions): MechanicalWaveResult",
                "parameters": [
                  {
                    "name": "wave",
                    "type": "MechanicalWaveEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "SolveMechanicalWaveOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "MechanicalWaveResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MechanicalWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"mechanical-wave\""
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
                    "type": "readonly { readonly x: number; readonly u: number; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "amplitude",
                    "frequency",
                    "period",
                    "waveSpeed",
                    "wavelength",
                    "omega",
                    "waveNumber",
                    "displacementAtPoint",
                    "particleVelocityAtPoint",
                    "phaseDifferenceRad",
                    "profile"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createMechanicalWave, solveMechanicalWave } from 'fastmechanicdynamics';\nconst wave = createMechanicalWave('rope', { amplitude: 0.05, frequency: 5, waveSpeed: 10 });\nreturn solveMechanicalWave(wave, { x: 0.5, x2: 1.5, time: 0.2, steps: 16 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MechanicalWaveResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "WaveInterference"
              },
              "summary": "Cực đại, cực tiểu giữa hai nguồn kết hợp.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveWaveInterference(options: SolveWaveInterferenceOptions): WaveInterferenceResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveWaveInterferenceOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "WaveInterferenceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "WaveInterferenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"wave-interference\""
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
                    "type": "\"maximum\" | \"minimum\" | \"intermediate\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "wavelength",
                    "d1",
                    "d2",
                    "pathDifference",
                    "phaseDifferenceRad",
                    "resultantAmplitude",
                    "interferenceType",
                    "maximaCountOnSegment",
                    "minimaCountOnSegment"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveWaveInterference } from 'fastmechanicdynamics';\nreturn solveWaveInterference({ amplitude: 2, wavelength: 4, sourceDistance: 18, d1: 20, d2: 14 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả WaveInterferenceResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "StandingWave"
              },
              "summary": "Cộng hưởng trong ống một đầu kín.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveStandingWave(options: SolveStandingWaveOptions): StandingWaveResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveStandingWaveOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "StandingWaveResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "StandingWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"standing-wave\""
                  },
                  {
                    "name": "boundary",
                    "type": "\"fixed-fixed\" | \"fixed-free\" | \"open-pipe\" | \"closed-pipe\""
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
                    "type": "readonly { readonly x: number; readonly upper: number; readonly lower: number; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "boundary",
                    "length",
                    "harmonic",
                    "wavelength",
                    "frequency",
                    "nodeCount",
                    "antinodeCount",
                    "nodePositions",
                    "antinodePositions",
                    "envelope"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveStandingWave } from 'fastmechanicdynamics';\nreturn solveStandingWave({ boundary: 'closed-pipe', length: 0.85, waveSpeed: 340, harmonic: 3, steps: 20 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả StandingWaveResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "solve",
                "targetObject": "AcousticsDoppler"
              },
              "summary": "Còi xe cứu thương tiến lại gần.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveAcousticsDoppler(options: SolveAcousticsDopplerOptions): AcousticsDopplerResult",
                "parameters": [
                  {
                    "name": "options",
                    "type": "SolveAcousticsDopplerOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "AcousticsDopplerResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AcousticsDopplerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"acoustics-doppler\""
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "intensity",
                    "intensityLevelDb",
                    "referenceIntensity",
                    "sourceFrequency",
                    "observedFrequency",
                    "frequencyShift",
                    "wavelengthAhead",
                    "wavelengthBehind"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveAcousticsDoppler } from 'fastmechanicdynamics';\nreturn solveAcousticsDoppler({ sourcePower: 0.5, distance: 20, sourceFrequency: 800, sourceSpeed: 25, soundSpeed: 340 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AcousticsDopplerResult."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "convert",
                "targetObject": "Unit"
              },
              "summary": "Đổi tốc độ ô tô từ km/h sang m/s.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "convertUnit(value: number, fromUnit: string, toUnit: string): UnitConversionResult",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "fromUnit",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "toUnit",
                    "type": "string",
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "value",
                    "fromUnit",
                    "toUnit",
                    "quantity",
                    "display"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { convertUnit } from 'fastmechanicdynamics';\nreturn convertUnit(72, 'km/h', 'm/s');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả UnitConversionResult."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Lớp trục x–t cho đồ thị li độ.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "axesLayer(viewport: Viewport, themeId?: ThemeId, options?: { readonly grid?: boolean | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; readonly tickCount?: number | undefined; }): SceneLayer",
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
                    "type": "{ readonly grid?: boolean | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; readonly tickCount?: number | undefined; }",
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
                    "type": "readonly ScenePrimitive[]"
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
              "exampleCode": "import { axesLayer, fitViewport, buildScene } from 'fastmechanicdynamics/ir';\nimport { renderSvg } from 'fastmechanicdynamics/svg';\nconst viewport = fitViewport({ x: [0, 4], y: [-6, 6] }, { width: 480, height: 260 });\nconst axes = axesLayer(viewport, 'ams-classic', { grid: true, xLabel: 't (s)', yLabel: 'x (cm)' });\nreturn renderSvg(buildScene([axes], { width: 480, height: 260, bounds: viewport.bounds }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Chú giải cho ba vector lực.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "legendLayer(items: readonly LegendItem[], viewport: Viewport, themeId?: ThemeId): SceneLayer",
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
                    "type": "readonly ScenePrimitive[]"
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
              "exampleCode": "import { legendLayer, fitViewport, buildScene } from 'fastmechanicdynamics/ir';\nimport { renderSvg } from 'fastmechanicdynamics/svg';\nconst viewport = fitViewport({ x: [0, 6], y: [0, 4] });\nconst legend = legendLayer([{ label: 'Trọng lực', color: '#b91c1c' }, { label: 'Phản lực', color: '#1d4ed8' }, { label: 'Ma sát', color: '#a16207', dash: [4, 3] }], viewport);\nreturn renderSvg(buildScene([legend], { bounds: viewport.bounds }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Tự dựng sơ đồ đòn bẩy bằng builder.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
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
                    "type": "(input: Omit<LinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArrow",
                    "type": "(input: Omit<ArrowPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(input: Omit<PolylinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(input: Omit<CirclePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(input: Omit<RectPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArc",
                    "type": "(input: Omit<ArcPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(input: Omit<TextPrimitive, \"kind\">) => SceneBuilder"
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
              "exampleCode": "import { createSceneBuilder } from 'fastmechanicdynamics/ir';\nimport { renderSvg } from 'fastmechanicdynamics/svg';\nconst scene = createSceneBuilder({ width: 460, height: 220, title: 'Đòn bẩy' })\n  .setViewport({ x: [-3, 3], y: [-1.5, 1.5] })\n  .addLine({ id: 'beam', from: [-2.5, 0], to: [2.5, 0], style: { strokeWidth: 4 } })\n  .addPolyline({ id: 'fulcrum', points: [[-0.3, -0.7], [0, 0], [0.3, -0.7]], closed: true, style: { fill: '#94a3b8' } })\n  .addArrow({ id: 'F1', from: [-2, 0.9], to: [-2, 0.05], style: { stroke: '#b91c1c' } })\n  .build();\nreturn renderSvg(scene);",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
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
                "signature": "buildScene(layers: readonly SceneLayer[], options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly bounds?: Bounds2D | undefined; readonly title?: string | undefined; readonly padding?: Partial<Viewport['padding']> | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "layers",
                    "type": "readonly SceneLayer[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly bounds?: Bounds2D | undefined; readonly title?: string | undefined; readonly padding?: Partial<Viewport['padding']> | undefined; }",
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
              "exampleCode": "import { buildScene, fitViewport, axesLayer } from 'fastmechanicdynamics/ir';\nimport { renderSvg } from 'fastmechanicdynamics/svg';\nconst viewport = fitViewport({ x: [0, 10], y: [0, 6] }, { width: 480, height: 300 });\nconst axes = axesLayer(viewport, 'sgk-vietnam');\nreturn renderSvg(buildScene([axes], { width: 480, height: 300 }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "FreeBodyScene"
              },
              "summary": "Sơ đồ vật tự do của thùng bị kéo ngang.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildFreeBodyScene(forces: readonly ForceVectorEntity[], options?: DiagramOptions & { readonly showSurface?: boolean | undefined; readonly bodyLabel?: string | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "forces",
                    "type": "readonly ForceVectorEntity[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DiagramOptions & { readonly showSurface?: boolean | undefined; readonly bodyLabel?: string | undefined; }",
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
              "exampleCode": "import { createForceVector } from 'fastmechanicdynamics';\nimport { buildFreeBodyScene } from 'fastmechanicdynamics/ir';\nconst forces = [\n  createForceVector('P', { magnitude: 98, angleDeg: 270, forceType: 'gravity' }),\n  createForceVector('N', { magnitude: 98, angleDeg: 90, forceType: 'normal' }),\n  createForceVector('F', { magnitude: 40, angleDeg: 0, forceType: 'applied' }),\n  createForceVector('f', { magnitude: 25, angleDeg: 180, forceType: 'friction' }),\n];\nreturn buildFreeBodyScene(forces, { bodyLabel: 'Thùng 10 kg', showSurface: true });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "InclinedPlaneScene"
              },
              "summary": "Sơ đồ lực trên mặt phẳng nghiêng.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildInclinedPlaneScene(result: InclinedPlaneResult, options?: DiagramOptions): SceneIR",
                "parameters": [
                  {
                    "name": "result",
                    "type": "InclinedPlaneResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DiagramOptions",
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
              "exampleCode": "import { solveInclinedPlane } from 'fastmechanicdynamics';\nimport { buildInclinedPlaneScene } from 'fastmechanicdynamics/ir';\nconst incline = solveInclinedPlane({ mass: 5, angleDeg: 30, muStatic: 0.3, muKinetic: 0.25 });\nreturn buildInclinedPlaneScene(incline, { width: 520, height: 300 });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "PulleyScene"
              },
              "summary": "Sơ đồ hệ bàn – ròng rọc.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildPulleyScene(result: PulleySystemResult, options?: DiagramOptions): SceneIR",
                "parameters": [
                  {
                    "name": "result",
                    "type": "PulleySystemResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DiagramOptions",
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
              "exampleCode": "import { solvePulleySystem } from 'fastmechanicdynamics';\nimport { buildPulleyScene } from 'fastmechanicdynamics/ir';\nreturn buildPulleyScene(solvePulleySystem({ mode: 'table', m1: 4, m2: 2, muKinetic: 0.1 }), { title: 'Vật trên bàn kéo bởi vật treo' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "ProjectileScene"
              },
              "summary": "Quỹ đạo ném từ độ cao 5 m.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildProjectileScene(result: ProjectileMotionResult, options?: DiagramOptions): SceneIR",
                "parameters": [
                  {
                    "name": "result",
                    "type": "ProjectileMotionResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DiagramOptions",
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
              "exampleCode": "import { solveProjectileMotion } from 'fastmechanicdynamics';\nimport { buildProjectileScene } from 'fastmechanicdynamics/ir';\nreturn buildProjectileScene(solveProjectileMotion({ v0: 15, angleDeg: 30, initialHeight: 5 }), { theme: 'exam-universal' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "CollisionScene"
              },
              "summary": "Trước và sau va chạm mềm.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildCollisionScene(result: Collision1DResult, options?: DiagramOptions): SceneIR",
                "parameters": [
                  {
                    "name": "result",
                    "type": "Collision1DResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DiagramOptions",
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
              "exampleCode": "import { solveCollision1D } from 'fastmechanicdynamics';\nimport { buildCollisionScene } from 'fastmechanicdynamics/ir';\nreturn buildCollisionScene(solveCollision1D({ m1: 1.5, m2: 3, v1: 6, v2: 0, mode: 'perfectly-inelastic' }));",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "KinematicsGraphScene"
              },
              "summary": "Đồ thị v–t của hai xe.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildKinematicsGraphScene(series: readonly KinematicsSeries[], options?: DiagramOptions & { readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "series",
                    "type": "readonly KinematicsSeries[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DiagramOptions & { readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; }",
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
              "exampleCode": "import { buildKinematicsGraphScene } from 'fastmechanicdynamics/ir';\nconst carA = { id: 'A', label: 'Xe A', points: [[0, 0], [2, 6], [4, 12], [6, 12]] };\nconst carB = { id: 'B', label: 'Xe B', points: [[0, 10], [2, 8], [4, 6], [6, 4]], dash: [5, 3] };\nreturn buildKinematicsGraphScene([carA, carB], { xLabel: 't (s)', yLabel: 'v (m/s)' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "PhaseCircleScene"
              },
              "summary": "Đường tròn pha của dao động điều hòa.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildPhaseCircleScene(result: HarmonicMotionResult, options?: DiagramOptions): SceneIR",
                "parameters": [
                  {
                    "name": "result",
                    "type": "HarmonicMotionResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DiagramOptions",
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
              "exampleCode": "import { createHarmonicOscillator, solveHarmonicMotion } from 'fastmechanicdynamics';\nimport { buildPhaseCircleScene } from 'fastmechanicdynamics/ir';\nconst oscillator = createHarmonicOscillator('osc', { amplitude: 4, omega: Math.PI, initialPhase: Math.PI / 3 });\nreturn buildPhaseCircleScene(solveHarmonicMotion(oscillator, { time: 0.5 }));",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "scene",
                "targetObject": "WaveScene"
              },
              "summary": "Sóng dừng trên dây hai đầu cố định, hài bậc 3.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildWaveScene(waveOrStanding: MechanicalWaveResult | StandingWaveResult, options?: DiagramOptions): SceneIR",
                "parameters": [
                  {
                    "name": "waveOrStanding",
                    "type": "MechanicalWaveResult | StandingWaveResult",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "DiagramOptions",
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
              "exampleCode": "import { solveStandingWave } from 'fastmechanicdynamics';\nimport { buildWaveScene } from 'fastmechanicdynamics/ir';\nreturn buildWaveScene(solveStandingWave({ boundary: 'fixed-fixed', length: 1.2, waveSpeed: 96, harmonic: 3 }));",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Vẽ sơ đồ ròng rọc Atwood lên Canvas 2D.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/canvas) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/canvas",
                  "purpose": "Subpath export fastmechanicdynamics/canvas"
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
              "exampleCode": "import { solvePulleySystem } from 'fastmechanicdynamics';\nimport { buildPulleyScene } from 'fastmechanicdynamics/ir';\nimport { renderCanvas } from 'fastmechanicdynamics/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst scene = buildPulleyScene(solvePulleySystem({ mode: 'atwood', m1: 3, m2: 2 }));\nreturn { summary: renderCanvas(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Driver Canvas vẽ va chạm 1D với tỉ lệ 2x.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/canvas) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/canvas",
                  "purpose": "Subpath export fastmechanicdynamics/canvas"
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
                    "type": "\"CanvasDriver\""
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
              "exampleCode": "import { solveCollision1D } from 'fastmechanicdynamics';\nimport { buildCollisionScene } from 'fastmechanicdynamics/ir';\nimport { CanvasDriver } from 'fastmechanicdynamics/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst scene = buildCollisionScene(solveCollision1D({ m1: 2, m2: 1, v1: 4, v2: -1, mode: 'elastic' }));\nconst driver = new CanvasDriver({ scale: 2 });\nreturn { summary: driver.render(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Chia vạch trục thời gian cho đồ thị chuyển động.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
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
              "exampleCode": "import { niceTicks } from 'fastmechanicdynamics/ir';\nreturn { timeAxis: niceTicks(0, 7.3, 5), velocityAxis: niceTicks(-12, 28, 6) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly number[]."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Khớp vùng quỹ đạo 40 m × 12 m vào khung 600×300.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport(bounds: Bounds2D, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly padding?: Partial<Viewport['padding']> | undefined; }): Viewport",
                "parameters": [
                  {
                    "name": "bounds",
                    "type": "Bounds2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly padding?: Partial<Viewport['padding']> | undefined; }",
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
                    "type": "{ readonly top: number; readonly right: number; readonly bottom: number; readonly left: number; }"
                  },
                  {
                    "name": "bounds",
                    "type": "Bounds2D"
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
                    "bounds"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { fitViewport } from 'fastmechanicdynamics/ir';\nreturn fitViewport({ x: [0, 40], y: [0, 12] }, { width: 600, height: 300 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Viewport."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Đổi đỉnh quỹ đạo từ mét sang pixel.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toViewportPoint(point: readonly [number, number], viewport: Viewport): readonly [number, number]",
                "parameters": [
                  {
                    "name": "point",
                    "type": "readonly [number, number]",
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
                "returnType": "readonly [number, number]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly [number, number]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastmechanicdynamics/ir';\nconst viewport = fitViewport({ x: [0, 40], y: [0, 12] }, { width: 600, height: 300 });\nreturn { apexPx: toViewportPoint([20, 10], viewport), originPx: toViewportPoint([0, 0], viewport) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly [number, number]."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Lấy nhãn LaTeX của sơ đồ lực để phủ KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "getSceneLatexLabels(scene: SceneIR): readonly LatexLabelEntry[]",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "readonly LatexLabelEntry[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly LatexLabelEntry[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createForceVector } from 'fastmechanicdynamics';\nimport { buildFreeBodyScene, getSceneLatexLabels } from 'fastmechanicdynamics/ir';\nconst weight = createForceVector('P', { magnitude: 20, angleDeg: 270, forceType: 'gravity', latex: '\\\\vec{P}' });\nconst normal = createForceVector('N', { magnitude: 20, angleDeg: 90, forceType: 'normal', latex: '\\\\vec{N}' });\nconst labels = getSceneLatexLabels(buildFreeBodyScene([weight, normal]));\nreturn { count: labels.length, latex: labels.map((l) => l.latex) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly LatexLabelEntry[]."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Tìm phần tử gần con trỏ trên sơ đồ tự dựng.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/ir) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/ir",
                  "purpose": "Subpath export fastmechanicdynamics/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "hitTestScene(scene: SceneIR, pixelPoint: readonly [number, number], radiusPx?: number): readonly HitTestMatch[]",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "pixelPoint",
                    "type": "readonly [number, number]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "radiusPx",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "readonly HitTestMatch[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly HitTestMatch[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createSceneBuilder, hitTestScene, toViewportPoint, fitViewport } from 'fastmechanicdynamics/ir';\nconst scene = createSceneBuilder({ width: 400, height: 260 })\n  .setViewport({ x: [0, 10], y: [0, 6] })\n  .addCircle({ id: 'ball', center: [4, 3], radius: 8, radiusInPixels: true })\n  .build();\nconst viewport = fitViewport({ x: [0, 10], y: [0, 6] }, { width: 400, height: 260, padding: { top: scene.viewport.padding[0], right: scene.viewport.padding[1], bottom: scene.viewport.padding[2], left: scene.viewport.padding[3] } });\nconst matches = hitTestScene(scene, toViewportPoint([4, 3], viewport), 12);\nreturn { hits: matches.length, nearest: matches[0] ?? null };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly HitTestMatch[]."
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
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Xuất sơ đồ ném xiên thành SVG.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/svg) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/svg",
                  "purpose": "Subpath export fastmechanicdynamics/svg"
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
              "exampleCode": "import { solveProjectileMotion } from 'fastmechanicdynamics';\nimport { buildProjectileScene } from 'fastmechanicdynamics/ir';\nimport { renderSvg } from 'fastmechanicdynamics/svg';\nconst throwResult = solveProjectileMotion({ v0: 18, angleDeg: 50, gravity: 10 });\nreturn renderSvg(buildProjectileScene(throwResult), { title: 'Ném xiên 18 m/s, 50°' });",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Driver SVG giữ tùy chọn mặc định cho nhiều sơ đồ mặt phẳng nghiêng.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/svg) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/svg",
                  "purpose": "Subpath export fastmechanicdynamics/svg"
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
                    "type": "\"SvgDriver\""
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
              "exampleCode": "import { solveInclinedPlane } from 'fastmechanicdynamics';\nimport { buildInclinedPlaneScene } from 'fastmechanicdynamics/ir';\nimport { SvgDriver } from 'fastmechanicdynamics/svg';\nconst incline = solveInclinedPlane({ mass: 3, angleDeg: 35, muKinetic: 0.2 });\nconst driver = new SvgDriver({ background: null, scale: 1.25 });\nreturn driver.renderToString(buildInclinedPlaneScene(incline), { title: 'Mặt phẳng nghiêng 35°' });",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Mã hóa kết quả rơi tự do thành JSON có envelope.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/serialization) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/serialization",
                  "purpose": "Subpath export fastmechanicdynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "encodeJson(target: T): string",
                "parameters": [
                  {
                    "name": "target",
                    "type": "T",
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
              "exampleCode": "import { solveFreeFall } from 'fastmechanicdynamics';\nimport { encodeJson } from 'fastmechanicdynamics/serialization';\nconst fall = solveFreeFall({ height: 45, gravity: 10, steps: 3 });\nreturn { json: encodeJson(fall).slice(0, 160) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Khôi phục kết quả va chạm từ JSON.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/serialization) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/serialization",
                  "purpose": "Subpath export fastmechanicdynamics/serialization"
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
              "exampleCode": "import { solveCollision1D } from 'fastmechanicdynamics';\nimport { encodeJson, decodeJson } from 'fastmechanicdynamics/serialization';\nconst json = encodeJson(solveCollision1D({ m1: 2, m2: 2, v1: 3, v2: -3, mode: 'elastic' }));\nconst restored = decodeJson(json);\nreturn { kind: restored.kind, v1Final: restored.v1Final, v2Final: restored.v2Final };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<T>."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "compute",
                "targetObject": "toTable"
              },
              "summary": "Bảng quãng đường rơi theo thời gian.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/serialization) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/serialization",
                  "purpose": "Subpath export fastmechanicdynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toTable(title: string, columns: readonly string[], rows: readonly (readonly (string | number | boolean | null)[])[]): DataTable",
                "parameters": [
                  {
                    "name": "title",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "columns",
                    "type": "readonly string[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "rows",
                    "type": "readonly (readonly (string | number | boolean | null)[])[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "DataTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "DataTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"table\""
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
              "exampleCode": "import { toTable } from 'fastmechanicdynamics/serialization';\nreturn toTable('Rơi tự do (g = 10)', ['t (s)', 's (m)', 'v (m/s)'], [[1, 5, 10], [2, 20, 20], [3, 45, 30]]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DataTable."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Xuất bảng số liệu ma sát ra CSV.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/serialization) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/serialization",
                  "purpose": "Subpath export fastmechanicdynamics/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toCsv(table: DataTable): string",
                "parameters": [
                  {
                    "name": "table",
                    "type": "DataTable",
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
              "exampleCode": "import { toTable, toCsv } from 'fastmechanicdynamics/serialization';\nconst table = toTable('Ma sát trượt', ['N (N)', 'F (N)'], [[10, 2.1], [20, 4.0], [30, 6.2]]);\nreturn { csv: toCsv(table) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "package",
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
              "exampleCode": "import { VERSION } from 'fastmechanicdynamics';\n\nreturn { version: VERSION };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2.0.0\"."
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
              "importSource": "package",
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
              "exampleCode": "import { VERSION_DATE } from 'fastmechanicdynamics';\n\nreturn { versionDate: VERSION_DATE };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2026-12-12\"."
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
              "importSource": "package",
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
                "signature": "requireVersion(minVersion: string): boolean",
                "parameters": [
                  {
                    "name": "minVersion",
                    "type": "string",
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
              "exampleCode": "import { VERSION, requireVersion } from 'fastmechanicdynamics';\n\nrequireVersion('1.0.0');\nreturn { required: '>=1.0.0', current: VERSION, ok: true };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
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
                    "name": "gravity",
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
                    "precision",
                    "gravity"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastmechanicdynamics';\nconst { theme, tolerance } = getGlobalSetup();\nconst applied = configureGlobal({ theme: 'exam-universal', tolerance: 1e-6 });\nconst result = { theme: applied.theme, tolerance: applied.tolerance };\nconfigureGlobal({ theme, tolerance });\nreturn result;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ResolvedGlobalSetup."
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
              "importSource": "package",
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
                    "name": "gravity",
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
                    "precision",
                    "gravity"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { getGlobalSetup } from 'fastmechanicdynamics';\nconst { locale, theme, tolerance } = getGlobalSetup();\nreturn { locale, theme, tolerance };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ResolvedGlobalSetup."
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
              "importSource": "package",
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
                "signature": "createContext(options?: GlobalSetupOptions): FastMechanicDynamicsContext",
                "parameters": [
                  {
                    "name": "options",
                    "type": "GlobalSetupOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastMechanicDynamicsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastMechanicDynamicsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fastmechanicdynamics-context\""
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
                    "name": "gravity",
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
                    "gravity"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createContext } from 'fastmechanicdynamics';\n\nconst ctx = createContext();\nreturn { created: true, methods: Object.getOwnPropertyNames(Object.getPrototypeOf(ctx)).filter((m) => m !== 'constructor').length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastMechanicDynamicsContext."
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
              "importSource": "package",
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
                "signature": "const defaultContext: FastMechanicDynamicsContext",
                "parameters": [],
                "returnType": "FastMechanicDynamicsContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastMechanicDynamicsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fastmechanicdynamics-context\""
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
                    "name": "gravity",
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
                    "gravity"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { defaultContext } from 'fastmechanicdynamics';\n\nreturn { hasDefaultContext: Boolean(defaultContext), keys: Object.keys(defaultContext ?? {}).slice(0, 6) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastMechanicDynamicsContext."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "sdk",
                "targetObject": "PHYSICS_CONSTANTS"
              },
              "summary": "Đọc hằng số hấp dẫn và gia tốc chuẩn.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics",
                  "purpose": "Subpath export fastmechanicdynamics"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const PHYSICS_CONSTANTS: Readonly<{ G: number; gStandard: number; gTextbook: number; earthMass: number; earthRadius: number; speedOfSoundAir: number; I0: number; atm: number; }>",
                "parameters": [],
                "returnType": "Readonly<{ G: number; gStandard: number; gTextbook: number; earthMass: number; earthRadius: number; speedOfSoundAir: number; I0: number; atm: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ G: number; gStandard: number; gTextbook: number; earthMass: number; earthRadius: number; speedOfSoundAir: number; I0: number; atm: number; }>",
                "fields": [
                  {
                    "name": "G",
                    "type": "number"
                  },
                  {
                    "name": "gStandard",
                    "type": "number"
                  },
                  {
                    "name": "gTextbook",
                    "type": "number"
                  },
                  {
                    "name": "earthMass",
                    "type": "number"
                  },
                  {
                    "name": "earthRadius",
                    "type": "number"
                  },
                  {
                    "name": "speedOfSoundAir",
                    "type": "number"
                  },
                  {
                    "name": "I0",
                    "type": "number"
                  },
                  {
                    "name": "atm",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "G",
                    "gStandard",
                    "gTextbook",
                    "earthMass",
                    "earthRadius",
                    "speedOfSoundAir",
                    "I0",
                    "atm"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { PHYSICS_CONSTANTS } from 'fastmechanicdynamics';\nreturn { G: PHYSICS_CONSTANTS.G, gStandard: PHYSICS_CONSTANTS.gStandard, earthRadiusKm: PHYSICS_CONSTANTS.earthRadius / 1000 };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ G: number; gStandard: number; gTextbook: number; earthMass: number; earthRadius: number; speedOfSoundAir: number; I0: number; atm: number; }>."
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
              "importSource": "/themes",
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
              "exampleCode": "import { relativeLuminance } from 'fastmechanicdynamics/themes';\n\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  slate900: relativeLuminance('#0F172A'),\n  blue600: relativeLuminance('#2563EB'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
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
              "exampleCode": "import { contrastRatio } from 'fastmechanicdynamics/themes';\n\nreturn {\n  blackOnWhite: contrastRatio('#000000', '#FFFFFF'),\n  blueOnWhite: contrastRatio('#2563EB', '#FFFFFF'),\n  amberOnDark: contrastRatio('#F59E0B', '#0F172A'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "WcagAA"
              },
              "summary": "Kiểm tra cặp màu chữ/nền của sơ đồ cơ học đạt WCAG AA.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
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
              "exampleCode": "import { isWcagAA } from 'fastmechanicdynamics/themes';\nreturn { vectorOnPaper: isWcagAA('#b91c1c', '#ffffff'), paleLabelOnPaper: isWcagAA('#94a3b8', '#ffffff'), paleLargeTitle: isWcagAA('#64748b', '#ffffff', true) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/themes",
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
              "exampleCode": "import { defineTheme, getTheme, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nconst base = getTheme(THEME_IDS[0]);\nconst custom = typeof defineTheme === 'function' && defineTheme.length >= 2\n  ? defineTheme('atlas-custom', base)\n  : defineTheme({ ...base, id: 'atlas-custom', name: 'Atlas Custom' });\nreturn custom ?? base;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
              "exampleCode": "import { getTheme, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nreturn getTheme(THEME_IDS[0]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
              "exampleCode": "import { resolveTheme, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nreturn resolveTheme(THEME_IDS[0]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
              "exampleCode": "import { withTheme, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nreturn withTheme(THEME_IDS[0], (scope) => ({ activeTheme: THEME_IDS[0], scope }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "/themes",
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
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastmechanicdynamics/themes';\n\nconst safe = resolveContrastSafeColor('#94A3B8', '#0F172A', '#FFFFFF', 4.5);\nreturn { safeColor: safe, contrastWithWhite: contrastRatio(safe, '#FFFFFF') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/themes",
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
              "exampleCode": "import { toThemeCssVars, getTheme, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nreturn toThemeCssVars(getTheme(THEME_IDS[0]));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "listThemes"
              },
              "summary": "Liệt kê theme tích hợp kèm chế độ sáng/tối.",
              "definition": "Thuộc hợp đồng công khai (fastmechanicdynamics/themes) của fastmechanicdynamics v2.0.0.",
              "modules": [
                {
                  "name": "fastmechanicdynamics/themes",
                  "purpose": "Subpath export fastmechanicdynamics/themes"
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
              "exampleCode": "import { listThemes } from 'fastmechanicdynamics/themes';\nconst themes = listThemes();\nreturn { total: themes.length, darkThemes: themes.filter((t) => t.meta.mode === 'dark').map((t) => t.id) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeSpec[]."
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
              "importSource": "/themes",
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
              "exampleCode": "import { THEME_IDS } from 'fastmechanicdynamics/themes';\n\nreturn { count: THEME_IDS.length, ids: THEME_IDS };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeId[]."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "theme",
                "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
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
              "exampleCode": "import { THEMES, THEME_IDS } from 'fastmechanicdynamics/themes';\n\nconst first = THEMES[THEME_IDS[0]];\nreturn { totalThemes: THEME_IDS.length, firstTheme: THEME_IDS[0], ...first };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastMechanicDynamicsError(value: unknown): boolean",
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
              "exampleCode": "import { isFastMechanicDynamicsError } from 'fastmechanicdynamics/errors';\n\nreturn { api: 'isFastMechanicDynamicsError', checkPlainError: isFastMechanicDynamicsError(new Error('demo')) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "mech",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastMechanicDynamicsErrorCode(value: unknown): boolean",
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
              "exampleCode": "import { isFastMechanicDynamicsErrorCode } from 'fastmechanicdynamics/errors';\n\nreturn { api: 'isFastMechanicDynamicsErrorCode', checkPlainError: isFastMechanicDynamicsErrorCode(new Error('demo')) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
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
                "signature": "const FASTMECHANICDYNAMICS_ERROR_CODES: readonly ErrorCode[]",
                "parameters": [],
                "returnType": "readonly ErrorCode[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly ErrorCode[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FASTMECHANICDYNAMICS_ERROR_CODES } from 'fastmechanicdynamics/errors';\n\nconst keys = typeof FASTMECHANICDYNAMICS_ERROR_CODES === 'object' && FASTMECHANICDYNAMICS_ERROR_CODES ? Object.keys(FASTMECHANICDYNAMICS_ERROR_CODES) : [];\nreturn { totalCodes: keys.length, sample: keys.slice(0, 8) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ErrorCode[]."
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
              "importSource": "/errors",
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
                "signature": "new FastMechanicDynamicsError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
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
                "returnType": "FastMechanicDynamicsError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastMechanicDynamicsError",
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
              "exampleCode": "import { FastMechanicDynamicsError } from 'fastmechanicdynamics/errors';\nconst error = new FastMechanicDynamicsError('INVALID_INPUT', 'demo', 'Khối lượng phải dương', { field: 'mass' });\nreturn { name: error.name, code: error.code, operation: error.operation, message: error.message };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastMechanicDynamicsError."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasRenderOptions } from 'fastmechanicdynamics/canvas';",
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
              "exampleCode": "import type { CanvasRenderOptions } from 'fastmechanicdynamics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasRenderSummary } from 'fastmechanicdynamics/canvas';",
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
              "exampleCode": "import type { CanvasRenderSummary } from 'fastmechanicdynamics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasLike } from 'fastmechanicdynamics/canvas';",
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
              "exampleCode": "import type { CanvasLike } from 'fastmechanicdynamics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { Canvas2DContextLike } from 'fastmechanicdynamics/canvas';",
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
                  },
                  {
                    "name": "clearRect",
                    "type": "(x: number, y: number, w: number, h: number) => void"
                  },
                  {
                    "name": "fillRect",
                    "type": "(x: number, y: number, w: number, h: number) => void"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Canvas2DContextLike } from 'fastmechanicdynamics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { RenderOptions } from 'fastmechanicdynamics/canvas';",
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
              "exampleCode": "import type { RenderOptions } from 'fastmechanicdynamics/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { PackageId } from 'fastmechanicdynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PackageId } from 'fastmechanicdynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneIR } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import type { SceneIR } from 'fastmechanicdynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneViewport } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import type { SceneViewport } from 'fastmechanicdynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneLayer } from 'fastmechanicdynamics/ir';",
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
                    "type": "readonly ScenePrimitive[]"
                  },
                  {
                    "name": "visible",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneLayer } from 'fastmechanicdynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneLayerBase } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import type { SceneLayerBase } from 'fastmechanicdynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneMetadataValue } from 'fastmechanicdynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneMetadataValue } from 'fastmechanicdynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { LegendItem } from 'fastmechanicdynamics/ir';",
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
              "exampleCode": "import type { LegendItem } from 'fastmechanicdynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { HitTestMatch } from 'fastmechanicdynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HitTestMatch",
                "fields": [
                  {
                    "name": "layerId",
                    "type": "string"
                  },
                  {
                    "name": "primitiveId",
                    "type": "string"
                  },
                  {
                    "name": "kind",
                    "type": "\"text\" | \"line\" | \"arrow\" | \"polyline\" | \"circle\" | \"rect\" | \"arc\""
                  },
                  {
                    "name": "distancePx",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HitTestMatch } from 'fastmechanicdynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneBuilder } from 'fastmechanicdynamics/ir';",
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
                    "type": "(input: Omit<LinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArrow",
                    "type": "(input: Omit<ArrowPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(input: Omit<PolylinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(input: Omit<CirclePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(input: Omit<RectPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArc",
                    "type": "(input: Omit<ArcPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(input: Omit<TextPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "build",
                    "type": "() => SceneIR"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilder } from 'fastmechanicdynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { DiagramOptions } from 'fastmechanicdynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DiagramOptions } from 'fastmechanicdynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { KinematicsSeries } from 'fastmechanicdynamics/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { KinematicsSeries } from 'fastmechanicdynamics/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/svg",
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
                "signature": "import type { SvgRenderOptions } from 'fastmechanicdynamics/svg';",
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
              "exampleCode": "import type { SvgRenderOptions } from 'fastmechanicdynamics/svg';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Identifier } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Identifier } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { AngleUnit } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AngleUnit } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BaseEntity } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import type { BaseEntity } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Payload } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import type { Payload } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MathValue } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import type { MathValue } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BigRat } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import type { BigRat } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GlobalSetupOptions } from 'fastmechanicdynamics/types';",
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
                    "name": "gravity",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GlobalSetupOptions } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ResolvedGlobalSetup } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ResolvedGlobalSetup",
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
                    "name": "gravity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ResolvedGlobalSetup } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ErrorCode } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorCode } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ErrorDetails } from 'fastmechanicdynamics/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorDetails } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeId } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeId } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeMeta } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import type { ThemeMeta } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeSlots } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import type { ThemeSlots } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeSpec } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import type { ThemeSpec } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Vec2 } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Vec2 } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Vec3 } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Vec3 } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ForceCategory } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ForceCategory",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ForceCategory } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ForceVectorEntity } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"force-vector\""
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
              "exampleCode": "import type { ForceVectorEntity } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BodyEntity } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"body\""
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
              "exampleCode": "import type { BodyEntity } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RigidShapeKind } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RigidShapeKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RigidShapeKind } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RigidBodyEntity } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"rigid-body\""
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
              "exampleCode": "import type { RigidBodyEntity } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SpringEntity } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"spring\""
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
              "exampleCode": "import type { SpringEntity } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { InclinedPlaneEntity } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"inclined-plane\""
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
              "exampleCode": "import type { InclinedPlaneEntity } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MechanicalSystemTopology } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MechanicalSystemTopology",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MechanicalSystemTopology } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MechanicalSystemEntity } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"mechanical-system\""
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
              "exampleCode": "import type { MechanicalSystemEntity } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HarmonicOscillatorEntity } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"harmonic-oscillator\""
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
              "exampleCode": "import type { HarmonicOscillatorEntity } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MechanicalWaveEntity } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"mechanical-wave\""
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
              "exampleCode": "import type { MechanicalWaveEntity } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { UnitConversionResult } from 'fastmechanicdynamics/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { UnitConversionResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ForceSumResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ForceSumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"force-sum\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ForceSumResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ForceDecompositionResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ForceDecompositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"force-decomposition\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ForceDecompositionResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MomentOfInertiaResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MomentOfInertiaResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"moment-of-inertia\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MomentOfInertiaResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LinearMotionSample } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LinearMotionSample } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LinearMotionResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LinearMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"linear-motion\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LinearMotionResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { FreeFallResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FreeFallResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"free-fall\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FreeFallResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ProjectilePoint } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ProjectilePoint } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ProjectileMotionResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ProjectileMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"projectile-motion\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ProjectileMotionResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RelativeVelocityResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RelativeVelocityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"relative-velocity\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RelativeVelocityResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { CircularMotionResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CircularMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"circular-motion\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CircularMotionResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { NewtonSecondLawResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "NewtonSecondLawResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"newton-second-law\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { NewtonSecondLawResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { FrictionResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FrictionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"friction-force\""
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
                    "type": "\"static\" | \"impending-slip\" | \"kinetic\""
                  },
                  {
                    "name": "netTangentialForce",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FrictionResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HookeSpringResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HookeSpringResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"hooke-spring\""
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
                    "type": "\"single\" | \"series\" | \"parallel\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HookeSpringResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GravitationResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GravitationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"universal-gravitation\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GravitationResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { InclinedPlaneResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "InclinedPlaneResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"inclined-plane-dynamics\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { InclinedPlaneResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PulleySystemResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PulleySystemResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"pulley-system\""
                  },
                  {
                    "name": "mode",
                    "type": "\"atwood\" | \"table\" | \"inclined\" | \"movable\""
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
                    "type": "\"m1-down\" | \"m2-down\" | \"stationary\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PulleySystemResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { CentripetalDynamicsResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CentripetalDynamicsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"centripetal-dynamics\""
                  },
                  {
                    "name": "scenario",
                    "type": "\"convex-bridge\" | \"concave-bridge\" | \"conical-pendulum\" | \"banked-curve\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CentripetalDynamicsResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { NonInertialFrameResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "NonInertialFrameResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"non-inertial-frame\""
                  },
                  {
                    "name": "scenario",
                    "type": "\"elevator\" | \"accelerating-vehicle\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { NonInertialFrameResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MechanicalWorkResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MechanicalWorkResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"mechanical-work\""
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
                    "type": "\"constant\" | \"variable-linear\" | \"variable-samples\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MechanicalWorkResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { EnergyConservationResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EnergyConservationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"energy-conservation\""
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
                    "type": "readonly { readonly step: number; readonly kinetic: number; readonly potential: number; readonly mechanical: number; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EnergyConservationResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ImpulseMomentumResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ImpulseMomentumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"impulse-momentum\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ImpulseMomentumResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Collision1DResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Collision1DResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"collision-1d\""
                  },
                  {
                    "name": "mode",
                    "type": "\"elastic\" | \"inelastic\" | \"perfectly-inelastic\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Collision1DResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Collision2DResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Collision2DResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"collision-2d\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Collision2DResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RecoilExplosionResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RecoilExplosionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"recoil-explosion\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RecoilExplosionResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TorqueResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TorqueResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"torque\""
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
                    "type": "\"ccw\" | \"cw\" | \"none\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TorqueResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RigidEquilibriumResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RigidEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"rigid-equilibrium\""
                  },
                  {
                    "name": "scenario",
                    "type": "\"lever\" | \"wall-ladder\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RigidEquilibriumResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RotationalDynamicsResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RotationalDynamicsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"rotational-dynamics\""
                  },
                  {
                    "name": "scenario",
                    "type": "\"fixed-axis\" | \"rolling-incline\" | \"massive-pulley\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RotationalDynamicsResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HarmonicSample } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HarmonicSample } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HarmonicMotionResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HarmonicMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"harmonic-motion\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HarmonicMotionResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HarmonicSuperpositionResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HarmonicSuperpositionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"harmonic-superposition\""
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
                    "type": "\"constructive\" | \"destructive\" | \"quadrature\" | \"general\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HarmonicSuperpositionResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PendulumSystemResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PendulumSystemResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"pendulum-system\""
                  },
                  {
                    "name": "mode",
                    "type": "\"spring-horizontal\" | \"spring-vertical\" | \"spring-inclined\" | \"simple-pendulum\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PendulumSystemResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { DampedForcedResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DampedForcedResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"damped-forced-oscillation\""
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
                    "type": "\"underdamped\" | \"critically-damped\" | \"overdamped\""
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
                    "type": "readonly { readonly omega: number; readonly amplitude: number; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DampedForcedResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MechanicalWaveResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MechanicalWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"mechanical-wave\""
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
                    "type": "readonly { readonly x: number; readonly u: number; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MechanicalWaveResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { WaveInterferenceResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "WaveInterferenceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"wave-interference\""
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
                    "type": "\"maximum\" | \"minimum\" | \"intermediate\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { WaveInterferenceResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { StandingWaveResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "StandingWaveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"standing-wave\""
                  },
                  {
                    "name": "boundary",
                    "type": "\"fixed-fixed\" | \"fixed-free\" | \"open-pipe\" | \"closed-pipe\""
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
                    "type": "readonly { readonly x: number; readonly upper: number; readonly lower: number; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { StandingWaveResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { AcousticsDopplerResult } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AcousticsDopplerResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"acoustics-doppler\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AcousticsDopplerResult } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Bounds2D } from 'fastmechanicdynamics/types';",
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
              "exampleCode": "import type { Bounds2D } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Viewport } from 'fastmechanicdynamics/types';",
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
                    "type": "{ readonly top: number; readonly right: number; readonly bottom: number; readonly left: number; }"
                  },
                  {
                    "name": "bounds",
                    "type": "Bounds2D"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Viewport } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SceneStyle } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"start\" | \"end\" | \"middle\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneStyle } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LinePrimitive } from 'fastmechanicdynamics/types';",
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
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LinePrimitive } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ArrowPrimitive } from 'fastmechanicdynamics/types';",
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
                    "name": "id",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ArrowPrimitive } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PolylinePrimitive } from 'fastmechanicdynamics/types';",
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
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolylinePrimitive } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { CirclePrimitive } from 'fastmechanicdynamics/types';",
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
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CirclePrimitive } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RectPrimitive } from 'fastmechanicdynamics/types';",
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
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RectPrimitive } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ArcPrimitive } from 'fastmechanicdynamics/types';",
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
                    "name": "id",
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ArcPrimitive } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TextPrimitive } from 'fastmechanicdynamics/types';",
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
                    "type": "string"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TextPrimitive } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ScenePrimitive } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ScenePrimitive } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LatexLabelEntry } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LatexLabelEntry",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LatexLabelEntry } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SceneBuilderOptions } from 'fastmechanicdynamics/types';",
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
                    "type": "Partial<{ readonly top: number; readonly right: number; readonly bottom: number; readonly left: number; }> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilderOptions } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { DataTable } from 'fastmechanicdynamics/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DataTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"table\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DataTable } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SerializedEnvelope } from 'fastmechanicdynamics/types';",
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
                    "type": "\"fastmechanicdynamics\""
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SerializedEnvelope } from 'fastmechanicdynamics/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { FastMechanicDynamicsContext } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FastMechanicDynamicsContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fastmechanicdynamics-context\""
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
                    "name": "gravity",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FastMechanicDynamicsContext } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CreateForceVectorOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "Vec3 | Vec2 | undefined",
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
              "exampleCode": "import type { CreateForceVectorOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CreateBodyOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CreateBodyOptions",
                "fields": [
                  {
                    "name": "mass",
                    "type": "number"
                  },
                  {
                    "name": "position",
                    "type": "Vec3 | Vec2 | undefined",
                    "optional": true
                  },
                  {
                    "name": "velocity",
                    "type": "Vec3 | Vec2 | undefined",
                    "optional": true
                  },
                  {
                    "name": "acceleration",
                    "type": "Vec3 | Vec2 | undefined",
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
              "exampleCode": "import type { CreateBodyOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CreateRigidBodyOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CreateRigidBodyOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CreateSpringOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CreateSpringOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CreateInclinedPlaneOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CreateInclinedPlaneOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CreateMechanicalSystemOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CreateMechanicalSystemOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CreateHarmonicOscillatorOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CreateHarmonicOscillatorOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { CreateMechanicalWaveOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CreateMechanicalWaveOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SumForcesOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SumForcesOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { DecomposeForceOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DecomposeForceOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ComputeMomentOfInertiaOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ComputeMomentOfInertiaOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveLinearMotionOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveLinearMotionOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveFreeFallOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveFreeFallOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveProjectileMotionOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveProjectileMotionOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveCircularMotionOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveCircularMotionOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveFrictionOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveFrictionOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveHookeSpringOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SolveHookeSpringOptions",
                "fields": [
                  {
                    "name": "stiffnesses",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "mode",
                    "type": "\"single\" | \"series\" | \"parallel\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "extension",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveHookeSpringOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveUniversalGravitationOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveUniversalGravitationOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveInclinedPlaneOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveInclinedPlaneOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolvePulleySystemOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SolvePulleySystemOptions",
                "fields": [
                  {
                    "name": "mode",
                    "type": "\"atwood\" | \"table\" | \"inclined\" | \"movable\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolvePulleySystemOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveCentripetalDynamicsOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SolveCentripetalDynamicsOptions",
                "fields": [
                  {
                    "name": "scenario",
                    "type": "\"convex-bridge\" | \"concave-bridge\" | \"conical-pendulum\" | \"banked-curve\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveCentripetalDynamicsOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveNonInertialFrameOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SolveNonInertialFrameOptions",
                "fields": [
                  {
                    "name": "scenario",
                    "type": "\"elevator\" | \"accelerating-vehicle\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveNonInertialFrameOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ComputeMechanicalWorkOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ComputeMechanicalWorkOptions",
                "fields": [
                  {
                    "name": "mode",
                    "type": "\"constant\" | \"variable-linear\" | \"variable-samples\" | undefined",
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
                    "type": "readonly { readonly x: number; readonly f: number; }[] | undefined",
                    "optional": true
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ComputeMechanicalWorkOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveEnergyConservationOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveEnergyConservationOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveImpulseMomentumOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveImpulseMomentumOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveCollision1DOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"elastic\" | \"inelastic\" | \"perfectly-inelastic\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "restitution",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveCollision1DOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveCollision2DOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveCollision2DOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveRecoilExplosionOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveRecoilExplosionOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { ComputeTorqueOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ComputeTorqueOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { LeverForceEntry } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LeverForceEntry } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveRigidEquilibriumOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SolveRigidEquilibriumOptions",
                "fields": [
                  {
                    "name": "scenario",
                    "type": "\"lever\" | \"wall-ladder\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveRigidEquilibriumOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveRotationalDynamicsOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SolveRotationalDynamicsOptions",
                "fields": [
                  {
                    "name": "scenario",
                    "type": "\"fixed-axis\" | \"rolling-incline\" | \"massive-pulley\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveRotationalDynamicsOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveHarmonicMotionOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveHarmonicMotionOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SuperposeHarmonicOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SuperposeHarmonicOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolvePendulumSystemOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SolvePendulumSystemOptions",
                "fields": [
                  {
                    "name": "mode",
                    "type": "\"spring-horizontal\" | \"spring-vertical\" | \"spring-inclined\" | \"simple-pendulum\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolvePendulumSystemOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveDampedForcedOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveDampedForcedOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveMechanicalWaveOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveMechanicalWaveOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveWaveInterferenceOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveWaveInterferenceOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveStandingWaveOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SolveStandingWaveOptions",
                "fields": [
                  {
                    "name": "boundary",
                    "type": "\"fixed-fixed\" | \"fixed-free\" | \"open-pipe\" | \"closed-pipe\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveStandingWaveOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "package",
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
                "signature": "import type { SolveAcousticsDopplerOptions } from 'fastmechanicdynamics';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolveAcousticsDopplerOptions } from 'fastmechanicdynamics';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
