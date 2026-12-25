import type { JsLibrary } from '../../types/atlas';

export const fastnuclearquantumLibrary: JsLibrary = {
  "id": "fastnuclearquantum",
  "name": "FastNuclearQuantum",
  "packageName": "fastnuclearquantum",
  "version": "2.0.0",
  "description": "Quang điện, mẫu nguyên tử Bohr, tia X, cấu trúc hạt nhân, năng lượng liên kết, phản ứng hạt nhân & phóng xạ kèm SceneIR.",
  "stats": {
    "computeCount": 37,
    "sceneBuilderCount": 8,
    "typeCount": 106,
    "internalCount": 3,
    "visualExampleCount": 13,
    "handwrittenMweCount": 72,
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "Photon"
              },
              "summary": "Phôtôn tia X 20 keV.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createPhoton(id: Identifier, input: PhotonInput): PhotonEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "PhotonInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"photon\""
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
                    "wavelengthM",
                    "wavelengthNm",
                    "frequencyHz",
                    "energyJ",
                    "energyEv",
                    "momentumKgMs",
                    "region",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPhoton } from 'fastnuclearquantum';\nreturn createPhoton('x', { energyEv: 20000 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PhotonEntity."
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
              "importSource": "package",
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
                "signature": "createPhotocell(id: Identifier, input: PhotocellInput): PhotocellEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "PhotocellInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"photocell\""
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
                    "material",
                    "workFunctionEv",
                    "workFunctionJ",
                    "thresholdWavelengthM",
                    "thresholdWavelengthNm",
                    "thresholdFrequencyHz",
                    "anodeVoltageV",
                    "quantumEfficiency",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPhotocell, createPhoton, computePhotoelectricEffect, METAL_WORK_FUNCTIONS } from 'fastnuclearquantum';\n\nconst cs = METAL_WORK_FUNCTIONS['Cs'];\nconst cell = createPhotocell('cell_Cs', {\n  material: cs.name,\n  workFunctionEv: cs.workFunctionEv,\n  quantumEfficiency: 0.02,\n});\nconst uv = createPhoton('uv_300', { wavelengthNm: 300 });\nconst result = computePhotoelectricEffect(cell, uv);\nreturn { occurs: result.occurs, maxKineticEnergyEv: Number(result.maxKineticEnergyEv.toFixed(4)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PhotocellEntity."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "PhotoelectricEffect"
              },
              "summary": "Chiếu ánh sáng tím vào xêsi.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computePhotoelectricEffect(photocell: PhotocellEntity, photon: PhotonEntity): Readonly<{ readonly kind: \"photoelectric-result\"; } & { readonly occurs: boolean; readonly photonEnergyEv: number; readonly workFunctionEv: number; readonly thresholdWavelengthNm: number; readonly incidentWavelengthNm: number; readonly maxKineticEnergyEv: number; readonly maxKineticEnergyJ: number; readonly maxElectronSpeedMs: number; readonly stoppingVoltageV: number; readonly summary: MathValue; }>",
                "parameters": [
                  {
                    "name": "photocell",
                    "type": "PhotocellEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "photon",
                    "type": "PhotonEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"photoelectric-result\"; } & { readonly occurs: boolean; readonly photonEnergyEv: number; readonly workFunctionEv: number; readonly thresholdWavelengthNm: number; readonly incidentWavelengthNm: number; readonly maxKineticEnergyEv: number; readonly maxKineticEnergyJ: number; readonly maxElectronSpeedMs: number; readonly stoppingVoltageV: number; readonly summary: MathValue; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"photoelectric-result\"; } & { readonly occurs: boolean; readonly photonEnergyEv: number; readonly workFunctionEv: number; readonly thresholdWavelengthNm: number; readonly incidentWavelengthNm: number; readonly maxKineticEnergyEv: number; readonly maxKineticEnergyJ: number; readonly maxElectronSpeedMs: number; readonly stoppingVoltageV: number; readonly summary: MathValue; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"photoelectric-result\""
                  },
                  {
                    "name": "occurs",
                    "type": "boolean"
                  },
                  {
                    "name": "photonEnergyEv",
                    "type": "number"
                  },
                  {
                    "name": "workFunctionEv",
                    "type": "number"
                  },
                  {
                    "name": "thresholdWavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "incidentWavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "maxKineticEnergyEv",
                    "type": "number"
                  },
                  {
                    "name": "maxKineticEnergyJ",
                    "type": "number"
                  },
                  {
                    "name": "maxElectronSpeedMs",
                    "type": "number"
                  },
                  {
                    "name": "stoppingVoltageV",
                    "type": "number"
                  },
                  {
                    "name": "summary",
                    "type": "MathValue"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "occurs",
                    "photonEnergyEv",
                    "workFunctionEv",
                    "thresholdWavelengthNm",
                    "incidentWavelengthNm",
                    "maxKineticEnergyEv",
                    "maxKineticEnergyJ",
                    "maxElectronSpeedMs",
                    "stoppingVoltageV",
                    "summary"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPhotocell, createPhoton, computePhotoelectricEffect } from 'fastnuclearquantum';\nconst cell = createPhotocell('cs', { material: 'Cs', workFunctionEv: 1.9 });\nreturn computePhotoelectricEffect(cell, createPhoton('violet', { wavelengthNm: 405 }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"photoelectric-result\"; } & { readonly occurs: boolean; readonly photonEnergyEv: number; readonly workFunctionEv: number; readonly thresholdWavelengthNm: number; readonly incidentWavelengthNm: number; readonly maxKineticEnergyEv: number; readonly maxKineticEnergyJ: number; readonly maxElectronSpeedMs: number; readonly stoppingVoltageV: number; readonly summary: MathValue; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "Photocurrent"
              },
              "summary": "Dòng quang điện bão hòa.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computePhotocurrent(photon: PhotonEntity, opticalPowerW: number, quantumEfficiency: number): Readonly<{ readonly kind: \"photocurrent-result\"; } & { readonly opticalPowerW: number; readonly photonFluxPerS: number; readonly electronFluxPerS: number; readonly saturationCurrentA: number; readonly saturationCurrentMa: number; readonly quantumEfficiency: number; }>",
                "parameters": [
                  {
                    "name": "photon",
                    "type": "PhotonEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "opticalPowerW",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "quantumEfficiency",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"photocurrent-result\"; } & { readonly opticalPowerW: number; readonly photonFluxPerS: number; readonly electronFluxPerS: number; readonly saturationCurrentA: number; readonly saturationCurrentMa: number; readonly quantumEfficiency: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"photocurrent-result\"; } & { readonly opticalPowerW: number; readonly photonFluxPerS: number; readonly electronFluxPerS: number; readonly saturationCurrentA: number; readonly saturationCurrentMa: number; readonly quantumEfficiency: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"photocurrent-result\""
                  },
                  {
                    "name": "opticalPowerW",
                    "type": "number"
                  },
                  {
                    "name": "photonFluxPerS",
                    "type": "number"
                  },
                  {
                    "name": "electronFluxPerS",
                    "type": "number"
                  },
                  {
                    "name": "saturationCurrentA",
                    "type": "number"
                  },
                  {
                    "name": "saturationCurrentMa",
                    "type": "number"
                  },
                  {
                    "name": "quantumEfficiency",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "opticalPowerW",
                    "photonFluxPerS",
                    "electronFluxPerS",
                    "saturationCurrentA",
                    "saturationCurrentMa",
                    "quantumEfficiency"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createPhoton, computePhotocurrent } from 'fastnuclearquantum';\nreturn computePhotocurrent(createPhoton('g', { wavelengthNm: 450 }), 0.002, 0.12);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"photocurrent-result\"; } & { readonly opticalPowerW: number; readonly photonFluxPerS: number; readonly electronFluxPerS: number; readonly saturationCurrentA: number; readonly saturationCurrentMa: number; readonly quantumEfficiency: number; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "canTriggerPhotoelectric"
              },
              "summary": "Ánh sáng đỏ có bứt được êlectron khỏi xêsi?",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "canTriggerPhotoelectric(photocell: PhotocellEntity, photon: PhotonEntity): boolean",
                "parameters": [
                  {
                    "name": "photocell",
                    "type": "PhotocellEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "photon",
                    "type": "PhotonEntity",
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
              "exampleCode": "import { createPhotocell, createPhoton, canTriggerPhotoelectric } from 'fastnuclearquantum';\nconst cell = createPhotocell('cs', { material: 'Cs', workFunctionEv: 1.9 });\nreturn canTriggerPhotoelectric(cell, createPhoton('red', { wavelengthNm: 700 }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "DeBroglie"
              },
              "summary": "Bước sóng êlectron gia tốc qua 100 V.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeDeBroglie(input: DeBroglieInput): Readonly<{ readonly kind: \"de-broglie-result\"; } & { readonly massKg: number; readonly speedMs: number; readonly momentumKgMs: number; readonly kineticEnergyEv: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly wavelengthPm: number; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "DeBroglieInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"de-broglie-result\"; } & { readonly massKg: number; readonly speedMs: number; readonly momentumKgMs: number; readonly kineticEnergyEv: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly wavelengthPm: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"de-broglie-result\"; } & { readonly massKg: number; readonly speedMs: number; readonly momentumKgMs: number; readonly kineticEnergyEv: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly wavelengthPm: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"de-broglie-result\""
                  },
                  {
                    "name": "massKg",
                    "type": "number"
                  },
                  {
                    "name": "speedMs",
                    "type": "number"
                  },
                  {
                    "name": "momentumKgMs",
                    "type": "number"
                  },
                  {
                    "name": "kineticEnergyEv",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthM",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthPm",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "massKg",
                    "speedMs",
                    "momentumKgMs",
                    "kineticEnergyEv",
                    "wavelengthM",
                    "wavelengthNm",
                    "wavelengthPm"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeDeBroglie } from 'fastnuclearquantum';\nreturn computeDeBroglie({ acceleratingVoltageV: 100 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"de-broglie-result\"; } & { readonly massKg: number; readonly speedMs: number; readonly momentumKgMs: number; readonly kineticEnergyEv: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly wavelengthPm: number; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "HeisenbergUncertainty"
              },
              "summary": "Độ bất định động lượng khi giam trong nguyên tử.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeHeisenbergUncertainty(input: HeisenbergInput): Readonly<{ readonly kind: \"heisenberg-result\"; } & { readonly mode: \"position-momentum\" | \"energy-time\"; readonly hbarHalf: number; readonly deltaXM: number | null; readonly minDeltaPKgMs: number | null; readonly minDeltaVMs: number | null; readonly deltaTS: number | null; readonly minDeltaEJ: number | null; readonly minDeltaEEv: number | null; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "HeisenbergInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"heisenberg-result\"; } & { readonly mode: \"position-momentum\" | \"energy-time\"; readonly hbarHalf: number; readonly deltaXM: number | null; readonly minDeltaPKgMs: number | null; readonly minDeltaVMs: number | null; readonly deltaTS: number | null; readonly minDeltaEJ: number | null; readonly minDeltaEEv: number | null; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"heisenberg-result\"; } & { readonly mode: \"position-momentum\" | \"energy-time\"; readonly hbarHalf: number; readonly deltaXM: number | null; readonly minDeltaPKgMs: number | null; readonly minDeltaVMs: number | null; readonly deltaTS: number | null; readonly minDeltaEJ: number | null; readonly minDeltaEEv: number | null; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"heisenberg-result\""
                  },
                  {
                    "name": "mode",
                    "type": "\"position-momentum\" | \"energy-time\""
                  },
                  {
                    "name": "hbarHalf",
                    "type": "number"
                  },
                  {
                    "name": "deltaXM",
                    "type": "number | null"
                  },
                  {
                    "name": "minDeltaPKgMs",
                    "type": "number | null"
                  },
                  {
                    "name": "minDeltaVMs",
                    "type": "number | null"
                  },
                  {
                    "name": "deltaTS",
                    "type": "number | null"
                  },
                  {
                    "name": "minDeltaEJ",
                    "type": "number | null"
                  },
                  {
                    "name": "minDeltaEEv",
                    "type": "number | null"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mode",
                    "hbarHalf",
                    "deltaXM",
                    "minDeltaPKgMs",
                    "minDeltaVMs",
                    "deltaTS",
                    "minDeltaEJ",
                    "minDeltaEEv"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeHeisenbergUncertainty } from 'fastnuclearquantum';\nreturn computeHeisenbergUncertainty({ deltaXM: 1e-10 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"heisenberg-result\"; } & { readonly mode: \"position-momentum\" | \"energy-time\"; readonly hbarHalf: number; readonly deltaXM: number | null; readonly minDeltaPKgMs: number | null; readonly minDeltaVMs: number | null; readonly deltaTS: number | null; readonly minDeltaEJ: number | null; readonly minDeltaEEv: number | null; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "ElectronMotionInFields"
              },
              "summary": "Bán kính quỹ đạo quang êlectron trong từ trường.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeElectronMotionInFields(initialSpeedMs: number, options: ElectronFieldOptions): Readonly<{ readonly kind: \"electron-field-motion\"; } & { readonly initialSpeedMs: number; readonly kineticEnergyEv: number; readonly electricBrakingDistanceM: number | null; readonly electricBrakingTimeS: number | null; readonly cyclotronRadiusM: number | null; readonly cyclotronPeriodS: number | null; readonly cyclotronFrequencyHz: number | null; readonly helicalPitchM: number | null; }>",
                "parameters": [
                  {
                    "name": "initialSpeedMs",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "ElectronFieldOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"electron-field-motion\"; } & { readonly initialSpeedMs: number; readonly kineticEnergyEv: number; readonly electricBrakingDistanceM: number | null; readonly electricBrakingTimeS: number | null; readonly cyclotronRadiusM: number | null; readonly cyclotronPeriodS: number | null; readonly cyclotronFrequencyHz: number | null; readonly helicalPitchM: number | null; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"electron-field-motion\"; } & { readonly initialSpeedMs: number; readonly kineticEnergyEv: number; readonly electricBrakingDistanceM: number | null; readonly electricBrakingTimeS: number | null; readonly cyclotronRadiusM: number | null; readonly cyclotronPeriodS: number | null; readonly cyclotronFrequencyHz: number | null; readonly helicalPitchM: number | null; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"electron-field-motion\""
                  },
                  {
                    "name": "initialSpeedMs",
                    "type": "number"
                  },
                  {
                    "name": "kineticEnergyEv",
                    "type": "number"
                  },
                  {
                    "name": "electricBrakingDistanceM",
                    "type": "number | null"
                  },
                  {
                    "name": "electricBrakingTimeS",
                    "type": "number | null"
                  },
                  {
                    "name": "cyclotronRadiusM",
                    "type": "number | null"
                  },
                  {
                    "name": "cyclotronPeriodS",
                    "type": "number | null"
                  },
                  {
                    "name": "cyclotronFrequencyHz",
                    "type": "number | null"
                  },
                  {
                    "name": "helicalPitchM",
                    "type": "number | null"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "initialSpeedMs",
                    "kineticEnergyEv",
                    "electricBrakingDistanceM",
                    "electricBrakingTimeS",
                    "cyclotronRadiusM",
                    "cyclotronPeriodS",
                    "cyclotronFrequencyHz",
                    "helicalPitchM"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeElectronMotionInFields } from 'fastnuclearquantum';\nreturn computeElectronMotionInFields(8e5, { magneticFieldT: 5e-4, angleDeg: 90 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"electron-field-motion\"; } & { readonly initialSpeedMs: number; readonly kineticEnergyEv: number; readonly electricBrakingDistanceM: number | null; readonly electricBrakingTimeS: number | null; readonly cyclotronRadiusM: number | null; readonly cyclotronPeriodS: number | null; readonly cyclotronFrequencyHz: number | null; readonly helicalPitchM: number | null; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "AtomBohr"
              },
              "summary": "Ion He+ ở mức n = 3.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createAtomBohr(id: Identifier, input: AtomBohrInput): AtomBohrEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "AtomBohrInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"atom-bohr\""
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
                    "atomicNumberZ",
                    "levelN",
                    "orbitName",
                    "radiusM",
                    "radiusPm",
                    "energyEv",
                    "energyJ",
                    "orbitalSpeedMs",
                    "isGroundState",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createAtomBohr } from 'fastnuclearquantum';\nreturn createAtomBohr('heIon', { atomicNumberZ: 2, levelN: 3 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AtomBohrEntity."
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
              "importSource": "package",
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
                "signature": "computeBohrState(atom: AtomBohrEntity): Readonly<{ readonly kind: \"bohr-orbit-result\"; } & { readonly atomicNumberZ: number; readonly levelN: number; readonly orbitName: string; readonly radiusM: number; readonly radiusPm: number; readonly energyEv: number; readonly energyJ: number; readonly ionizationEnergyEv: number; readonly orbitalSpeedMs: number; readonly angularMomentumJs: number; }>",
                "parameters": [
                  {
                    "name": "atom",
                    "type": "AtomBohrEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"bohr-orbit-result\"; } & { readonly atomicNumberZ: number; readonly levelN: number; readonly orbitName: string; readonly radiusM: number; readonly radiusPm: number; readonly energyEv: number; readonly energyJ: number; readonly ionizationEnergyEv: number; readonly orbitalSpeedMs: number; readonly angularMomentumJs: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"bohr-orbit-result\"; } & { readonly atomicNumberZ: number; readonly levelN: number; readonly orbitName: string; readonly radiusM: number; readonly radiusPm: number; readonly energyEv: number; readonly energyJ: number; readonly ionizationEnergyEv: number; readonly orbitalSpeedMs: number; readonly angularMomentumJs: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"bohr-orbit-result\""
                  },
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
                    "name": "ionizationEnergyEv",
                    "type": "number"
                  },
                  {
                    "name": "orbitalSpeedMs",
                    "type": "number"
                  },
                  {
                    "name": "angularMomentumJs",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "atomicNumberZ",
                    "levelN",
                    "orbitName",
                    "radiusM",
                    "radiusPm",
                    "energyEv",
                    "energyJ",
                    "ionizationEnergyEv",
                    "orbitalSpeedMs",
                    "angularMomentumJs"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createAtomBohr, computeBohrState, computeSpectralTransition } from 'fastnuclearquantum';\n\nconst h2 = createAtomBohr('H_n2', { atomicNumberZ: 1, levelN: 2 });\nconst state = computeBohrState(h2);\nconst hAlpha = computeSpectralTransition(1, 3, 2);\nreturn { energyEv: Number(state.energyEv.toFixed(2)), hAlphaNm: Number(hAlpha.wavelengthNm.toFixed(1)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"bohr-orbit-result\"; } & { readonly atomicNumberZ: number; readonly levelN: number; readonly orbitName: string; readonly radiusM: number; readonly radiusPm: number; readonly energyEv: number; readonly energyJ: number; readonly ionizationEnergyEv: number; readonly orbitalSpeedMs: number; readonly angularMomentumJs: number; }>.",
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
                  "code": "import { createAtomBohr, computeBohrState } from 'fastnuclearquantum';\nimport { createSceneBuilder } from 'fastnuclearquantum/ir';\nimport { renderSvg } from 'fastnuclearquantum/svg';\n\nconst radii = [1, 2, 3].map((n) => computeBohrState(createAtomBohr('H' + n, { atomicNumberZ: 1, levelN: n })).radiusMeters * 1e10);\nconst builder = createSceneBuilder({ width: 320, height: 320, theme: 'sgk-vietnam' })\n  .setViewport({ x: [-6, 6], y: [-6, 6] })\n  .addCircle({ id: 'nucleus', center: [0, 0], radiusPx: 6, fill: '#dc2626' });\nradii.forEach((r, idx) => builder.addCircle({ id: 'orbit_' + idx, center: [0, 0], radiusPx: Math.round(r * 20), stroke: '#2563eb', width: 1.5 }));\nconst scene = builder.build();\nconst svg = renderSvg(scene);\nreturn { svg, scene, radiiAngstrom: radii.map((r) => Number(r.toFixed(2))) };",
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "SpectralSeries"
              },
              "summary": "Dãy Lyman của hiđrô.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSpectralSeries(atomicNumberZ: number, series: SpectralSeriesName, maxUpperN?: number): Readonly<{ readonly kind: \"spectral-series\"; } & { readonly atomicNumberZ: number; readonly series: SpectralSeriesName; readonly lowerN: number; readonly lines: readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]; readonly longestWavelengthNm: number; readonly shortestLimitWavelengthNm: number; }>",
                "parameters": [
                  {
                    "name": "atomicNumberZ",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "series",
                    "type": "SpectralSeriesName",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "maxUpperN",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"spectral-series\"; } & { readonly atomicNumberZ: number; readonly series: SpectralSeriesName; readonly lowerN: number; readonly lines: readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]; readonly longestWavelengthNm: number; readonly shortestLimitWavelengthNm: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"spectral-series\"; } & { readonly atomicNumberZ: number; readonly series: SpectralSeriesName; readonly lowerN: number; readonly lines: readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]; readonly longestWavelengthNm: number; readonly shortestLimitWavelengthNm: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"spectral-series\""
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "series",
                    "type": "SpectralSeriesName"
                  },
                  {
                    "name": "lowerN",
                    "type": "number"
                  },
                  {
                    "name": "lines",
                    "type": "readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]"
                  },
                  {
                    "name": "longestWavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "shortestLimitWavelengthNm",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "atomicNumberZ",
                    "series",
                    "lowerN",
                    "lines",
                    "longestWavelengthNm",
                    "shortestLimitWavelengthNm"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeSpectralSeries } from 'fastnuclearquantum';\nreturn computeSpectralSeries(1, 'Lyman', 5);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"spectral-series\"; } & { readonly atomicNumberZ: number; readonly series: SpectralSeriesName; readonly lowerN: number; readonly lines: readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]; readonly longestWavelengthNm: number; readonly shortestLimitWavelengthNm: number; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "SpectralTransition"
              },
              "summary": "Vạch đỏ Hα khi êlectron từ M về L.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeSpectralTransition(atomicNumberZ: number, fromN: number, toN: number): Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>",
                "parameters": [
                  {
                    "name": "atomicNumberZ",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "fromN",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "toN",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"spectral-transition\""
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "fromN",
                    "type": "number"
                  },
                  {
                    "name": "toN",
                    "type": "number"
                  },
                  {
                    "name": "process",
                    "type": "\"emission\" | \"absorption\""
                  },
                  {
                    "name": "lowerN",
                    "type": "number"
                  },
                  {
                    "name": "upperN",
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
                    "name": "frequencyHz",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthM",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "waveNumberPerM",
                    "type": "number"
                  },
                  {
                    "name": "seriesName",
                    "type": "SpectralSeriesName | \"Higher\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "atomicNumberZ",
                    "fromN",
                    "toN",
                    "process",
                    "lowerN",
                    "upperN",
                    "energyEv",
                    "energyJ",
                    "frequencyHz",
                    "wavelengthM",
                    "wavelengthNm",
                    "waveNumberPerM",
                    "seriesName",
                    "lineName",
                    "region",
                    "displayColor"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeSpectralTransition } from 'fastnuclearquantum';\nreturn computeSpectralTransition(1, 3, 2);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "MaxSpectralLines"
              },
              "summary": "Số vạch phát ra từ mức n = 4.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeMaxSpectralLines(excitedLevelN: number, atomicNumberZ?: number): Readonly<{ readonly kind: \"max-spectral-lines\"; } & { readonly excitedLevelN: number; readonly totalLines: number; readonly lymanCount: number; readonly balmerCount: number; readonly paschenCount: number; readonly higherCount: number; readonly transitions: readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]; }>",
                "parameters": [
                  {
                    "name": "excitedLevelN",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"max-spectral-lines\"; } & { readonly excitedLevelN: number; readonly totalLines: number; readonly lymanCount: number; readonly balmerCount: number; readonly paschenCount: number; readonly higherCount: number; readonly transitions: readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"max-spectral-lines\"; } & { readonly excitedLevelN: number; readonly totalLines: number; readonly lymanCount: number; readonly balmerCount: number; readonly paschenCount: number; readonly higherCount: number; readonly transitions: readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"max-spectral-lines\""
                  },
                  {
                    "name": "excitedLevelN",
                    "type": "number"
                  },
                  {
                    "name": "totalLines",
                    "type": "number"
                  },
                  {
                    "name": "lymanCount",
                    "type": "number"
                  },
                  {
                    "name": "balmerCount",
                    "type": "number"
                  },
                  {
                    "name": "paschenCount",
                    "type": "number"
                  },
                  {
                    "name": "higherCount",
                    "type": "number"
                  },
                  {
                    "name": "transitions",
                    "type": "readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "excitedLevelN",
                    "totalLines",
                    "lymanCount",
                    "balmerCount",
                    "paschenCount",
                    "higherCount",
                    "transitions"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeMaxSpectralLines } from 'fastnuclearquantum';\nreturn computeMaxSpectralLines(4);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"max-spectral-lines\"; } & { readonly excitedLevelN: number; readonly totalLines: number; readonly lymanCount: number; readonly balmerCount: number; readonly paschenCount: number; readonly higherCount: number; readonly transitions: readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "XRaySpectrum"
              },
              "summary": "Bước sóng ngắn nhất của ống Cu-lít-giơ.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeXRaySpectrum(anodeVoltageV: number, xrayEfficiency?: number): Readonly<{ readonly kind: \"xray-spectrum\"; } & { readonly anodeVoltageV: number; readonly maxPhotonEnergyKeV: number; readonly maxPhotonEnergyJ: number; readonly maxFrequencyHz: number; readonly minWavelengthM: number; readonly minWavelengthNm: number; readonly minWavelengthPm: number; readonly electronImpactSpeedMs: number; readonly thermalPowerFraction: number; }>",
                "parameters": [
                  {
                    "name": "anodeVoltageV",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "xrayEfficiency",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"xray-spectrum\"; } & { readonly anodeVoltageV: number; readonly maxPhotonEnergyKeV: number; readonly maxPhotonEnergyJ: number; readonly maxFrequencyHz: number; readonly minWavelengthM: number; readonly minWavelengthNm: number; readonly minWavelengthPm: number; readonly electronImpactSpeedMs: number; readonly thermalPowerFraction: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"xray-spectrum\"; } & { readonly anodeVoltageV: number; readonly maxPhotonEnergyKeV: number; readonly maxPhotonEnergyJ: number; readonly maxFrequencyHz: number; readonly minWavelengthM: number; readonly minWavelengthNm: number; readonly minWavelengthPm: number; readonly electronImpactSpeedMs: number; readonly thermalPowerFraction: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"xray-spectrum\""
                  },
                  {
                    "name": "anodeVoltageV",
                    "type": "number"
                  },
                  {
                    "name": "maxPhotonEnergyKeV",
                    "type": "number"
                  },
                  {
                    "name": "maxPhotonEnergyJ",
                    "type": "number"
                  },
                  {
                    "name": "maxFrequencyHz",
                    "type": "number"
                  },
                  {
                    "name": "minWavelengthM",
                    "type": "number"
                  },
                  {
                    "name": "minWavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "minWavelengthPm",
                    "type": "number"
                  },
                  {
                    "name": "electronImpactSpeedMs",
                    "type": "number"
                  },
                  {
                    "name": "thermalPowerFraction",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "anodeVoltageV",
                    "maxPhotonEnergyKeV",
                    "maxPhotonEnergyJ",
                    "maxFrequencyHz",
                    "minWavelengthM",
                    "minWavelengthNm",
                    "minWavelengthPm",
                    "electronImpactSpeedMs",
                    "thermalPowerFraction"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeXRaySpectrum } from 'fastnuclearquantum';\nreturn computeXRaySpectrum(30000, 0.01);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"xray-spectrum\"; } & { readonly anodeVoltageV: number; readonly maxPhotonEnergyKeV: number; readonly maxPhotonEnergyJ: number; readonly maxFrequencyHz: number; readonly minWavelengthM: number; readonly minWavelengthNm: number; readonly minWavelengthPm: number; readonly electronImpactSpeedMs: number; readonly thermalPowerFraction: number; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "classifySpectralRegion"
              },
              "summary": "Xếp ba bước sóng vào vùng phổ.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "classifySpectralRegion(wavelengthM: number): SpectralRegion",
                "parameters": [
                  {
                    "name": "wavelengthM",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "SpectralRegion"
              },
              "outputContract": {
                "kind": "string",
                "typeName": "SpectralRegion",
                "fields": [],
                "runtime": {
                  "types": [
                    "string"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { classifySpectralRegion } from 'fastnuclearquantum';\nreturn [1e-10, 5.5e-7, 1e-5].map((m) => ({ wavelengthM: m, region: classifySpectralRegion(m) }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả SpectralRegion."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "wavelengthToVisibleColor"
              },
              "summary": "Màu hiển thị của bốn vạch Balmer.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "wavelengthToVisibleColor(wavelengthNm: number): string",
                "parameters": [
                  {
                    "name": "wavelengthNm",
                    "type": "number",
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
              "exampleCode": "import { wavelengthToVisibleColor } from 'fastnuclearquantum';\nreturn [656, 486, 434, 410].map((nm) => ({ nm, color: wavelengthToVisibleColor(nm) }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "Nucleus"
              },
              "summary": "Hạt nhân urani-238.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createNucleus(id: Identifier, input: NucleusInput): NucleusEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "NucleusInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"nucleus\""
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
                    "symbol",
                    "atomicNumberZ",
                    "massNumberA",
                    "neutronNumberN",
                    "restMassU",
                    "restMassKg",
                    "radiusM",
                    "radiusFm",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createNucleus } from 'fastnuclearquantum';\nreturn createNucleus('u238', { symbol: 'U', atomicNumberZ: 92, massNumberA: 238, restMassU: 238.0508 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả NucleusEntity."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "analyze",
                "targetObject": "NuclearStructure"
              },
              "summary": "Bán kính và khối lượng riêng hạt nhân vàng.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeNuclearStructure(nucleus: NucleusEntity): Readonly<{ readonly kind: \"nuclear-structure\"; } & { readonly symbol: string; readonly atomicNumberZ: number; readonly neutronNumberN: number; readonly massNumberA: number; readonly nToZRatio: number; readonly radiusM: number; readonly radiusFm: number; readonly volumeM3: number; readonly nuclearDensityKgPerM3: number; }>",
                "parameters": [
                  {
                    "name": "nucleus",
                    "type": "NucleusEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"nuclear-structure\"; } & { readonly symbol: string; readonly atomicNumberZ: number; readonly neutronNumberN: number; readonly massNumberA: number; readonly nToZRatio: number; readonly radiusM: number; readonly radiusFm: number; readonly volumeM3: number; readonly nuclearDensityKgPerM3: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"nuclear-structure\"; } & { readonly symbol: string; readonly atomicNumberZ: number; readonly neutronNumberN: number; readonly massNumberA: number; readonly nToZRatio: number; readonly radiusM: number; readonly radiusFm: number; readonly volumeM3: number; readonly nuclearDensityKgPerM3: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"nuclear-structure\""
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "neutronNumberN",
                    "type": "number"
                  },
                  {
                    "name": "massNumberA",
                    "type": "number"
                  },
                  {
                    "name": "nToZRatio",
                    "type": "number"
                  },
                  {
                    "name": "radiusM",
                    "type": "number"
                  },
                  {
                    "name": "radiusFm",
                    "type": "number"
                  },
                  {
                    "name": "volumeM3",
                    "type": "number"
                  },
                  {
                    "name": "nuclearDensityKgPerM3",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "symbol",
                    "atomicNumberZ",
                    "neutronNumberN",
                    "massNumberA",
                    "nToZRatio",
                    "radiusM",
                    "radiusFm",
                    "volumeM3",
                    "nuclearDensityKgPerM3"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createNucleus, analyzeNuclearStructure } from 'fastnuclearquantum';\nconst au = createNucleus('au', { symbol: 'Au', atomicNumberZ: 79, massNumberA: 197 });\nreturn analyzeNuclearStructure(au);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"nuclear-structure\"; } & { readonly symbol: string; readonly atomicNumberZ: number; readonly neutronNumberN: number; readonly massNumberA: number; readonly nToZRatio: number; readonly radiusM: number; readonly radiusFm: number; readonly volumeM3: number; readonly nuclearDensityKgPerM3: number; }>."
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
              "importSource": "package",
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
                "signature": "computeBindingEnergy(nucleus: NucleusEntity): Readonly<{ readonly kind: \"binding-energy\"; } & { readonly symbol: string; readonly atomicNumberZ: number; readonly massNumberA: number; readonly neutronNumberN: number; readonly constituentMassU: number; readonly restMassU: number; readonly massDefectU: number; readonly massDefectKg: number; readonly bindingEnergyMeV: number; readonly bindingEnergyJ: number; readonly bindingEnergyPerNucleonMeV: number; }>",
                "parameters": [
                  {
                    "name": "nucleus",
                    "type": "NucleusEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"binding-energy\"; } & { readonly symbol: string; readonly atomicNumberZ: number; readonly massNumberA: number; readonly neutronNumberN: number; readonly constituentMassU: number; readonly restMassU: number; readonly massDefectU: number; readonly massDefectKg: number; readonly bindingEnergyMeV: number; readonly bindingEnergyJ: number; readonly bindingEnergyPerNucleonMeV: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"binding-energy\"; } & { readonly symbol: string; readonly atomicNumberZ: number; readonly massNumberA: number; readonly neutronNumberN: number; readonly constituentMassU: number; readonly restMassU: number; readonly massDefectU: number; readonly massDefectKg: number; readonly bindingEnergyMeV: number; readonly bindingEnergyJ: number; readonly bindingEnergyPerNucleonMeV: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"binding-energy\""
                  },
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
                    "name": "constituentMassU",
                    "type": "number"
                  },
                  {
                    "name": "restMassU",
                    "type": "number"
                  },
                  {
                    "name": "massDefectU",
                    "type": "number"
                  },
                  {
                    "name": "massDefectKg",
                    "type": "number"
                  },
                  {
                    "name": "bindingEnergyMeV",
                    "type": "number"
                  },
                  {
                    "name": "bindingEnergyJ",
                    "type": "number"
                  },
                  {
                    "name": "bindingEnergyPerNucleonMeV",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "symbol",
                    "atomicNumberZ",
                    "massNumberA",
                    "neutronNumberN",
                    "constituentMassU",
                    "restMassU",
                    "massDefectU",
                    "massDefectKg",
                    "bindingEnergyMeV",
                    "bindingEnergyJ",
                    "bindingEnergyPerNucleonMeV"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createNucleus, computeBindingEnergy, NUCLIDE_PRESETS } from 'fastnuclearquantum';\n\nconst pHe = NUCLIDE_PRESETS['He-4'];\nconst he4 = createNucleus('He4', {\n  symbol: pHe.symbol,\n  atomicNumberZ: pHe.atomicNumberZ,\n  massNumberA: pHe.massNumberA,\n  restMassU: pHe.restMassU,\n});\nconst be = computeBindingEnergy(he4);\nreturn { bindingEnergyMeV: Number(be.bindingEnergyMeV.toFixed(2)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"binding-energy\"; } & { readonly symbol: string; readonly atomicNumberZ: number; readonly massNumberA: number; readonly neutronNumberN: number; readonly constituentMassU: number; readonly restMassU: number; readonly massDefectU: number; readonly massDefectKg: number; readonly bindingEnergyMeV: number; readonly bindingEnergyJ: number; readonly bindingEnergyPerNucleonMeV: number; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "compareNuclearStability"
              },
              "summary": "Xếp hạng độ bền vững ba hạt nhân.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "compareNuclearStability(nuclei: readonly NucleusEntity[]): Readonly<{ readonly kind: \"stability-comparison\"; } & { readonly ranked: readonly StabilityEntry[]; readonly mostStable: StabilityEntry; readonly leastStable: StabilityEntry; }>",
                "parameters": [
                  {
                    "name": "nuclei",
                    "type": "readonly NucleusEntity[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"stability-comparison\"; } & { readonly ranked: readonly StabilityEntry[]; readonly mostStable: StabilityEntry; readonly leastStable: StabilityEntry; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"stability-comparison\"; } & { readonly ranked: readonly StabilityEntry[]; readonly mostStable: StabilityEntry; readonly leastStable: StabilityEntry; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"stability-comparison\""
                  },
                  {
                    "name": "ranked",
                    "type": "readonly StabilityEntry[]"
                  },
                  {
                    "name": "mostStable",
                    "type": "StabilityEntry"
                  },
                  {
                    "name": "leastStable",
                    "type": "StabilityEntry"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "ranked",
                    "mostStable",
                    "leastStable"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createNucleus, compareNuclearStability } from 'fastnuclearquantum';\nconst li = createNucleus('li', { symbol: 'Li', atomicNumberZ: 3, massNumberA: 7 });\nconst fe = createNucleus('fe', { symbol: 'Fe', atomicNumberZ: 26, massNumberA: 56 });\nconst u = createNucleus('u', { symbol: 'U', atomicNumberZ: 92, massNumberA: 235 });\nreturn compareNuclearStability([li, fe, u]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"stability-comparison\"; } & { readonly ranked: readonly StabilityEntry[]; readonly mostStable: StabilityEntry; readonly leastStable: StabilityEntry; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "check",
                "targetObject": "NucleusMoreStable"
              },
              "summary": "Fe-56 có bền hơn U-235?",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isNucleusMoreStable(candidate: NucleusEntity, reference: NucleusEntity): boolean",
                "parameters": [
                  {
                    "name": "candidate",
                    "type": "NucleusEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "reference",
                    "type": "NucleusEntity",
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
              "exampleCode": "import { createNucleus, isNucleusMoreStable } from 'fastnuclearquantum';\nconst fe = createNucleus('fe', { symbol: 'Fe', atomicNumberZ: 26, massNumberA: 56 });\nconst u = createNucleus('u', { symbol: 'U', atomicNumberZ: 92, massNumberA: 235 });\nreturn isNucleusMoreStable(fe, u);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "NuclearReaction"
              },
              "summary": "Phản ứng Rơ-dơ-pho đầu tiên.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createNuclearReaction(id: Identifier, input: NuclearReactionInput): NuclearReactionEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "NuclearReactionInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                    "type": "\"fission\" | \"fusion\" | \"decay\" | \"transmutation\" | \"general\""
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
                    "type": "\"exothermic\" | \"endothermic\" | \"neutral\""
                  },
                  {
                    "name": "kind",
                    "type": "\"nuclear-reaction\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "reactants",
                    "products",
                    "reactionType",
                    "totalReactantA",
                    "totalReactantZ",
                    "totalProductA",
                    "totalProductZ",
                    "conservedA",
                    "conservedZ",
                    "massDeltaU",
                    "qValueMeV",
                    "classification",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createNucleus, createNuclearReaction } from 'fastnuclearquantum';\nconst a = createNucleus('a', { symbol: 'He', atomicNumberZ: 2, massNumberA: 4 });\nconst n14 = createNucleus('n14', { symbol: 'N', atomicNumberZ: 7, massNumberA: 14 });\nconst o17 = createNucleus('o17', { symbol: 'O', atomicNumberZ: 8, massNumberA: 17 });\nconst p = createNucleus('p', { symbol: 'H', atomicNumberZ: 1, massNumberA: 1 });\nreturn createNuclearReaction('rutherford', { reactants: [a, n14], products: [o17, p], reactionType: 'transmutation' });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả NuclearReactionEntity."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "balanceNuclearReaction"
              },
              "summary": "Tìm hạt còn thiếu khi Be-9 bắt α.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "balanceNuclearReaction(reactants: readonly NucleusEntity[], knownProducts: readonly NucleusEntity[]): Readonly<{ readonly kind: \"reaction-balance\"; } & { readonly isBalanced: boolean; readonly totalReactantA: number; readonly totalReactantZ: number; readonly totalProductA: number; readonly totalProductZ: number; readonly deltaA: number; readonly deltaZ: number; readonly missingProduct: MissingNucleusSpec | null; }>",
                "parameters": [
                  {
                    "name": "reactants",
                    "type": "readonly NucleusEntity[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "knownProducts",
                    "type": "readonly NucleusEntity[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"reaction-balance\"; } & { readonly isBalanced: boolean; readonly totalReactantA: number; readonly totalReactantZ: number; readonly totalProductA: number; readonly totalProductZ: number; readonly deltaA: number; readonly deltaZ: number; readonly missingProduct: MissingNucleusSpec | null; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"reaction-balance\"; } & { readonly isBalanced: boolean; readonly totalReactantA: number; readonly totalReactantZ: number; readonly totalProductA: number; readonly totalProductZ: number; readonly deltaA: number; readonly deltaZ: number; readonly missingProduct: MissingNucleusSpec | null; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"reaction-balance\""
                  },
                  {
                    "name": "isBalanced",
                    "type": "boolean"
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
                    "name": "deltaA",
                    "type": "number"
                  },
                  {
                    "name": "deltaZ",
                    "type": "number"
                  },
                  {
                    "name": "missingProduct",
                    "type": "MissingNucleusSpec | null"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "isBalanced",
                    "totalReactantA",
                    "totalReactantZ",
                    "totalProductA",
                    "totalProductZ",
                    "deltaA",
                    "deltaZ",
                    "missingProduct"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createNucleus, balanceNuclearReaction } from 'fastnuclearquantum';\nconst a = createNucleus('a', { symbol: 'He', atomicNumberZ: 2, massNumberA: 4 });\nconst be = createNucleus('be', { symbol: 'Be', atomicNumberZ: 4, massNumberA: 9 });\nconst c = createNucleus('c', { symbol: 'C', atomicNumberZ: 6, massNumberA: 12 });\nreturn balanceNuclearReaction([a, be], [c]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"reaction-balance\"; } & { readonly isBalanced: boolean; readonly totalReactantA: number; readonly totalReactantZ: number; readonly totalProductA: number; readonly totalProductZ: number; readonly deltaA: number; readonly deltaZ: number; readonly missingProduct: MissingNucleusSpec | null; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "check",
                "targetObject": "ReactionBalanced"
              },
              "summary": "Phản ứng D–T có bảo toàn A và Z?",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isReactionBalanced(reaction: NuclearReactionEntity): boolean",
                "parameters": [
                  {
                    "name": "reaction",
                    "type": "NuclearReactionEntity",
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
              "exampleCode": "import { createNucleus, createNuclearReaction, isReactionBalanced } from 'fastnuclearquantum';\nconst d = createNucleus('d', { symbol: 'H', atomicNumberZ: 1, massNumberA: 2 });\nconst t = createNucleus('t', { symbol: 'H', atomicNumberZ: 1, massNumberA: 3 });\nconst he = createNucleus('he', { symbol: 'He', atomicNumberZ: 2, massNumberA: 4 });\nconst n = createNucleus('n', { symbol: 'n', atomicNumberZ: 0, massNumberA: 1 });\nconst fusion = createNuclearReaction('dt', { reactants: [d, t], products: [he, n], reactionType: 'fusion' });\nreturn isReactionBalanced(fusion);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "ReactionEnergy"
              },
              "summary": "Năng lượng tỏa ra theo độ hụt khối.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeReactionEnergy(input: ReactionEnergyInput): Readonly<{ readonly kind: \"reaction-energy\"; } & { readonly method: \"binding-energy\" | \"mass\" | \"kinetic-energy\"; readonly qValueMeV: number; readonly qValueJ: number; readonly classification: \"exothermic\" | \"endothermic\" | \"neutral\"; readonly energyPerMoleKJ: number; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ReactionEnergyInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"reaction-energy\"; } & { readonly method: \"binding-energy\" | \"mass\" | \"kinetic-energy\"; readonly qValueMeV: number; readonly qValueJ: number; readonly classification: \"exothermic\" | \"endothermic\" | \"neutral\"; readonly energyPerMoleKJ: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"reaction-energy\"; } & { readonly method: \"binding-energy\" | \"mass\" | \"kinetic-energy\"; readonly qValueMeV: number; readonly qValueJ: number; readonly classification: \"exothermic\" | \"endothermic\" | \"neutral\"; readonly energyPerMoleKJ: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"reaction-energy\""
                  },
                  {
                    "name": "method",
                    "type": "\"binding-energy\" | \"mass\" | \"kinetic-energy\""
                  },
                  {
                    "name": "qValueMeV",
                    "type": "number"
                  },
                  {
                    "name": "qValueJ",
                    "type": "number"
                  },
                  {
                    "name": "classification",
                    "type": "\"exothermic\" | \"endothermic\" | \"neutral\""
                  },
                  {
                    "name": "energyPerMoleKJ",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "method",
                    "qValueMeV",
                    "qValueJ",
                    "classification",
                    "energyPerMoleKJ"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeReactionEnergy } from 'fastnuclearquantum';\nreturn computeReactionEnergy({ reactantMassesU: [2.0141, 3.01605], productMassesU: [4.0026, 1.00866] });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"reaction-energy\"; } & { readonly method: \"binding-energy\" | \"mass\" | \"kinetic-energy\"; readonly qValueMeV: number; readonly qValueJ: number; readonly classification: \"exothermic\" | \"endothermic\" | \"neutral\"; readonly energyPerMoleKJ: number; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "check",
                "targetObject": "ExothermicReaction"
              },
              "summary": "Phản ứng D–T tỏa hay thu năng lượng?",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isExothermicReaction(reaction: NuclearReactionEntity): boolean",
                "parameters": [
                  {
                    "name": "reaction",
                    "type": "NuclearReactionEntity",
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
              "exampleCode": "import { createNucleus, createNuclearReaction, isExothermicReaction } from 'fastnuclearquantum';\nconst d = createNucleus('d', { symbol: 'H', atomicNumberZ: 1, massNumberA: 2 });\nconst t = createNucleus('t', { symbol: 'H', atomicNumberZ: 1, massNumberA: 3 });\nconst he = createNucleus('he', { symbol: 'He', atomicNumberZ: 2, massNumberA: 4 });\nconst n = createNucleus('n', { symbol: 'n', atomicNumberZ: 0, massNumberA: 1 });\nconst fusion = createNuclearReaction('dt', { reactants: [d, t], products: [he, n], reactionType: 'fusion' });\nreturn isExothermicReaction(fusion);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "ReactionKinematics"
              },
              "summary": "Động năng các hạt sản phẩm.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeReactionKinematics(input: ReactionKinematicsInput): Readonly<{ readonly kind: \"reaction-kinematics\"; } & { readonly kineticProjectileMeV: number; readonly qValueMeV: number; readonly totalOutgoingKineticMeV: number; readonly kineticCMeV: number; readonly kineticDMeV: number; readonly momentumProjectileMeVPerC: number; readonly momentumCMeVPerC: number; readonly momentumDMeVPerC: number; readonly angleCDeg: number; readonly angleDDeg: number; readonly openingAngleDeg: number; readonly thresholdKineticMeV: number; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ReactionKinematicsInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"reaction-kinematics\"; } & { readonly kineticProjectileMeV: number; readonly qValueMeV: number; readonly totalOutgoingKineticMeV: number; readonly kineticCMeV: number; readonly kineticDMeV: number; readonly momentumProjectileMeVPerC: number; readonly momentumCMeVPerC: number; readonly momentumDMeVPerC: number; readonly angleCDeg: number; readonly angleDDeg: number; readonly openingAngleDeg: number; readonly thresholdKineticMeV: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"reaction-kinematics\"; } & { readonly kineticProjectileMeV: number; readonly qValueMeV: number; readonly totalOutgoingKineticMeV: number; readonly kineticCMeV: number; readonly kineticDMeV: number; readonly momentumProjectileMeVPerC: number; readonly momentumCMeVPerC: number; readonly momentumDMeVPerC: number; readonly angleCDeg: number; readonly angleDDeg: number; readonly openingAngleDeg: number; readonly thresholdKineticMeV: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"reaction-kinematics\""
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
                    "name": "totalOutgoingKineticMeV",
                    "type": "number"
                  },
                  {
                    "name": "kineticCMeV",
                    "type": "number"
                  },
                  {
                    "name": "kineticDMeV",
                    "type": "number"
                  },
                  {
                    "name": "momentumProjectileMeVPerC",
                    "type": "number"
                  },
                  {
                    "name": "momentumCMeVPerC",
                    "type": "number"
                  },
                  {
                    "name": "momentumDMeVPerC",
                    "type": "number"
                  },
                  {
                    "name": "angleCDeg",
                    "type": "number"
                  },
                  {
                    "name": "angleDDeg",
                    "type": "number"
                  },
                  {
                    "name": "openingAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "thresholdKineticMeV",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "kineticProjectileMeV",
                    "qValueMeV",
                    "totalOutgoingKineticMeV",
                    "kineticCMeV",
                    "kineticDMeV",
                    "momentumProjectileMeVPerC",
                    "momentumCMeVPerC",
                    "momentumDMeVPerC",
                    "angleCDeg",
                    "angleDDeg",
                    "openingAngleDeg",
                    "thresholdKineticMeV"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeReactionKinematics } from 'fastnuclearquantum';\nreturn computeReactionKinematics({ massProjectileU: 1.0073, massTargetU: 7.0144, massProductCU: 4.0015, massProductDU: 4.0015, kineticProjectileMeV: 1.6, qValueMeV: 17.4, angleCDeg: 90 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"reaction-kinematics\"; } & { readonly kineticProjectileMeV: number; readonly qValueMeV: number; readonly totalOutgoingKineticMeV: number; readonly kineticCMeV: number; readonly kineticDMeV: number; readonly momentumProjectileMeVPerC: number; readonly momentumCMeVPerC: number; readonly momentumDMeVPerC: number; readonly angleCDeg: number; readonly angleDDeg: number; readonly openingAngleDeg: number; readonly thresholdKineticMeV: number; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "FissionFusionYield"
              },
              "summary": "Năng lượng từ 1 kg U-235.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeFissionFusionYield(input: FissionFusionYieldInput): Readonly<{ readonly kind: \"fission-fusion-yield\"; } & { readonly nucleiCount: number; readonly totalEnergyMeV: number; readonly totalEnergyJ: number; readonly totalEnergyMWh: number; readonly usefulEnergyJ: number; readonly equivalentCoalKg: number; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "FissionFusionYieldInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"fission-fusion-yield\"; } & { readonly nucleiCount: number; readonly totalEnergyMeV: number; readonly totalEnergyJ: number; readonly totalEnergyMWh: number; readonly usefulEnergyJ: number; readonly equivalentCoalKg: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"fission-fusion-yield\"; } & { readonly nucleiCount: number; readonly totalEnergyMeV: number; readonly totalEnergyJ: number; readonly totalEnergyMWh: number; readonly usefulEnergyJ: number; readonly equivalentCoalKg: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fission-fusion-yield\""
                  },
                  {
                    "name": "nucleiCount",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergyMeV",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergyJ",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergyMWh",
                    "type": "number"
                  },
                  {
                    "name": "usefulEnergyJ",
                    "type": "number"
                  },
                  {
                    "name": "equivalentCoalKg",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "nucleiCount",
                    "totalEnergyMeV",
                    "totalEnergyJ",
                    "totalEnergyMWh",
                    "usefulEnergyJ",
                    "equivalentCoalKg"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeFissionFusionYield } from 'fastnuclearquantum';\nreturn computeFissionFusionYield({ energyPerEventMeV: 200, fuelMassG: 1000, molarMassGPerMol: 235, efficiency: 0.33 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"fission-fusion-yield\"; } & { readonly nucleiCount: number; readonly totalEnergyMeV: number; readonly totalEnergyJ: number; readonly totalEnergyMWh: number; readonly usefulEnergyJ: number; readonly equivalentCoalKg: number; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "RadioactiveSample"
              },
              "summary": "Mẫu 10^20 hạt nhân Po-210.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createRadioactiveSample(id: Identifier, input: RadioactiveSampleInput): RadioactiveSampleEntity",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "RadioactiveSampleInput",
                    "required": true,
                    "description": ""
                  }
                ],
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
                  },
                  {
                    "name": "kind",
                    "type": "\"radioactive-sample\""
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
                    "isotope",
                    "atomicNumberZ",
                    "massNumberA",
                    "halfLifeS",
                    "decayConstantPerS",
                    "meanLifetimeS",
                    "initialCountN0",
                    "initialMassG",
                    "molarMassGPerMol",
                    "initialActivityBq",
                    "initialActivityCi",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRadioactiveSample } from 'fastnuclearquantum';\nreturn createRadioactiveSample('po', { isotope: 'Po-210', atomicNumberZ: 84, massNumberA: 210, halfLifeS: 138.4 * 86400, initialCountN0: 1e20 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả RadioactiveSampleEntity."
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
              "importSource": "package",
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
                "signature": "computeRadioactiveDecay(sample: RadioactiveSampleEntity, elapsedTimeS: number): Readonly<{ readonly kind: \"radioactive-decay\"; } & { readonly isotope: string; readonly elapsedTimeS: number; readonly halfLivesElapsed: number; readonly fractionRemaining: number; readonly fractionDecayed: number; readonly remainingCountN: number; readonly decayedCountDeltaN: number; readonly remainingMassG: number; readonly decayedMassG: number; readonly activityBq: number; readonly activityCi: number; readonly daughterToParentCountRatio: number; }>",
                "parameters": [
                  {
                    "name": "sample",
                    "type": "RadioactiveSampleEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "elapsedTimeS",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"radioactive-decay\"; } & { readonly isotope: string; readonly elapsedTimeS: number; readonly halfLivesElapsed: number; readonly fractionRemaining: number; readonly fractionDecayed: number; readonly remainingCountN: number; readonly decayedCountDeltaN: number; readonly remainingMassG: number; readonly decayedMassG: number; readonly activityBq: number; readonly activityCi: number; readonly daughterToParentCountRatio: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"radioactive-decay\"; } & { readonly isotope: string; readonly elapsedTimeS: number; readonly halfLivesElapsed: number; readonly fractionRemaining: number; readonly fractionDecayed: number; readonly remainingCountN: number; readonly decayedCountDeltaN: number; readonly remainingMassG: number; readonly decayedMassG: number; readonly activityBq: number; readonly activityCi: number; readonly daughterToParentCountRatio: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"radioactive-decay\""
                  },
                  {
                    "name": "isotope",
                    "type": "string"
                  },
                  {
                    "name": "elapsedTimeS",
                    "type": "number"
                  },
                  {
                    "name": "halfLivesElapsed",
                    "type": "number"
                  },
                  {
                    "name": "fractionRemaining",
                    "type": "number"
                  },
                  {
                    "name": "fractionDecayed",
                    "type": "number"
                  },
                  {
                    "name": "remainingCountN",
                    "type": "number"
                  },
                  {
                    "name": "decayedCountDeltaN",
                    "type": "number"
                  },
                  {
                    "name": "remainingMassG",
                    "type": "number"
                  },
                  {
                    "name": "decayedMassG",
                    "type": "number"
                  },
                  {
                    "name": "activityBq",
                    "type": "number"
                  },
                  {
                    "name": "activityCi",
                    "type": "number"
                  },
                  {
                    "name": "daughterToParentCountRatio",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "isotope",
                    "elapsedTimeS",
                    "halfLivesElapsed",
                    "fractionRemaining",
                    "fractionDecayed",
                    "remainingCountN",
                    "decayedCountDeltaN",
                    "remainingMassG",
                    "decayedMassG",
                    "activityBq",
                    "activityCi",
                    "daughterToParentCountRatio"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createRadioactiveSample, computeRadioactiveDecay, PHYSICS_CONSTANTS } from 'fastnuclearquantum';\n\nconst halfLifeS = 5730 * PHYSICS_CONSTANTS.year_s;\nconst sample = createRadioactiveSample('c14_sample', {\n  isotope: 'C-14',\n  atomicNumberZ: 6,\n  massNumberA: 14,\n  halfLifeS,\n  initialMassG: 10,\n});\nconst after2T = computeRadioactiveDecay(sample, 2 * halfLifeS);\nreturn { fractionRemaining: Number(after2T.fractionRemaining.toFixed(2)) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"radioactive-decay\"; } & { readonly isotope: string; readonly elapsedTimeS: number; readonly halfLivesElapsed: number; readonly fractionRemaining: number; readonly fractionDecayed: number; readonly remainingCountN: number; readonly decayedCountDeltaN: number; readonly remainingMassG: number; readonly decayedMassG: number; readonly activityBq: number; readonly activityCi: number; readonly daughterToParentCountRatio: number; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "DecayChain"
              },
              "summary": "Số phóng xạ α, β⁻ từ U-238 đến Pb-206.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeDecayChain(parent: NucleusEntity, daughter: NucleusEntity): Readonly<{ readonly kind: \"decay-chain\"; } & { readonly parentSymbol: string; readonly daughterSymbol: string; readonly alphaCount: number; readonly betaMinusCount: number; readonly betaPlusCount: number; readonly netBetaType: \"beta-minus\" | \"beta-plus\" | \"none\"; readonly totalDecays: number; readonly equation: string; }>",
                "parameters": [
                  {
                    "name": "parent",
                    "type": "NucleusEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "daughter",
                    "type": "NucleusEntity",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"decay-chain\"; } & { readonly parentSymbol: string; readonly daughterSymbol: string; readonly alphaCount: number; readonly betaMinusCount: number; readonly betaPlusCount: number; readonly netBetaType: \"beta-minus\" | \"beta-plus\" | \"none\"; readonly totalDecays: number; readonly equation: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"decay-chain\"; } & { readonly parentSymbol: string; readonly daughterSymbol: string; readonly alphaCount: number; readonly betaMinusCount: number; readonly betaPlusCount: number; readonly netBetaType: \"beta-minus\" | \"beta-plus\" | \"none\"; readonly totalDecays: number; readonly equation: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"decay-chain\""
                  },
                  {
                    "name": "parentSymbol",
                    "type": "string"
                  },
                  {
                    "name": "daughterSymbol",
                    "type": "string"
                  },
                  {
                    "name": "alphaCount",
                    "type": "number"
                  },
                  {
                    "name": "betaMinusCount",
                    "type": "number"
                  },
                  {
                    "name": "betaPlusCount",
                    "type": "number"
                  },
                  {
                    "name": "netBetaType",
                    "type": "\"beta-minus\" | \"beta-plus\" | \"none\""
                  },
                  {
                    "name": "totalDecays",
                    "type": "number"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "parentSymbol",
                    "daughterSymbol",
                    "alphaCount",
                    "betaMinusCount",
                    "betaPlusCount",
                    "netBetaType",
                    "totalDecays",
                    "equation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createNucleus, computeDecayChain } from 'fastnuclearquantum';\nconst u = createNucleus('u', { symbol: 'U', atomicNumberZ: 92, massNumberA: 238 });\nconst pb = createNucleus('pb', { symbol: 'Pb', atomicNumberZ: 82, massNumberA: 206 });\nreturn computeDecayChain(u, pb);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"decay-chain\"; } & { readonly parentSymbol: string; readonly daughterSymbol: string; readonly alphaCount: number; readonly betaMinusCount: number; readonly betaPlusCount: number; readonly netBetaType: \"beta-minus\" | \"beta-plus\" | \"none\"; readonly totalDecays: number; readonly equation: string; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "RadiometricAge"
              },
              "summary": "Định tuổi mẫu gỗ bằng C-14.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeRadiometricAge(input: RadiometricAgeInput): Readonly<{ readonly kind: \"radiometric-age\"; } & { readonly ageS: number; readonly ageDays: number; readonly ageYears: number; readonly halfLivesElapsed: number; readonly remainingFraction: number; readonly method: \"remaining-fraction\" | \"activity-ratio\" | \"daughter-parent-ratio\"; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "RadiometricAgeInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"radiometric-age\"; } & { readonly ageS: number; readonly ageDays: number; readonly ageYears: number; readonly halfLivesElapsed: number; readonly remainingFraction: number; readonly method: \"remaining-fraction\" | \"activity-ratio\" | \"daughter-parent-ratio\"; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"radiometric-age\"; } & { readonly ageS: number; readonly ageDays: number; readonly ageYears: number; readonly halfLivesElapsed: number; readonly remainingFraction: number; readonly method: \"remaining-fraction\" | \"activity-ratio\" | \"daughter-parent-ratio\"; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"radiometric-age\""
                  },
                  {
                    "name": "ageS",
                    "type": "number"
                  },
                  {
                    "name": "ageDays",
                    "type": "number"
                  },
                  {
                    "name": "ageYears",
                    "type": "number"
                  },
                  {
                    "name": "halfLivesElapsed",
                    "type": "number"
                  },
                  {
                    "name": "remainingFraction",
                    "type": "number"
                  },
                  {
                    "name": "method",
                    "type": "\"remaining-fraction\" | \"activity-ratio\" | \"daughter-parent-ratio\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "ageS",
                    "ageDays",
                    "ageYears",
                    "halfLivesElapsed",
                    "remainingFraction",
                    "method"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeRadiometricAge } from 'fastnuclearquantum';\nreturn computeRadiometricAge({ halfLifeS: 5730 * 31557600, remainingFraction: 0.25 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"radiometric-age\"; } & { readonly ageS: number; readonly ageDays: number; readonly ageYears: number; readonly halfLivesElapsed: number; readonly remainingFraction: number; readonly method: \"remaining-fraction\" | \"activity-ratio\" | \"daughter-parent-ratio\"; }>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "convert",
                "targetObject": "Activity"
              },
              "summary": "Đổi 2 mCi sang MBq.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "convertActivity(value: number, from: ActivityUnit, to: ActivityUnit): number",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "from",
                    "type": "ActivityUnit",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "to",
                    "type": "ActivityUnit",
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
              "exampleCode": "import { convertActivity } from 'fastnuclearquantum';\nreturn convertActivity(2, 'mCi', 'MBq');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "convert",
                "targetObject": "Energy"
              },
              "summary": "Đổi công thoát 4,5 eV sang jun.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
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
              "exampleCode": "import { convertEnergy } from 'fastnuclearquantum';\nreturn convertEnergy(4.5, 'eV', 'J');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "convert",
                "targetObject": "Length"
              },
              "summary": "Đổi bán kính Bo sang nanômét.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "convertLength(value: number, from: LengthUnit, to: LengthUnit): number",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "from",
                    "type": "LengthUnit",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "to",
                    "type": "LengthUnit",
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
              "exampleCode": "import { convertLength } from 'fastnuclearquantum';\nreturn convertLength(0.529, 'A', 'nm');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "convert",
                "targetObject": "Mass"
              },
              "summary": "Đổi khối lượng prôtôn từ u sang MeV/c².",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "convertMass(value: number, from: MassUnit, to: MassUnit): number",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "from",
                    "type": "MassUnit",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "to",
                    "type": "MassUnit",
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
              "exampleCode": "import { convertMass } from 'fastnuclearquantum';\nreturn convertMass(1.007276, 'u', 'MeV_c2');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "convert",
                "targetObject": "Time"
              },
              "summary": "Đổi chu kỳ bán rã Co-60 sang ngày.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "convertTime(value: number, from: TimeUnit, to: TimeUnit): number",
                "parameters": [
                  {
                    "name": "value",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "from",
                    "type": "TimeUnit",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "to",
                    "type": "TimeUnit",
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
              "exampleCode": "import { convertTime } from 'fastnuclearquantum';\nreturn convertTime(5.27, 'year', 'day');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Lớp trục tần số – động năng cực đại.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "axesLayer(viewport: Viewport, theme?: ThemeId | ThemeSpec, options?: AxesLayerOptions): SceneLayer",
                "parameters": [
                  {
                    "name": "viewport",
                    "type": "Viewport",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "theme",
                    "type": "ThemeId | ThemeSpec",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "AxesLayerOptions",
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
              "exampleCode": "import { axesLayer, fitViewport, buildScene } from 'fastnuclearquantum/ir';\nimport { renderSvg } from 'fastnuclearquantum/svg';\nconst viewport = fitViewport({ x: [0, 15], y: [-3, 5] }, { width: 500, height: 320 });\nconst axes = axesLayer(viewport, 'sgk-vietnam', { xLabel: 'f (10^14 Hz)', yLabel: 'Wđ max (eV)', grid: true });\nreturn renderSvg(buildScene([axes], { width: 500, height: 320 }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Chú giải hạt nhân mẹ và con.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "legendLayer(items: readonly LegendItem[], theme?: ThemeId | ThemeSpec, options?: { readonly x?: number | undefined; readonly y?: number | undefined; readonly id?: Identifier | undefined; }): SceneLayer",
                "parameters": [
                  {
                    "name": "items",
                    "type": "readonly LegendItem[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "theme",
                    "type": "ThemeId | ThemeSpec",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly x?: number | undefined; readonly y?: number | undefined; readonly id?: Identifier | undefined; }",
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
              "exampleCode": "import { legendLayer, buildScene } from 'fastnuclearquantum/ir';\nimport { renderSvg } from 'fastnuclearquantum/svg';\nconst legend = legendLayer([{ label: 'Mẹ N(t)', color: '#1d4ed8' }, { label: 'Con N(t)', color: '#b45309' }], 'nordic-textbook', { x: 24, y: 24 });\nreturn renderSvg(buildScene([legend]));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Tự vẽ ba mức năng lượng.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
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
                    "type": "(p: Omit<LinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(p: Omit<PolylinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(p: Omit<CirclePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(p: Omit<RectPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolygon",
                    "type": "(p: Omit<PolygonPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArrow",
                    "type": "(p: Omit<ArrowPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArc",
                    "type": "(p: Omit<ArcPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(p: Omit<TextPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addLatexLabel",
                    "type": "(label: LatexLabel) => SceneBuilder"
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
              "exampleCode": "import { createSceneBuilder } from 'fastnuclearquantum/ir';\nimport { renderSvg } from 'fastnuclearquantum/svg';\nconst builder = createSceneBuilder({ width: 400, height: 300 }).setViewport({ x: [0, 10], y: [-14, 1] });\n[-13.6, -3.4, -1.51].forEach((e, i) => builder\n  .addLine({ id: 'level' + i, from: [2, e], to: [8, e] })\n  .addText({ id: 'label' + i, at: [8.3, e], text: 'n=' + (i + 1) }));\nreturn renderSvg(builder.build());",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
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
                "signature": "buildBohrEnergyScene(options?: BohrSceneOptions): SceneIR",
                "parameters": [
                  {
                    "name": "options",
                    "type": "BohrSceneOptions",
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
              "exampleCode": "import { buildBohrEnergyScene } from 'fastnuclearquantum/ir';\nimport { renderSvg } from 'fastnuclearquantum/svg';\n\nconst scene = buildBohrEnergyScene({ atomicNumberZ: 1, maxLevelN: 5, theme: 'sgk-vietnam' });\nreturn { svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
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
                "signature": "buildPhotoelectricScene(options: PhotoelectricSceneOptions): SceneIR",
                "parameters": [
                  {
                    "name": "options",
                    "type": "PhotoelectricSceneOptions",
                    "required": true,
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
              "exampleCode": "import { createPhotocell, createPhoton } from 'fastnuclearquantum';\nimport { buildPhotoelectricScene } from 'fastnuclearquantum/ir';\nimport { renderSvg } from 'fastnuclearquantum/svg';\n\nconst cell = createPhotocell('cell_K', { material: 'K', workFunctionEv: 2.29 });\nconst ph = createPhoton('ph_400', { wavelengthNm: 400 });\nconst scene = buildPhotoelectricScene({ photocell: cell, photon: ph, mode: 'kinetic-frequency' });\nreturn { svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "RadioactiveDecayScene"
              },
              "summary": "Đồ thị phân rã C-14 kèm hạt nhân con.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildRadioactiveDecayScene(options: RadioactiveDecaySceneOptions): SceneIR",
                "parameters": [
                  {
                    "name": "options",
                    "type": "RadioactiveDecaySceneOptions",
                    "required": true,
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
              "exampleCode": "import { createRadioactiveSample } from 'fastnuclearquantum';\nimport { buildRadioactiveDecayScene } from 'fastnuclearquantum/ir';\nconst c14 = createRadioactiveSample('c14', { isotope: 'C-14', atomicNumberZ: 6, massNumberA: 14, halfLifeS: 5730 * 31557600, initialMassG: 1 });\nreturn buildRadioactiveDecayScene({ sample: c14, maxHalfLives: 3, showDaughterCurve: true });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "NuclearReactionScene"
              },
              "summary": "Sơ đồ phản ứng nhiệt hạch D–T.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildNuclearReactionScene(options: NuclearReactionSceneOptions): SceneIR",
                "parameters": [
                  {
                    "name": "options",
                    "type": "NuclearReactionSceneOptions",
                    "required": true,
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
              "exampleCode": "import { createNucleus, createNuclearReaction } from 'fastnuclearquantum';\nimport { buildNuclearReactionScene } from 'fastnuclearquantum/ir';\nconst d = createNucleus('d', { symbol: 'H', atomicNumberZ: 1, massNumberA: 2 });\nconst t = createNucleus('t', { symbol: 'H', atomicNumberZ: 1, massNumberA: 3 });\nconst he = createNucleus('he', { symbol: 'He', atomicNumberZ: 2, massNumberA: 4 });\nconst n = createNucleus('n', { symbol: 'n', atomicNumberZ: 0, massNumberA: 1 });\nconst fusion = createNuclearReaction('dt', { reactants: [d, t], products: [he, n], reactionType: 'fusion' });\nreturn buildNuclearReactionScene({ reaction: fusion, kineticProjectileMeV: 2, angleCDeg: 30 });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "BindingEnergyCurveScene"
              },
              "summary": "Đường cong năng lượng liên kết riêng.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildBindingEnergyCurveScene(options?: BindingCurveSceneOptions): SceneIR",
                "parameters": [
                  {
                    "name": "options",
                    "type": "BindingCurveSceneOptions",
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
              "exampleCode": "import { buildBindingEnergyCurveScene } from 'fastnuclearquantum/ir';\nreturn buildBindingEnergyCurveScene({ width: 720, height: 400, theme: 'ams-classic' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Dựng cảnh trực tiếp từ một tế bào quang điện.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildScene(input: readonly SceneLayer[] | RadioactiveSampleEntity | NuclearReactionEntity | PhotocellEntity, options?: SceneBuilderOptions & { readonly bounds?: Bounds2D | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "input",
                    "type": "readonly SceneLayer[] | RadioactiveSampleEntity | NuclearReactionEntity | PhotocellEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "SceneBuilderOptions & { readonly bounds?: Bounds2D | undefined; }",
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
              "exampleCode": "import { createPhotocell } from 'fastnuclearquantum';\nimport { buildScene } from 'fastnuclearquantum/ir';\nconst cell = createPhotocell('cs', { material: 'Cs', workFunctionEv: 1.9 });\nreturn buildScene(cell, { width: 600, height: 400 });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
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
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Vẽ quỹ đạo Bohr lên Canvas 2D.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/canvas) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/canvas",
                  "purpose": "Subpath export fastnuclearquantum/canvas"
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
              "exampleCode": "import { buildBohrEnergyScene } from 'fastnuclearquantum/ir';\nimport { renderCanvas } from 'fastnuclearquantum/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst scene = buildBohrEnergyScene({ atomicNumberZ: 1, maxLevelN: 4, transitions: [[4, 2]] });\nreturn { summary: renderCanvas(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Driver Canvas cho đường cong phân rã.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/canvas) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/canvas",
                  "purpose": "Subpath export fastnuclearquantum/canvas"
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
                    "name": "kind",
                    "type": "\"canvas-driver\""
                  },
                  {
                    "name": "render",
                    "type": "(scene: SceneIR, target: CanvasLike | Canvas2DContextLike, overrides?: CanvasRenderOptions | undefined) => CanvasRenderSummary"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind"
                  ]
                },
                "consumerHint": "Canvas 2D được vẽ lên target truyền vào; giá trị trả về là CanvasRenderSummary."
              },
              "exampleCode": "import { createRadioactiveSample } from 'fastnuclearquantum';\nimport { buildRadioactiveDecayScene } from 'fastnuclearquantum/ir';\nimport { CanvasDriver } from 'fastnuclearquantum/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst iodine = createRadioactiveSample('i131', { isotope: 'I-131', atomicNumberZ: 53, massNumberA: 131, halfLifeS: 8.02 * 86400, initialMassG: 2 });\nconst scene = buildRadioactiveDecayScene({ sample: iodine, maxHalfLives: 4 });\nreturn { summary: new CanvasDriver({ scale: 2 }).render(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Khớp trục số khối – năng lượng liên kết.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport(bounds: Bounds2D, size: { readonly width: number; readonly height: number; }, padding?: Partial<Viewport['padding']>): Viewport",
                "parameters": [
                  {
                    "name": "bounds",
                    "type": "Bounds2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "size",
                    "type": "{ readonly width: number; readonly height: number; }",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "padding",
                    "type": "Partial<Viewport['padding']>",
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
              "exampleCode": "import { fitViewport } from 'fastnuclearquantum/ir';\nreturn fitViewport({ x: [0, 240], y: [0, 10] }, { width: 640, height: 360 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Viewport."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Đổi đỉnh Fe-56 sang pixel.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toViewportPoint(point: Point2D, viewport: Viewport): Point2D",
                "parameters": [
                  {
                    "name": "point",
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastnuclearquantum/ir';\nconst viewport = fitViewport({ x: [0, 240], y: [0, 10] }, { width: 640, height: 360 });\nreturn { fe56: toViewportPoint([56, 8.79], viewport), u235: toViewportPoint([235, 7.59], viewport) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Point2D."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Chia trục thời gian theo ngày.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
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
              "exampleCode": "import { niceTicks } from 'fastnuclearquantum/ir';\nreturn { days: niceTicks(0, 40, 5), massGram: niceTicks(0, 2, 4) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly number[]."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Lấy nhãn LaTeX của sơ đồ Bohr.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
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
              "exampleCode": "import { buildBohrEnergyScene, getSceneLatexLabels } from 'fastnuclearquantum/ir';\nreturn { labels: getSceneLatexLabels(buildBohrEnergyScene({ maxLevelN: 3 })).map((l) => l.latex) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly LatexLabel[]."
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
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Chọn hạt nhân dưới con trỏ.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/ir) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/ir",
                  "purpose": "Subpath export fastnuclearquantum/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "hitTestScene(scene: SceneIR, screenPoint: Point2D, tolerancePx?: number): readonly HitTestResult[]",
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
                    "name": "tolerancePx",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "readonly HitTestResult[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly HitTestResult[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createSceneBuilder, hitTestScene, fitViewport, toViewportPoint } from 'fastnuclearquantum/ir';\nconst bounds = { x: [0, 10], y: [0, 10] };\nconst scene = createSceneBuilder({ width: 400, height: 400 }).setViewport(bounds)\n  .addCircle({ id: 'fe56', center: [4, 6], radiusPx: 8 })\n  .build();\nconst [top, right, bottom, left] = scene.viewport.padding;\nconst viewport = fitViewport(bounds, { width: 400, height: 400 }, { top, right, bottom, left });\nreturn hitTestScene(scene, toViewportPoint([4, 6], viewport), 10);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly HitTestResult[]."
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
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Xuất sơ đồ quang điện ra SVG.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/svg) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/svg",
                  "purpose": "Subpath export fastnuclearquantum/svg"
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
              "exampleCode": "import { createPhotocell, createPhoton } from 'fastnuclearquantum';\nimport { buildPhotoelectricScene } from 'fastnuclearquantum/ir';\nimport { renderSvg } from 'fastnuclearquantum/svg';\nconst cell = createPhotocell('cs', { material: 'Cs', workFunctionEv: 1.9 });\nconst scene = buildPhotoelectricScene({ photocell: cell, photon: createPhoton('p', { wavelengthNm: 400 }), mode: 'apparatus' });\nreturn renderSvg(scene, { title: 'Tế bào quang điện' });",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Driver SVG cho đường cong Wlk/A.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/svg) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/svg",
                  "purpose": "Subpath export fastnuclearquantum/svg"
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
                    "name": "kind",
                    "type": "\"svg-driver\""
                  },
                  {
                    "name": "renderToString",
                    "type": "(scene: SceneIR, overrides?: SvgRenderOptions | undefined) => string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind"
                  ]
                },
                "consumerHint": "Chuỗi <svg> hoàn chỉnh; nhúng trực tiếp hoặc ghi ra tệp."
              },
              "exampleCode": "import { buildBindingEnergyCurveScene } from 'fastnuclearquantum/ir';\nimport { SvgDriver } from 'fastnuclearquantum/svg';\nreturn new SvgDriver({ themeId: 'swiss-editorial' }).renderToString(buildBindingEnergyCurveScene());",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Mã hóa phôtôn thành JSON.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "encodeJson(target: T, pretty?: boolean): string",
                "parameters": [
                  {
                    "name": "target",
                    "type": "T",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "pretty",
                    "type": "boolean",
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
              "exampleCode": "import { createPhoton } from 'fastnuclearquantum';\nimport { encodeJson } from 'fastnuclearquantum/serialization';\nreturn { json: encodeJson(createPhoton('uv', { wavelengthNm: 254 }), true) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Khôi phục hạt nhân đã lưu.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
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
              "exampleCode": "import { createNucleus } from 'fastnuclearquantum';\nimport { encodeJson, decodeJson } from 'fastnuclearquantum/serialization';\nconst ra = createNucleus('ra', { symbol: 'Ra', atomicNumberZ: 88, massNumberA: 226 });\nconst restored = decodeJson(encodeJson(ra));\nreturn { kind: restored.kind, symbol: restored.symbol, massNumberA: restored.massNumberA };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "create",
                "targetObject": "Table"
              },
              "summary": "Bảng giới hạn quang điện.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createTable(columns: readonly TableColumn[], rows: readonly Readonly<Record<string, string | number | boolean | null>>[], caption?: string): TableData",
                "parameters": [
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
                  },
                  {
                    "name": "caption",
                    "type": "string",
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
              "exampleCode": "import { createTable } from 'fastnuclearquantum/serialization';\nreturn createTable(\n  [{ key: 'metal', label: 'Kim loại' }, { key: 'lambda', label: 'λ0 (nm)' }],\n  [{ metal: 'Cs', lambda: 660 }, { metal: 'Na', lambda: 500 }, { metal: 'Zn', lambda: 350 }],\n  'Giới hạn quang điện',\n);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TableData."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Xuất bảng chu kỳ bán rã ra CSV.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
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
              "exampleCode": "import { createTable, toCsv } from 'fastnuclearquantum/serialization';\nconst table = createTable([{ key: 'isotope', label: 'Đồng vị' }, { key: 'days', label: 'T (ngày)' }], [{ isotope: 'I-131', days: 8.02 }, { isotope: 'P-32', days: 14.3 }]);\nreturn { csv: toCsv(table) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "spectralTable"
              },
              "summary": "Bảng vạch dãy Balmer.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "spectralTable(seriesResult: SpectralSeriesResult): TableData",
                "parameters": [
                  {
                    "name": "seriesResult",
                    "type": "SpectralSeriesResult",
                    "required": true,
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
              "exampleCode": "import { computeSpectralSeries } from 'fastnuclearquantum';\nimport { spectralTable } from 'fastnuclearquantum/serialization';\nreturn spectralTable(computeSpectralSeries(1, 'Balmer', 6));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TableData."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "decayScheduleTable"
              },
              "summary": "Lịch phân rã iốt-131 qua 4 chu kỳ.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "decayScheduleTable(sample: RadioactiveSampleEntity, halfLifeCount?: number): TableData",
                "parameters": [
                  {
                    "name": "sample",
                    "type": "RadioactiveSampleEntity",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "halfLifeCount",
                    "type": "number",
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
              "exampleCode": "import { createRadioactiveSample } from 'fastnuclearquantum';\nimport { decayScheduleTable } from 'fastnuclearquantum/serialization';\nconst iodine = createRadioactiveSample('i131', { isotope: 'I-131', atomicNumberZ: 53, massNumberA: 131, halfLifeS: 8.02 * 86400, initialMassG: 2 });\nreturn decayScheduleTable(iodine, 4);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TableData."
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
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "compute",
                "targetObject": "nuclideComparisonTable"
              },
              "summary": "So sánh He-4, Fe-56, U-235.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/serialization) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/serialization",
                  "purpose": "Subpath export fastnuclearquantum/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "nuclideComparisonTable(nuclei: readonly NucleusEntity[]): TableData",
                "parameters": [
                  {
                    "name": "nuclei",
                    "type": "readonly NucleusEntity[]",
                    "required": true,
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
              "exampleCode": "import { createNucleus } from 'fastnuclearquantum';\nimport { nuclideComparisonTable } from 'fastnuclearquantum/serialization';\nconst he = createNucleus('he', { symbol: 'He', atomicNumberZ: 2, massNumberA: 4 });\nconst fe = createNucleus('fe', { symbol: 'Fe', atomicNumberZ: 26, massNumberA: 56 });\nconst u = createNucleus('u', { symbol: 'U', atomicNumberZ: 92, massNumberA: 235 });\nreturn nuclideComparisonTable([he, fe, u]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TableData."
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
              "importSource": "package",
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
              "exampleCode": "import { VERSION } from 'fastnuclearquantum';\n\nreturn { version: VERSION };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2.0.0\"."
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
              "importSource": "package",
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
              "exampleCode": "import { VERSION_DATE } from 'fastnuclearquantum';\n\nreturn { versionDate: VERSION_DATE };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2026-12-12\"."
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
              "importSource": "package",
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
              "exampleCode": "import { VERSION, requireVersion } from 'fastnuclearquantum';\n\nrequireVersion('1.0.0');\nreturn { required: '>=1.0.0', current: VERSION, ok: true };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "package",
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
              "exampleCode": "import { configureGlobal, getGlobalSetup } from 'fastnuclearquantum';\nconst { theme, tolerance } = getGlobalSetup();\nconst applied = configureGlobal({ theme: 'exam-universal', tolerance: 1e-6 });\nconst result = { theme: applied.theme, tolerance: applied.tolerance };\nconfigureGlobal({ theme, tolerance });\nreturn result;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ResolvedGlobalSetup."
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
              "importSource": "package",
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
              "exampleCode": "import { getGlobalSetup } from 'fastnuclearquantum';\nconst { locale, theme, tolerance } = getGlobalSetup();\nreturn { locale, theme, tolerance };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ResolvedGlobalSetup."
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
              "importSource": "package",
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
                "signature": "createContext(options?: FastNuclearQuantumContextOptions): FastNuclearQuantumContext",
                "parameters": [
                  {
                    "name": "options",
                    "type": "FastNuclearQuantumContextOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastNuclearQuantumContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastNuclearQuantumContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"context\""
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
                    "precision"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createContext } from 'fastnuclearquantum';\n\nconst ctx = createContext();\nreturn { created: true, methods: Object.getOwnPropertyNames(Object.getPrototypeOf(ctx)).filter((m) => m !== 'constructor').length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastNuclearQuantumContext."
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
              "importSource": "package",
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
                "signature": "const defaultContext: FastNuclearQuantumContext",
                "parameters": [],
                "returnType": "FastNuclearQuantumContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastNuclearQuantumContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"context\""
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
                    "precision"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { defaultContext } from 'fastnuclearquantum';\n\nreturn { hasDefaultContext: Boolean(defaultContext), keys: Object.keys(defaultContext ?? {}).slice(0, 6) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastNuclearQuantumContext."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "PHYSICS_CONSTANTS"
              },
              "summary": "Đọc hằng số Planck và hằng số khối.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const PHYSICS_CONSTANTS: PhysicsConstantsSpec",
                "parameters": [],
                "returnType": "PhysicsConstantsSpec"
              },
              "outputContract": {
                "kind": "metrics",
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
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "h",
                    "hbar",
                    "c",
                    "e",
                    "m_e",
                    "m_p",
                    "m_n",
                    "m_p_u",
                    "m_n_u",
                    "m_e_u",
                    "u",
                    "u_MeV",
                    "N_A",
                    "R_H",
                    "r_0",
                    "R_0_nuclear",
                    "E_0_H_eV",
                    "hc_eV_nm",
                    "Ci_Bq",
                    "year_s",
                    "day_s"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { PHYSICS_CONSTANTS } from 'fastnuclearquantum';\nreturn { h: PHYSICS_CONSTANTS.h, c: PHYSICS_CONSTANTS.c, uMeV: PHYSICS_CONSTANTS.u_MeV };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả PhysicsConstantsSpec."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "NUCLIDE_PRESETS"
              },
              "summary": "Liệt kê các đồng vị có sẵn.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const NUCLIDE_PRESETS: Readonly<Record<string, NuclidePreset>>",
                "parameters": [],
                "returnType": "Readonly<Record<string, NuclidePreset>>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<Record<string, NuclidePreset>>",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { NUCLIDE_PRESETS } from 'fastnuclearquantum';\nreturn Object.entries(NUCLIDE_PRESETS).slice(0, 4).map(([key, preset]) => ({ key, ...preset }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, NuclidePreset>>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "METAL_WORK_FUNCTIONS"
              },
              "summary": "Tra công thoát kim loại.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const METAL_WORK_FUNCTIONS: Readonly<Record<string, MetalWorkFunctionPreset>>",
                "parameters": [],
                "returnType": "Readonly<Record<string, MetalWorkFunctionPreset>>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<Record<string, MetalWorkFunctionPreset>>",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { METAL_WORK_FUNCTIONS } from 'fastnuclearquantum';\nreturn Object.entries(METAL_WORK_FUNCTIONS).slice(0, 4).map(([key, metal]) => ({ key, ...metal }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, MetalWorkFunctionPreset>>."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "ELEMENT_SYMBOLS"
              },
              "summary": "Tra ký hiệu theo số hiệu nguyên tử.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const ELEMENT_SYMBOLS: readonly string[]",
                "parameters": [],
                "returnType": "readonly string[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly string[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { ELEMENT_SYMBOLS } from 'fastnuclearquantum';\nreturn { z26: ELEMENT_SYMBOLS[26], z92: ELEMENT_SYMBOLS[92], total: ELEMENT_SYMBOLS.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly string[]."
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
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "sdk",
                "targetObject": "BOHR_ORBIT_NAMES"
              },
              "summary": "Tên các quỹ đạo dừng K, L, M…",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum",
                  "purpose": "Subpath export fastnuclearquantum"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const BOHR_ORBIT_NAMES: readonly string[]",
                "parameters": [],
                "returnType": "readonly string[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly string[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { BOHR_ORBIT_NAMES } from 'fastnuclearquantum';\nreturn BOHR_ORBIT_NAMES.slice(0, 6).map((name, i) => ({ n: i + 1, name }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly string[]."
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
              "importSource": "/themes",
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
              "exampleCode": "import { relativeLuminance } from 'fastnuclearquantum/themes';\n\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  slate900: relativeLuminance('#0F172A'),\n  blue600: relativeLuminance('#2563EB'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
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
              "exampleCode": "import { contrastRatio } from 'fastnuclearquantum/themes';\n\nreturn {\n  blackOnWhite: contrastRatio('#000000', '#FFFFFF'),\n  blueOnWhite: contrastRatio('#2563EB', '#FFFFFF'),\n  amberOnDark: contrastRatio('#F59E0B', '#0F172A'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "WcagAA"
              },
              "summary": "Kiểm tra màu vạch quang phổ trên nền tối.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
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
              "exampleCode": "import { isWcagAA } from 'fastnuclearquantum/themes';\nreturn { balmerRedOnBlack: isWcagAA('#ff4d4d', '#0b0f19'), violetOnBlack: isWcagAA('#4c1d95', '#0b0f19') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/themes",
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
              "exampleCode": "import { defineTheme, getTheme, THEME_IDS } from 'fastnuclearquantum/themes';\n\nconst base = getTheme(THEME_IDS[0]);\nconst custom = typeof defineTheme === 'function' && defineTheme.length >= 2\n  ? defineTheme('atlas-custom', base)\n  : defineTheme({ ...base, id: 'atlas-custom', name: 'Atlas Custom' });\nreturn custom ?? base;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "ThemeId"
              },
              "summary": "Lọc id theme cho sơ đồ mức năng lượng.",
              "definition": "Thuộc hợp đồng công khai (fastnuclearquantum/themes) của fastnuclearquantum v2.0.0.",
              "modules": [
                {
                  "name": "fastnuclearquantum/themes",
                  "purpose": "Subpath export fastnuclearquantum/themes"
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
              "exampleCode": "import { isThemeId } from 'fastnuclearquantum/themes';\nreturn ['obsidian-glass', 'quantum-dark'].filter((id) => isThemeId(id));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/themes",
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
              "exampleCode": "import { getTheme, THEME_IDS } from 'fastnuclearquantum/themes';\n\nreturn getTheme(THEME_IDS[0]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
                "signature": "resolveTheme(theme?: ThemeId | ThemeSpec | string): ThemeSpec",
                "parameters": [
                  {
                    "name": "theme",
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
              "exampleCode": "import { resolveTheme, THEME_IDS } from 'fastnuclearquantum/themes';\n\nreturn resolveTheme(THEME_IDS[0]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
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
              "importSource": "/themes",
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
              "exampleCode": "import { withTheme, THEME_IDS } from 'fastnuclearquantum/themes';\n\nreturn withTheme(THEME_IDS[0], (scope) => ({ activeTheme: THEME_IDS[0], scope }));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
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
              "importSource": "/themes",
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
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastnuclearquantum/themes';\n\nconst safe = resolveContrastSafeColor('#94A3B8', '#0F172A', '#FFFFFF', 4.5);\nreturn { safeColor: safe, contrastWithWhite: contrastRatio(safe, '#FFFFFF') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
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
              "importSource": "/themes",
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
              "exampleCode": "import { toThemeCssVars, getTheme, THEME_IDS } from 'fastnuclearquantum/themes';\n\nreturn toThemeCssVars(getTheme(THEME_IDS[0]));",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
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
              "importSource": "/themes",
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
              "exampleCode": "import { THEME_IDS } from 'fastnuclearquantum/themes';\n\nreturn { count: THEME_IDS.length, ids: THEME_IDS };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly [\"sgk-vietnam\", \"nordic-textbook\", \"ams-classic\", \"swiss-editorial\", \"architect-sketch\", \"manuscript-parchment\", \"exam-universal\", \"blueprint-cad\", \"chalkboard-atelier\", \"cinema-dark\", \"obsidian-glass\", \"risograph-studio\"]."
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
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "theme",
                "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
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
              "exampleCode": "import { THEMES, THEME_IDS } from 'fastnuclearquantum/themes';\n\nconst first = THEMES[THEME_IDS[0]];\nreturn { totalThemes: THEME_IDS.length, firstTheme: THEME_IDS[0], ...first };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastNuclearQuantumError(value: unknown): boolean",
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
              "exampleCode": "import { isFastNuclearQuantumError } from 'fastnuclearquantum/errors';\n\nreturn { api: 'isFastNuclearQuantumError', checkPlainError: isFastNuclearQuantumError(new Error('demo')) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "nuc",
                "intent": "error",
                "targetObject": "boolean"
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
                "signature": "isFastNuclearQuantumErrorCode(value: unknown): boolean",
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
              "exampleCode": "import { isFastNuclearQuantumErrorCode } from 'fastnuclearquantum/errors';\n\nreturn { api: 'isFastNuclearQuantumErrorCode', checkPlainError: isFastNuclearQuantumErrorCode(new Error('demo')) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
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
              "importSource": "/errors",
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
                "signature": "const FASTNUCLEARQUANTUM_ERROR_CODES: readonly [\"INVALID_OPTION\", \"INVALID_SCENE\", \"SCHEMA_VERSION_UNSUPPORTED\", \"PACKAGE_ID_MISMATCH\", \"INVALID_CANVAS_TARGET\", \"UNSUPPORTED_LAYER\", \"RENDER_FAILED\", \"INVALID_ID\", \"MISSING_FIELD\", \"NOT_FOUND\", \"DUPLICATE_ID\", \"WRONG_KIND\", \"INVALID_INPUT\", \"PARSE_ERROR\", \"COMPUTATION_FAILED\", \"LIMIT_EXCEEDED\", \"ABORTED\", \"IO_ERROR\"]",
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
              "exampleCode": "import { FASTNUCLEARQUANTUM_ERROR_CODES } from 'fastnuclearquantum/errors';\n\nconst keys = typeof FASTNUCLEARQUANTUM_ERROR_CODES === 'object' && FASTNUCLEARQUANTUM_ERROR_CODES ? Object.keys(FASTNUCLEARQUANTUM_ERROR_CODES) : [];\nreturn { totalCodes: keys.length, sample: keys.slice(0, 8) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly [\"INVALID_OPTION\", \"INVALID_SCENE\", \"SCHEMA_VERSION_UNSUPPORTED\", \"PACKAGE_ID_MISMATCH\", \"INVALID_CANVAS_TARGET\", \"UNSUPPORTED_LAYER\", \"RENDER_FAILED\", \"INVALID_ID\", \"MISSING_FIELD\", \"NOT_FOUND\", \"DUPLICATE_ID\", \"WRONG_KIND\", \"INVALID_INPUT\", \"PARSE_ERROR\", \"COMPUTATION_FAILED\", \"LIMIT_EXCEEDED\", \"ABORTED\", \"IO_ERROR\"]."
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
              "importSource": "/errors",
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
                "signature": "new FastNuclearQuantumError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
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
                "returnType": "FastNuclearQuantumError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastNuclearQuantumError",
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
              "exampleCode": "import { FastNuclearQuantumError } from 'fastnuclearquantum/errors';\nconst error = new FastNuclearQuantumError('INVALID_INPUT', 'demo', 'Khối lượng phải dương', { field: 'mass' });\nreturn { name: error.name, code: error.code, operation: error.operation, message: error.message };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastNuclearQuantumError."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasRenderOptions } from 'fastnuclearquantum/canvas';",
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
              "exampleCode": "import type { CanvasRenderOptions } from 'fastnuclearquantum/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasRenderSummary } from 'fastnuclearquantum/canvas';",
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
              "exampleCode": "import type { CanvasRenderSummary } from 'fastnuclearquantum/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { CanvasLike } from 'fastnuclearquantum/canvas';",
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
              "exampleCode": "import type { CanvasLike } from 'fastnuclearquantum/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { Canvas2DContextLike } from 'fastnuclearquantum/canvas';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Canvas2DContextLike",
                "fields": [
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
                    "type": "(x: number, y: number, w: number, h: number) => void"
                  },
                  {
                    "name": "fillRect",
                    "type": "(x: number, y: number, w: number, h: number) => void"
                  },
                  {
                    "name": "strokeRect",
                    "type": "(x: number, y: number, w: number, h: number) => void"
                  },
                  {
                    "name": "beginPath",
                    "type": "() => void"
                  },
                  {
                    "name": "closePath",
                    "type": "() => void"
                  },
                  {
                    "name": "moveTo",
                    "type": "(x: number, y: number) => void"
                  },
                  {
                    "name": "lineTo",
                    "type": "(x: number, y: number) => void"
                  },
                  {
                    "name": "arc",
                    "type": "(x: number, y: number, r: number, startAngle: number, endAngle: number, counterclockwise?: boolean | undefined) => void"
                  },
                  {
                    "name": "fill",
                    "type": "() => void"
                  },
                  {
                    "name": "stroke",
                    "type": "() => void"
                  },
                  {
                    "name": "setLineDash",
                    "type": "(segments: number[]) => void"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Canvas2DContextLike } from 'fastnuclearquantum/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/canvas",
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
                "signature": "import type { RenderOptions } from 'fastnuclearquantum/canvas';",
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
              "exampleCode": "import type { RenderOptions } from 'fastnuclearquantum/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { PackageId } from 'fastnuclearquantum/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PackageId } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneIR } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import type { SceneIR } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneViewport } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import type { SceneViewport } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneLayer } from 'fastnuclearquantum/ir';",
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
                  },
                  {
                    "name": "visible",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneLayer } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneLayerBase } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import type { SceneLayerBase } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneMetadataValue } from 'fastnuclearquantum/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneMetadataValue } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { AxesLayerOptions } from 'fastnuclearquantum/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AxesLayerOptions } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { LegendItem } from 'fastnuclearquantum/ir';",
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
              "exampleCode": "import type { LegendItem } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { SceneBuilder } from 'fastnuclearquantum/ir';",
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
                    "type": "(p: Omit<LinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(p: Omit<PolylinePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(p: Omit<CirclePrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(p: Omit<RectPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addPolygon",
                    "type": "(p: Omit<PolygonPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArrow",
                    "type": "(p: Omit<ArrowPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addArc",
                    "type": "(p: Omit<ArcPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(p: Omit<TextPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addLatexLabel",
                    "type": "(label: LatexLabel) => SceneBuilder"
                  },
                  {
                    "name": "build",
                    "type": "() => SceneIR"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilder } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { BohrSceneOptions } from 'fastnuclearquantum/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BohrSceneOptions } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { PhotoelectricSceneOptions } from 'fastnuclearquantum/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"kinetic-frequency\" | \"iv-curve\" | \"apparatus\" | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhotoelectricSceneOptions } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { RadioactiveDecaySceneOptions } from 'fastnuclearquantum/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RadioactiveDecaySceneOptions } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { NuclearReactionSceneOptions } from 'fastnuclearquantum/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { NuclearReactionSceneOptions } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/ir",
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
                "signature": "import type { BindingCurveSceneOptions } from 'fastnuclearquantum/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BindingCurveSceneOptions } from 'fastnuclearquantum/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/svg",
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
                "signature": "import type { SvgRenderOptions } from 'fastnuclearquantum/svg';",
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
              "exampleCode": "import type { SvgRenderOptions } from 'fastnuclearquantum/svg';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Identifier } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Identifier } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { AngleUnit } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AngleUnit } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BaseEntity } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import type { BaseEntity } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Payload } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import type { Payload } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MathValue } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import type { MathValue } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BigRat } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import type { BigRat } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ErrorCode } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorCode } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ErrorDetails } from 'fastnuclearquantum/types';",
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
                    "name": "cause",
                    "type": "unknown",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorDetails } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeId } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeId } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeMode } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeMode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeMode } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeCategory } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeCategory",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeCategory } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeMeta } from 'fastnuclearquantum/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeMeta } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeSlots } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import type { ThemeSlots } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ThemeSpec } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import type { ThemeSpec } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { GlobalSetupOptions } from 'fastnuclearquantum/types';",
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GlobalSetupOptions } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ResolvedGlobalSetup } from 'fastnuclearquantum/types';",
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ResolvedGlobalSetup } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { FastNuclearQuantumContextOptions } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FastNuclearQuantumContextOptions",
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FastNuclearQuantumContextOptions } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { FastNuclearQuantumContext } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FastNuclearQuantumContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"context\""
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FastNuclearQuantumContext } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { EnergyUnit } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EnergyUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EnergyUnit } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LengthUnit } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LengthUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LengthUnit } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ActivityUnit } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ActivityUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ActivityUnit } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TimeUnit } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TimeUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TimeUnit } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MassUnit } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MassUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MassUnit } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SpectralRegion } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SpectralRegion",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SpectralRegion } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SpectralSeriesName } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SpectralSeriesName",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SpectralSeriesName } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhysicsConstantsSpec } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhysicsConstantsSpec } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhotonInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhotonInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhotonEntity } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"photon\""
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
              "exampleCode": "import type { PhotonEntity } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { AtomBohrInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AtomBohrInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { AtomBohrEntity } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"atom-bohr\""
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
              "exampleCode": "import type { AtomBohrEntity } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhotocellInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhotocellInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhotocellEntity } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"photocell\""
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
              "exampleCode": "import type { PhotocellEntity } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { NucleusInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { NucleusInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { NucleusEntity } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"nucleus\""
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
              "exampleCode": "import type { NucleusEntity } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RadioactiveSampleInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RadioactiveSampleInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RadioactiveSampleEntity } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                  },
                  {
                    "name": "kind",
                    "type": "\"radioactive-sample\""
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
              "exampleCode": "import type { RadioactiveSampleEntity } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { NuclearReactionInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"fission\" | \"fusion\" | \"decay\" | \"transmutation\" | \"general\" | undefined",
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
              "exampleCode": "import type { NuclearReactionInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { NuclearReactionEntity } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                    "type": "\"fission\" | \"fusion\" | \"decay\" | \"transmutation\" | \"general\""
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
                    "type": "\"exothermic\" | \"endothermic\" | \"neutral\""
                  },
                  {
                    "name": "kind",
                    "type": "\"nuclear-reaction\""
                  },
                  {
                    "name": "id",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { NuclearReactionEntity } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhotoelectricResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PhotoelectricResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"photoelectric-result\""
                  },
                  {
                    "name": "occurs",
                    "type": "boolean"
                  },
                  {
                    "name": "photonEnergyEv",
                    "type": "number"
                  },
                  {
                    "name": "workFunctionEv",
                    "type": "number"
                  },
                  {
                    "name": "thresholdWavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "incidentWavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "maxKineticEnergyEv",
                    "type": "number"
                  },
                  {
                    "name": "maxKineticEnergyJ",
                    "type": "number"
                  },
                  {
                    "name": "maxElectronSpeedMs",
                    "type": "number"
                  },
                  {
                    "name": "stoppingVoltageV",
                    "type": "number"
                  },
                  {
                    "name": "summary",
                    "type": "MathValue"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhotoelectricResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElectronFieldOptions } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElectronFieldOptions } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ElectronFieldMotionResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElectronFieldMotionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"electron-field-motion\""
                  },
                  {
                    "name": "initialSpeedMs",
                    "type": "number"
                  },
                  {
                    "name": "kineticEnergyEv",
                    "type": "number"
                  },
                  {
                    "name": "electricBrakingDistanceM",
                    "type": "number | null"
                  },
                  {
                    "name": "electricBrakingTimeS",
                    "type": "number | null"
                  },
                  {
                    "name": "cyclotronRadiusM",
                    "type": "number | null"
                  },
                  {
                    "name": "cyclotronPeriodS",
                    "type": "number | null"
                  },
                  {
                    "name": "cyclotronFrequencyHz",
                    "type": "number | null"
                  },
                  {
                    "name": "helicalPitchM",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElectronFieldMotionResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PhotocurrentResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PhotocurrentResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"photocurrent-result\""
                  },
                  {
                    "name": "opticalPowerW",
                    "type": "number"
                  },
                  {
                    "name": "photonFluxPerS",
                    "type": "number"
                  },
                  {
                    "name": "electronFluxPerS",
                    "type": "number"
                  },
                  {
                    "name": "saturationCurrentA",
                    "type": "number"
                  },
                  {
                    "name": "saturationCurrentMa",
                    "type": "number"
                  },
                  {
                    "name": "quantumEfficiency",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhotocurrentResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BohrOrbitResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BohrOrbitResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"bohr-orbit-result\""
                  },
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
                    "name": "ionizationEnergyEv",
                    "type": "number"
                  },
                  {
                    "name": "orbitalSpeedMs",
                    "type": "number"
                  },
                  {
                    "name": "angularMomentumJs",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BohrOrbitResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SpectralTransitionResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SpectralTransitionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"spectral-transition\""
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "fromN",
                    "type": "number"
                  },
                  {
                    "name": "toN",
                    "type": "number"
                  },
                  {
                    "name": "process",
                    "type": "\"emission\" | \"absorption\""
                  },
                  {
                    "name": "lowerN",
                    "type": "number"
                  },
                  {
                    "name": "upperN",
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
                    "name": "frequencyHz",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthM",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "waveNumberPerM",
                    "type": "number"
                  },
                  {
                    "name": "seriesName",
                    "type": "SpectralSeriesName | \"Higher\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SpectralTransitionResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SpectralSeriesResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SpectralSeriesResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"spectral-series\""
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "series",
                    "type": "SpectralSeriesName"
                  },
                  {
                    "name": "lowerN",
                    "type": "number"
                  },
                  {
                    "name": "lines",
                    "type": "readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]"
                  },
                  {
                    "name": "longestWavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "shortestLimitWavelengthNm",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SpectralSeriesResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MaxSpectralLinesResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MaxSpectralLinesResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"max-spectral-lines\""
                  },
                  {
                    "name": "excitedLevelN",
                    "type": "number"
                  },
                  {
                    "name": "totalLines",
                    "type": "number"
                  },
                  {
                    "name": "lymanCount",
                    "type": "number"
                  },
                  {
                    "name": "balmerCount",
                    "type": "number"
                  },
                  {
                    "name": "paschenCount",
                    "type": "number"
                  },
                  {
                    "name": "higherCount",
                    "type": "number"
                  },
                  {
                    "name": "transitions",
                    "type": "readonly Readonly<{ readonly kind: \"spectral-transition\"; } & { readonly atomicNumberZ: number; readonly fromN: number; readonly toN: number; readonly process: \"emission\" | \"absorption\"; readonly lowerN: number; readonly upperN: number; readonly energyEv: number; readonly energyJ: number; readonly frequencyHz: number; readonly wavelengthM: number; readonly wavelengthNm: number; readonly waveNumberPerM: number; readonly seriesName: SpectralSeriesName | \"Higher\"; readonly lineName: string; readonly region: SpectralRegion; readonly displayColor: string; }>[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MaxSpectralLinesResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { XRaySpectrumResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "XRaySpectrumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"xray-spectrum\""
                  },
                  {
                    "name": "anodeVoltageV",
                    "type": "number"
                  },
                  {
                    "name": "maxPhotonEnergyKeV",
                    "type": "number"
                  },
                  {
                    "name": "maxPhotonEnergyJ",
                    "type": "number"
                  },
                  {
                    "name": "maxFrequencyHz",
                    "type": "number"
                  },
                  {
                    "name": "minWavelengthM",
                    "type": "number"
                  },
                  {
                    "name": "minWavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "minWavelengthPm",
                    "type": "number"
                  },
                  {
                    "name": "electronImpactSpeedMs",
                    "type": "number"
                  },
                  {
                    "name": "thermalPowerFraction",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { XRaySpectrumResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { DeBroglieInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DeBroglieInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { DeBroglieResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DeBroglieResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"de-broglie-result\""
                  },
                  {
                    "name": "massKg",
                    "type": "number"
                  },
                  {
                    "name": "speedMs",
                    "type": "number"
                  },
                  {
                    "name": "momentumKgMs",
                    "type": "number"
                  },
                  {
                    "name": "kineticEnergyEv",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthM",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthNm",
                    "type": "number"
                  },
                  {
                    "name": "wavelengthPm",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DeBroglieResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HeisenbergInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HeisenbergInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HeisenbergResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HeisenbergResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"heisenberg-result\""
                  },
                  {
                    "name": "mode",
                    "type": "\"position-momentum\" | \"energy-time\""
                  },
                  {
                    "name": "hbarHalf",
                    "type": "number"
                  },
                  {
                    "name": "deltaXM",
                    "type": "number | null"
                  },
                  {
                    "name": "minDeltaPKgMs",
                    "type": "number | null"
                  },
                  {
                    "name": "minDeltaVMs",
                    "type": "number | null"
                  },
                  {
                    "name": "deltaTS",
                    "type": "number | null"
                  },
                  {
                    "name": "minDeltaEJ",
                    "type": "number | null"
                  },
                  {
                    "name": "minDeltaEEv",
                    "type": "number | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HeisenbergResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { NuclearStructureResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "NuclearStructureResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"nuclear-structure\""
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumberZ",
                    "type": "number"
                  },
                  {
                    "name": "neutronNumberN",
                    "type": "number"
                  },
                  {
                    "name": "massNumberA",
                    "type": "number"
                  },
                  {
                    "name": "nToZRatio",
                    "type": "number"
                  },
                  {
                    "name": "radiusM",
                    "type": "number"
                  },
                  {
                    "name": "radiusFm",
                    "type": "number"
                  },
                  {
                    "name": "volumeM3",
                    "type": "number"
                  },
                  {
                    "name": "nuclearDensityKgPerM3",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { NuclearStructureResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { BindingEnergyResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BindingEnergyResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"binding-energy\""
                  },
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
                    "name": "constituentMassU",
                    "type": "number"
                  },
                  {
                    "name": "restMassU",
                    "type": "number"
                  },
                  {
                    "name": "massDefectU",
                    "type": "number"
                  },
                  {
                    "name": "massDefectKg",
                    "type": "number"
                  },
                  {
                    "name": "bindingEnergyMeV",
                    "type": "number"
                  },
                  {
                    "name": "bindingEnergyJ",
                    "type": "number"
                  },
                  {
                    "name": "bindingEnergyPerNucleonMeV",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BindingEnergyResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { StabilityEntry } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { StabilityEntry } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { StabilityComparisonResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "StabilityComparisonResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"stability-comparison\""
                  },
                  {
                    "name": "ranked",
                    "type": "readonly StabilityEntry[]"
                  },
                  {
                    "name": "mostStable",
                    "type": "StabilityEntry"
                  },
                  {
                    "name": "leastStable",
                    "type": "StabilityEntry"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { StabilityComparisonResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { MissingNucleusSpec } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MissingNucleusSpec } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ReactionBalanceResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ReactionBalanceResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"reaction-balance\""
                  },
                  {
                    "name": "isBalanced",
                    "type": "boolean"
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
                    "name": "deltaA",
                    "type": "number"
                  },
                  {
                    "name": "deltaZ",
                    "type": "number"
                  },
                  {
                    "name": "missingProduct",
                    "type": "MissingNucleusSpec | null"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ReactionBalanceResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ReactionEnergyInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ReactionEnergyInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ReactionEnergyResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ReactionEnergyResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"reaction-energy\""
                  },
                  {
                    "name": "method",
                    "type": "\"binding-energy\" | \"mass\" | \"kinetic-energy\""
                  },
                  {
                    "name": "qValueMeV",
                    "type": "number"
                  },
                  {
                    "name": "qValueJ",
                    "type": "number"
                  },
                  {
                    "name": "classification",
                    "type": "\"exothermic\" | \"endothermic\" | \"neutral\""
                  },
                  {
                    "name": "energyPerMoleKJ",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ReactionEnergyResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ReactionKinematicsInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ReactionKinematicsInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ReactionKinematicsResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ReactionKinematicsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"reaction-kinematics\""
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
                    "name": "totalOutgoingKineticMeV",
                    "type": "number"
                  },
                  {
                    "name": "kineticCMeV",
                    "type": "number"
                  },
                  {
                    "name": "kineticDMeV",
                    "type": "number"
                  },
                  {
                    "name": "momentumProjectileMeVPerC",
                    "type": "number"
                  },
                  {
                    "name": "momentumCMeVPerC",
                    "type": "number"
                  },
                  {
                    "name": "momentumDMeVPerC",
                    "type": "number"
                  },
                  {
                    "name": "angleCDeg",
                    "type": "number"
                  },
                  {
                    "name": "angleDDeg",
                    "type": "number"
                  },
                  {
                    "name": "openingAngleDeg",
                    "type": "number"
                  },
                  {
                    "name": "thresholdKineticMeV",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ReactionKinematicsResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { FissionFusionYieldInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FissionFusionYieldInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { FissionFusionYieldResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FissionFusionYieldResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fission-fusion-yield\""
                  },
                  {
                    "name": "nucleiCount",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergyMeV",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergyJ",
                    "type": "number"
                  },
                  {
                    "name": "totalEnergyMWh",
                    "type": "number"
                  },
                  {
                    "name": "usefulEnergyJ",
                    "type": "number"
                  },
                  {
                    "name": "equivalentCoalKg",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FissionFusionYieldResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RadioactiveDecayResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RadioactiveDecayResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"radioactive-decay\""
                  },
                  {
                    "name": "isotope",
                    "type": "string"
                  },
                  {
                    "name": "elapsedTimeS",
                    "type": "number"
                  },
                  {
                    "name": "halfLivesElapsed",
                    "type": "number"
                  },
                  {
                    "name": "fractionRemaining",
                    "type": "number"
                  },
                  {
                    "name": "fractionDecayed",
                    "type": "number"
                  },
                  {
                    "name": "remainingCountN",
                    "type": "number"
                  },
                  {
                    "name": "decayedCountDeltaN",
                    "type": "number"
                  },
                  {
                    "name": "remainingMassG",
                    "type": "number"
                  },
                  {
                    "name": "decayedMassG",
                    "type": "number"
                  },
                  {
                    "name": "activityBq",
                    "type": "number"
                  },
                  {
                    "name": "activityCi",
                    "type": "number"
                  },
                  {
                    "name": "daughterToParentCountRatio",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RadioactiveDecayResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RadiometricAgeInput } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RadiometricAgeInput } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RadiometricAgeResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RadiometricAgeResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"radiometric-age\""
                  },
                  {
                    "name": "ageS",
                    "type": "number"
                  },
                  {
                    "name": "ageDays",
                    "type": "number"
                  },
                  {
                    "name": "ageYears",
                    "type": "number"
                  },
                  {
                    "name": "halfLivesElapsed",
                    "type": "number"
                  },
                  {
                    "name": "remainingFraction",
                    "type": "number"
                  },
                  {
                    "name": "method",
                    "type": "\"remaining-fraction\" | \"activity-ratio\" | \"daughter-parent-ratio\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RadiometricAgeResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { DecayChainResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DecayChainResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"decay-chain\""
                  },
                  {
                    "name": "parentSymbol",
                    "type": "string"
                  },
                  {
                    "name": "daughterSymbol",
                    "type": "string"
                  },
                  {
                    "name": "alphaCount",
                    "type": "number"
                  },
                  {
                    "name": "betaMinusCount",
                    "type": "number"
                  },
                  {
                    "name": "betaPlusCount",
                    "type": "number"
                  },
                  {
                    "name": "netBetaType",
                    "type": "\"beta-minus\" | \"beta-plus\" | \"none\""
                  },
                  {
                    "name": "totalDecays",
                    "type": "number"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DecayChainResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Point2D } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Point2D } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Bounds2D } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import type { Bounds2D } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { Viewport } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import type { Viewport } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LatexLabel } from 'fastnuclearquantum/types';",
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
                    "type": "\"start\" | \"middle\" | \"end\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "fontSize",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LatexLabel } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PrimitiveBase } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PrimitiveBase",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PrimitiveBase } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { LinePrimitive } from 'fastnuclearquantum/types';",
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
                    "type": "Point2D"
                  },
                  {
                    "name": "to",
                    "type": "Point2D"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LinePrimitive } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PolylinePrimitive } from 'fastnuclearquantum/types';",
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
                    "type": "readonly Point2D[]"
                  },
                  {
                    "name": "closed",
                    "type": "boolean | undefined",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolylinePrimitive } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { CirclePrimitive } from 'fastnuclearquantum/types';",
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
                    "type": "Point2D"
                  },
                  {
                    "name": "radiusPx",
                    "type": "number"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CirclePrimitive } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { RectPrimitive } from 'fastnuclearquantum/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RectPrimitive } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { PolygonPrimitive } from 'fastnuclearquantum/types';",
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
                    "type": "readonly Point2D[]"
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolygonPrimitive } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ArrowPrimitive } from 'fastnuclearquantum/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ArrowPrimitive } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ArcPrimitive } from 'fastnuclearquantum/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ArcPrimitive } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TextPrimitive } from 'fastnuclearquantum/types';",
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
                    "type": "\"normal\" | \"medium\" | \"semibold\" | \"bold\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "align",
                    "type": "\"start\" | \"middle\" | \"end\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "baseline",
                    "type": "\"middle\" | \"top\" | \"bottom\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "coordinateSpace",
                    "type": "\"world\" | \"screen\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "rotationDeg",
                    "type": "number | undefined",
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
                    "name": "strokeWidth",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TextPrimitive } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { ScenePrimitive } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ScenePrimitive } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SceneBuilderOptions } from 'fastnuclearquantum/types';",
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
                    "type": "Partial<{ readonly top: number; readonly right: number; readonly bottom: number; readonly left: number; }> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilderOptions } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { HitTestResult } from 'fastnuclearquantum/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HitTestResult",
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
                    "type": "\"line\" | \"polyline\" | \"circle\" | \"rect\" | \"polygon\" | \"arrow\" | \"arc\" | \"text\""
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HitTestResult } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { SerializedEnvelope } from 'fastnuclearquantum/types';",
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
                    "type": "\"fastnuclearquantum\""
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SerializedEnvelope } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TableColumn } from 'fastnuclearquantum/types';",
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
              "exampleCode": "import type { TableColumn } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
              "importSource": "/types",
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
                "signature": "import type { TableData } from 'fastnuclearquantum/types';",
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
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TableData } from 'fastnuclearquantum/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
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
