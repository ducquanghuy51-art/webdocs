import type { JsLibrary } from '../../types/atlas';

export const fastnuclearquantumLibrary: JsLibrary = {
  "id": "fastnuclearquantum",
  "name": "FastNuclearQuantum",
  "packageName": "fastnuclearquantum",
  "version": "2.0.0",
  "description": "Quang điện, mẫu nguyên tử Bohr, tia X, cấu trúc hạt nhân, năng lượng liên kết, phản ứng hạt nhân & phóng xạ kèm SceneIR.",
  "stats": {
    "computeCount": 37,
    "sceneBuilderCount": 21,
    "typeCount": 106,
    "internalCount": 3,
    "visualExampleCount": 4,
    "handwrittenMweCount": 6,
    "exampleCount": 0
  },
  "capabilities": {
    "supported": [
      {
        "id": "nq-quantum",
        "title": "Quang điện, Mẫu nguyên tử Bohr & Sóng vật chất",
        "summary": "Hiệu ứng quang điện, dãy quang phổ Hydro, tia X, bước sóng de Broglie & bất định Heisenberg.",
        "apiIds": [
          "fastnuclearquantum-createphotocell",
          "fastnuclearquantum-computebohrstate"
        ],
        "outputs": [
          "number",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "nq-nuclear",
        "title": "Vật lý Hạt nhân, Năng lượng liên kết & Phóng xạ",
        "summary": "Cân bằng phản ứng hạt nhân, năng lượng tỏa/thu Q, phân rã phóng xạ và định tuổi C-14.",
        "apiIds": [
          "fastnuclearquantum-computebindingenergy",
          "fastnuclearquantum-computeradioactivedecay"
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
      "Tập trung vào vật lý lượng tử sơ cấp & hạt nhân chương trình THPT/Đại cương."
    ],
    "gaps": [
      "Chưa giải phương trình Schrödinger 2D/3D tổng quát cho hệ nhiều electron."
    ],
    "roadmap": [
      "Bổ sung ví dụ vẽ giản đồ mức năng lượng Bohr và đường cong phân rã phóng xạ bằng renderSvg."
    ]
  },
  "examples": [],
  "majorGroups": [
    {
      "id": "fastnuclearquantum-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "fastnuclearquantum-nuc-photoelectric",
          "name": "Quang điện, Photon & Sóng–Hạt",
          "description": "Hiệu ứng quang điện, tế bào quang điện, photon, bước sóng De Broglie và hệ thức Heisenberg.",
          "items": [
            {
              "id": "fastnuclearquantum-createphoton",
              "groupId": "fastnuclearquantum-nuc-photoelectric",
              "name": "createPhoton",
              "title": "createPhoton (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "Photon"
              },
              "summary": "Biểu tượng function thuộc nhóm Quang điện, Photon & Sóng–Hạt, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createPhoton } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "PhotonEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "PhotonEntity",
                "fields": [
                  {
                    "name": "wavelengthM",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "frequencyHz",
                    "type": "number"
                  },
                  {
                    "name": "energyJ",
                    "type": "number"
                  },
                  {
                    "name": "energyEv",
                    "type": "number"
                  },
                  {
                    "name": "momentumKgMs",
                    "type": "number"
                  },
                  {
                    "name": "region",
                    "type": "SpectralRegion"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createPhoton } from 'fastnuclearquantum';\n\nreturn { exported: typeof createPhoton, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhotonEntity (entity) bất biến."
            },
            {
              "id": "fastnuclearquantum-createphotocell",
              "groupId": "fastnuclearquantum-nuc-photoelectric",
              "name": "createPhotocell",
              "title": "Khởi tạo tế bào quang điện & tính hiệu ứng quang điện",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "Photocell"
              },
              "summary": "Tạo tế bào quang điện với công thoát kim loại, tạo photon và tính động năng cực đại electron quang điện.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createPhotocell(id: Identifier, options: PhotocellOptions): Photocell",
                "parameters": [],
                "returnType": "PhotocellEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "PhotocellEntity",
                "fields": [
                  {
                    "name": "material",
                    "type": "string"
                  },
                  {
                    "name": "workFunctionEv",
                    "type": "number"
                  },
                  {
                    "name": "workFunctionJ",
                    "type": "number"
                  },
                  {
                    "name": "thresholdWavelengthM",
                    "type": "number"
                  },
                  {
                    "name": "thresholdWavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "thresholdFrequencyHz",
                    "type": "number"
                  },
                  {
                    "name": "anodeVoltageV",
                    "type": "number"
                  },
                  {
                    "name": "quantumEfficiency",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createPhotocell, createPhoton, computePhotoelectricEffect, METAL_WORK_FUNCTIONS } from 'fastnuclearquantum';\n\nconst cs = METAL_WORK_FUNCTIONS['Cs'];\nconst cell = createPhotocell('cell_Cs', {\n  material: cs.name,\n  workFunctionEv: cs.workFunctionEv,\n  quantumEfficiency: 0.02,\n});\nconst uv = createPhoton('uv_300', { wavelengthNm: 300 });\nconst result = computePhotoelectricEffect(cell, uv);\nreturn { occurs: result.occurs, maxKineticEnergyEv: Number(result.maxKineticEnergyEv.toFixed(4)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhotocellEntity (entity) bất biến."
            },
            {
              "id": "fastnuclearquantum-computephotoelectriceffect",
              "groupId": "fastnuclearquantum-nuc-photoelectric",
              "name": "computePhotoelectricEffect",
              "title": "computePhotoelectricEffect (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "PhotoelectricEffect"
              },
              "summary": "Biểu tượng function thuộc nhóm Quang điện, Photon & Sóng–Hạt, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computePhotoelectricEffect } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "PhotoelectricResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PhotoelectricResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computePhotoelectricEffect } from 'fastnuclearquantum';\n\nreturn { exported: typeof computePhotoelectricEffect, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhotoelectricResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-computephotocurrent",
              "groupId": "fastnuclearquantum-nuc-photoelectric",
              "name": "computePhotocurrent",
              "title": "computePhotocurrent (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "Photocurrent"
              },
              "summary": "Biểu tượng function thuộc nhóm Quang điện, Photon & Sóng–Hạt, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computePhotocurrent } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "PhotocurrentResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PhotocurrentResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computePhotocurrent } from 'fastnuclearquantum';\n\nreturn { exported: typeof computePhotocurrent, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhotocurrentResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-cantriggerphotoelectric",
              "groupId": "fastnuclearquantum-nuc-photoelectric",
              "name": "canTriggerPhotoelectric",
              "title": "canTriggerPhotoelectric (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "canTriggerPhotoelectric"
              },
              "summary": "Biểu tượng function thuộc nhóm Quang điện, Photon & Sóng–Hạt, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { canTriggerPhotoelectric } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { canTriggerPhotoelectric } from 'fastnuclearquantum';\n\nreturn { exported: typeof canTriggerPhotoelectric, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastnuclearquantum-computedebroglie",
              "groupId": "fastnuclearquantum-nuc-photoelectric",
              "name": "computeDeBroglie",
              "title": "computeDeBroglie (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "DeBroglie"
              },
              "summary": "Biểu tượng function thuộc nhóm Quang điện, Photon & Sóng–Hạt, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeDeBroglie } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "DeBroglieResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DeBroglieResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeDeBroglie } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeDeBroglie, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DeBroglieResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-computeheisenberguncertainty",
              "groupId": "fastnuclearquantum-nuc-photoelectric",
              "name": "computeHeisenbergUncertainty",
              "title": "computeHeisenbergUncertainty (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "HeisenbergUncertainty"
              },
              "summary": "Biểu tượng function thuộc nhóm Quang điện, Photon & Sóng–Hạt, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeHeisenbergUncertainty } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "HeisenbergResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HeisenbergResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeHeisenbergUncertainty } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeHeisenbergUncertainty, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HeisenbergResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-computeelectronmotioninfields",
              "groupId": "fastnuclearquantum-nuc-photoelectric",
              "name": "computeElectronMotionInFields",
              "title": "computeElectronMotionInFields (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "ElectronMotionInFields"
              },
              "summary": "Biểu tượng function thuộc nhóm Quang điện, Photon & Sóng–Hạt, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeElectronMotionInFields } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "ElectronFieldMotionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ElectronFieldMotionResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeElectronMotionInFields } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeElectronMotionInFields, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectronFieldMotionResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastnuclearquantum-nuc-bohr-spectra",
          "name": "Nguyên tử Bohr, Quang phổ & Tia X",
          "description": "Quỹ đạo dừng Bohr, dãy quang phổ vạch, phổ tia X và vùng bước sóng.",
          "items": [
            {
              "id": "fastnuclearquantum-createatombohr",
              "groupId": "fastnuclearquantum-nuc-bohr-spectra",
              "name": "createAtomBohr",
              "title": "createAtomBohr (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "AtomBohr"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên tử Bohr, Quang phổ & Tia X, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createAtomBohr } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "AtomBohrEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "AtomBohrEntity",
                "fields": [
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "levelN",
                    "type": "number"
                  },
                  {
                    "name": "orbitName",
                    "type": "string"
                  },
                  {
                    "name": "radiusM",
                    "type": "number"
                  },
                  {
                    "name": "radiusPm",
                    "type": "number"
                  },
                  {
                    "name": "energyEv",
                    "type": "number"
                  },
                  {
                    "name": "energyJ",
                    "type": "number"
                  },
                  {
                    "name": "orbitalSpeedMs",
                    "type": "number"
                  },
                  {
                    "name": "isGroundState",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createAtomBohr } from 'fastnuclearquantum';\n\nreturn { exported: typeof createAtomBohr, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AtomBohrEntity (entity) bất biến."
            },
            {
              "id": "fastnuclearquantum-computebohrstate",
              "groupId": "fastnuclearquantum-nuc-bohr-spectra",
              "name": "computeBohrState",
              "title": "Trạng thái dừng Bohr & chuyển dời quang phổ",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "BohrState"
              },
              "summary": "Tính năng lượng, bán kính quỹ đạo dừng Bohr và bước sóng vạch quang phổ H-alpha (3 -> 2).",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeBohrState(atom: AtomBohr): BohrStateResult",
                "parameters": [],
                "returnType": "BohrOrbitResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BohrOrbitResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createAtomBohr, computeBohrState, computeSpectralTransition } from 'fastnuclearquantum';\n\nconst h2 = createAtomBohr('H_n2', { atomicNumberZ: 1, levelN: 2 });\nconst state = computeBohrState(h2);\nconst hAlpha = computeSpectralTransition(1, 3, 2);\nreturn { energyEv: Number(state.energyEv.toFixed(2)), hAlphaNm: Number(hAlpha.wavelengthNm.toFixed(1)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BohrOrbitResult (metrics) bất biến.",
              "scenarios": [
                {
                  "id": "compute",
                  "label": "Tính mức n=2 và vạch H-alpha",
                  "kind": "compute",
                  "code": "import { createAtomBohr, computeBohrState, computeSpectralTransition } from 'fastnuclearquantum';\n\nconst h2 = createAtomBohr('H_n2', { atomicNumberZ: 1, levelN: 2 });\nconst state = computeBohrState(h2);\nconst hAlpha = computeSpectralTransition(1, 3, 2);\nreturn { energyEv: Number(state.energyEv.toFixed(2)), hAlphaNm: Number(hAlpha.wavelengthNm.toFixed(1)) };",
                  "expectedOutput": "energyEv: -3.4 eV, hAlphaNm ≈ 656.1 nm (đỏ)"
                },
                {
                  "id": "visual",
                  "label": "Vẽ 3 quỹ đạo dừng Bohr đầu tiên (SVG)",
                  "kind": "visual",
                  "code": "import { createAtomBohr, computeBohrState } from 'fastnuclearquantum';\nimport { createSceneBuilder } from 'fastnuclearquantum/ir';\nimport { renderSvg } from 'fastnuclearquantum/svg';\n\nconst radii = [1, 2, 3].map((n) => computeBohrState(createAtomBohr('H' + n, { atomicNumberZ: 1, levelN: n })).radiusMeters * 1e10);\nconst builder = createSceneBuilder({ width: 320, height: 320, theme: 'sgk-vietnam' })\n  .setViewport({ x: [-6, 6], y: [-6, 6] })\n  .addCircle({ id: 'nucleus', center: [0, 0], radiusPx: 6, fill: '#dc2626' });\nradii.forEach((r, idx) => builder.addCircle({ id: 'orbit_' + idx, center: [0, 0], radiusPx: Math.round(r * 20), stroke: '#2563eb', width: 1.5 }));\nconst scene = builder.build();\nconst svg = renderSvg(scene, { includeBackground: true });\nreturn { svg, scene, radiiAngstrom: radii.map((r) => Number(r.toFixed(2))) };",
                  "expectedOutput": "SVG 3 vòng quỹ đạo Bohr tỉ lệ n² (0.53 Å, 2.12 Å, 4.76 Å)"
                },
                {
                  "id": "edge",
                  "label": "Ion giống Hydro He+ (Z=2)",
                  "kind": "edge",
                  "code": "import { createAtomBohr, computeBohrState } from 'fastnuclearquantum';\n\nconst he1 = createAtomBohr('He_n1', { atomicNumberZ: 2, levelN: 1 });\nconst state = computeBohrState(he1);\nreturn { energyEv: Number(state.energyEv.toFixed(2)) };",
                  "expectedOutput": "energyEv: -54.4 eV (gấp Z² = 4 lần nguyên tử H)"
                }
              ]
            },
            {
              "id": "fastnuclearquantum-computespectralseries",
              "groupId": "fastnuclearquantum-nuc-bohr-spectra",
              "name": "computeSpectralSeries",
              "title": "computeSpectralSeries (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "SpectralSeries"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên tử Bohr, Quang phổ & Tia X, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSpectralSeries } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "SpectralSeriesResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SpectralSeriesResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeSpectralSeries } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeSpectralSeries, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpectralSeriesResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-computespectraltransition",
              "groupId": "fastnuclearquantum-nuc-bohr-spectra",
              "name": "computeSpectralTransition",
              "title": "computeSpectralTransition (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "SpectralTransition"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên tử Bohr, Quang phổ & Tia X, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeSpectralTransition } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "SpectralTransitionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SpectralTransitionResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeSpectralTransition } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeSpectralTransition, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpectralTransitionResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-computemaxspectrallines",
              "groupId": "fastnuclearquantum-nuc-bohr-spectra",
              "name": "computeMaxSpectralLines",
              "title": "computeMaxSpectralLines (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "MaxSpectralLines"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên tử Bohr, Quang phổ & Tia X, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeMaxSpectralLines } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "MaxSpectralLinesResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MaxSpectralLinesResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeMaxSpectralLines } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeMaxSpectralLines, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MaxSpectralLinesResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-computexrayspectrum",
              "groupId": "fastnuclearquantum-nuc-bohr-spectra",
              "name": "computeXRaySpectrum",
              "title": "computeXRaySpectrum (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "XRaySpectrum"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên tử Bohr, Quang phổ & Tia X, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeXRaySpectrum } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "XRaySpectrumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "XRaySpectrumResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeXRaySpectrum } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeXRaySpectrum, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: XRaySpectrumResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-classifyspectralregion",
              "groupId": "fastnuclearquantum-nuc-bohr-spectra",
              "name": "classifySpectralRegion",
              "title": "classifySpectralRegion (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "classifySpectralRegion"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên tử Bohr, Quang phổ & Tia X, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { classifySpectralRegion } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "SpectralRegion"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SpectralRegion",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { classifySpectralRegion } from 'fastnuclearquantum';\n\nreturn { exported: typeof classifySpectralRegion, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpectralRegion (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-wavelengthtovisiblecolor",
              "groupId": "fastnuclearquantum-nuc-bohr-spectra",
              "name": "wavelengthToVisibleColor",
              "title": "wavelengthToVisibleColor (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "wavelengthToVisibleColor"
              },
              "summary": "Biểu tượng function thuộc nhóm Nguyên tử Bohr, Quang phổ & Tia X, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { wavelengthToVisibleColor } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { wavelengthToVisibleColor } from 'fastnuclearquantum';\n\nreturn { exported: typeof wavelengthToVisibleColor, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastnuclearquantum-nuc-nuclear",
          "name": "Cấu trúc Hạt nhân & Độ hụt khối",
          "description": "Cấu tạo hạt nhân, độ hụt khối và năng lượng liên kết.",
          "items": [
            {
              "id": "fastnuclearquantum-createnucleus",
              "groupId": "fastnuclearquantum-nuc-nuclear",
              "name": "createNucleus",
              "title": "createNucleus (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "Nucleus"
              },
              "summary": "Biểu tượng function thuộc nhóm Cấu trúc Hạt nhân & Độ hụt khối, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createNucleus } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "NucleusEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "NucleusEntity",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "massNumberA",
                    "type": "number"
                  },
                  {
                    "name": "neutronNumberN",
                    "type": "number"
                  },
                  {
                    "name": "restMassU",
                    "type": "number"
                  },
                  {
                    "name": "restMassKg",
                    "type": "number"
                  },
                  {
                    "name": "radiusM",
                    "type": "number"
                  },
                  {
                    "name": "radiusFm",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createNucleus } from 'fastnuclearquantum';\n\nreturn { exported: typeof createNucleus, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NucleusEntity (entity) bất biến."
            },
            {
              "id": "fastnuclearquantum-analyzenuclearstructure",
              "groupId": "fastnuclearquantum-nuc-nuclear",
              "name": "analyzeNuclearStructure",
              "title": "analyzeNuclearStructure (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "analyze",
                "targetObject": "NuclearStructure"
              },
              "summary": "Biểu tượng function thuộc nhóm Cấu trúc Hạt nhân & Độ hụt khối, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { analyzeNuclearStructure } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "NuclearStructureResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "NuclearStructureResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeNuclearStructure } from 'fastnuclearquantum';\n\nreturn { exported: typeof analyzeNuclearStructure, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NuclearStructureResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-computebindingenergy",
              "groupId": "fastnuclearquantum-nuc-nuclear",
              "name": "computeBindingEnergy",
              "title": "Độ hụt khối & năng lượng liên kết hạt nhân",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "BindingEnergy"
              },
              "summary": "Khởi tạo hạt nhân He-4 từ bảng đồng vị chuẩn và tính năng lượng liên kết toàn phần.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeBindingEnergy(nucleus: Nucleus): BindingEnergyResult",
                "parameters": [],
                "returnType": "BindingEnergyResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BindingEnergyResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createNucleus, computeBindingEnergy, NUCLIDE_PRESETS } from 'fastnuclearquantum';\n\nconst pHe = NUCLIDE_PRESETS['He-4'];\nconst he4 = createNucleus('He4', {\n  symbol: pHe.symbol,\n  atomicNumberZ: pHe.atomicNumberZ,\n  massNumberA: pHe.massNumberA,\n  restMassU: pHe.restMassU,\n});\nconst be = computeBindingEnergy(he4);\nreturn { bindingEnergyMeV: Number(be.bindingEnergyMeV.toFixed(2)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BindingEnergyResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-comparenuclearstability",
              "groupId": "fastnuclearquantum-nuc-nuclear",
              "name": "compareNuclearStability",
              "title": "compareNuclearStability (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "compareNuclearStability"
              },
              "summary": "Biểu tượng function thuộc nhóm Cấu trúc Hạt nhân & Độ hụt khối, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { compareNuclearStability } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "StabilityComparisonResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "StabilityComparisonResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { compareNuclearStability } from 'fastnuclearquantum';\n\nreturn { exported: typeof compareNuclearStability, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StabilityComparisonResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-isnucleusmorestable",
              "groupId": "fastnuclearquantum-nuc-nuclear",
              "name": "isNucleusMoreStable",
              "title": "isNucleusMoreStable (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "check",
                "targetObject": "NucleusMoreStable"
              },
              "summary": "Biểu tượng function thuộc nhóm Cấu trúc Hạt nhân & Độ hụt khối, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isNucleusMoreStable } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isNucleusMoreStable } from 'fastnuclearquantum';\n\nreturn { exported: typeof isNucleusMoreStable, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            }
          ]
        },
        {
          "id": "fastnuclearquantum-nuc-reactions",
          "name": "Phản ứng Hạt nhân & Phóng xạ",
          "description": "Định luật phóng xạ, chu kỳ bán rã, phân hạch và nhiệt hạch.",
          "items": [
            {
              "id": "fastnuclearquantum-createnuclearreaction",
              "groupId": "fastnuclearquantum-nuc-reactions",
              "name": "createNuclearReaction",
              "title": "createNuclearReaction (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "NuclearReaction"
              },
              "summary": "Biểu tượng function thuộc nhóm Phản ứng Hạt nhân & Phóng xạ, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createNuclearReaction } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "NuclearReactionEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "NuclearReactionEntity",
                "fields": [
                  {
                    "name": "reactants",
                    "type": "readonly NucleusEntity[]"
                  },
                  {
                    "name": "products",
                    "type": "readonly NucleusEntity[]"
                  },
                  {
                    "name": "reactionType",
                    "type": "'fission' | 'fusion' | 'decay' | 'transmutation' | 'general'"
                  },
                  {
                    "name": "totalReactantA",
                    "type": "number"
                  },
                  {
                    "name": "totalReactantZ",
                    "type": "number"
                  },
                  {
                    "name": "totalProductA",
                    "type": "number"
                  },
                  {
                    "name": "totalProductZ",
                    "type": "number"
                  },
                  {
                    "name": "conservedA",
                    "type": "boolean"
                  },
                  {
                    "name": "conservedZ",
                    "type": "boolean"
                  },
                  {
                    "name": "massDeltaU",
                    "type": "number"
                  },
                  {
                    "name": "qValueMeV",
                    "type": "number"
                  },
                  {
                    "name": "classification",
                    "type": "'exothermic' | 'endothermic' | 'neutral'"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createNuclearReaction } from 'fastnuclearquantum';\n\nreturn { exported: typeof createNuclearReaction, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NuclearReactionEntity (entity) bất biến."
            },
            {
              "id": "fastnuclearquantum-balancenuclearreaction",
              "groupId": "fastnuclearquantum-nuc-reactions",
              "name": "balanceNuclearReaction",
              "title": "balanceNuclearReaction (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "balanceNuclearReaction"
              },
              "summary": "Biểu tượng function thuộc nhóm Phản ứng Hạt nhân & Phóng xạ, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { balanceNuclearReaction } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "ReactionBalanceResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ReactionBalanceResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { balanceNuclearReaction } from 'fastnuclearquantum';\n\nreturn { exported: typeof balanceNuclearReaction, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionBalanceResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-isreactionbalanced",
              "groupId": "fastnuclearquantum-nuc-reactions",
              "name": "isReactionBalanced",
              "title": "isReactionBalanced (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "check",
                "targetObject": "ReactionBalanced"
              },
              "summary": "Biểu tượng function thuộc nhóm Phản ứng Hạt nhân & Phóng xạ, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isReactionBalanced } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isReactionBalanced } from 'fastnuclearquantum';\n\nreturn { exported: typeof isReactionBalanced, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastnuclearquantum-computereactionenergy",
              "groupId": "fastnuclearquantum-nuc-reactions",
              "name": "computeReactionEnergy",
              "title": "computeReactionEnergy (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "ReactionEnergy"
              },
              "summary": "Biểu tượng function thuộc nhóm Phản ứng Hạt nhân & Phóng xạ, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeReactionEnergy } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "ReactionEnergyResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ReactionEnergyResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeReactionEnergy } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeReactionEnergy, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionEnergyResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-isexothermicreaction",
              "groupId": "fastnuclearquantum-nuc-reactions",
              "name": "isExothermicReaction",
              "title": "isExothermicReaction (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "check",
                "targetObject": "ExothermicReaction"
              },
              "summary": "Biểu tượng function thuộc nhóm Phản ứng Hạt nhân & Phóng xạ, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isExothermicReaction } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isExothermicReaction } from 'fastnuclearquantum';\n\nreturn { exported: typeof isExothermicReaction, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastnuclearquantum-computereactionkinematics",
              "groupId": "fastnuclearquantum-nuc-reactions",
              "name": "computeReactionKinematics",
              "title": "computeReactionKinematics (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "ReactionKinematics"
              },
              "summary": "Biểu tượng function thuộc nhóm Phản ứng Hạt nhân & Phóng xạ, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeReactionKinematics } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "ReactionKinematicsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ReactionKinematicsResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeReactionKinematics } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeReactionKinematics, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionKinematicsResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-computefissionfusionyield",
              "groupId": "fastnuclearquantum-nuc-reactions",
              "name": "computeFissionFusionYield",
              "title": "computeFissionFusionYield (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "FissionFusionYield"
              },
              "summary": "Biểu tượng function thuộc nhóm Phản ứng Hạt nhân & Phóng xạ, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeFissionFusionYield } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "FissionFusionYieldResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FissionFusionYieldResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeFissionFusionYield } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeFissionFusionYield, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FissionFusionYieldResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-createradioactivesample",
              "groupId": "fastnuclearquantum-nuc-reactions",
              "name": "createRadioactiveSample",
              "title": "createRadioactiveSample (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "RadioactiveSample"
              },
              "summary": "Biểu tượng function thuộc nhóm Phản ứng Hạt nhân & Phóng xạ, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createRadioactiveSample } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "RadioactiveSampleEntity"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "RadioactiveSampleEntity",
                "fields": [
                  {
                    "name": "isotope",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "massNumberA",
                    "type": "number"
                  },
                  {
                    "name": "halfLifeS",
                    "type": "number"
                  },
                  {
                    "name": "decayConstantPerS",
                    "type": "number"
                  },
                  {
                    "name": "meanLifetimeS",
                    "type": "number"
                  },
                  {
                    "name": "initialCountN0",
                    "type": "number"
                  },
                  {
                    "name": "initialMassG",
                    "type": "number"
                  },
                  {
                    "name": "molarMassGPerMol",
                    "type": "number"
                  },
                  {
                    "name": "initialActivityBq",
                    "type": "number"
                  },
                  {
                    "name": "initialActivityCi",
                    "type": "number"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRadioactiveSample } from 'fastnuclearquantum';\n\nreturn { exported: typeof createRadioactiveSample, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RadioactiveSampleEntity (entity) bất biến."
            },
            {
              "id": "fastnuclearquantum-computeradioactivedecay",
              "groupId": "fastnuclearquantum-nuc-reactions",
              "name": "computeRadioactiveDecay",
              "title": "Định luật phóng xạ & tỉ lệ đồng vị",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "RadioactiveDecay"
              },
              "summary": "Tính phần khối lượng còn lại của mẫu C-14 sau 2 chu kỳ bán rã.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeRadioactiveDecay(sample: RadioactiveSample, elapsedTimeS: number): RadioactiveDecayResult",
                "parameters": [],
                "returnType": "RadioactiveDecayResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RadioactiveDecayResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createRadioactiveSample, computeRadioactiveDecay, PHYSICS_CONSTANTS } from 'fastnuclearquantum';\n\nconst halfLifeS = 5730 * PHYSICS_CONSTANTS.year_s;\nconst sample = createRadioactiveSample('c14_sample', {\n  isotope: 'C-14',\n  atomicNumberZ: 6,\n  massNumberA: 14,\n  halfLifeS,\n  initialMassG: 10,\n});\nconst after2T = computeRadioactiveDecay(sample, 2 * halfLifeS);\nreturn { fractionRemaining: Number(after2T.fractionRemaining.toFixed(2)) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RadioactiveDecayResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-computedecaychain",
              "groupId": "fastnuclearquantum-nuc-reactions",
              "name": "computeDecayChain",
              "title": "computeDecayChain (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "DecayChain"
              },
              "summary": "Biểu tượng function thuộc nhóm Phản ứng Hạt nhân & Phóng xạ, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeDecayChain } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "DecayChainResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "DecayChainResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeDecayChain } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeDecayChain, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DecayChainResult (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-computeradiometricage",
              "groupId": "fastnuclearquantum-nuc-reactions",
              "name": "computeRadiometricAge",
              "title": "computeRadiometricAge (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "RadiometricAge"
              },
              "summary": "Biểu tượng function thuộc nhóm Phản ứng Hạt nhân & Phóng xạ, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { computeRadiometricAge } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "RadiometricAgeResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RadiometricAgeResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeRadiometricAge } from 'fastnuclearquantum';\n\nreturn { exported: typeof computeRadiometricAge, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RadiometricAgeResult (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastnuclearquantum-compute-units",
          "name": "Quy đổi Đơn vị & Thang đo",
          "description": "Chuyển đổi đơn vị đo lường vật lý, hóa học và thang nhiệt độ.",
          "items": [
            {
              "id": "fastnuclearquantum-convertactivity",
              "groupId": "fastnuclearquantum-compute-units",
              "name": "convertActivity",
              "title": "convertActivity (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "convert",
                "targetObject": "Activity"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convertActivity } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { convertActivity } from 'fastnuclearquantum';\n\nreturn { exported: typeof convertActivity, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-convertenergy",
              "groupId": "fastnuclearquantum-compute-units",
              "name": "convertEnergy",
              "title": "convertEnergy (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "convert",
                "targetObject": "Energy"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convertEnergy } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { convertEnergy } from 'fastnuclearquantum';\n\nreturn { exported: typeof convertEnergy, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-convertlength",
              "groupId": "fastnuclearquantum-compute-units",
              "name": "convertLength",
              "title": "convertLength (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "convert",
                "targetObject": "Length"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convertLength } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { convertLength } from 'fastnuclearquantum';\n\nreturn { exported: typeof convertLength, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-convertmass",
              "groupId": "fastnuclearquantum-compute-units",
              "name": "convertMass",
              "title": "convertMass (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "convert",
                "targetObject": "Mass"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convertMass } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { convertMass } from 'fastnuclearquantum';\n\nreturn { exported: typeof convertMass, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-converttime",
              "groupId": "fastnuclearquantum-compute-units",
              "name": "convertTime",
              "title": "convertTime (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "convert",
                "targetObject": "Time"
              },
              "summary": "Biểu tượng function thuộc nhóm Quy đổi Đơn vị & Thang đo, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { convertTime } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { convertTime } from 'fastnuclearquantum';\n\nreturn { exported: typeof convertTime, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: number (metrics) bất biến."
            }
          ]
        }
      ]
    },
    {
      "id": "fastnuclearquantum-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "fastnuclearquantum-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": [
            {
              "id": "fastnuclearquantum-axeslayer",
              "groupId": "fastnuclearquantum-graphics-scenes",
              "name": "axesLayer",
              "title": "axesLayer (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { axesLayer } from 'fastnuclearquantum/ir';",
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
                    "name": "step",
                    "type": "number | undefined",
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
              "exampleCode": "import { axesLayer } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof axesLayer, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-legendlayer",
              "groupId": "fastnuclearquantum-graphics-scenes",
              "name": "legendLayer",
              "title": "legendLayer (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { legendLayer } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import { legendLayer } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof legendLayer, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-createscenebuilder",
              "groupId": "fastnuclearquantum-graphics-scenes",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createSceneBuilder } from 'fastnuclearquantum/ir';",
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
                    "type": "'circle'"
                  },
                  {
                    "name": "kind",
                    "type": "'rect'"
                  },
                  {
                    "name": "kind",
                    "type": "'polygon'"
                  },
                  {
                    "name": "kind",
                    "type": "'arrow'"
                  },
                  {
                    "name": "kind",
                    "type": "'arc'"
                  },
                  {
                    "name": "kind",
                    "type": "'text'"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createSceneBuilder } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof createSceneBuilder, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-buildbohrenergyscene",
              "groupId": "fastnuclearquantum-graphics-scenes",
              "name": "buildBohrEnergyScene",
              "title": "Dựng SceneIR mức năng lượng Bohr & render SVG",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "BohrEnergyScene"
              },
              "summary": "Tạo SceneIR các mức năng lượng nguyên tử Hydro theo mẫu Bohr và xuất SVG.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildBohrEnergyScene(input?: BuildBohrEnergySceneInput): SceneIR",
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
              "exampleCode": "import { buildBohrEnergyScene } from 'fastnuclearquantum/ir';\nimport { renderSvg } from 'fastnuclearquantum/svg';\n\nconst scene = buildBohrEnergyScene({ atomicNumberZ: 1, maxLevelN: 5, theme: 'sgk-vietnam' });\nreturn { svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildBohrEnergyScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastnuclearquantum-buildphotoelectricscene",
              "groupId": "fastnuclearquantum-graphics-scenes",
              "name": "buildPhotoelectricScene",
              "title": "Dựng SceneIR hiệu ứng quang điện & render SVG",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "PhotoelectricScene"
              },
              "summary": "Tạo SceneIR đồ thị động năng cực đại theo tần số ánh sáng kích thích và xuất SVG.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildPhotoelectricScene(input: BuildPhotoelectricSceneInput): SceneIR",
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
              "exampleCode": "import { createPhotocell, createPhoton } from 'fastnuclearquantum';\nimport { buildPhotoelectricScene } from 'fastnuclearquantum/ir';\nimport { renderSvg } from 'fastnuclearquantum/svg';\n\nconst cell = createPhotocell('cell_K', { material: 'K', workFunctionEv: 2.29 });\nconst ph = createPhoton('ph_400', { wavelengthNm: 400 });\nconst scene = buildPhotoelectricScene({ photocell: cell, photon: ph, mode: 'kinetic-frequency' });\nreturn { svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildPhotoelectricScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastnuclearquantum-buildradioactivedecayscene",
              "groupId": "fastnuclearquantum-graphics-scenes",
              "name": "buildRadioactiveDecayScene",
              "title": "buildRadioactiveDecayScene (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "RadioactiveDecayScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildRadioactiveDecayScene } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import { buildRadioactiveDecayScene } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof buildRadioactiveDecayScene, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-buildnuclearreactionscene",
              "groupId": "fastnuclearquantum-graphics-scenes",
              "name": "buildNuclearReactionScene",
              "title": "buildNuclearReactionScene (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "NuclearReactionScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildNuclearReactionScene } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import { buildNuclearReactionScene } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof buildNuclearReactionScene, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-buildbindingenergycurvescene",
              "groupId": "fastnuclearquantum-graphics-scenes",
              "name": "buildBindingEnergyCurveScene",
              "title": "buildBindingEnergyCurveScene (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "BindingEnergyCurveScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildBindingEnergyCurveScene } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import { buildBindingEnergyCurveScene } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof buildBindingEnergyCurveScene, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-buildscene",
              "groupId": "fastnuclearquantum-graphics-scenes",
              "name": "buildScene",
              "title": "buildScene (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Biểu tượng function thuộc nhóm Dựng hình theo Đối tượng (Scenes & Layers), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { buildScene } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import { buildScene } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof buildScene, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            }
          ]
        },
        {
          "id": "fastnuclearquantum-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": [
            {
              "id": "fastnuclearquantum-rendercanvas",
              "groupId": "fastnuclearquantum-graphics-drivers",
              "name": "renderCanvas",
              "title": "renderCanvas (fastnuclearquantum/canvas)",
              "kind": "function",
              "subpath": "fastnuclearquantum/canvas",
              "exportSubpaths": [
                "fastnuclearquantum/canvas"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastnuclearquantum/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/canvas) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/canvas",
                  "purpose": "Subpath export fastnuclearquantum/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderCanvas } from 'fastnuclearquantum/canvas';",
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
              "exampleCode": "import { renderCanvas } from 'fastnuclearquantum/canvas';\n\nreturn { exported: typeof renderCanvas, from: 'fastnuclearquantum/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (canvas) bất biến."
            },
            {
              "id": "fastnuclearquantum-canvasdriver",
              "groupId": "fastnuclearquantum-graphics-drivers",
              "name": "CanvasDriver",
              "title": "CanvasDriver (fastnuclearquantum/canvas)",
              "kind": "class",
              "subpath": "fastnuclearquantum/canvas",
              "exportSubpaths": [
                "fastnuclearquantum/canvas"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastnuclearquantum/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/canvas) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/canvas",
                  "purpose": "Subpath export fastnuclearquantum/canvas"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasDriver } from 'fastnuclearquantum/canvas';",
                "parameters": []
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { CanvasDriver } from 'fastnuclearquantum/canvas';\n\nreturn { exported: typeof CanvasDriver, from: 'fastnuclearquantum/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (canvas) bất biến."
            },
            {
              "id": "fastnuclearquantum-fitviewport",
              "groupId": "fastnuclearquantum-graphics-drivers",
              "name": "fitViewport",
              "title": "fitViewport (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { fitViewport } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import { fitViewport } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof fitViewport, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-toviewportpoint",
              "groupId": "fastnuclearquantum-graphics-drivers",
              "name": "toViewportPoint",
              "title": "toViewportPoint (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toViewportPoint } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import { toViewportPoint } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof toViewportPoint, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-niceticks",
              "groupId": "fastnuclearquantum-graphics-drivers",
              "name": "niceTicks",
              "title": "niceTicks (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { niceTicks } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import { niceTicks } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof niceTicks, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-getscenelatexlabels",
              "groupId": "fastnuclearquantum-graphics-drivers",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getSceneLatexLabels } from 'fastnuclearquantum/ir';",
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
                    "name": "at",
                    "type": "Point2D"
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
                    "name": "color",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "align",
                    "type": "'start' | 'middle' | 'end' | undefined",
                    "optional": true
                  },
                  {
                    "name": "fontSize",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { getSceneLatexLabels } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof getSceneLatexLabels, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-hittestscene",
              "groupId": "fastnuclearquantum-graphics-drivers",
              "name": "hitTestScene",
              "title": "hitTestScene (fastnuclearquantum/ir)",
              "kind": "function",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { hitTestScene } from 'fastnuclearquantum/ir';",
                "parameters": [],
                "returnType": "readonly HitTestResult[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly HitTestResult[]",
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
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { hitTestScene } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof hitTestScene, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-rendersvg",
              "groupId": "fastnuclearquantum-graphics-drivers",
              "name": "renderSvg",
              "title": "renderSvg (fastnuclearquantum/svg)",
              "kind": "function",
              "subpath": "fastnuclearquantum/svg",
              "exportSubpaths": [
                "fastnuclearquantum/svg"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Biểu tượng function thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastnuclearquantum/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/svg) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/svg",
                  "purpose": "Subpath export fastnuclearquantum/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { renderSvg } from 'fastnuclearquantum/svg';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { renderSvg } from 'fastnuclearquantum/svg';\n\nreturn { exported: typeof renderSvg, from: 'fastnuclearquantum/svg' };",
              "exampleCaption": "Đầu vào: tham số mẫu của renderSvg → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            },
            {
              "id": "fastnuclearquantum-svgdriver",
              "groupId": "fastnuclearquantum-graphics-drivers",
              "name": "SvgDriver",
              "title": "SvgDriver (fastnuclearquantum/svg)",
              "kind": "class",
              "subpath": "fastnuclearquantum/svg",
              "exportSubpaths": [
                "fastnuclearquantum/svg"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Biểu tượng class thuộc nhóm Engine Render (SVG, Canvas & Viewport), export từ \"fastnuclearquantum/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/svg) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/svg",
                  "purpose": "Subpath export fastnuclearquantum/svg"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgDriver } from 'fastnuclearquantum/svg';",
                "parameters": []
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { SvgDriver } from 'fastnuclearquantum/svg';\n\nreturn { exported: typeof SvgDriver, from: 'fastnuclearquantum/svg' };",
              "exampleCaption": "Đầu vào: tham số mẫu của SvgDriver → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
            }
          ]
        },
        {
          "id": "fastnuclearquantum-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": [
            {
              "id": "fastnuclearquantum-encodejson",
              "groupId": "fastnuclearquantum-graphics-tables-io",
              "name": "encodeJson",
              "title": "encodeJson (fastnuclearquantum/serialization)",
              "kind": "function",
              "subpath": "fastnuclearquantum/serialization",
              "exportSubpaths": [
                "fastnuclearquantum/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastnuclearquantum/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { encodeJson } from 'fastnuclearquantum/serialization';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { encodeJson } from 'fastnuclearquantum/serialization';\n\nreturn { exported: typeof encodeJson, from: 'fastnuclearquantum/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-decodejson",
              "groupId": "fastnuclearquantum-graphics-tables-io",
              "name": "decodeJson",
              "title": "decodeJson (fastnuclearquantum/serialization)",
              "kind": "function",
              "subpath": "fastnuclearquantum/serialization",
              "exportSubpaths": [
                "fastnuclearquantum/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastnuclearquantum/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decodeJson } from 'fastnuclearquantum/serialization';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { decodeJson } from 'fastnuclearquantum/serialization';\n\nreturn { exported: typeof decodeJson, from: 'fastnuclearquantum/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: T (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-createtable",
              "groupId": "fastnuclearquantum-graphics-tables-io",
              "name": "createTable",
              "title": "createTable (fastnuclearquantum/serialization)",
              "kind": "function",
              "subpath": "fastnuclearquantum/serialization",
              "exportSubpaths": [
                "fastnuclearquantum/serialization"
              ],
              "entryPointRole": "core",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "Table"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastnuclearquantum/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createTable } from 'fastnuclearquantum/serialization';",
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
                    "name": "caption",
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
              "exampleCode": "import { createTable } from 'fastnuclearquantum/serialization';\n\nreturn { exported: typeof createTable, from: 'fastnuclearquantum/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastnuclearquantum-tocsv",
              "groupId": "fastnuclearquantum-graphics-tables-io",
              "name": "toCsv",
              "title": "toCsv (fastnuclearquantum/serialization)",
              "kind": "function",
              "subpath": "fastnuclearquantum/serialization",
              "exportSubpaths": [
                "fastnuclearquantum/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastnuclearquantum/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toCsv } from 'fastnuclearquantum/serialization';",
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
              "exampleCode": "import { toCsv } from 'fastnuclearquantum/serialization';\n\nreturn { exported: typeof toCsv, from: 'fastnuclearquantum/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastnuclearquantum-spectraltable",
              "groupId": "fastnuclearquantum-graphics-tables-io",
              "name": "spectralTable",
              "title": "spectralTable (fastnuclearquantum/serialization)",
              "kind": "function",
              "subpath": "fastnuclearquantum/serialization",
              "exportSubpaths": [
                "fastnuclearquantum/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "spectralTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastnuclearquantum/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { spectralTable } from 'fastnuclearquantum/serialization';",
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
                    "name": "caption",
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
              "exampleCode": "import { spectralTable } from 'fastnuclearquantum/serialization';\n\nreturn { exported: typeof spectralTable, from: 'fastnuclearquantum/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastnuclearquantum-decayscheduletable",
              "groupId": "fastnuclearquantum-graphics-tables-io",
              "name": "decayScheduleTable",
              "title": "decayScheduleTable (fastnuclearquantum/serialization)",
              "kind": "function",
              "subpath": "fastnuclearquantum/serialization",
              "exportSubpaths": [
                "fastnuclearquantum/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "decayScheduleTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastnuclearquantum/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { decayScheduleTable } from 'fastnuclearquantum/serialization';",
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
                    "name": "caption",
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
              "exampleCode": "import { decayScheduleTable } from 'fastnuclearquantum/serialization';\n\nreturn { exported: typeof decayScheduleTable, from: 'fastnuclearquantum/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastnuclearquantum-nuclidecomparisontable",
              "groupId": "fastnuclearquantum-graphics-tables-io",
              "name": "nuclideComparisonTable",
              "title": "nuclideComparisonTable (fastnuclearquantum/serialization)",
              "kind": "function",
              "subpath": "fastnuclearquantum/serialization",
              "exportSubpaths": [
                "fastnuclearquantum/serialization"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "nuclideComparisonTable"
              },
              "summary": "Biểu tượng function thuộc nhóm Bảng biểu, Đề thi & Tuần tự hóa, export từ \"fastnuclearquantum/serialization\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { nuclideComparisonTable } from 'fastnuclearquantum/serialization';",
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
                    "name": "caption",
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
              "exampleCode": "import { nuclideComparisonTable } from 'fastnuclearquantum/serialization';\n\nreturn { exported: typeof nuclideComparisonTable, from: 'fastnuclearquantum/serialization' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            }
          ]
        }
      ]
    },
    {
      "id": "fastnuclearquantum-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "fastnuclearquantum-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": [
            {
              "id": "fastnuclearquantum-version",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "VERSION",
              "title": "VERSION (fastnuclearquantum)",
              "kind": "const",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "VERSION"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION } from 'fastnuclearquantum';\n\nreturn { version: VERSION };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-version-date",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE (fastnuclearquantum)",
              "kind": "const",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "VERSION_DATE"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { VERSION_DATE } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION_DATE } from 'fastnuclearquantum';\n\nreturn { versionDate: VERSION_DATE };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-requireversion",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "requireVersion",
              "title": "requireVersion (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "requireVersion"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { requireVersion } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, requireVersion } from 'fastnuclearquantum';\n\nrequireVersion('1.0.0');\nreturn { required: '>=1.0.0', current: VERSION, ok: true };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastnuclearquantum-configureglobal",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "configureGlobal",
              "title": "configureGlobal (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "configureGlobal"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { configureGlobal } from 'fastnuclearquantum';",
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
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastnuclearquantum';\n\nconfigureGlobal({ precision: 6 });\nreturn getGlobalSetup();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ResolvedGlobalSetup (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-getglobalsetup",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "GlobalSetup"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getGlobalSetup } from 'fastnuclearquantum';",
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
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastnuclearquantum';\n\nconfigureGlobal({ precision: 6 });\nreturn getGlobalSetup();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ResolvedGlobalSetup (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-createcontext",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "createContext",
              "title": "createContext (fastnuclearquantum)",
              "kind": "function",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Biểu tượng function thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { createContext } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "FastNuclearQuantumContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastNuclearQuantumContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'context'"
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
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext } from 'fastnuclearquantum';\n\nconst ctx = createContext();\nreturn { created: true, methods: Object.getOwnPropertyNames(Object.getPrototypeOf(ctx)).filter((m) => m !== 'constructor').length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastNuclearQuantumContext (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-defaultcontext",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "defaultContext",
              "title": "defaultContext (fastnuclearquantum)",
              "kind": "const",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "defaultContext"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defaultContext } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { defaultContext } from 'fastnuclearquantum';\n\nreturn { hasDefaultContext: Boolean(defaultContext), keys: Object.keys(defaultContext ?? {}).slice(0, 6) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-physics-constants",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "PHYSICS_CONSTANTS",
              "title": "PHYSICS_CONSTANTS (fastnuclearquantum)",
              "kind": "const",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "PHYSICS_CONSTANTS"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PHYSICS_CONSTANTS } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { PHYSICS_CONSTANTS } from 'fastnuclearquantum';\n\nreturn { exported: typeof PHYSICS_CONSTANTS, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-nuclide-presets",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "NUCLIDE_PRESETS",
              "title": "NUCLIDE_PRESETS (fastnuclearquantum)",
              "kind": "const",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "NUCLIDE_PRESETS"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NUCLIDE_PRESETS } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { NUCLIDE_PRESETS } from 'fastnuclearquantum';\n\nreturn { exported: typeof NUCLIDE_PRESETS, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-metal-work-functions",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "METAL_WORK_FUNCTIONS",
              "title": "METAL_WORK_FUNCTIONS (fastnuclearquantum)",
              "kind": "const",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "METAL_WORK_FUNCTIONS"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { METAL_WORK_FUNCTIONS } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { METAL_WORK_FUNCTIONS } from 'fastnuclearquantum';\n\nreturn { exported: typeof METAL_WORK_FUNCTIONS, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-element-symbols",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "ELEMENT_SYMBOLS",
              "title": "ELEMENT_SYMBOLS (fastnuclearquantum)",
              "kind": "const",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "ELEMENT_SYMBOLS"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ELEMENT_SYMBOLS } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { ELEMENT_SYMBOLS } from 'fastnuclearquantum';\n\nreturn { exported: typeof ELEMENT_SYMBOLS, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
            },
            {
              "id": "fastnuclearquantum-bohr-orbit-names",
              "groupId": "fastnuclearquantum-sdk-config",
              "name": "BOHR_ORBIT_NAMES",
              "title": "BOHR_ORBIT_NAMES (fastnuclearquantum)",
              "kind": "const",
              "subpath": "fastnuclearquantum",
              "exportSubpaths": [
                "fastnuclearquantum"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "BOHR_ORBIT_NAMES"
              },
              "summary": "Biểu tượng const thuộc nhóm Ngữ cảnh, Hằng số & Cấu hình, export từ \"fastnuclearquantum\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BOHR_ORBIT_NAMES } from 'fastnuclearquantum';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { BOHR_ORBIT_NAMES } from 'fastnuclearquantum';\n\nreturn { exported: typeof BOHR_ORBIT_NAMES, from: 'fastnuclearquantum' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
            }
          ]
        },
        {
          "id": "fastnuclearquantum-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": [
            {
              "id": "fastnuclearquantum-relativeluminance",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "relativeLuminance",
              "title": "relativeLuminance (fastnuclearquantum/themes)",
              "kind": "function",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "relativeLuminance"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { relativeLuminance } from 'fastnuclearquantum/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { relativeLuminance } from 'fastnuclearquantum/themes';\n\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  slate900: relativeLuminance('#0F172A'),\n  blue600: relativeLuminance('#2563EB'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-contrastratio",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "contrastRatio",
              "title": "contrastRatio (fastnuclearquantum/themes)",
              "kind": "function",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "contrastRatio"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { contrastRatio } from 'fastnuclearquantum/themes';",
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { contrastRatio } from 'fastnuclearquantum/themes';\n\nreturn {\n  blackOnWhite: contrastRatio('#000000', '#FFFFFF'),\n  blueOnWhite: contrastRatio('#2563EB', '#FFFFFF'),\n  amberOnDark: contrastRatio('#F59E0B', '#0F172A'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-iswcagaa",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "isWcagAA",
              "title": "isWcagAA (fastnuclearquantum/themes)",
              "kind": "function",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "WcagAA"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isWcagAA } from 'fastnuclearquantum/themes';",
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isWcagAA } from 'fastnuclearquantum/themes';\n\nreturn { exported: typeof isWcagAA, from: 'fastnuclearquantum/themes' };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
            },
            {
              "id": "fastnuclearquantum-definetheme",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "defineTheme",
              "title": "defineTheme (fastnuclearquantum/themes)",
              "kind": "function",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "defineTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { defineTheme } from 'fastnuclearquantum/themes';",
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
              "exampleCode": "import { defineTheme, getTheme, THEME_IDS } from 'fastnuclearquantum/themes';\n\nconst base = getTheme(THEME_IDS[0]);\nconst custom = typeof defineTheme === 'function' && defineTheme.length >= 2\n  ? defineTheme('atlas-custom', base)\n  : defineTheme({ ...base, id: 'atlas-custom', name: 'Atlas Custom' });\nreturn custom ?? base;",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-isthemeid",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "isThemeId",
              "title": "isThemeId (fastnuclearquantum/themes)",
              "kind": "function",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "ThemeId"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isThemeId } from 'fastnuclearquantum/themes';",
                "parameters": [],
                "returnType": "value is ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "value is ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { isThemeId } from 'fastnuclearquantum/themes';\n\nreturn { exported: typeof isThemeId, from: 'fastnuclearquantum/themes' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-gettheme",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "getTheme",
              "title": "getTheme (fastnuclearquantum/themes)",
              "kind": "function",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "Theme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { getTheme } from 'fastnuclearquantum/themes';",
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
              "exampleCode": "import { getTheme, THEME_IDS } from 'fastnuclearquantum/themes';\n\nreturn getTheme(THEME_IDS[0]);",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-resolvetheme",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "resolveTheme",
              "title": "resolveTheme (fastnuclearquantum/themes)",
              "kind": "function",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "resolveTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveTheme } from 'fastnuclearquantum/themes';",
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
              "exampleCode": "import { resolveTheme, THEME_IDS } from 'fastnuclearquantum/themes';\n\nreturn resolveTheme(THEME_IDS[0]);",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-withtheme",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "withTheme",
              "title": "withTheme (fastnuclearquantum/themes)",
              "kind": "function",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "withTheme"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { withTheme } from 'fastnuclearquantum/themes';",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { withTheme, THEME_IDS } from 'fastnuclearquantum/themes';\n\nreturn withTheme(THEME_IDS[0], (scope) => ({ activeTheme: THEME_IDS[0], scope }));",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-resolvecontrastsafecolor",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastnuclearquantum/themes)",
              "kind": "function",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "resolveContrastSafeColor"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { resolveContrastSafeColor } from 'fastnuclearquantum/themes';",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastnuclearquantum/themes';\n\nconst safe = resolveContrastSafeColor('#94A3B8', '#0F172A', '#FFFFFF', 4.5);\nreturn { safeColor: safe, contrastWithWhite: contrastRatio(safe, '#FFFFFF') };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-tothemecssvars",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastnuclearquantum/themes)",
              "kind": "function",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "toThemeCssVars"
              },
              "summary": "Biểu tượng function thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { toThemeCssVars } from 'fastnuclearquantum/themes';",
                "parameters": [],
                "returnType": "Readonly<Record<string, string>>"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "Readonly<Record<string, string>>",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { toThemeCssVars, getTheme, THEME_IDS } from 'fastnuclearquantum/themes';\n\nreturn toThemeCssVars(getTheme(THEME_IDS[0]));",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-theme-ids",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "THEME_IDS",
              "title": "THEME_IDS (fastnuclearquantum/themes)",
              "kind": "const",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "_IDS"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEME_IDS } from 'fastnuclearquantum/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEME_IDS } from 'fastnuclearquantum/themes';\n\nreturn { count: THEME_IDS.length, ids: THEME_IDS };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-themes",
              "groupId": "fastnuclearquantum-sdk-themes",
              "name": "THEMES",
              "title": "THEMES (fastnuclearquantum/themes)",
              "kind": "const",
              "subpath": "fastnuclearquantum/themes",
              "exportSubpaths": [
                "fastnuclearquantum/themes"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "readonly constant"
              },
              "summary": "Biểu tượng const thuộc nhóm Theme & Màu sắc WCAG, export từ \"fastnuclearquantum/themes\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { THEMES } from 'fastnuclearquantum/themes';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEMES, THEME_IDS } from 'fastnuclearquantum/themes';\n\nconst first = THEMES[THEME_IDS[0]];\nreturn { totalThemes: THEME_IDS.length, firstTheme: THEME_IDS[0], ...first };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            }
          ]
        },
        {
          "id": "fastnuclearquantum-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": [
            {
              "id": "fastnuclearquantum-isfastnuclearquantumerror",
              "groupId": "fastnuclearquantum-sdk-errors",
              "name": "isFastNuclearQuantumError",
              "title": "isFastNuclearQuantumError (fastnuclearquantum/errors)",
              "kind": "function",
              "subpath": "fastnuclearquantum/errors",
              "exportSubpaths": [
                "fastnuclearquantum/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "error",
                "targetObject": "value is FastNuclearQuantumError"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastnuclearquantum/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/errors) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/errors",
                  "purpose": "Subpath export fastnuclearquantum/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastNuclearQuantumError } from 'fastnuclearquantum/errors';",
                "parameters": [],
                "returnType": "value is FastNuclearQuantumError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is FastNuclearQuantumError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastNuclearQuantumError } from 'fastnuclearquantum/errors';\n\nreturn { api: 'isFastNuclearQuantumError', checkPlainError: isFastNuclearQuantumError(new Error('demo')) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastnuclearquantum-isfastnuclearquantumerrorcode",
              "groupId": "fastnuclearquantum-sdk-errors",
              "name": "isFastNuclearQuantumErrorCode",
              "title": "isFastNuclearQuantumErrorCode (fastnuclearquantum/errors)",
              "kind": "function",
              "subpath": "fastnuclearquantum/errors",
              "exportSubpaths": [
                "fastnuclearquantum/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "error",
                "targetObject": "value is ErrorCode"
              },
              "summary": "Biểu tượng function thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastnuclearquantum/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/errors) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/errors",
                  "purpose": "Subpath export fastnuclearquantum/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { isFastNuclearQuantumErrorCode } from 'fastnuclearquantum/errors';",
                "parameters": [],
                "returnType": "value is ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastNuclearQuantumErrorCode } from 'fastnuclearquantum/errors';\n\nreturn { api: 'isFastNuclearQuantumErrorCode', checkPlainError: isFastNuclearQuantumErrorCode(new Error('demo')) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastnuclearquantum-fastnuclearquantum-error-codes",
              "groupId": "fastnuclearquantum-sdk-errors",
              "name": "FASTNUCLEARQUANTUM_ERROR_CODES",
              "title": "FASTNUCLEARQUANTUM_ERROR_CODES (fastnuclearquantum/errors)",
              "kind": "const",
              "subpath": "fastnuclearquantum/errors",
              "exportSubpaths": [
                "fastnuclearquantum/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "error",
                "targetObject": "FASTNUCLEARQUANTUM_ERROR_CODES"
              },
              "summary": "Biểu tượng const thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastnuclearquantum/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/errors) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/errors",
                  "purpose": "Subpath export fastnuclearquantum/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FASTNUCLEARQUANTUM_ERROR_CODES } from 'fastnuclearquantum/errors';",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTNUCLEARQUANTUM_ERROR_CODES } from 'fastnuclearquantum/errors';\n\nconst keys = typeof FASTNUCLEARQUANTUM_ERROR_CODES === 'object' && FASTNUCLEARQUANTUM_ERROR_CODES ? Object.keys(FASTNUCLEARQUANTUM_ERROR_CODES) : [];\nreturn { totalCodes: keys.length, sample: keys.slice(0, 8) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastnuclearquantum-fastnuclearquantumerror",
              "groupId": "fastnuclearquantum-sdk-errors",
              "name": "FastNuclearQuantumError",
              "title": "FastNuclearQuantumError (fastnuclearquantum/errors)",
              "kind": "class",
              "subpath": "fastnuclearquantum/errors",
              "exportSubpaths": [
                "fastnuclearquantum/errors"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "error",
                "targetObject": "FastNuclearQuantumError"
              },
              "summary": "Biểu tượng class thuộc nhóm Lỗi, Kiểm định & Chẩn đoán, export từ \"fastnuclearquantum/errors\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/errors) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/errors",
                  "purpose": "Subpath export fastnuclearquantum/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastNuclearQuantumError } from 'fastnuclearquantum/errors';",
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FastNuclearQuantumError } from 'fastnuclearquantum/errors';\n\nreturn { errorClass: 'FastNuclearQuantumError', isErrorSubclass: FastNuclearQuantumError.prototype instanceof Error };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            }
          ]
        },
        {
          "id": "fastnuclearquantum-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": [
            {
              "id": "fastnuclearquantum-canvasrenderoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastnuclearquantum/canvas)",
              "kind": "type",
              "subpath": "fastnuclearquantum/canvas",
              "exportSubpaths": [
                "fastnuclearquantum/canvas",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "CanvasRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/canvas) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/canvas",
                  "purpose": "Subpath export fastnuclearquantum/canvas"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderOptions } from 'fastnuclearquantum/canvas';",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastnuclearquantum/canvas';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastnuclearquantum/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-canvasrendersummary",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastnuclearquantum/canvas)",
              "kind": "type",
              "subpath": "fastnuclearquantum/canvas",
              "exportSubpaths": [
                "fastnuclearquantum/canvas",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "CanvasRenderSummary"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/canvas) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/canvas",
                  "purpose": "Subpath export fastnuclearquantum/canvas"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasRenderSummary } from 'fastnuclearquantum/canvas';",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastnuclearquantum/canvas';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastnuclearquantum/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-canvaslike",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "CanvasLike",
              "title": "CanvasLike (fastnuclearquantum/canvas)",
              "kind": "type",
              "subpath": "fastnuclearquantum/canvas",
              "exportSubpaths": [
                "fastnuclearquantum/canvas",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "CanvasLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/canvas) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/canvas",
                  "purpose": "Subpath export fastnuclearquantum/canvas"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CanvasLike } from 'fastnuclearquantum/canvas';",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasLike } from 'fastnuclearquantum/canvas';\n\nreturn { exported: typeof CanvasLike, from: 'fastnuclearquantum/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasLike (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-canvas2dcontextlike",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastnuclearquantum/canvas)",
              "kind": "type",
              "subpath": "fastnuclearquantum/canvas",
              "exportSubpaths": [
                "fastnuclearquantum/canvas",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "Canvas2DContextLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/canvas) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/canvas",
                  "purpose": "Subpath export fastnuclearquantum/canvas"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Canvas2DContextLike } from 'fastnuclearquantum/canvas';",
                "parameters": [],
                "returnType": "Canvas2DContextLike"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Canvas2DContextLike",
                "fields": [
                  {
                    "name": "strokeStyle",
                    "type": "string"
                  },
                  {
                    "name": "fillStyle",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastnuclearquantum/canvas';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastnuclearquantum/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Canvas2DContextLike (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-renderoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "RenderOptions",
              "title": "RenderOptions (fastnuclearquantum/canvas)",
              "kind": "type",
              "subpath": "fastnuclearquantum/canvas",
              "exportSubpaths": [
                "fastnuclearquantum/canvas",
                "fastnuclearquantum/svg",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "RenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/canvas) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/canvas",
                  "purpose": "Subpath export fastnuclearquantum/canvas"
                },
                {
                  "name": "fastnuclearquantum/svg",
                  "purpose": "Subpath export fastnuclearquantum/svg"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RenderOptions } from 'fastnuclearquantum/canvas';",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderOptions } from 'fastnuclearquantum/canvas';\n\nreturn { exported: typeof RenderOptions, from: 'fastnuclearquantum/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-packageid",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PackageId",
              "title": "PackageId (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PackageId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PackageId } from 'fastnuclearquantum/ir';",
                "parameters": [],
                "returnType": "PackageId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PackageId } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof PackageId, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PackageId (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-sceneir",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SceneIR",
              "title": "SceneIR (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SceneIR"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneIR } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import { SceneIR } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof SceneIR, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-sceneviewport",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SceneViewport",
              "title": "SceneViewport (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SceneViewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneViewport } from 'fastnuclearquantum/ir';",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneViewport } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof SceneViewport, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneViewport (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-scenelayer",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SceneLayer",
              "title": "SceneLayer (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SceneLayer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneLayer } from 'fastnuclearquantum/ir';",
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
                    "name": "step",
                    "type": "number | undefined",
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
              "exampleCode": "import { SceneLayer } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof SceneLayer, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-scenelayerbase",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SceneLayerBase",
              "title": "SceneLayerBase (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SceneLayerBase"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneLayerBase } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import { SceneLayerBase } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof SceneLayerBase, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-scenemetadatavalue",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SceneMetadataValue",
              "title": "SceneMetadataValue (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SceneMetadataValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneMetadataValue } from 'fastnuclearquantum/ir';",
                "parameters": [],
                "returnType": "SceneMetadataValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneMetadataValue } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof SceneMetadataValue, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneMetadataValue (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-axeslayeroptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "AxesLayerOptions",
              "title": "AxesLayerOptions (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "AxesLayerOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AxesLayerOptions } from 'fastnuclearquantum/ir';",
                "parameters": [],
                "returnType": "AxesLayerOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AxesLayerOptions",
                "fields": [
                  {
                    "name": "grid",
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
                    "name": "xTickCount",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "yTickCount",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "xFormatter",
                    "type": "((v: number) => string) | undefined",
                    "optional": true
                  },
                  {
                    "name": "yFormatter",
                    "type": "((v: number) => string) | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AxesLayerOptions } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof AxesLayerOptions, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AxesLayerOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-legenditem",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "LegendItem",
              "title": "LegendItem (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "LegendItem"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LegendItem } from 'fastnuclearquantum/ir';",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LegendItem } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof LegendItem, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LegendItem (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-scenebuilder",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SceneBuilder",
              "title": "SceneBuilder (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneBuilder } from 'fastnuclearquantum/ir';",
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
                    "type": "'circle'"
                  },
                  {
                    "name": "kind",
                    "type": "'rect'"
                  },
                  {
                    "name": "kind",
                    "type": "'polygon'"
                  },
                  {
                    "name": "kind",
                    "type": "'arrow'"
                  },
                  {
                    "name": "kind",
                    "type": "'arc'"
                  },
                  {
                    "name": "kind",
                    "type": "'text'"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilder } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof SceneBuilder, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-bohrsceneoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "BohrSceneOptions",
              "title": "BohrSceneOptions (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "BohrSceneOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BohrSceneOptions } from 'fastnuclearquantum/ir';",
                "parameters": [],
                "returnType": "BohrSceneOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BohrSceneOptions",
                "fields": [
                  {
                    "name": "atomicNumberZ",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "maxLevelN",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "transitions",
                    "type": "readonly (readonly [number, number])[] | undefined",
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
                    "name": "theme",
                    "type": "ThemeId | ThemeSpec | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BohrSceneOptions } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof BohrSceneOptions, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BohrSceneOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-photoelectricsceneoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PhotoelectricSceneOptions",
              "title": "PhotoelectricSceneOptions (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PhotoelectricSceneOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhotoelectricSceneOptions } from 'fastnuclearquantum/ir';",
                "parameters": [],
                "returnType": "PhotoelectricSceneOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhotoelectricSceneOptions",
                "fields": [
                  {
                    "name": "photocell",
                    "type": "PhotocellEntity"
                  },
                  {
                    "name": "photon",
                    "type": "PhotonEntity | undefined",
                    "optional": true
                  },
                  {
                    "name": "mode",
                    "type": "'kinetic-frequency' | 'iv-curve' | 'apparatus' | undefined",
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
                    "name": "theme",
                    "type": "ThemeId | ThemeSpec | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhotoelectricSceneOptions } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof PhotoelectricSceneOptions, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhotoelectricSceneOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-radioactivedecaysceneoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "RadioactiveDecaySceneOptions",
              "title": "RadioactiveDecaySceneOptions (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "RadioactiveDecaySceneOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RadioactiveDecaySceneOptions } from 'fastnuclearquantum/ir';",
                "parameters": [],
                "returnType": "RadioactiveDecaySceneOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RadioactiveDecaySceneOptions",
                "fields": [
                  {
                    "name": "sample",
                    "type": "RadioactiveSampleEntity"
                  },
                  {
                    "name": "maxHalfLives",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "showDaughterCurve",
                    "type": "boolean | undefined",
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
                    "name": "theme",
                    "type": "ThemeId | ThemeSpec | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RadioactiveDecaySceneOptions } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof RadioactiveDecaySceneOptions, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RadioactiveDecaySceneOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-nuclearreactionsceneoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "NuclearReactionSceneOptions",
              "title": "NuclearReactionSceneOptions (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "NuclearReactionSceneOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NuclearReactionSceneOptions } from 'fastnuclearquantum/ir';",
                "parameters": [],
                "returnType": "NuclearReactionSceneOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NuclearReactionSceneOptions",
                "fields": [
                  {
                    "name": "reaction",
                    "type": "NuclearReactionEntity"
                  },
                  {
                    "name": "kineticProjectileMeV",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angleCDeg",
                    "type": "number | undefined",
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
                    "name": "theme",
                    "type": "ThemeId | ThemeSpec | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NuclearReactionSceneOptions } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof NuclearReactionSceneOptions, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NuclearReactionSceneOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-bindingcurvesceneoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "BindingCurveSceneOptions",
              "title": "BindingCurveSceneOptions (fastnuclearquantum/ir)",
              "kind": "type",
              "subpath": "fastnuclearquantum/ir",
              "exportSubpaths": [
                "fastnuclearquantum/ir"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "BindingCurveSceneOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BindingCurveSceneOptions } from 'fastnuclearquantum/ir';",
                "parameters": [],
                "returnType": "BindingCurveSceneOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BindingCurveSceneOptions",
                "fields": [
                  {
                    "name": "nuclei",
                    "type": "readonly NucleusEntity[] | undefined",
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
                    "name": "theme",
                    "type": "ThemeId | ThemeSpec | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BindingCurveSceneOptions } from 'fastnuclearquantum/ir';\n\nreturn { exported: typeof BindingCurveSceneOptions, from: 'fastnuclearquantum/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BindingCurveSceneOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-svgrenderoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastnuclearquantum/svg)",
              "kind": "type",
              "subpath": "fastnuclearquantum/svg",
              "exportSubpaths": [
                "fastnuclearquantum/svg",
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SvgRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/svg) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/svg",
                  "purpose": "Subpath export fastnuclearquantum/svg"
                },
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SvgRenderOptions } from 'fastnuclearquantum/svg';",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastnuclearquantum/svg';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastnuclearquantum/svg' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SvgRenderOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-identifier",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "Identifier",
              "title": "Identifier (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "Identifier"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Identifier } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "Identifier"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Identifier } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof Identifier, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Identifier (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-angleunit",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "AngleUnit",
              "title": "AngleUnit (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "AngleUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AngleUnit } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "AngleUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AngleUnit } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof AngleUnit, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AngleUnit (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-baseentity",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "BaseEntity",
              "title": "BaseEntity (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "BaseEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BaseEntity } from 'fastnuclearquantum/types';",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BaseEntity } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BaseEntity (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-payload",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "Payload",
              "title": "Payload (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "Payload"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Payload } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "Payload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Payload",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Payload } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof Payload, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Payload (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-mathvalue",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "MathValue",
              "title": "MathValue (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "MathValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MathValue } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import { MathValue } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof MathValue, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
            },
            {
              "id": "fastnuclearquantum-bigrat",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "BigRat",
              "title": "BigRat (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "BigRat"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BigRat } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import { BigRat } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof BigRat, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BigRat (math-value) bất biến."
            },
            {
              "id": "fastnuclearquantum-errorcode",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ErrorCode",
              "title": "ErrorCode (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ErrorCode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorCode } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorCode } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastnuclearquantum-errordetails",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ErrorDetails"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ErrorDetails } from 'fastnuclearquantum/types';",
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
                    "name": "cause",
                    "type": "unknown",
                    "optional": true
                  }
                ],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorDetails } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
            },
            {
              "id": "fastnuclearquantum-themeid",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ThemeId",
              "title": "ThemeId (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ThemeId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeId } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeId } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ThemeId, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-thememode",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ThemeMode",
              "title": "ThemeMode (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ThemeMode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeMode } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ThemeMode"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeMode",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMode } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ThemeMode, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-themecategory",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ThemeCategory",
              "title": "ThemeCategory (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ThemeCategory"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeCategory } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ThemeCategory"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeCategory",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeCategory } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ThemeCategory, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-thememeta",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ThemeMeta"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeMeta } from 'fastnuclearquantum/types';",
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
                    "type": "ThemeMode"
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
                    "type": "ThemeCategory"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMeta } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-themeslots",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ThemeSlots"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSlots } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import { ThemeSlots } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-themespec",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ThemeSpec",
              "title": "ThemeSpec (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ThemeSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ThemeSpec } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import { ThemeSpec } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ThemeSpec, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
            },
            {
              "id": "fastnuclearquantum-globalsetupoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "GlobalSetupOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { GlobalSetupOptions } from 'fastnuclearquantum/types';",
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
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetupOptions } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-resolvedglobalsetup",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ResolvedGlobalSetup",
              "title": "ResolvedGlobalSetup (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ResolvedGlobalSetup"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ResolvedGlobalSetup } from 'fastnuclearquantum/types';",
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
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ResolvedGlobalSetup } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ResolvedGlobalSetup, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ResolvedGlobalSetup (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-fastnuclearquantumcontextoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "FastNuclearQuantumContextOptions",
              "title": "FastNuclearQuantumContextOptions (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "FastNuclearQuantumContextOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastNuclearQuantumContextOptions } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "FastNuclearQuantumContextOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastNuclearQuantumContextOptions",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FastNuclearQuantumContextOptions } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof FastNuclearQuantumContextOptions, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastNuclearQuantumContextOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-fastnuclearquantumcontext",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "FastNuclearQuantumContext",
              "title": "FastNuclearQuantumContext (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "FastNuclearQuantumContext"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FastNuclearQuantumContext } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "FastNuclearQuantumContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastNuclearQuantumContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'context'"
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
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FastNuclearQuantumContext } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof FastNuclearQuantumContext, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastNuclearQuantumContext (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-energyunit",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "EnergyUnit",
              "title": "EnergyUnit (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "EnergyUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { EnergyUnit } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "EnergyUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EnergyUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EnergyUnit } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof EnergyUnit, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EnergyUnit (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-lengthunit",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "LengthUnit",
              "title": "LengthUnit (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "LengthUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LengthUnit } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "LengthUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LengthUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LengthUnit } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof LengthUnit, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LengthUnit (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-activityunit",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ActivityUnit",
              "title": "ActivityUnit (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ActivityUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ActivityUnit } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ActivityUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ActivityUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ActivityUnit } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ActivityUnit, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ActivityUnit (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-timeunit",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "TimeUnit",
              "title": "TimeUnit (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "TimeUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TimeUnit } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "TimeUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TimeUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TimeUnit } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof TimeUnit, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TimeUnit (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-massunit",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "MassUnit",
              "title": "MassUnit (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "MassUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MassUnit } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "MassUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MassUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MassUnit } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof MassUnit, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MassUnit (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-spectralregion",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SpectralRegion",
              "title": "SpectralRegion (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SpectralRegion"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SpectralRegion } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "SpectralRegion"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SpectralRegion",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SpectralRegion } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof SpectralRegion, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpectralRegion (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-spectralseriesname",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SpectralSeriesName",
              "title": "SpectralSeriesName (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SpectralSeriesName"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SpectralSeriesName } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "SpectralSeriesName"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SpectralSeriesName",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SpectralSeriesName } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof SpectralSeriesName, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpectralSeriesName (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-physicsconstantsspec",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PhysicsConstantsSpec",
              "title": "PhysicsConstantsSpec (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PhysicsConstantsSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhysicsConstantsSpec } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "PhysicsConstantsSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhysicsConstantsSpec",
                "fields": [
                  {
                    "name": "h",
                    "type": "number"
                  },
                  {
                    "name": "hbar",
                    "type": "number"
                  },
                  {
                    "name": "c",
                    "type": "number"
                  },
                  {
                    "name": "e",
                    "type": "number"
                  },
                  {
                    "name": "m_e",
                    "type": "number"
                  },
                  {
                    "name": "m_p",
                    "type": "number"
                  },
                  {
                    "name": "m_n",
                    "type": "number"
                  },
                  {
                    "name": "m_p_u",
                    "type": "number"
                  },
                  {
                    "name": "m_n_u",
                    "type": "number"
                  },
                  {
                    "name": "m_e_u",
                    "type": "number"
                  },
                  {
                    "name": "u",
                    "type": "number"
                  },
                  {
                    "name": "u_MeV",
                    "type": "number"
                  },
                  {
                    "name": "N_A",
                    "type": "number"
                  },
                  {
                    "name": "R_H",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhysicsConstantsSpec } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof PhysicsConstantsSpec, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhysicsConstantsSpec (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-photoninput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PhotonInput",
              "title": "PhotonInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PhotonInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhotonInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "PhotonInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhotonInput",
                "fields": [
                  {
                    "name": "wavelengthM",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "wavelengthNm",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "frequencyHz",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "energyEv",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "energyJ",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhotonInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof PhotonInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhotonInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-photonentity",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PhotonEntity",
              "title": "PhotonEntity (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PhotonEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhotonEntity } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "PhotonEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhotonEntity",
                "fields": [
                  {
                    "name": "wavelengthM",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "frequencyHz",
                    "type": "number"
                  },
                  {
                    "name": "energyJ",
                    "type": "number"
                  },
                  {
                    "name": "energyEv",
                    "type": "number"
                  },
                  {
                    "name": "momentumKgMs",
                    "type": "number"
                  },
                  {
                    "name": "region",
                    "type": "SpectralRegion"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhotonEntity } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof PhotonEntity, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhotonEntity (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-atombohrinput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "AtomBohrInput",
              "title": "AtomBohrInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "AtomBohrInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AtomBohrInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "AtomBohrInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AtomBohrInput",
                "fields": [
                  {
                    "name": "atomicNumberZ",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "levelN",
                    "type": "number"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AtomBohrInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof AtomBohrInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AtomBohrInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-atombohrentity",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "AtomBohrEntity",
              "title": "AtomBohrEntity (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "AtomBohrEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { AtomBohrEntity } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "AtomBohrEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AtomBohrEntity",
                "fields": [
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "levelN",
                    "type": "number"
                  },
                  {
                    "name": "orbitName",
                    "type": "string"
                  },
                  {
                    "name": "radiusM",
                    "type": "number"
                  },
                  {
                    "name": "radiusPm",
                    "type": "number"
                  },
                  {
                    "name": "energyEv",
                    "type": "number"
                  },
                  {
                    "name": "energyJ",
                    "type": "number"
                  },
                  {
                    "name": "orbitalSpeedMs",
                    "type": "number"
                  },
                  {
                    "name": "isGroundState",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AtomBohrEntity } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof AtomBohrEntity, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AtomBohrEntity (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-photocellinput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PhotocellInput",
              "title": "PhotocellInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PhotocellInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhotocellInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "PhotocellInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhotocellInput",
                "fields": [
                  {
                    "name": "material",
                    "type": "string"
                  },
                  {
                    "name": "workFunctionEv",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "thresholdWavelengthNm",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "anodeVoltageV",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "quantumEfficiency",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhotocellInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof PhotocellInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhotocellInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-photocellentity",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PhotocellEntity",
              "title": "PhotocellEntity (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PhotocellEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhotocellEntity } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "PhotocellEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhotocellEntity",
                "fields": [
                  {
                    "name": "material",
                    "type": "string"
                  },
                  {
                    "name": "workFunctionEv",
                    "type": "number"
                  },
                  {
                    "name": "workFunctionJ",
                    "type": "number"
                  },
                  {
                    "name": "thresholdWavelengthM",
                    "type": "number"
                  },
                  {
                    "name": "thresholdWavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "thresholdFrequencyHz",
                    "type": "number"
                  },
                  {
                    "name": "anodeVoltageV",
                    "type": "number"
                  },
                  {
                    "name": "quantumEfficiency",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhotocellEntity } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof PhotocellEntity, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhotocellEntity (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-nucleusinput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "NucleusInput",
              "title": "NucleusInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "NucleusInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NucleusInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "NucleusInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NucleusInput",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "massNumberA",
                    "type": "number"
                  },
                  {
                    "name": "restMassU",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NucleusInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof NucleusInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NucleusInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-nucleusentity",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "NucleusEntity",
              "title": "NucleusEntity (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "NucleusEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NucleusEntity } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "NucleusEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NucleusEntity",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "massNumberA",
                    "type": "number"
                  },
                  {
                    "name": "neutronNumberN",
                    "type": "number"
                  },
                  {
                    "name": "restMassU",
                    "type": "number"
                  },
                  {
                    "name": "restMassKg",
                    "type": "number"
                  },
                  {
                    "name": "radiusM",
                    "type": "number"
                  },
                  {
                    "name": "radiusFm",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NucleusEntity } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof NucleusEntity, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NucleusEntity (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-radioactivesampleinput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "RadioactiveSampleInput",
              "title": "RadioactiveSampleInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "RadioactiveSampleInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RadioactiveSampleInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "RadioactiveSampleInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RadioactiveSampleInput",
                "fields": [
                  {
                    "name": "isotope",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "massNumberA",
                    "type": "number"
                  },
                  {
                    "name": "halfLifeS",
                    "type": "number"
                  },
                  {
                    "name": "initialCountN0",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "initialMassG",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "molarMassGPerMol",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RadioactiveSampleInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof RadioactiveSampleInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RadioactiveSampleInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-radioactivesampleentity",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "RadioactiveSampleEntity",
              "title": "RadioactiveSampleEntity (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "RadioactiveSampleEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RadioactiveSampleEntity } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "RadioactiveSampleEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RadioactiveSampleEntity",
                "fields": [
                  {
                    "name": "isotope",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "massNumberA",
                    "type": "number"
                  },
                  {
                    "name": "halfLifeS",
                    "type": "number"
                  },
                  {
                    "name": "decayConstantPerS",
                    "type": "number"
                  },
                  {
                    "name": "meanLifetimeS",
                    "type": "number"
                  },
                  {
                    "name": "initialCountN0",
                    "type": "number"
                  },
                  {
                    "name": "initialMassG",
                    "type": "number"
                  },
                  {
                    "name": "molarMassGPerMol",
                    "type": "number"
                  },
                  {
                    "name": "initialActivityBq",
                    "type": "number"
                  },
                  {
                    "name": "initialActivityCi",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RadioactiveSampleEntity } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof RadioactiveSampleEntity, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RadioactiveSampleEntity (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-nuclearreactioninput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "NuclearReactionInput",
              "title": "NuclearReactionInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "NuclearReactionInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NuclearReactionInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "NuclearReactionInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NuclearReactionInput",
                "fields": [
                  {
                    "name": "reactants",
                    "type": "readonly NucleusEntity[]"
                  },
                  {
                    "name": "products",
                    "type": "readonly NucleusEntity[]"
                  },
                  {
                    "name": "reactionType",
                    "type": "'fission' | 'fusion' | 'decay' | 'transmutation' | 'general' | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NuclearReactionInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof NuclearReactionInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NuclearReactionInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-nuclearreactionentity",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "NuclearReactionEntity",
              "title": "NuclearReactionEntity (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "NuclearReactionEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NuclearReactionEntity } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "NuclearReactionEntity"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NuclearReactionEntity",
                "fields": [
                  {
                    "name": "reactants",
                    "type": "readonly NucleusEntity[]"
                  },
                  {
                    "name": "products",
                    "type": "readonly NucleusEntity[]"
                  },
                  {
                    "name": "reactionType",
                    "type": "'fission' | 'fusion' | 'decay' | 'transmutation' | 'general'"
                  },
                  {
                    "name": "totalReactantA",
                    "type": "number"
                  },
                  {
                    "name": "totalReactantZ",
                    "type": "number"
                  },
                  {
                    "name": "totalProductA",
                    "type": "number"
                  },
                  {
                    "name": "totalProductZ",
                    "type": "number"
                  },
                  {
                    "name": "conservedA",
                    "type": "boolean"
                  },
                  {
                    "name": "conservedZ",
                    "type": "boolean"
                  },
                  {
                    "name": "massDeltaU",
                    "type": "number"
                  },
                  {
                    "name": "qValueMeV",
                    "type": "number"
                  },
                  {
                    "name": "classification",
                    "type": "'exothermic' | 'endothermic' | 'neutral'"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NuclearReactionEntity } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof NuclearReactionEntity, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NuclearReactionEntity (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-photoelectricresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PhotoelectricResult",
              "title": "PhotoelectricResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PhotoelectricResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhotoelectricResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "PhotoelectricResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhotoelectricResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhotoelectricResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof PhotoelectricResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhotoelectricResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-electronfieldoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ElectronFieldOptions",
              "title": "ElectronFieldOptions (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ElectronFieldOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ElectronFieldOptions } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ElectronFieldOptions"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectronFieldOptions",
                "fields": [
                  {
                    "name": "electricFieldVm",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "magneticFieldT",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "angleDeg",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectronFieldOptions } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ElectronFieldOptions, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectronFieldOptions (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-electronfieldmotionresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ElectronFieldMotionResult",
              "title": "ElectronFieldMotionResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ElectronFieldMotionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ElectronFieldMotionResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ElectronFieldMotionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectronFieldMotionResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectronFieldMotionResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ElectronFieldMotionResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectronFieldMotionResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-photocurrentresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PhotocurrentResult",
              "title": "PhotocurrentResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PhotocurrentResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PhotocurrentResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "PhotocurrentResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhotocurrentResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhotocurrentResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof PhotocurrentResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhotocurrentResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-bohrorbitresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "BohrOrbitResult",
              "title": "BohrOrbitResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "BohrOrbitResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BohrOrbitResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "BohrOrbitResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BohrOrbitResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BohrOrbitResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof BohrOrbitResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BohrOrbitResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-spectraltransitionresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SpectralTransitionResult",
              "title": "SpectralTransitionResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SpectralTransitionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SpectralTransitionResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "SpectralTransitionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SpectralTransitionResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SpectralTransitionResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof SpectralTransitionResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpectralTransitionResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-spectralseriesresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SpectralSeriesResult",
              "title": "SpectralSeriesResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SpectralSeriesResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SpectralSeriesResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "SpectralSeriesResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SpectralSeriesResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SpectralSeriesResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof SpectralSeriesResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SpectralSeriesResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-maxspectrallinesresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "MaxSpectralLinesResult",
              "title": "MaxSpectralLinesResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "MaxSpectralLinesResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MaxSpectralLinesResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "MaxSpectralLinesResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MaxSpectralLinesResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MaxSpectralLinesResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof MaxSpectralLinesResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MaxSpectralLinesResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-xrayspectrumresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "XRaySpectrumResult",
              "title": "XRaySpectrumResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "XRaySpectrumResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { XRaySpectrumResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "XRaySpectrumResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "XRaySpectrumResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { XRaySpectrumResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof XRaySpectrumResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: XRaySpectrumResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-debroglieinput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "DeBroglieInput",
              "title": "DeBroglieInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "DeBroglieInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DeBroglieInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "DeBroglieInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DeBroglieInput",
                "fields": [
                  {
                    "name": "massKg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "speedMs",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kineticEnergyEv",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "acceleratingVoltageV",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DeBroglieInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof DeBroglieInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DeBroglieInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-debroglieresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "DeBroglieResult",
              "title": "DeBroglieResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "DeBroglieResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DeBroglieResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "DeBroglieResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DeBroglieResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DeBroglieResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof DeBroglieResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DeBroglieResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-heisenberginput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "HeisenbergInput",
              "title": "HeisenbergInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "HeisenbergInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HeisenbergInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "HeisenbergInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HeisenbergInput",
                "fields": [
                  {
                    "name": "deltaXM",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "deltaPKgMs",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "deltaTS",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "deltaEEv",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "massKg",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HeisenbergInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof HeisenbergInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HeisenbergInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-heisenbergresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "HeisenbergResult",
              "title": "HeisenbergResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "HeisenbergResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HeisenbergResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "HeisenbergResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HeisenbergResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HeisenbergResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof HeisenbergResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HeisenbergResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-nuclearstructureresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "NuclearStructureResult",
              "title": "NuclearStructureResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "NuclearStructureResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { NuclearStructureResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "NuclearStructureResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NuclearStructureResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NuclearStructureResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof NuclearStructureResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NuclearStructureResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-bindingenergyresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "BindingEnergyResult",
              "title": "BindingEnergyResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "BindingEnergyResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { BindingEnergyResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "BindingEnergyResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BindingEnergyResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BindingEnergyResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof BindingEnergyResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BindingEnergyResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-stabilityentry",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "StabilityEntry",
              "title": "StabilityEntry (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "StabilityEntry"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { StabilityEntry } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "StabilityEntry"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "StabilityEntry",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "massNumberA",
                    "type": "number"
                  },
                  {
                    "name": "bindingEnergyMeV",
                    "type": "number"
                  },
                  {
                    "name": "bindingEnergyPerNucleonMeV",
                    "type": "number"
                  },
                  {
                    "name": "rank",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { StabilityEntry } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof StabilityEntry, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StabilityEntry (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-stabilitycomparisonresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "StabilityComparisonResult",
              "title": "StabilityComparisonResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "StabilityComparisonResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { StabilityComparisonResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "StabilityComparisonResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "StabilityComparisonResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { StabilityComparisonResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof StabilityComparisonResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StabilityComparisonResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-missingnucleusspec",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "MissingNucleusSpec",
              "title": "MissingNucleusSpec (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "MissingNucleusSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { MissingNucleusSpec } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "MissingNucleusSpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MissingNucleusSpec",
                "fields": [
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "massNumberA",
                    "type": "number"
                  },
                  {
                    "name": "neutronNumberN",
                    "type": "number"
                  },
                  {
                    "name": "suggestedSymbol",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MissingNucleusSpec } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof MissingNucleusSpec, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MissingNucleusSpec (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-reactionbalanceresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ReactionBalanceResult",
              "title": "ReactionBalanceResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ReactionBalanceResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ReactionBalanceResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ReactionBalanceResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ReactionBalanceResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ReactionBalanceResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ReactionBalanceResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionBalanceResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-reactionenergyinput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ReactionEnergyInput",
              "title": "ReactionEnergyInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ReactionEnergyInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ReactionEnergyInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ReactionEnergyInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ReactionEnergyInput",
                "fields": [
                  {
                    "name": "reactantMassesU",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "productMassesU",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "reactantBindingEnergiesMeV",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "productBindingEnergiesMeV",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "reactantKineticEnergiesMeV",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "productKineticEnergiesMeV",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ReactionEnergyInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ReactionEnergyInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionEnergyInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-reactionenergyresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ReactionEnergyResult",
              "title": "ReactionEnergyResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ReactionEnergyResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ReactionEnergyResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ReactionEnergyResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ReactionEnergyResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ReactionEnergyResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ReactionEnergyResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionEnergyResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-reactionkinematicsinput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ReactionKinematicsInput",
              "title": "ReactionKinematicsInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ReactionKinematicsInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ReactionKinematicsInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ReactionKinematicsInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ReactionKinematicsInput",
                "fields": [
                  {
                    "name": "massProjectileU",
                    "type": "number"
                  },
                  {
                    "name": "massTargetU",
                    "type": "number"
                  },
                  {
                    "name": "massProductCU",
                    "type": "number"
                  },
                  {
                    "name": "massProductDU",
                    "type": "number"
                  },
                  {
                    "name": "kineticProjectileMeV",
                    "type": "number"
                  },
                  {
                    "name": "qValueMeV",
                    "type": "number"
                  },
                  {
                    "name": "angleCDeg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "openingAngleDeg",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ReactionKinematicsInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ReactionKinematicsInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionKinematicsInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-reactionkinematicsresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ReactionKinematicsResult",
              "title": "ReactionKinematicsResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ReactionKinematicsResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ReactionKinematicsResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ReactionKinematicsResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ReactionKinematicsResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ReactionKinematicsResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ReactionKinematicsResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReactionKinematicsResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-fissionfusionyieldinput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "FissionFusionYieldInput",
              "title": "FissionFusionYieldInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "FissionFusionYieldInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FissionFusionYieldInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "FissionFusionYieldInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FissionFusionYieldInput",
                "fields": [
                  {
                    "name": "energyPerEventMeV",
                    "type": "number"
                  },
                  {
                    "name": "fuelMassG",
                    "type": "number"
                  },
                  {
                    "name": "molarMassGPerMol",
                    "type": "number"
                  },
                  {
                    "name": "reactionsPerAtom",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "efficiency",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FissionFusionYieldInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof FissionFusionYieldInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FissionFusionYieldInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-fissionfusionyieldresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "FissionFusionYieldResult",
              "title": "FissionFusionYieldResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "FissionFusionYieldResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { FissionFusionYieldResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "FissionFusionYieldResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FissionFusionYieldResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FissionFusionYieldResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof FissionFusionYieldResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FissionFusionYieldResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-radioactivedecayresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "RadioactiveDecayResult",
              "title": "RadioactiveDecayResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "RadioactiveDecayResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RadioactiveDecayResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "RadioactiveDecayResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RadioactiveDecayResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RadioactiveDecayResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof RadioactiveDecayResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RadioactiveDecayResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-radiometricageinput",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "RadiometricAgeInput",
              "title": "RadiometricAgeInput (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "RadiometricAgeInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RadiometricAgeInput } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "RadiometricAgeInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RadiometricAgeInput",
                "fields": [
                  {
                    "name": "halfLifeS",
                    "type": "number"
                  },
                  {
                    "name": "remainingFraction",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "activityRatio",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "daughterToParentRatio",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RadiometricAgeInput } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof RadiometricAgeInput, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RadiometricAgeInput (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-radiometricageresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "RadiometricAgeResult",
              "title": "RadiometricAgeResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "RadiometricAgeResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RadiometricAgeResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "RadiometricAgeResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RadiometricAgeResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RadiometricAgeResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof RadiometricAgeResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RadiometricAgeResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-decaychainresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "DecayChainResult",
              "title": "DecayChainResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "DecayChainResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { DecayChainResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "DecayChainResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "DecayChainResult",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DecayChainResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof DecayChainResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DecayChainResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-point2d",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "Point2D",
              "title": "Point2D (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "Point2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Point2D } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "Point2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Point2D } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof Point2D, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Point2D (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-bounds2d",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "Bounds2D",
              "title": "Bounds2D (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "Bounds2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Bounds2D } from 'fastnuclearquantum/types';",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Bounds2D } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof Bounds2D, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Bounds2D (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-viewport",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "Viewport",
              "title": "Viewport (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "Viewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { Viewport } from 'fastnuclearquantum/types';",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Viewport } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof Viewport, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Viewport (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-latexlabel",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "LatexLabel",
              "title": "LatexLabel (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "LatexLabel"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LatexLabel } from 'fastnuclearquantum/types';",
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
                    "name": "at",
                    "type": "Point2D"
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
                    "name": "color",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "align",
                    "type": "'start' | 'middle' | 'end' | undefined",
                    "optional": true
                  },
                  {
                    "name": "fontSize",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LatexLabel } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof LatexLabel, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatexLabel (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-primitivebase",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PrimitiveBase",
              "title": "PrimitiveBase (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PrimitiveBase"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PrimitiveBase } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "PrimitiveBase"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PrimitiveBase",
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
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PrimitiveBase } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof PrimitiveBase, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PrimitiveBase (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-lineprimitive",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "LinePrimitive",
              "title": "LinePrimitive (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "LinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { LinePrimitive } from 'fastnuclearquantum/types';",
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
                    "type": "Point2D"
                  },
                  {
                    "name": "to",
                    "type": "Point2D"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinePrimitive } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof LinePrimitive, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinePrimitive (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-polylineprimitive",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PolylinePrimitive",
              "title": "PolylinePrimitive (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PolylinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolylinePrimitive } from 'fastnuclearquantum/types';",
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
                    "type": "readonly Point2D[]"
                  },
                  {
                    "name": "closed",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolylinePrimitive } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof PolylinePrimitive, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolylinePrimitive (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-circleprimitive",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "CirclePrimitive",
              "title": "CirclePrimitive (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "CirclePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { CirclePrimitive } from 'fastnuclearquantum/types';",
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
                    "type": "Point2D"
                  },
                  {
                    "name": "radiusPx",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CirclePrimitive } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof CirclePrimitive, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CirclePrimitive (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-rectprimitive",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "RectPrimitive",
              "title": "RectPrimitive (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "RectPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { RectPrimitive } from 'fastnuclearquantum/types';",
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
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RectPrimitive } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof RectPrimitive, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RectPrimitive (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-polygonprimitive",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "PolygonPrimitive",
              "title": "PolygonPrimitive (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "PolygonPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { PolygonPrimitive } from 'fastnuclearquantum/types';",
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
                    "type": "readonly Point2D[]"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolygonPrimitive } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof PolygonPrimitive, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolygonPrimitive (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-arrowprimitive",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ArrowPrimitive",
              "title": "ArrowPrimitive (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ArrowPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ArrowPrimitive } from 'fastnuclearquantum/types';",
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
                    "type": "Point2D"
                  },
                  {
                    "name": "to",
                    "type": "Point2D"
                  },
                  {
                    "name": "headSize",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "bidirectional",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ArrowPrimitive } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ArrowPrimitive, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ArrowPrimitive (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-arcprimitive",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ArcPrimitive",
              "title": "ArcPrimitive (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ArcPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ArcPrimitive } from 'fastnuclearquantum/types';",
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
                    "type": "Point2D"
                  },
                  {
                    "name": "radiusPx",
                    "type": "number"
                  },
                  {
                    "name": "startAngleRad",
                    "type": "number"
                  },
                  {
                    "name": "endAngleRad",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ArcPrimitive } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ArcPrimitive, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ArcPrimitive (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-textprimitive",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "TextPrimitive",
              "title": "TextPrimitive (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "TextPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TextPrimitive } from 'fastnuclearquantum/types';",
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
                    "name": "fontSize",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "fontWeight",
                    "type": "'normal' | 'medium' | 'semibold' | 'bold' | undefined",
                    "optional": true
                  },
                  {
                    "name": "align",
                    "type": "'start' | 'middle' | 'end' | undefined",
                    "optional": true
                  },
                  {
                    "name": "baseline",
                    "type": "'top' | 'middle' | 'bottom' | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "'world' | 'screen' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TextPrimitive } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof TextPrimitive, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TextPrimitive (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-sceneprimitive",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "ScenePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { ScenePrimitive } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "ScenePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ScenePrimitive } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScenePrimitive (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-scenebuilderoptions",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SceneBuilderOptions",
              "title": "SceneBuilderOptions (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SceneBuilderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SceneBuilderOptions } from 'fastnuclearquantum/types';",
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
                    "type": "ThemeId | ThemeSpec | undefined",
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
                    "name": "padding",
                    "type": "Partial<Viewport['padding']> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilderOptions } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof SceneBuilderOptions, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
            },
            {
              "id": "fastnuclearquantum-hittestresult",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "HitTestResult",
              "title": "HitTestResult (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "HitTestResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { HitTestResult } from 'fastnuclearquantum/types';",
                "parameters": [],
                "returnType": "HitTestResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HitTestResult",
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
                  },
                  {
                    "name": "label",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HitTestResult } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof HitTestResult, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HitTestResult (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-serializedenvelope",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "SerializedEnvelope",
              "title": "SerializedEnvelope (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "SerializedEnvelope"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { SerializedEnvelope } from 'fastnuclearquantum/types';",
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
                    "type": "'fastnuclearquantum'"
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Import từ 'fastnuclearquantum' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SerializedEnvelope } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof SerializedEnvelope, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SerializedEnvelope (json) bất biến."
            },
            {
              "id": "fastnuclearquantum-tablecolumn",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "TableColumn",
              "title": "TableColumn (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "TableColumn"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TableColumn } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import { TableColumn } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof TableColumn, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            },
            {
              "id": "fastnuclearquantum-tabledata",
              "groupId": "fastnuclearquantum-sdk-types",
              "name": "TableData",
              "title": "TableData (fastnuclearquantum/types)",
              "kind": "type",
              "subpath": "fastnuclearquantum/types",
              "exportSubpaths": [
                "fastnuclearquantum/types"
              ],
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "type",
                "targetObject": "TableData"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastnuclearquantum/types\".",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/types) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/types",
                  "purpose": "Subpath export fastnuclearquantum/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import { TableData } from 'fastnuclearquantum/types';",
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
                    "name": "caption",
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
              "exampleCode": "import { TableData } from 'fastnuclearquantum/types';\n\nreturn { exported: typeof TableData, from: 'fastnuclearquantum/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
            }
          ]
        }
      ]
    },
    {
      "id": "fastnuclearquantum-internal",
      "scope": "internal",
      "pillarKind": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastnuclearquantum-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "fastnuclearquantum-internal-scene-ir-ts",
              "groupId": "fastnuclearquantum-internal-modules",
              "name": "internal/scene-ir.ts",
              "title": "Module nội bộ scene-ir.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/scene-ir.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastnuclearquantum.",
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
              "id": "fastnuclearquantum-internal-utils-freeze-ts",
              "groupId": "fastnuclearquantum-internal-modules",
              "name": "internal/utils/freeze.ts",
              "title": "Module nội bộ utils/freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastnuclearquantum.",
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
              "id": "fastnuclearquantum-internal-validation-index-ts",
              "groupId": "fastnuclearquantum-internal-modules",
              "name": "internal/validation/index.ts",
              "title": "Module nội bộ validation/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastnuclearquantum.",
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
