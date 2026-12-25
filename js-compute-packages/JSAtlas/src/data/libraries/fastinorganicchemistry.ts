import type { JsLibrary } from '../../types/atlas';

export const fastinorganicchemistryLibrary: JsLibrary = {
  "id": "fastinorganicchemistry",
  "name": "FastInorganicChemistry",
  "packageName": "fastinorganicchemistry",
  "version": "2.0.0",
  "description": "Halogen, Nitơ–Lưu huỳnh, Đại cương kim loại, Nhóm IA/IIA, Nước cứng, Kim loại chuyển tiếp & Phức chất kèm SceneIR.",
  "stats": {
    "computeCount": 41,
    "sceneBuilderCount": 10,
    "typeCount": 119,
    "internalCount": 3,
    "visualExampleCount": 15,
    "handwrittenMweCount": 103,
    "exampleCount": 0
  },
  "capabilities": {
    "supported": [
      {
        "id": "ic-nonmetals",
        "title": "Phi kim (Halogen VIIA, Nitơ, Lưu huỳnh)",
        "summary": "Tính chất halogen/halide, chu trình & phản ứng của Nitơ, Photpho, Lưu huỳnh.",
        "apiIds": [],
        "outputs": [
          "number",
          "table",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "ic-metals",
        "title": "Kim loại kiềm/kiềm thổ, Nước cứng, Luyện kim & Phức chất 3d",
        "summary": "Bài toán CO2 + kiềm, làm mềm nước cứng, hợp kim, ăn mòn điện hóa, chuẩn độ KMnO4 & phức chất 3d.",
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
      "Dữ liệu hợp chất vô cơ tập trung vào chương trình Hóa học phổ thông và Đại cương."
    ],
    "gaps": [
      "Chưa phủ sâu hóa học các nguyên tố họ Lantan/Actini (4f/5f) và vật liệu gốm tinh thể nâng cao."
    ],
    "roadmap": [
      "Mở rộng bộ scene sơ đồ tinh luyện kim loại và bảng màu phức chất kim loại chuyển tiếp."
    ]
  },
  "examples": [],
  "majorGroups": [
    {
      "id": "fastinorganicchemistry-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "fastinorganicchemistry-ichem-halogens",
          "name": "Halogen (Nhóm VIIA)",
          "description": "Xu hướng nhóm VIIA, axit HX, nhận biết ion halogenua và phản ứng thế halogen.",
          "items": [
            {
              "id": "fastinorganicchemistry-analyzehalogentrends",
              "groupId": "fastinorganicchemistry-ichem-halogens",
              "name": "analyzeHalogenTrends",
              "title": "analyzeHalogenTrends()",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "HalogenTrends"
              },
              "summary": "Phân tích toàn diện quy luật biến đổi trạng thái, màu sắc, nhiệt độ sôi và tính oxi hóa của F₂ → I₂.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeHalogenTrends(): Readonly<{ readonly kind: \"HalogenTrendsResult\"; } & { readonly elements: readonly HalogenElementRecord[]; readonly oxidizingOrder: readonly HalogenSymbol[]; readonly boilingPointTrendVi: string; readonly oxidizingTrendVi: string; readonly colorTrendVi: string; }>",
                "parameters": [],
                "returnType": "Readonly<{ readonly kind: \"HalogenTrendsResult\"; } & { readonly elements: readonly HalogenElementRecord[]; readonly oxidizingOrder: readonly HalogenSymbol[]; readonly boilingPointTrendVi: string; readonly oxidizingTrendVi: string; readonly colorTrendVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"HalogenTrendsResult\"; } & { readonly elements: readonly HalogenElementRecord[]; readonly oxidizingOrder: readonly HalogenSymbol[]; readonly boilingPointTrendVi: string; readonly oxidizingTrendVi: string; readonly colorTrendVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HalogenTrendsResult\""
                  },
                  {
                    "name": "elements",
                    "type": "readonly HalogenElementRecord[]"
                  },
                  {
                    "name": "oxidizingOrder",
                    "type": "readonly HalogenSymbol[]"
                  },
                  {
                    "name": "boilingPointTrendVi",
                    "type": "string"
                  },
                  {
                    "name": "oxidizingTrendVi",
                    "type": "string"
                  },
                  {
                    "name": "colorTrendVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "elements",
                    "oxidizingOrder",
                    "boilingPointTrendVi",
                    "oxidizingTrendVi",
                    "colorTrendVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeHalogenTrends } from 'fastinorganicchemistry';\nreturn analyzeHalogenTrends();",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"HalogenTrendsResult\"; } & { readonly elements: readonly HalogenElementRecord[]; readonly oxidizingOrder: readonly HalogenSymbol[]; readonly boilingPointTrendVi: string; readonly oxidizingTrendVi: string; readonly colorTrendVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-analyzehydrogenhalides",
              "groupId": "fastinorganicchemistry-ichem-halogens",
              "name": "analyzeHydrogenHalides",
              "title": "analyzeHydrogenHalides()",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "HydrogenHalides"
              },
              "summary": "So sánh dãy HF, HCl, HBr, HI về nhiệt độ sôi bất thường của HF, tính acid tăng dần và phản ứng ăn mòn thủy tinh.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeHydrogenHalides(): Readonly<{ readonly kind: \"HydrogenHalidesAnalysis\"; } & { readonly acids: readonly { readonly formula: \"HF\" | \"HCl\" | \"HBr\" | \"HI\"; readonly boilingPointC: number; readonly pKa: number; readonly bondEnergyKJmol: number; readonly acidStrengthVi: string; readonly specialPropertyVi: string; }[]; readonly boilingPointAnomalyVi: string; readonly acidStrengthTrendVi: string; readonly glassEtchingEquation: string; }>",
                "parameters": [],
                "returnType": "Readonly<{ readonly kind: \"HydrogenHalidesAnalysis\"; } & { readonly acids: readonly { readonly formula: \"HF\" | \"HCl\" | \"HBr\" | \"HI\"; readonly boilingPointC: number; readonly pKa: number; readonly bondEnergyKJmol: number; readonly acidStrengthVi: string; readonly specialPropertyVi: string; }[]; readonly boilingPointAnomalyVi: string; readonly acidStrengthTrendVi: string; readonly glassEtchingEquation: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"HydrogenHalidesAnalysis\"; } & { readonly acids: readonly { readonly formula: \"HF\" | \"HCl\" | \"HBr\" | \"HI\"; readonly boilingPointC: number; readonly pKa: number; readonly bondEnergyKJmol: number; readonly acidStrengthVi: string; readonly specialPropertyVi: string; }[]; readonly boilingPointAnomalyVi: string; readonly acidStrengthTrendVi: string; readonly glassEtchingEquation: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HydrogenHalidesAnalysis\""
                  },
                  {
                    "name": "acids",
                    "type": "readonly { readonly formula: \"HF\" | \"HCl\" | \"HBr\" | \"HI\"; readonly boilingPointC: number; readonly pKa: number; readonly bondEnergyKJmol: number; readonly acidStrengthVi: string; readonly specialPropertyVi: string; }[]"
                  },
                  {
                    "name": "boilingPointAnomalyVi",
                    "type": "string"
                  },
                  {
                    "name": "acidStrengthTrendVi",
                    "type": "string"
                  },
                  {
                    "name": "glassEtchingEquation",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "acids",
                    "boilingPointAnomalyVi",
                    "acidStrengthTrendVi",
                    "glassEtchingEquation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeHydrogenHalides } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst res = analyzeHydrogenHalides();\nreturn {\n  ...res,\n  table: toTable(res.acids, [\n    { key: 'formula', label: 'Acid' },\n    { key: 'boilingPointC', label: 't° sôi (°C)', align: 'right' },\n    { key: 'pKa', label: 'pKa', align: 'right' },\n    { key: 'bondEnergyKJmol', label: 'Eb (kJ/mol)', align: 'right' },\n    { key: 'acidStrengthVi', label: 'Độ mạnh acid' },\n  ], 'Quy luật biến đổi dãy Hydrogen Halide (HX)'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"HydrogenHalidesAnalysis\"; } & { readonly acids: readonly { readonly formula: \"HF\" | \"HCl\" | \"HBr\" | \"HI\"; readonly boilingPointC: number; readonly pKa: number; readonly bondEnergyKJmol: number; readonly acidStrengthVi: string; readonly specialPropertyVi: string; }[]; readonly boilingPointAnomalyVi: string; readonly acidStrengthTrendVi: string; readonly glassEtchingEquation: string; }>."
            },
            {
              "id": "fastinorganicchemistry-evaluatehalogenreaction",
              "groupId": "fastinorganicchemistry-ichem-halogens",
              "name": "evaluateHalogenReaction",
              "title": "evaluateHalogenReaction(halogen, target)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "evaluateHalogenReaction"
              },
              "summary": "Xác định phương trình, điều kiện và bản chất phản ứng của halogen với H₂, H₂O, NaOH nguội/nóng và Ca(OH)₂.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "evaluateHalogenReaction(halogen: HalogenSymbol, target: HalogenReactionTarget): Readonly<{ readonly kind: \"HalogenReactionResult\"; } & { readonly halogen: HalogenSymbol; readonly target: HalogenReactionTarget; readonly equation: string; readonly condition: string; readonly productNoteVi: string; readonly isDisproportionation: boolean; }>",
                "parameters": [
                  {
                    "name": "halogen",
                    "type": "HalogenSymbol",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "target",
                    "type": "HalogenReactionTarget",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"HalogenReactionResult\"; } & { readonly halogen: HalogenSymbol; readonly target: HalogenReactionTarget; readonly equation: string; readonly condition: string; readonly productNoteVi: string; readonly isDisproportionation: boolean; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"HalogenReactionResult\"; } & { readonly halogen: HalogenSymbol; readonly target: HalogenReactionTarget; readonly equation: string; readonly condition: string; readonly productNoteVi: string; readonly isDisproportionation: boolean; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HalogenReactionResult\""
                  },
                  {
                    "name": "halogen",
                    "type": "HalogenSymbol"
                  },
                  {
                    "name": "target",
                    "type": "HalogenReactionTarget"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "condition",
                    "type": "string"
                  },
                  {
                    "name": "productNoteVi",
                    "type": "string"
                  },
                  {
                    "name": "isDisproportionation",
                    "type": "boolean"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "halogen",
                    "target",
                    "equation",
                    "condition",
                    "productNoteVi",
                    "isDisproportionation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { evaluateHalogenReaction } from 'fastinorganicchemistry';\nreturn {\n  javel: evaluateHalogenReaction('Cl2', 'NaOH_cold'),\n  bleachingPowder: evaluateHalogenReaction('Cl2', 'Ca(OH)2'),\n  fluorineWater: evaluateHalogenReaction('F2', 'H2O'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"HalogenReactionResult\"; } & { readonly halogen: HalogenSymbol; readonly target: HalogenReactionTarget; readonly equation: string; readonly condition: string; readonly productNoteVi: string; readonly isDisproportionation: boolean; }>."
            },
            {
              "id": "fastinorganicchemistry-evaluatehalidewithconch2so4",
              "groupId": "fastinorganicchemistry-ichem-halogens",
              "name": "evaluateHalideWithConcH2SO4",
              "title": "evaluateHalideWithConcH2SO4(halideIon)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "evaluateHalideWithConcH2SO4"
              },
              "summary": "Đánh giá tính khử tăng dần của F⁻, Cl⁻, Br⁻, I⁻ khi tác dụng với H₂SO₄ đặc.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "evaluateHalideWithConcH2SO4(halideIon: HalideIon): Readonly<{ readonly kind: \"HalideConcH2SO4Result\"; } & { readonly halideIon: HalideIon; readonly isRedox: boolean; readonly sulfurProduct: string; readonly equation: string; readonly observationVi: string; }>",
                "parameters": [
                  {
                    "name": "halideIon",
                    "type": "HalideIon",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"HalideConcH2SO4Result\"; } & { readonly halideIon: HalideIon; readonly isRedox: boolean; readonly sulfurProduct: string; readonly equation: string; readonly observationVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"HalideConcH2SO4Result\"; } & { readonly halideIon: HalideIon; readonly isRedox: boolean; readonly sulfurProduct: string; readonly equation: string; readonly observationVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HalideConcH2SO4Result\""
                  },
                  {
                    "name": "halideIon",
                    "type": "HalideIon"
                  },
                  {
                    "name": "isRedox",
                    "type": "boolean"
                  },
                  {
                    "name": "sulfurProduct",
                    "type": "string"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "observationVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "halideIon",
                    "isRedox",
                    "sulfurProduct",
                    "equation",
                    "observationVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { evaluateHalideWithConcH2SO4 } from 'fastinorganicchemistry';\nreturn {\n  cl: evaluateHalideWithConcH2SO4('Cl-'),\n  br: evaluateHalideWithConcH2SO4('Br-'),\n  iodide: evaluateHalideWithConcH2SO4('I-'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"HalideConcH2SO4Result\"; } & { readonly halideIon: HalideIon; readonly isRedox: boolean; readonly sulfurProduct: string; readonly equation: string; readonly observationVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-identifyhalidewithagno3",
              "groupId": "fastinorganicchemistry-ichem-halogens",
              "name": "identifyHalideWithAgNO3",
              "title": "identifyHalideWithAgNO3(halideIon)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "identifyHalideWithAgNO3"
              },
              "summary": "Nhận biết các ion F⁻, Cl⁻, Br⁻, I⁻ bằng dung dịch AgNO₃ (màu kết tủa và độ tan trong NH₃).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "identifyHalideWithAgNO3(halideIon: HalideIon): Readonly<{ readonly kind: \"HalideAgNO3Result\"; } & { readonly halideIon: HalideIon; readonly precipitateFormula: string | null; readonly colorVi: string; readonly colorHex: string; readonly ionicEquation: string; readonly solubilityInNH3Vi: string; }>",
                "parameters": [
                  {
                    "name": "halideIon",
                    "type": "HalideIon",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"HalideAgNO3Result\"; } & { readonly halideIon: HalideIon; readonly precipitateFormula: string | null; readonly colorVi: string; readonly colorHex: string; readonly ionicEquation: string; readonly solubilityInNH3Vi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"HalideAgNO3Result\"; } & { readonly halideIon: HalideIon; readonly precipitateFormula: string | null; readonly colorVi: string; readonly colorHex: string; readonly ionicEquation: string; readonly solubilityInNH3Vi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HalideAgNO3Result\""
                  },
                  {
                    "name": "halideIon",
                    "type": "HalideIon"
                  },
                  {
                    "name": "precipitateFormula",
                    "type": "string | null"
                  },
                  {
                    "name": "colorVi",
                    "type": "string"
                  },
                  {
                    "name": "colorHex",
                    "type": "string"
                  },
                  {
                    "name": "ionicEquation",
                    "type": "string"
                  },
                  {
                    "name": "solubilityInNH3Vi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "halideIon",
                    "precipitateFormula",
                    "colorVi",
                    "colorHex",
                    "ionicEquation",
                    "solubilityInNH3Vi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { identifyHalideWithAgNO3 } from 'fastinorganicchemistry';\nreturn {\n  F: identifyHalideWithAgNO3('F-'),\n  Cl: identifyHalideWithAgNO3('Cl-'),\n  Br: identifyHalideWithAgNO3('Br-'),\n  I: identifyHalideWithAgNO3('I-'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"HalideAgNO3Result\"; } & { readonly halideIon: HalideIon; readonly precipitateFormula: string | null; readonly colorVi: string; readonly colorHex: string; readonly ionicEquation: string; readonly solubilityInNH3Vi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-predicthalogendisplacement",
              "groupId": "fastinorganicchemistry-ichem-halogens",
              "name": "predictHalogenDisplacement",
              "title": "predictHalogenDisplacement(halogen, halideIon)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "predictHalogenDisplacement"
              },
              "summary": "Dự đoán phản ứng halogen mạnh đẩy halogen yếu ra khỏi dung dịch muối halide (kèm ngoại lệ F₂).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "predictHalogenDisplacement(halogen: HalogenSymbol, halideIon: HalideIon): Readonly<{ readonly kind: \"HalogenDisplacementResult\"; } & { readonly halogen: HalogenSymbol; readonly halideIon: HalideIon; readonly reactsInAqueous: boolean; readonly equation: string; readonly deltaEV: number; readonly observationVi: string; }>",
                "parameters": [
                  {
                    "name": "halogen",
                    "type": "HalogenSymbol",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "halideIon",
                    "type": "HalideIon",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"HalogenDisplacementResult\"; } & { readonly halogen: HalogenSymbol; readonly halideIon: HalideIon; readonly reactsInAqueous: boolean; readonly equation: string; readonly deltaEV: number; readonly observationVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"HalogenDisplacementResult\"; } & { readonly halogen: HalogenSymbol; readonly halideIon: HalideIon; readonly reactsInAqueous: boolean; readonly equation: string; readonly deltaEV: number; readonly observationVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HalogenDisplacementResult\""
                  },
                  {
                    "name": "halogen",
                    "type": "HalogenSymbol"
                  },
                  {
                    "name": "halideIon",
                    "type": "HalideIon"
                  },
                  {
                    "name": "reactsInAqueous",
                    "type": "boolean"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "deltaEV",
                    "type": "number"
                  },
                  {
                    "name": "observationVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "halogen",
                    "halideIon",
                    "reactsInAqueous",
                    "equation",
                    "deltaEV",
                    "observationVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { predictHalogenDisplacement } from 'fastinorganicchemistry';\nreturn {\n  cl2PlusBr: predictHalogenDisplacement('Cl2', 'Br-'),\n  f2PlusCl: predictHalogenDisplacement('F2', 'Cl-'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"HalogenDisplacementResult\"; } & { readonly halogen: HalogenSymbol; readonly halideIon: HalideIon; readonly reactsInAqueous: boolean; readonly equation: string; readonly deltaEV: number; readonly observationVi: string; }>."
            }
          ]
        },
        {
          "id": "fastinorganicchemistry-ichem-nitrogen-sulfur",
          "name": "Nitơ, Lưu huỳnh & Môi trường",
          "description": "Nitơ, amoniac, tổng hợp Haber-Bosch, HNO3, H2SO4 và tác động môi trường.",
          "items": [
            {
              "id": "fastinorganicchemistry-analyzenitrogenmolecule",
              "groupId": "fastinorganicchemistry-ichem-nitrogen-sulfur",
              "name": "analyzeNitrogenMolecule",
              "title": "analyzeNitrogenMolecule()",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "NitrogenMolecule"
              },
              "summary": "Phân tích cấu tạo liên kết ba N≡N (Eb = 945 kJ/mol) và tính trơ hóa học ở nhiệt độ thường.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeNitrogenMolecule(): Readonly<{ readonly kind: \"NitrogenMoleculeAnalysis\"; } & { readonly formula: \"N2\"; readonly bondOrder: 3; readonly bondEnergyKJmol: 945; readonly bondLengthPm: 109.8; readonly inertnessExplanationVi: string; readonly highTempReactions: readonly { readonly equation: string; readonly roleOfN2: string; readonly condition: string; }[]; }>",
                "parameters": [],
                "returnType": "Readonly<{ readonly kind: \"NitrogenMoleculeAnalysis\"; } & { readonly formula: \"N2\"; readonly bondOrder: 3; readonly bondEnergyKJmol: 945; readonly bondLengthPm: 109.8; readonly inertnessExplanationVi: string; readonly highTempReactions: readonly { readonly equation: string; readonly roleOfN2: string; readonly condition: string; }[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"NitrogenMoleculeAnalysis\"; } & { readonly formula: \"N2\"; readonly bondOrder: 3; readonly bondEnergyKJmol: 945; readonly bondLengthPm: 109.8; readonly inertnessExplanationVi: string; readonly highTempReactions: readonly { readonly equation: string; readonly roleOfN2: string; readonly condition: string; }[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"NitrogenMoleculeAnalysis\""
                  },
                  {
                    "name": "formula",
                    "type": "\"N2\""
                  },
                  {
                    "name": "bondOrder",
                    "type": "3"
                  },
                  {
                    "name": "bondEnergyKJmol",
                    "type": "945"
                  },
                  {
                    "name": "bondLengthPm",
                    "type": "109.8"
                  },
                  {
                    "name": "inertnessExplanationVi",
                    "type": "string"
                  },
                  {
                    "name": "highTempReactions",
                    "type": "readonly { readonly equation: string; readonly roleOfN2: string; readonly condition: string; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "formula",
                    "bondOrder",
                    "bondEnergyKJmol",
                    "bondLengthPm",
                    "inertnessExplanationVi",
                    "highTempReactions"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeNitrogenMolecule } from 'fastinorganicchemistry';\nreturn analyzeNitrogenMolecule();",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"NitrogenMoleculeAnalysis\"; } & { readonly formula: \"N2\"; readonly bondOrder: 3; readonly bondEnergyKJmol: 945; readonly bondLengthPm: 109.8; readonly inertnessExplanationVi: string; readonly highTempReactions: readonly { readonly equation: string; readonly roleOfN2: string; readonly condition: string; }[]; }>."
            },
            {
              "id": "fastinorganicchemistry-analyzeammoniaandammonium",
              "groupId": "fastinorganicchemistry-ichem-nitrogen-sulfur",
              "name": "analyzeAmmoniaAndAmmonium",
              "title": "analyzeAmmoniaAndAmmonium()",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "AmmoniaAndAmmonium"
              },
              "summary": "Tổng hợp cấu tạo chóp tam giác, tính base yếu, tính khử của NH₃ và phản ứng nhận biết/nhiệt phân muối NH₄⁺.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeAmmoniaAndAmmonium(): Readonly<{ readonly kind: \"AmmoniaAmmoniumAnalysis\"; } & { readonly geometry: \"Chóp tam giác (lai hóa sp3, góc H-N-H ≈ 107°)\"; readonly basicityEquation: \"NH3 + H2O ⇌ NH4+ + OH-\"; readonly reducingReactions: readonly string[]; readonly ammoniumTestEquation: \"NH4+ + OH- → NH3↑ + H2O (đun nhẹ, làm xanh giấy quỳ ẩm)\"; readonly thermalDecompositionExamples: readonly string[]; }>",
                "parameters": [],
                "returnType": "Readonly<{ readonly kind: \"AmmoniaAmmoniumAnalysis\"; } & { readonly geometry: \"Chóp tam giác (lai hóa sp3, góc H-N-H ≈ 107°)\"; readonly basicityEquation: \"NH3 + H2O ⇌ NH4+ + OH-\"; readonly reducingReactions: readonly string[]; readonly ammoniumTestEquation: \"NH4+ + OH- → NH3↑ + H2O (đun nhẹ, làm xanh giấy quỳ ẩm)\"; readonly thermalDecompositionExamples: readonly string[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"AmmoniaAmmoniumAnalysis\"; } & { readonly geometry: \"Chóp tam giác (lai hóa sp3, góc H-N-H ≈ 107°)\"; readonly basicityEquation: \"NH3 + H2O ⇌ NH4+ + OH-\"; readonly reducingReactions: readonly string[]; readonly ammoniumTestEquation: \"NH4+ + OH- → NH3↑ + H2O (đun nhẹ, làm xanh giấy quỳ ẩm)\"; readonly thermalDecompositionExamples: readonly string[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"AmmoniaAmmoniumAnalysis\""
                  },
                  {
                    "name": "geometry",
                    "type": "\"Chóp tam giác (lai hóa sp3, góc H-N-H ≈ 107°)\""
                  },
                  {
                    "name": "basicityEquation",
                    "type": "\"NH3 + H2O ⇌ NH4+ + OH-\""
                  },
                  {
                    "name": "reducingReactions",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "ammoniumTestEquation",
                    "type": "\"NH4+ + OH- → NH3↑ + H2O (đun nhẹ, làm xanh giấy quỳ ẩm)\""
                  },
                  {
                    "name": "thermalDecompositionExamples",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "geometry",
                    "basicityEquation",
                    "reducingReactions",
                    "ammoniumTestEquation",
                    "thermalDecompositionExamples"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeAmmoniaAndAmmonium } from 'fastinorganicchemistry';\nreturn analyzeAmmoniaAndAmmonium();",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"AmmoniaAmmoniumAnalysis\"; } & { readonly geometry: \"Chóp tam giác (lai hóa sp3, góc H-N-H ≈ 107°)\"; readonly basicityEquation: \"NH3 + H2O ⇌ NH4+ + OH-\"; readonly reducingReactions: readonly string[]; readonly ammoniumTestEquation: \"NH4+ + OH- → NH3↑ + H2O (đun nhẹ, làm xanh giấy quỳ ẩm)\"; readonly thermalDecompositionExamples: readonly string[]; }>."
            },
            {
              "id": "fastinorganicchemistry-computehaberboschequilibrium",
              "groupId": "fastinorganicchemistry-ichem-nitrogen-sulfur",
              "name": "computeHaberBoschEquilibrium",
              "title": "computeHaberBoschEquilibrium(input)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "HaberBoschEquilibrium"
              },
              "summary": "Tính hiệu suất, lượng NH₃ thu được, lượng N₂/H₂ dư và nhiệt lượng tỏa ra trong tổng hợp Haber–Bosch.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeHaberBoschEquilibrium(input: HaberBoschInput): Readonly<{ readonly kind: \"HaberBoschResult\"; } & { readonly limitingReactant: \"H2\" | \"N2\" | \"stoichiometric\"; readonly maxNh3Moles: number; readonly actualNh3Moles: number; readonly remainingN2Moles: number; readonly remainingH2Moles: number; readonly totalMolesAfter: number; readonly enthalpyReleasedKJ: number; readonly leChatelierAdviceVi: string; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "HaberBoschInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"HaberBoschResult\"; } & { readonly limitingReactant: \"H2\" | \"N2\" | \"stoichiometric\"; readonly maxNh3Moles: number; readonly actualNh3Moles: number; readonly remainingN2Moles: number; readonly remainingH2Moles: number; readonly totalMolesAfter: number; readonly enthalpyReleasedKJ: number; readonly leChatelierAdviceVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"HaberBoschResult\"; } & { readonly limitingReactant: \"H2\" | \"N2\" | \"stoichiometric\"; readonly maxNh3Moles: number; readonly actualNh3Moles: number; readonly remainingN2Moles: number; readonly remainingH2Moles: number; readonly totalMolesAfter: number; readonly enthalpyReleasedKJ: number; readonly leChatelierAdviceVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HaberBoschResult\""
                  },
                  {
                    "name": "limitingReactant",
                    "type": "\"H2\" | \"N2\" | \"stoichiometric\""
                  },
                  {
                    "name": "maxNh3Moles",
                    "type": "number"
                  },
                  {
                    "name": "actualNh3Moles",
                    "type": "number"
                  },
                  {
                    "name": "remainingN2Moles",
                    "type": "number"
                  },
                  {
                    "name": "remainingH2Moles",
                    "type": "number"
                  },
                  {
                    "name": "totalMolesAfter",
                    "type": "number"
                  },
                  {
                    "name": "enthalpyReleasedKJ",
                    "type": "number"
                  },
                  {
                    "name": "leChatelierAdviceVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "limitingReactant",
                    "maxNh3Moles",
                    "actualNh3Moles",
                    "remainingN2Moles",
                    "remainingH2Moles",
                    "totalMolesAfter",
                    "enthalpyReleasedKJ",
                    "leChatelierAdviceVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeHaberBoschEquilibrium } from 'fastinorganicchemistry';\nreturn computeHaberBoschEquilibrium({\n  n2Moles: 2,\n  h2Moles: 8,\n  conversionEfficiencyPercent: 30,\n  temperatureC: 450,\n  pressureBar: 200,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"HaberBoschResult\"; } & { readonly limitingReactant: \"H2\" | \"N2\" | \"stoichiometric\"; readonly maxNh3Moles: number; readonly actualNh3Moles: number; readonly remainingN2Moles: number; readonly remainingH2Moles: number; readonly totalMolesAfter: number; readonly enthalpyReleasedKJ: number; readonly leChatelierAdviceVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-analyzenitricacidreaction",
              "groupId": "fastinorganicchemistry-ichem-nitrogen-sulfur",
              "name": "analyzeNitricAcidReaction",
              "title": "analyzeNitricAcidReaction(reactant, condition)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "NitricAcidReaction"
              },
              "summary": "Dự đoán phản ứng của HNO₃ loãng / đặc nguội / đặc nóng với kim loại (gồm thụ động hóa Fe, Al, Cr) và phi kim C, S, P.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeNitricAcidReaction(reactant: string, condition: Hno3Condition): Readonly<{ readonly kind: \"NitricAcidReactionResult\"; } & { readonly reactant: string; readonly condition: Hno3Condition; readonly reacts: boolean; readonly passivated: boolean; readonly majorGasProduct: string | null; readonly equation: string; readonly noteVi: string; }>",
                "parameters": [
                  {
                    "name": "reactant",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "condition",
                    "type": "Hno3Condition",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"NitricAcidReactionResult\"; } & { readonly reactant: string; readonly condition: Hno3Condition; readonly reacts: boolean; readonly passivated: boolean; readonly majorGasProduct: string | null; readonly equation: string; readonly noteVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"NitricAcidReactionResult\"; } & { readonly reactant: string; readonly condition: Hno3Condition; readonly reacts: boolean; readonly passivated: boolean; readonly majorGasProduct: string | null; readonly equation: string; readonly noteVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"NitricAcidReactionResult\""
                  },
                  {
                    "name": "reactant",
                    "type": "string"
                  },
                  {
                    "name": "condition",
                    "type": "Hno3Condition"
                  },
                  {
                    "name": "reacts",
                    "type": "boolean"
                  },
                  {
                    "name": "passivated",
                    "type": "boolean"
                  },
                  {
                    "name": "majorGasProduct",
                    "type": "string | null"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "noteVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "reactant",
                    "condition",
                    "reacts",
                    "passivated",
                    "majorGasProduct",
                    "equation",
                    "noteVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeNitricAcidReaction } from 'fastinorganicchemistry';\nreturn {\n  feColdConc: analyzeNitricAcidReaction('Fe', 'concentrated-cold'),\n  cuHotConc: analyzeNitricAcidReaction('Cu', 'concentrated-hot'),\n  carbonConc: analyzeNitricAcidReaction('C', 'concentrated-hot'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"NitricAcidReactionResult\"; } & { readonly reactant: string; readonly condition: Hno3Condition; readonly reacts: boolean; readonly passivated: boolean; readonly majorGasProduct: string | null; readonly equation: string; readonly noteVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-analyzesulfurredox",
              "groupId": "fastinorganicchemistry-ichem-nitrogen-sulfur",
              "name": "analyzeSulfurRedox",
              "title": "analyzeSulfurRedox(species)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "SulfurRedox"
              },
              "summary": "Phân tích đồng thời tính oxi hóa và tính khử của đơn chất S (0) và sulfur dioxide SO₂ (+4).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeSulfurRedox(species: 'S' | 'SO2'): Readonly<{ readonly kind: \"SulfurRedoxResult\"; } & { readonly species: \"S\" | \"SO2\"; readonly oxidationState: 0 | 4; readonly asOxidizer: readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]; readonly asReducer: readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]; readonly summaryVi: string; }>",
                "parameters": [
                  {
                    "name": "species",
                    "type": "'S' | 'SO2'",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"SulfurRedoxResult\"; } & { readonly species: \"S\" | \"SO2\"; readonly oxidationState: 0 | 4; readonly asOxidizer: readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]; readonly asReducer: readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]; readonly summaryVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"SulfurRedoxResult\"; } & { readonly species: \"S\" | \"SO2\"; readonly oxidationState: 0 | 4; readonly asOxidizer: readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]; readonly asReducer: readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]; readonly summaryVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SulfurRedoxResult\""
                  },
                  {
                    "name": "species",
                    "type": "\"S\" | \"SO2\""
                  },
                  {
                    "name": "oxidationState",
                    "type": "0 | 4"
                  },
                  {
                    "name": "asOxidizer",
                    "type": "readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]"
                  },
                  {
                    "name": "asReducer",
                    "type": "readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]"
                  },
                  {
                    "name": "summaryVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "species",
                    "oxidationState",
                    "asOxidizer",
                    "asReducer",
                    "summaryVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeSulfurRedox } from 'fastinorganicchemistry';\nreturn analyzeSulfurRedox('SO2');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"SulfurRedoxResult\"; } & { readonly species: \"S\" | \"SO2\"; readonly oxidationState: 0 | 4; readonly asOxidizer: readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]; readonly asReducer: readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]; readonly summaryVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-analyzesulfuricacidreaction",
              "groupId": "fastinorganicchemistry-ichem-nitrogen-sulfur",
              "name": "analyzeSulfuricAcidReaction",
              "title": "analyzeSulfuricAcidReaction(reactant, mode)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "SulfuricAcidReaction"
              },
              "summary": "So sánh H₂SO₄ loãng vs đặc nguội vs đặc nóng, tính háo nước (than hóa đường) và quy tắc an toàn pha loãng.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeSulfuricAcidReaction(reactant: string, mode: SulfuricAcidMode): Readonly<{ readonly kind: \"SulfuricAcidReactionResult\"; } & { readonly reactant: string; readonly mode: SulfuricAcidMode; readonly reacts: boolean; readonly equation: string; readonly noteVi: string; }>",
                "parameters": [
                  {
                    "name": "reactant",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "mode",
                    "type": "SulfuricAcidMode",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"SulfuricAcidReactionResult\"; } & { readonly reactant: string; readonly mode: SulfuricAcidMode; readonly reacts: boolean; readonly equation: string; readonly noteVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"SulfuricAcidReactionResult\"; } & { readonly reactant: string; readonly mode: SulfuricAcidMode; readonly reacts: boolean; readonly equation: string; readonly noteVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SulfuricAcidReactionResult\""
                  },
                  {
                    "name": "reactant",
                    "type": "string"
                  },
                  {
                    "name": "mode",
                    "type": "SulfuricAcidMode"
                  },
                  {
                    "name": "reacts",
                    "type": "boolean"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "noteVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "reactant",
                    "mode",
                    "reacts",
                    "equation",
                    "noteVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeSulfuricAcidReaction } from 'fastinorganicchemistry';\nreturn {\n  cuDilute: analyzeSulfuricAcidReaction('Cu', 'dilute'),\n  cuConcHot: analyzeSulfuricAcidReaction('Cu', 'concentrated-hot'),\n  safety: analyzeSulfuricAcidReaction('H2SO4', 'dilution-safety'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"SulfuricAcidReactionResult\"; } & { readonly reactant: string; readonly mode: SulfuricAcidMode; readonly reacts: boolean; readonly equation: string; readonly noteVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-identifysulfatewithba2",
              "groupId": "fastinorganicchemistry-ichem-nitrogen-sulfur",
              "name": "identifySulfateWithBa2",
              "title": "identifySulfateWithBa2(sulfateMoles)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "identifySulfateWithBa2"
              },
              "summary": "Nhận biết định tính và tính khối lượng kết tủa trắng BaSO₄ không tan trong acid mạnh.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "identifySulfateWithBa2(sulfateMoles: number): Readonly<{ readonly kind: \"SulfateIdentificationResult\"; } & { readonly reagent: \"BaCl2 hoặc Ba(NO3)2 trong môi trường acid loãng\"; readonly ionicEquation: \"Ba2+ + SO4^2- → BaSO4↓ (trắng)\"; readonly precipitateMassGrams: number; readonly sulfateMoles: number; readonly distinguishesFromCarbonateVi: string; }>",
                "parameters": [
                  {
                    "name": "sulfateMoles",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"SulfateIdentificationResult\"; } & { readonly reagent: \"BaCl2 hoặc Ba(NO3)2 trong môi trường acid loãng\"; readonly ionicEquation: \"Ba2+ + SO4^2- → BaSO4↓ (trắng)\"; readonly precipitateMassGrams: number; readonly sulfateMoles: number; readonly distinguishesFromCarbonateVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"SulfateIdentificationResult\"; } & { readonly reagent: \"BaCl2 hoặc Ba(NO3)2 trong môi trường acid loãng\"; readonly ionicEquation: \"Ba2+ + SO4^2- → BaSO4↓ (trắng)\"; readonly precipitateMassGrams: number; readonly sulfateMoles: number; readonly distinguishesFromCarbonateVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SulfateIdentificationResult\""
                  },
                  {
                    "name": "reagent",
                    "type": "\"BaCl2 hoặc Ba(NO3)2 trong môi trường acid loãng\""
                  },
                  {
                    "name": "ionicEquation",
                    "type": "\"Ba2+ + SO4^2- → BaSO4↓ (trắng)\""
                  },
                  {
                    "name": "precipitateMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "sulfateMoles",
                    "type": "number"
                  },
                  {
                    "name": "distinguishesFromCarbonateVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "reagent",
                    "ionicEquation",
                    "precipitateMassGrams",
                    "sulfateMoles",
                    "distinguishesFromCarbonateVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { identifySulfateWithBa2 } from 'fastinorganicchemistry';\nreturn identifySulfateWithBa2(0.05);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"SulfateIdentificationResult\"; } & { readonly reagent: \"BaCl2 hoặc Ba(NO3)2 trong môi trường acid loãng\"; readonly ionicEquation: \"Ba2+ + SO4^2- → BaSO4↓ (trắng)\"; readonly precipitateMassGrams: number; readonly sulfateMoles: number; readonly distinguishesFromCarbonateVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-analyzeenvironmentalimpact",
              "groupId": "fastinorganicchemistry-ichem-nitrogen-sulfur",
              "name": "analyzeEnvironmentalImpact",
              "title": "analyzeEnvironmentalImpact(phenomenon)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "EnvironmentalImpact"
              },
              "summary": "Phân tích cơ chế hóa học, ngưỡng chỉ thị và giải pháp giảm thiểu mưa acid (pH < 5.6) và hiện tượng phú dưỡng.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeEnvironmentalImpact(phenomenon: EnvironmentalPhenomenon): Readonly<{ readonly kind: \"EnvironmentalImpactAnalysis\"; } & { readonly phenomenon: EnvironmentalPhenomenon; readonly titleVi: string; readonly primaryPollutants: readonly string[]; readonly chemicalEquations: readonly string[]; readonly thresholdIndicator: string; readonly mitigationVi: readonly string[]; }>",
                "parameters": [
                  {
                    "name": "phenomenon",
                    "type": "EnvironmentalPhenomenon",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"EnvironmentalImpactAnalysis\"; } & { readonly phenomenon: EnvironmentalPhenomenon; readonly titleVi: string; readonly primaryPollutants: readonly string[]; readonly chemicalEquations: readonly string[]; readonly thresholdIndicator: string; readonly mitigationVi: readonly string[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"EnvironmentalImpactAnalysis\"; } & { readonly phenomenon: EnvironmentalPhenomenon; readonly titleVi: string; readonly primaryPollutants: readonly string[]; readonly chemicalEquations: readonly string[]; readonly thresholdIndicator: string; readonly mitigationVi: readonly string[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"EnvironmentalImpactAnalysis\""
                  },
                  {
                    "name": "phenomenon",
                    "type": "EnvironmentalPhenomenon"
                  },
                  {
                    "name": "titleVi",
                    "type": "string"
                  },
                  {
                    "name": "primaryPollutants",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "chemicalEquations",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "thresholdIndicator",
                    "type": "string"
                  },
                  {
                    "name": "mitigationVi",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "phenomenon",
                    "titleVi",
                    "primaryPollutants",
                    "chemicalEquations",
                    "thresholdIndicator",
                    "mitigationVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeEnvironmentalImpact } from 'fastinorganicchemistry';\nreturn {\n  acidRain: analyzeEnvironmentalImpact('acid-rain'),\n  eutrophication: analyzeEnvironmentalImpact('eutrophication'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"EnvironmentalImpactAnalysis\"; } & { readonly phenomenon: EnvironmentalPhenomenon; readonly titleVi: string; readonly primaryPollutants: readonly string[]; readonly chemicalEquations: readonly string[]; readonly thresholdIndicator: string; readonly mitigationVi: readonly string[]; }>."
            }
          ]
        },
        {
          "id": "fastinorganicchemistry-ichem-metallurgy",
          "name": "Đại cương Kim loại, Dãy điện hóa & Ăn mòn",
          "description": "Hợp kim, mạng tinh thể, ăn mòn kim loại, điều chế, dãy điện hóa và bảo toàn e.",
          "items": [
            {
              "id": "fastinorganicchemistry-createmetalsample",
              "groupId": "fastinorganicchemistry-ichem-metallurgy",
              "name": "createMetalSample",
              "title": "createMetalSample(id, input)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "create",
                "targetObject": "MetalSample"
              },
              "summary": "Tạo mẫu kim loại bất biến kèm kiểu mạng tinh thể, số mol, thế điện cực chuẩn và thứ hạng tính khử.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createMetalSample(id: Identifier, input: CreateMetalSampleInput): MetalSample",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "CreateMetalSampleInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "MetalSample"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "MetalSample",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "atomicMass",
                    "type": "number"
                  },
                  {
                    "name": "valence",
                    "type": "number"
                  },
                  {
                    "name": "standardPotentialV",
                    "type": "number"
                  },
                  {
                    "name": "lattice",
                    "type": "CrystalLatticeType"
                  },
                  {
                    "name": "massGrams",
                    "type": "number"
                  },
                  {
                    "name": "moles",
                    "type": "number"
                  },
                  {
                    "name": "densityGcm3",
                    "type": "number"
                  },
                  {
                    "name": "reducingRank",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"MetalSample\""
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
                    "name",
                    "atomicMass",
                    "valence",
                    "standardPotentialV",
                    "lattice",
                    "massGrams",
                    "moles",
                    "densityGcm3",
                    "reducingRank",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createMetalSample } from 'fastinorganicchemistry';\nconst fe = createMetalSample('IronBar', { symbol: 'Fe', massGrams: 11.169 });\nreturn fe;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MetalSample."
            },
            {
              "id": "fastinorganicchemistry-createalloyspec",
              "groupId": "fastinorganicchemistry-ichem-metallurgy",
              "name": "createAlloySpec",
              "title": "createAlloySpec(id, input)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "create",
                "targetObject": "AlloySpec"
              },
              "summary": "Khởi tạo đặc tả hợp kim bất biến (gang, thép, inox, duralumin...) và kiểm định tổng % khối lượng = 100%.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createAlloySpec(id: Identifier, input: CreateAlloySpecInput): AlloySpec",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "CreateAlloySpecInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "AlloySpec"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "AlloySpec",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "alloyType",
                    "type": "\"ferrous\" | \"light\" | \"copper-based\" | \"specialty\""
                  },
                  {
                    "name": "components",
                    "type": "readonly AlloyComponent[]"
                  },
                  {
                    "name": "carbonPercent",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "properties",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "applications",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"AlloySpec\""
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
                    "alloyType",
                    "components",
                    "properties",
                    "applications",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createAlloySpec } from 'fastinorganicchemistry';\nconst duralumin = createAlloySpec('Duralumin2024', {\n  name: 'Hợp kim nhẹ Duralumin',\n  alloyType: 'light',\n  components: [\n    { symbol: 'Al', massPercent: 93.5 },\n    { symbol: 'Cu', massPercent: 4.4 },\n    { symbol: 'Mg', massPercent: 1.5 },\n    { symbol: 'Mn', massPercent: 0.6 },\n  ],\n  properties: ['Nhẹ, bền cơ học cao', 'Chống ăn mòn tốt khi mạ nhôm'],\n  applications: ['Vỏ máy bay, tên lửa, khung tàu vũ trụ'],\n});\nreturn duralumin;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả AlloySpec."
            },
            {
              "id": "fastinorganicchemistry-analyzealloy",
              "groupId": "fastinorganicchemistry-ichem-metallurgy",
              "name": "analyzeAlloy",
              "title": "analyzeAlloy(alloy)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "Alloy"
              },
              "summary": "Phân loại hợp kim (gang, thép carbon, thép không gỉ inox, hợp kim nhẹ, hợp kim đồng) từ đối tượng AlloySpec.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeAlloy(alloy: AlloySpec): Readonly<{ readonly kind: \"AlloyAnalysisResult\"; } & { readonly alloyName: string; readonly classificationVi: string; readonly baseMetal: string; readonly carbonPercent: number | null; readonly keyAdvantagesVi: readonly string[]; }>",
                "parameters": [
                  {
                    "name": "alloy",
                    "type": "AlloySpec",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"AlloyAnalysisResult\"; } & { readonly alloyName: string; readonly classificationVi: string; readonly baseMetal: string; readonly carbonPercent: number | null; readonly keyAdvantagesVi: readonly string[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"AlloyAnalysisResult\"; } & { readonly alloyName: string; readonly classificationVi: string; readonly baseMetal: string; readonly carbonPercent: number | null; readonly keyAdvantagesVi: readonly string[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"AlloyAnalysisResult\""
                  },
                  {
                    "name": "alloyName",
                    "type": "string"
                  },
                  {
                    "name": "classificationVi",
                    "type": "string"
                  },
                  {
                    "name": "baseMetal",
                    "type": "string"
                  },
                  {
                    "name": "carbonPercent",
                    "type": "number | null"
                  },
                  {
                    "name": "keyAdvantagesVi",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "alloyName",
                    "classificationVi",
                    "baseMetal",
                    "carbonPercent",
                    "keyAdvantagesVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createAlloySpec, analyzeAlloy } from 'fastinorganicchemistry';\nconst castIron = createAlloySpec('CastIron', {\n  name: 'Gang xám',\n  alloyType: 'ferrous',\n  components: [\n    { symbol: 'Fe', massPercent: 95.5 },\n    { symbol: 'C', massPercent: 3.5 },\n    { symbol: 'Si', massPercent: 1.0 },\n  ],\n});\nreturn analyzeAlloy(castIron);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"AlloyAnalysisResult\"; } & { readonly alloyName: string; readonly classificationVi: string; readonly baseMetal: string; readonly carbonPercent: number | null; readonly keyAdvantagesVi: readonly string[]; }>."
            },
            {
              "id": "fastinorganicchemistry-analyzecrystallattice",
              "groupId": "fastinorganicchemistry-ichem-metallurgy",
              "name": "analyzeCrystalLattice",
              "title": "analyzeCrystalLattice(lattice)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "CrystalLattice"
              },
              "summary": "Phân tích thông số mạng tinh thể kim loại LPTK (BCC), LPTD (FCC) và Lục phương chặt khít (HCP).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeCrystalLattice(lattice: CrystalLatticeType): Readonly<{ readonly kind: \"CrystalLatticeAnalysis\"; } & { readonly lattice: CrystalLatticeType; readonly nameVi: string; readonly atomsPerUnitCell: number; readonly coordinationNumber: number; readonly packingEfficiencyPercent: number; readonly voidPercent: number; readonly edgeToRadiusRelation: string; readonly exampleMetals: readonly string[]; readonly metallicBondNoteVi: string; }>",
                "parameters": [
                  {
                    "name": "lattice",
                    "type": "CrystalLatticeType",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"CrystalLatticeAnalysis\"; } & { readonly lattice: CrystalLatticeType; readonly nameVi: string; readonly atomsPerUnitCell: number; readonly coordinationNumber: number; readonly packingEfficiencyPercent: number; readonly voidPercent: number; readonly edgeToRadiusRelation: string; readonly exampleMetals: readonly string[]; readonly metallicBondNoteVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"CrystalLatticeAnalysis\"; } & { readonly lattice: CrystalLatticeType; readonly nameVi: string; readonly atomsPerUnitCell: number; readonly coordinationNumber: number; readonly packingEfficiencyPercent: number; readonly voidPercent: number; readonly edgeToRadiusRelation: string; readonly exampleMetals: readonly string[]; readonly metallicBondNoteVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CrystalLatticeAnalysis\""
                  },
                  {
                    "name": "lattice",
                    "type": "CrystalLatticeType"
                  },
                  {
                    "name": "nameVi",
                    "type": "string"
                  },
                  {
                    "name": "atomsPerUnitCell",
                    "type": "number"
                  },
                  {
                    "name": "coordinationNumber",
                    "type": "number"
                  },
                  {
                    "name": "packingEfficiencyPercent",
                    "type": "number"
                  },
                  {
                    "name": "voidPercent",
                    "type": "number"
                  },
                  {
                    "name": "edgeToRadiusRelation",
                    "type": "string"
                  },
                  {
                    "name": "exampleMetals",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "metallicBondNoteVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "lattice",
                    "nameVi",
                    "atomsPerUnitCell",
                    "coordinationNumber",
                    "packingEfficiencyPercent",
                    "voidPercent",
                    "edgeToRadiusRelation",
                    "exampleMetals",
                    "metallicBondNoteVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeCrystalLattice } from 'fastinorganicchemistry';\nreturn {\n  BCC: analyzeCrystalLattice('BCC'),\n  FCC: analyzeCrystalLattice('FCC'),\n  HCP: analyzeCrystalLattice('HCP'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"CrystalLatticeAnalysis\"; } & { readonly lattice: CrystalLatticeType; readonly nameVi: string; readonly atomsPerUnitCell: number; readonly coordinationNumber: number; readonly packingEfficiencyPercent: number; readonly voidPercent: number; readonly edgeToRadiusRelation: string; readonly exampleMetals: readonly string[]; readonly metallicBondNoteVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-analyzecorrosionandprotection",
              "groupId": "fastinorganicchemistry-ichem-metallurgy",
              "name": "analyzeCorrosionAndProtection",
              "title": "analyzeCorrosionAndProtection(input)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "CorrosionAndProtection"
              },
              "summary": "Phân biệt ăn mòn hóa học vs điện hóa, xác định cực anot/catot và đánh giá hiệu quả bảo vệ catot (vật hy sinh).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeCorrosionAndProtection(input: CorrosionAnalysisInput): Readonly<{ readonly kind: \"CorrosionAnalysisResult\"; } & { readonly corrosionType: \"chemical\" | \"electrochemical\"; readonly anodeMetal: string; readonly cathodeMaterial: string; readonly anodeHalfReaction: string; readonly cathodeHalfReaction: string; readonly sacrificialProtectionWorks: boolean | null; readonly protectionAdviceVi: string; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "CorrosionAnalysisInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"CorrosionAnalysisResult\"; } & { readonly corrosionType: \"chemical\" | \"electrochemical\"; readonly anodeMetal: string; readonly cathodeMaterial: string; readonly anodeHalfReaction: string; readonly cathodeHalfReaction: string; readonly sacrificialProtectionWorks: boolean | null; readonly protectionAdviceVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"CorrosionAnalysisResult\"; } & { readonly corrosionType: \"chemical\" | \"electrochemical\"; readonly anodeMetal: string; readonly cathodeMaterial: string; readonly anodeHalfReaction: string; readonly cathodeHalfReaction: string; readonly sacrificialProtectionWorks: boolean | null; readonly protectionAdviceVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CorrosionAnalysisResult\""
                  },
                  {
                    "name": "corrosionType",
                    "type": "\"chemical\" | \"electrochemical\""
                  },
                  {
                    "name": "anodeMetal",
                    "type": "string"
                  },
                  {
                    "name": "cathodeMaterial",
                    "type": "string"
                  },
                  {
                    "name": "anodeHalfReaction",
                    "type": "string"
                  },
                  {
                    "name": "cathodeHalfReaction",
                    "type": "string"
                  },
                  {
                    "name": "sacrificialProtectionWorks",
                    "type": "boolean | null"
                  },
                  {
                    "name": "protectionAdviceVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "corrosionType",
                    "anodeMetal",
                    "cathodeMaterial",
                    "anodeHalfReaction",
                    "cathodeHalfReaction",
                    "sacrificialProtectionWorks",
                    "protectionAdviceVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeCorrosionAndProtection } from 'fastinorganicchemistry';\nreturn {\n  shipHullZn: analyzeCorrosionAndProtection({\n    primaryMetal: 'Fe',\n    secondaryConductiveMaterial: 'C',\n    environment: 'seawater',\n    protectorMetal: 'Zn',\n  }),\n  wrongProtectorCu: analyzeCorrosionAndProtection({\n    primaryMetal: 'Fe',\n    secondaryConductiveMaterial: 'C',\n    environment: 'seawater',\n    protectorMetal: 'Cu',\n  }),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"CorrosionAnalysisResult\"; } & { readonly corrosionType: \"chemical\" | \"electrochemical\"; readonly anodeMetal: string; readonly cathodeMaterial: string; readonly anodeHalfReaction: string; readonly cathodeHalfReaction: string; readonly sacrificialProtectionWorks: boolean | null; readonly protectionAdviceVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-recommendmetalextraction",
              "groupId": "fastinorganicchemistry-ichem-metallurgy",
              "name": "recommendMetalExtraction",
              "title": "recommendMetalExtraction(metalSymbol)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "recommendMetalExtraction"
              },
              "summary": "Đề xuất phương pháp điều chế kim loại chuẩn công nghiệp (điện phân nóng chảy, nhiệt luyện, thủy luyện).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "recommendMetalExtraction(metalSymbol: string): Readonly<{ readonly kind: \"MetalExtractionRecommendation\"; } & { readonly metal: string; readonly method: \"molten-electrolysis\" | \"pyrometallurgy\" | \"hydrometallurgy\" | \"aqueous-electrolysis\"; readonly methodNameVi: string; readonly oreOrFeedstock: string; readonly representativeEquation: string; readonly rationaleVi: string; }>",
                "parameters": [
                  {
                    "name": "metalSymbol",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"MetalExtractionRecommendation\"; } & { readonly metal: string; readonly method: \"molten-electrolysis\" | \"pyrometallurgy\" | \"hydrometallurgy\" | \"aqueous-electrolysis\"; readonly methodNameVi: string; readonly oreOrFeedstock: string; readonly representativeEquation: string; readonly rationaleVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"MetalExtractionRecommendation\"; } & { readonly metal: string; readonly method: \"molten-electrolysis\" | \"pyrometallurgy\" | \"hydrometallurgy\" | \"aqueous-electrolysis\"; readonly methodNameVi: string; readonly oreOrFeedstock: string; readonly representativeEquation: string; readonly rationaleVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"MetalExtractionRecommendation\""
                  },
                  {
                    "name": "metal",
                    "type": "string"
                  },
                  {
                    "name": "method",
                    "type": "\"molten-electrolysis\" | \"pyrometallurgy\" | \"hydrometallurgy\" | \"aqueous-electrolysis\""
                  },
                  {
                    "name": "methodNameVi",
                    "type": "string"
                  },
                  {
                    "name": "oreOrFeedstock",
                    "type": "string"
                  },
                  {
                    "name": "representativeEquation",
                    "type": "string"
                  },
                  {
                    "name": "rationaleVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "metal",
                    "method",
                    "methodNameVi",
                    "oreOrFeedstock",
                    "representativeEquation",
                    "rationaleVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { recommendMetalExtraction } from 'fastinorganicchemistry';\nreturn {\n  Al: recommendMetalExtraction('Al'),\n  Fe: recommendMetalExtraction('Fe'),\n  Ag: recommendMetalExtraction('Ag'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"MetalExtractionRecommendation\"; } & { readonly metal: string; readonly method: \"molten-electrolysis\" | \"pyrometallurgy\" | \"hydrometallurgy\" | \"aqueous-electrolysis\"; readonly methodNameVi: string; readonly oreOrFeedstock: string; readonly representativeEquation: string; readonly rationaleVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-solvemetalacidreaction",
              "groupId": "fastinorganicchemistry-ichem-metallurgy",
              "name": "solveMetalAcidReaction",
              "title": "solveMetalAcidReaction(sample, acid)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "solve",
                "targetObject": "MetalAcidReaction"
              },
              "summary": "Tính số mol electron trao đổi, thể tích khí (H₂, NO, NO₂, SO₂ ở 25°C, 1 bar) và khối lượng muối tạo thành.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveMetalAcidReaction(sample: MetalSample, acid: AcidKind): Readonly<{ readonly kind: \"MetalAcidReactionResult\"; } & { readonly metal: string; readonly acid: AcidKind; readonly reacts: boolean; readonly electronsTransferredMol: number; readonly gasFormula: string | null; readonly gasMoles: number; readonly gasVolumeLitersAt25C: number; readonly saltMassGrams: number; readonly equation: string; }>",
                "parameters": [
                  {
                    "name": "sample",
                    "type": "MetalSample",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "acid",
                    "type": "AcidKind",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"MetalAcidReactionResult\"; } & { readonly metal: string; readonly acid: AcidKind; readonly reacts: boolean; readonly electronsTransferredMol: number; readonly gasFormula: string | null; readonly gasMoles: number; readonly gasVolumeLitersAt25C: number; readonly saltMassGrams: number; readonly equation: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"MetalAcidReactionResult\"; } & { readonly metal: string; readonly acid: AcidKind; readonly reacts: boolean; readonly electronsTransferredMol: number; readonly gasFormula: string | null; readonly gasMoles: number; readonly gasVolumeLitersAt25C: number; readonly saltMassGrams: number; readonly equation: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"MetalAcidReactionResult\""
                  },
                  {
                    "name": "metal",
                    "type": "string"
                  },
                  {
                    "name": "acid",
                    "type": "AcidKind"
                  },
                  {
                    "name": "reacts",
                    "type": "boolean"
                  },
                  {
                    "name": "electronsTransferredMol",
                    "type": "number"
                  },
                  {
                    "name": "gasFormula",
                    "type": "string | null"
                  },
                  {
                    "name": "gasMoles",
                    "type": "number"
                  },
                  {
                    "name": "gasVolumeLitersAt25C",
                    "type": "number"
                  },
                  {
                    "name": "saltMassGrams",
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
                    "metal",
                    "acid",
                    "reacts",
                    "electronsTransferredMol",
                    "gasFormula",
                    "gasMoles",
                    "gasVolumeLitersAt25C",
                    "saltMassGrams",
                    "equation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createMetalSample, solveMetalAcidReaction } from 'fastinorganicchemistry';\nconst fe = createMetalSample('Fe56', { symbol: 'Fe', massGrams: 5.5845 });\nreturn {\n  withHCl: solveMetalAcidReaction(fe, 'HCl'),\n  withHNO3Dilute: solveMetalAcidReaction(fe, 'HNO3_dilute_NO'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"MetalAcidReactionResult\"; } & { readonly metal: string; readonly acid: AcidKind; readonly reacts: boolean; readonly electronsTransferredMol: number; readonly gasFormula: string | null; readonly gasMoles: number; readonly gasVolumeLitersAt25C: number; readonly saltMassGrams: number; readonly equation: string; }>."
            },
            {
              "id": "fastinorganicchemistry-solvemetalsaltdisplacement",
              "groupId": "fastinorganicchemistry-ichem-metallurgy",
              "name": "solveMetalSaltDisplacement",
              "title": "solveMetalSaltDisplacement(input)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "solve",
                "targetObject": "MetalSaltDisplacement"
              },
              "summary": "Giải bài toán nhúng thanh kim loại vào dung dịch muối: tính độ tăng/giảm khối lượng thanh kim loại Δm.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveMetalSaltDisplacement(input: MetalSaltDisplacementInput): Readonly<{ readonly kind: \"MetalSaltDisplacementResult\"; } & { readonly reacts: boolean; readonly reactedStripMoles: number; readonly depositedMetalMoles: number; readonly massChangeGrams: number; readonly finalStripMassGrams: number; readonly directionVi: string; readonly equation: string; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "MetalSaltDisplacementInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"MetalSaltDisplacementResult\"; } & { readonly reacts: boolean; readonly reactedStripMoles: number; readonly depositedMetalMoles: number; readonly massChangeGrams: number; readonly finalStripMassGrams: number; readonly directionVi: string; readonly equation: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"MetalSaltDisplacementResult\"; } & { readonly reacts: boolean; readonly reactedStripMoles: number; readonly depositedMetalMoles: number; readonly massChangeGrams: number; readonly finalStripMassGrams: number; readonly directionVi: string; readonly equation: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"MetalSaltDisplacementResult\""
                  },
                  {
                    "name": "reacts",
                    "type": "boolean"
                  },
                  {
                    "name": "reactedStripMoles",
                    "type": "number"
                  },
                  {
                    "name": "depositedMetalMoles",
                    "type": "number"
                  },
                  {
                    "name": "massChangeGrams",
                    "type": "number"
                  },
                  {
                    "name": "finalStripMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "directionVi",
                    "type": "string"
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
                    "reacts",
                    "reactedStripMoles",
                    "depositedMetalMoles",
                    "massChangeGrams",
                    "finalStripMassGrams",
                    "directionVi",
                    "equation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveMetalSaltDisplacement } from 'fastinorganicchemistry';\nreturn solveMetalSaltDisplacement({\n  stripMetal: 'Fe',\n  stripInitialMassGrams: 20,\n  saltCationMetal: 'Cu',\n  saltMoles: 0.15,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"MetalSaltDisplacementResult\"; } & { readonly reacts: boolean; readonly reactedStripMoles: number; readonly depositedMetalMoles: number; readonly massChangeGrams: number; readonly finalStripMassGrams: number; readonly directionVi: string; readonly equation: string; }>."
            },
            {
              "id": "fastinorganicchemistry-solveelectronconservation",
              "groupId": "fastinorganicchemistry-ichem-metallurgy",
              "name": "solveElectronConservation",
              "title": "solveElectronConservation(input)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "solve",
                "targetObject": "ElectronConservation"
              },
              "summary": "Áp dụng định luật bảo toàn electron cho hỗn hợp nhiều kim loại/oxide tác dụng với acid oxi hóa mạnh.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveElectronConservation(input: ElectronConservationInput): Readonly<{ readonly kind: \"ElectronConservationResult\"; } & { readonly totalElectronsLostMol: number; readonly electronsAcceptedByOxygenMol: number; readonly netElectronsForAcidMol: number; readonly gasProduct: string; readonly gasMoles: number; readonly gasVolumeLitersAt25C: number; readonly equationSummaryVi: string; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ElectronConservationInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"ElectronConservationResult\"; } & { readonly totalElectronsLostMol: number; readonly electronsAcceptedByOxygenMol: number; readonly netElectronsForAcidMol: number; readonly gasProduct: string; readonly gasMoles: number; readonly gasVolumeLitersAt25C: number; readonly equationSummaryVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"ElectronConservationResult\"; } & { readonly totalElectronsLostMol: number; readonly electronsAcceptedByOxygenMol: number; readonly netElectronsForAcidMol: number; readonly gasProduct: string; readonly gasMoles: number; readonly gasVolumeLitersAt25C: number; readonly equationSummaryVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ElectronConservationResult\""
                  },
                  {
                    "name": "totalElectronsLostMol",
                    "type": "number"
                  },
                  {
                    "name": "electronsAcceptedByOxygenMol",
                    "type": "number"
                  },
                  {
                    "name": "netElectronsForAcidMol",
                    "type": "number"
                  },
                  {
                    "name": "gasProduct",
                    "type": "string"
                  },
                  {
                    "name": "gasMoles",
                    "type": "number"
                  },
                  {
                    "name": "gasVolumeLitersAt25C",
                    "type": "number"
                  },
                  {
                    "name": "equationSummaryVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "totalElectronsLostMol",
                    "electronsAcceptedByOxygenMol",
                    "netElectronsForAcidMol",
                    "gasProduct",
                    "gasMoles",
                    "gasVolumeLitersAt25C",
                    "equationSummaryVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveElectronConservation } from 'fastinorganicchemistry';\nreturn solveElectronConservation({\n  metals: [\n    { symbol: 'Fe', moles: 0.15 },\n    { symbol: 'Cu', moles: 0.1 },\n  ],\n  oxygenMolesInOxide: 0.12,\n  reductionProduct: 'NO',\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"ElectronConservationResult\"; } & { readonly totalElectronsLostMol: number; readonly electronsAcceptedByOxygenMol: number; readonly netElectronsForAcidMol: number; readonly gasProduct: string; readonly gasMoles: number; readonly gasVolumeLitersAt25C: number; readonly equationSummaryVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-comparereducingpower",
              "groupId": "fastinorganicchemistry-ichem-metallurgy",
              "name": "compareReducingPower",
              "title": "compareReducingPower(metals)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "compareReducingPower"
              },
              "summary": "Sắp xếp một nhóm kim loại theo thứ tự tính khử giảm dần dựa trên thế điện cực chuẩn E°.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "compareReducingPower(metals: readonly string[]): Readonly<{ readonly kind: \"ReducingPowerComparison\"; } & { readonly orderedStrongestToWeakest: readonly ElectrodePotentialRecord[]; readonly strongestReducer: string; readonly strongestOxidizerIon: string; readonly summaryVi: string; }>",
                "parameters": [
                  {
                    "name": "metals",
                    "type": "readonly string[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"ReducingPowerComparison\"; } & { readonly orderedStrongestToWeakest: readonly ElectrodePotentialRecord[]; readonly strongestReducer: string; readonly strongestOxidizerIon: string; readonly summaryVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"ReducingPowerComparison\"; } & { readonly orderedStrongestToWeakest: readonly ElectrodePotentialRecord[]; readonly strongestReducer: string; readonly strongestOxidizerIon: string; readonly summaryVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ReducingPowerComparison\""
                  },
                  {
                    "name": "orderedStrongestToWeakest",
                    "type": "readonly ElectrodePotentialRecord[]"
                  },
                  {
                    "name": "strongestReducer",
                    "type": "string"
                  },
                  {
                    "name": "strongestOxidizerIon",
                    "type": "string"
                  },
                  {
                    "name": "summaryVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "orderedStrongestToWeakest",
                    "strongestReducer",
                    "strongestOxidizerIon",
                    "summaryVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { compareReducingPower } from 'fastinorganicchemistry';\nreturn compareReducingPower(['Cu', 'Zn', 'Ag', 'Mg', 'Fe']);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"ReducingPowerComparison\"; } & { readonly orderedStrongestToWeakest: readonly ElectrodePotentialRecord[]; readonly strongestReducer: string; readonly strongestOxidizerIon: string; readonly summaryVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-predictredoxspontaneity",
              "groupId": "fastinorganicchemistry-ichem-metallurgy",
              "name": "predictRedoxSpontaneity",
              "title": "predictRedoxSpontaneity(oxidizer, reducer)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "predictRedoxSpontaneity"
              },
              "summary": "Áp dụng quy tắc alpha tính E°(pin) và dự đoán phản ứng oxi hóa – khử có tự diễn biến không.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "predictRedoxSpontaneity(oxidizerMetalOrCouple: string, reducerMetalOrCouple: string): Readonly<{ readonly kind: \"RedoxSpontaneityResult\"; } & { readonly oxidizerCouple: ElectrodePotentialRecord; readonly reducerCouple: ElectrodePotentialRecord; readonly eCellStandardV: number; readonly spontaneous: boolean; readonly equation: string; readonly explanationVi: string; }>",
                "parameters": [
                  {
                    "name": "oxidizerMetalOrCouple",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "reducerMetalOrCouple",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"RedoxSpontaneityResult\"; } & { readonly oxidizerCouple: ElectrodePotentialRecord; readonly reducerCouple: ElectrodePotentialRecord; readonly eCellStandardV: number; readonly spontaneous: boolean; readonly equation: string; readonly explanationVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"RedoxSpontaneityResult\"; } & { readonly oxidizerCouple: ElectrodePotentialRecord; readonly reducerCouple: ElectrodePotentialRecord; readonly eCellStandardV: number; readonly spontaneous: boolean; readonly equation: string; readonly explanationVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"RedoxSpontaneityResult\""
                  },
                  {
                    "name": "oxidizerCouple",
                    "type": "ElectrodePotentialRecord"
                  },
                  {
                    "name": "reducerCouple",
                    "type": "ElectrodePotentialRecord"
                  },
                  {
                    "name": "eCellStandardV",
                    "type": "number"
                  },
                  {
                    "name": "spontaneous",
                    "type": "boolean"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "explanationVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "oxidizerCouple",
                    "reducerCouple",
                    "eCellStandardV",
                    "spontaneous",
                    "equation",
                    "explanationVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { predictRedoxSpontaneity } from 'fastinorganicchemistry';\nreturn {\n  cuWithAgPlus: predictRedoxSpontaneity('Ag+', 'Cu'),\n  agWithFe2Plus: predictRedoxSpontaneity('Fe2+/Fe', 'Ag'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"RedoxSpontaneityResult\"; } & { readonly oxidizerCouple: ElectrodePotentialRecord; readonly reducerCouple: ElectrodePotentialRecord; readonly eCellStandardV: number; readonly spontaneous: boolean; readonly equation: string; readonly explanationVi: string; }>."
            }
          ]
        },
        {
          "id": "fastinorganicchemistry-ichem-alkali",
          "name": "Kim loại Kiềm, Kiềm thổ & Nước cứng",
          "description": "Nhóm IA/IIA, màu ngọn lửa, Solvay, CO2 với kiềm, nhiệt phân và nước cứng.",
          "items": [
            {
              "id": "fastinorganicchemistry-analyzegroupia-iiatrends",
              "groupId": "fastinorganicchemistry-ichem-alkali",
              "name": "analyzeGroupIA_IIATrends",
              "title": "analyzeGroupIA_IIATrends(group)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "GroupIA_IIATrends"
              },
              "summary": "Phân tích quy luật biến đổi tính chất vật lý, phản ứng với nước và màu ngọn lửa của nhóm IA hoặc IIA.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeGroupIA_IIATrends(group: 'IA' | 'IIA'): Readonly<{ readonly kind: \"GroupIAIIATrendsResult\"; } & { readonly group: \"IA\" | \"IIA\"; readonly elements: readonly { readonly symbol: string; readonly name: string; readonly meltingPointC: number; readonly densityGcm3: number; readonly standardPotentialV: number; readonly waterReactionVi: string; readonly flameColorVi: string; }[]; readonly keyTrendsVi: string; }>",
                "parameters": [
                  {
                    "name": "group",
                    "type": "'IA' | 'IIA'",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"GroupIAIIATrendsResult\"; } & { readonly group: \"IA\" | \"IIA\"; readonly elements: readonly { readonly symbol: string; readonly name: string; readonly meltingPointC: number; readonly densityGcm3: number; readonly standardPotentialV: number; readonly waterReactionVi: string; readonly flameColorVi: string; }[]; readonly keyTrendsVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"GroupIAIIATrendsResult\"; } & { readonly group: \"IA\" | \"IIA\"; readonly elements: readonly { readonly symbol: string; readonly name: string; readonly meltingPointC: number; readonly densityGcm3: number; readonly standardPotentialV: number; readonly waterReactionVi: string; readonly flameColorVi: string; }[]; readonly keyTrendsVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"GroupIAIIATrendsResult\""
                  },
                  {
                    "name": "group",
                    "type": "\"IA\" | \"IIA\""
                  },
                  {
                    "name": "elements",
                    "type": "readonly { readonly symbol: string; readonly name: string; readonly meltingPointC: number; readonly densityGcm3: number; readonly standardPotentialV: number; readonly waterReactionVi: string; readonly flameColorVi: string; }[]"
                  },
                  {
                    "name": "keyTrendsVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "group",
                    "elements",
                    "keyTrendsVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeGroupIA_IIATrends } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst res = analyzeGroupIA_IIATrends('IIA');\nreturn {\n  keyTrendsVi: res.keyTrendsVi,\n  table: toTable(res.elements, [\n    { key: 'symbol', label: 'Kim loại' },\n    { key: 'meltingPointC', label: 't° nc (°C)', align: 'right' },\n    { key: 'densityGcm3', label: 'D (g/cm³)', align: 'right' },\n    { key: 'flameColorVi', label: 'Màu ngọn lửa' },\n  ], 'Quy luật biến đổi Kim loại Kiềm thổ (Nhóm IIA)'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"GroupIAIIATrendsResult\"; } & { readonly group: \"IA\" | \"IIA\"; readonly elements: readonly { readonly symbol: string; readonly name: string; readonly meltingPointC: number; readonly densityGcm3: number; readonly standardPotentialV: number; readonly waterReactionVi: string; readonly flameColorVi: string; }[]; readonly keyTrendsVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-getflamecolor",
              "groupId": "fastinorganicchemistry-ichem-alkali",
              "name": "getFlameColor",
              "title": "getFlameColor(elementOrIon)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "FlameColor"
              },
              "summary": "Nhận diện màu ngọn lửa và bước sóng phát xạ (nm) của kim loại kiềm / kiềm thổ.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "getFlameColor(elementOrIon: string): Readonly<{ readonly kind: \"FlameColorResult\"; } & { readonly record: FlameColorRecord; }>",
                "parameters": [
                  {
                    "name": "elementOrIon",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"FlameColorResult\"; } & { readonly record: FlameColorRecord; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"FlameColorResult\"; } & { readonly record: FlameColorRecord; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"FlameColorResult\""
                  },
                  {
                    "name": "record",
                    "type": "FlameColorRecord"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "record"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { getFlameColor } from 'fastinorganicchemistry';\nreturn {\n  Na: getFlameColor('Na').record,\n  K: getFlameColor('K+').record,\n  Ba: getFlameColor('Ba2+').record,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"FlameColorResult\"; } & { readonly record: FlameColorRecord; }>."
            },
            {
              "id": "fastinorganicchemistry-analyzesolvayprocess",
              "groupId": "fastinorganicchemistry-ichem-alkali",
              "name": "analyzeSolvayProcess",
              "title": "analyzeSolvayProcess(targetNa2CO3MassKg, efficiencyPercent?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "SolvayProcess"
              },
              "summary": "Mô phỏng quy trình Solvay sản xuất soda Na₂CO₃ và tính lượng NaCl, đá vôi CaCO₃ cần dùng theo hiệu suất.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeSolvayProcess(targetNa2CO3MassKg: number, efficiencyPercent?: number): Readonly<{ readonly kind: \"SolvayProcessResult\"; } & { readonly rawMaterials: readonly string[]; readonly steps: readonly { readonly step: number; readonly nameVi: string; readonly equation: string; }[]; readonly targetNa2CO3MassKg: number; readonly requiredNaClMassKg: number; readonly requiredCaCO3MassKg: number; readonly recycledReagents: readonly string[]; }>",
                "parameters": [
                  {
                    "name": "targetNa2CO3MassKg",
                    "type": "number",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "efficiencyPercent",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"SolvayProcessResult\"; } & { readonly rawMaterials: readonly string[]; readonly steps: readonly { readonly step: number; readonly nameVi: string; readonly equation: string; }[]; readonly targetNa2CO3MassKg: number; readonly requiredNaClMassKg: number; readonly requiredCaCO3MassKg: number; readonly recycledReagents: readonly string[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"SolvayProcessResult\"; } & { readonly rawMaterials: readonly string[]; readonly steps: readonly { readonly step: number; readonly nameVi: string; readonly equation: string; }[]; readonly targetNa2CO3MassKg: number; readonly requiredNaClMassKg: number; readonly requiredCaCO3MassKg: number; readonly recycledReagents: readonly string[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SolvayProcessResult\""
                  },
                  {
                    "name": "rawMaterials",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "steps",
                    "type": "readonly { readonly step: number; readonly nameVi: string; readonly equation: string; }[]"
                  },
                  {
                    "name": "targetNa2CO3MassKg",
                    "type": "number"
                  },
                  {
                    "name": "requiredNaClMassKg",
                    "type": "number"
                  },
                  {
                    "name": "requiredCaCO3MassKg",
                    "type": "number"
                  },
                  {
                    "name": "recycledReagents",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "rawMaterials",
                    "steps",
                    "targetNa2CO3MassKg",
                    "requiredNaClMassKg",
                    "requiredCaCO3MassKg",
                    "recycledReagents"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeSolvayProcess } from 'fastinorganicchemistry';\nreturn analyzeSolvayProcess(1000, 85);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"SolvayProcessResult\"; } & { readonly rawMaterials: readonly string[]; readonly steps: readonly { readonly step: number; readonly nameVi: string; readonly equation: string; }[]; readonly targetNa2CO3MassKg: number; readonly requiredNaClMassKg: number; readonly requiredCaCO3MassKg: number; readonly recycledReagents: readonly string[]; }>."
            },
            {
              "id": "fastinorganicchemistry-solveco2intoalkali",
              "groupId": "fastinorganicchemistry-ichem-alkali",
              "name": "solveCo2IntoAlkali",
              "title": "solveCo2IntoAlkali(input)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "solve",
                "targetObject": "Co2IntoAlkali"
              },
              "summary": "Giải bài toán định lượng sục CO₂ vào dung dịch kiềm OH⁻ và kiềm thổ Ca(OH)₂/Ba(OH)₂ kèm các đỉnh đồ thị.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveCo2IntoAlkali(input: Co2IntoAlkaliInput): Readonly<{ readonly kind: \"Co2IntoAlkaliResult\"; } & { readonly co2Moles: number; readonly totalOHMoles: number; readonly alkalineEarthMoles: number; readonly ratioOHtoCO2: number; readonly carbonateMoles: number; readonly bicarbonateMoles: number; readonly precipitateFormula: \"CaCO3\" | \"BaCO3\" | null; readonly precipitateMoles: number; readonly precipitateMassGrams: number; readonly regimeVi: string; readonly vertices: readonly { readonly nCO2: number; readonly nPrecipitate: number; readonly label: string; }[]; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "Co2IntoAlkaliInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"Co2IntoAlkaliResult\"; } & { readonly co2Moles: number; readonly totalOHMoles: number; readonly alkalineEarthMoles: number; readonly ratioOHtoCO2: number; readonly carbonateMoles: number; readonly bicarbonateMoles: number; readonly precipitateFormula: \"CaCO3\" | \"BaCO3\" | null; readonly precipitateMoles: number; readonly precipitateMassGrams: number; readonly regimeVi: string; readonly vertices: readonly { readonly nCO2: number; readonly nPrecipitate: number; readonly label: string; }[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"Co2IntoAlkaliResult\"; } & { readonly co2Moles: number; readonly totalOHMoles: number; readonly alkalineEarthMoles: number; readonly ratioOHtoCO2: number; readonly carbonateMoles: number; readonly bicarbonateMoles: number; readonly precipitateFormula: \"CaCO3\" | \"BaCO3\" | null; readonly precipitateMoles: number; readonly precipitateMassGrams: number; readonly regimeVi: string; readonly vertices: readonly { readonly nCO2: number; readonly nPrecipitate: number; readonly label: string; }[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"Co2IntoAlkaliResult\""
                  },
                  {
                    "name": "co2Moles",
                    "type": "number"
                  },
                  {
                    "name": "totalOHMoles",
                    "type": "number"
                  },
                  {
                    "name": "alkalineEarthMoles",
                    "type": "number"
                  },
                  {
                    "name": "ratioOHtoCO2",
                    "type": "number"
                  },
                  {
                    "name": "carbonateMoles",
                    "type": "number"
                  },
                  {
                    "name": "bicarbonateMoles",
                    "type": "number"
                  },
                  {
                    "name": "precipitateFormula",
                    "type": "\"CaCO3\" | \"BaCO3\" | null"
                  },
                  {
                    "name": "precipitateMoles",
                    "type": "number"
                  },
                  {
                    "name": "precipitateMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "regimeVi",
                    "type": "string"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly { readonly nCO2: number; readonly nPrecipitate: number; readonly label: string; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "co2Moles",
                    "totalOHMoles",
                    "alkalineEarthMoles",
                    "ratioOHtoCO2",
                    "carbonateMoles",
                    "bicarbonateMoles",
                    "precipitateFormula",
                    "precipitateMoles",
                    "precipitateMassGrams",
                    "regimeVi",
                    "vertices"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveCo2IntoAlkali } from 'fastinorganicchemistry';\nreturn solveCo2IntoAlkali({\n  co2Moles: 0.35,\n  caOrBaOH2Moles: 0.2,\n  naOrKOHMoles: 0.1,\n  alkalineEarthCation: 'Ca2+',\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"Co2IntoAlkaliResult\"; } & { readonly co2Moles: number; readonly totalOHMoles: number; readonly alkalineEarthMoles: number; readonly ratioOHtoCO2: number; readonly carbonateMoles: number; readonly bicarbonateMoles: number; readonly precipitateFormula: \"CaCO3\" | \"BaCO3\" | null; readonly precipitateMoles: number; readonly precipitateMassGrams: number; readonly regimeVi: string; readonly vertices: readonly { readonly nCO2: number; readonly nPrecipitate: number; readonly label: string; }[]; }>."
            },
            {
              "id": "fastinorganicchemistry-solvecarbonatethermolysis",
              "groupId": "fastinorganicchemistry-ichem-alkali",
              "name": "solveCarbonateThermolysis",
              "title": "solveCarbonateThermolysis(salt, massGrams)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "solve",
                "targetObject": "CarbonateThermolysis"
              },
              "summary": "Tính toán phản ứng nhiệt phân muối carbonate & hydrogencarbonate (chất rắn còn lại, thể tích CO₂, độ giảm khối lượng).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solveCarbonateThermolysis(salt: CarbonateSaltFormula, massGrams: number): Readonly<{ readonly kind: \"CarbonateThermolysisResult\"; } & { readonly salt: CarbonateSaltFormula; readonly decomposesOnHeating: boolean; readonly equation: string; readonly solidResidueFormula: string; readonly solidResidueMassGrams: number; readonly co2ReleasedMoles: number; readonly co2VolumeLitersAt25C: number; readonly massLossGrams: number; }>",
                "parameters": [
                  {
                    "name": "salt",
                    "type": "CarbonateSaltFormula",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "massGrams",
                    "type": "number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"CarbonateThermolysisResult\"; } & { readonly salt: CarbonateSaltFormula; readonly decomposesOnHeating: boolean; readonly equation: string; readonly solidResidueFormula: string; readonly solidResidueMassGrams: number; readonly co2ReleasedMoles: number; readonly co2VolumeLitersAt25C: number; readonly massLossGrams: number; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"CarbonateThermolysisResult\"; } & { readonly salt: CarbonateSaltFormula; readonly decomposesOnHeating: boolean; readonly equation: string; readonly solidResidueFormula: string; readonly solidResidueMassGrams: number; readonly co2ReleasedMoles: number; readonly co2VolumeLitersAt25C: number; readonly massLossGrams: number; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CarbonateThermolysisResult\""
                  },
                  {
                    "name": "salt",
                    "type": "CarbonateSaltFormula"
                  },
                  {
                    "name": "decomposesOnHeating",
                    "type": "boolean"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "solidResidueFormula",
                    "type": "string"
                  },
                  {
                    "name": "solidResidueMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "co2ReleasedMoles",
                    "type": "number"
                  },
                  {
                    "name": "co2VolumeLitersAt25C",
                    "type": "number"
                  },
                  {
                    "name": "massLossGrams",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "salt",
                    "decomposesOnHeating",
                    "equation",
                    "solidResidueFormula",
                    "solidResidueMassGrams",
                    "co2ReleasedMoles",
                    "co2VolumeLitersAt25C",
                    "massLossGrams"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solveCarbonateThermolysis } from 'fastinorganicchemistry';\nreturn {\n  limestone: solveCarbonateThermolysis('CaCO3', 50),\n  bakingSoda: solveCarbonateThermolysis('NaHCO3', 16.8),\n  soda: solveCarbonateThermolysis('Na2CO3', 21.2),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"CarbonateThermolysisResult\"; } & { readonly salt: CarbonateSaltFormula; readonly decomposesOnHeating: boolean; readonly equation: string; readonly solidResidueFormula: string; readonly solidResidueMassGrams: number; readonly co2ReleasedMoles: number; readonly co2VolumeLitersAt25C: number; readonly massLossGrams: number; }>."
            },
            {
              "id": "fastinorganicchemistry-createhardwatersample",
              "groupId": "fastinorganicchemistry-ichem-alkali",
              "name": "createHardWaterSample",
              "title": "createHardWaterSample(id, input)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "create",
                "targetObject": "HardWaterSample"
              },
              "summary": "Khởi tạo mẫu nước cứng theo nồng độ mol/L của Ca²⁺, Mg²⁺, HCO₃⁻, Cl⁻, SO₄²⁻ và kiểm tra cân bằng điện tích.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createHardWaterSample(id: Identifier, input: CreateHardWaterSampleInput): HardWaterSample",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "CreateHardWaterSampleInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "HardWaterSample"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "HardWaterSample",
                "fields": [
                  {
                    "name": "volumeLiters",
                    "type": "number"
                  },
                  {
                    "name": "caMolar",
                    "type": "number"
                  },
                  {
                    "name": "mgMolar",
                    "type": "number"
                  },
                  {
                    "name": "hco3Molar",
                    "type": "number"
                  },
                  {
                    "name": "clMolar",
                    "type": "number"
                  },
                  {
                    "name": "so4Molar",
                    "type": "number"
                  },
                  {
                    "name": "naMolar",
                    "type": "number"
                  },
                  {
                    "name": "totalHardnessMmolL",
                    "type": "number"
                  },
                  {
                    "name": "chargeBalanceDelta",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"HardWaterSample\""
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
                    "volumeLiters",
                    "caMolar",
                    "mgMolar",
                    "hco3Molar",
                    "clMolar",
                    "so4Molar",
                    "naMolar",
                    "totalHardnessMmolL",
                    "chargeBalanceDelta",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createHardWaterSample } from 'fastinorganicchemistry';\nconst sample = createHardWaterSample('WellWater01', {\n  volumeLiters: 5,\n  caMolar: 0.0025,\n  mgMolar: 0.0015,\n  hco3Molar: 0.005,\n  clMolar: 0.001,\n  so4Molar: 0.001,\n});\nreturn sample;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HardWaterSample."
            },
            {
              "id": "fastinorganicchemistry-classifyhardwater",
              "groupId": "fastinorganicchemistry-ichem-alkali",
              "name": "classifyHardWater",
              "title": "classifyHardWater(sample)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "classifyHardWater"
              },
              "summary": "Phân loại nước mềm, nước cứng tạm thời, vĩnh cửu hoặc toàn phần và tách phần độ cứng tạm thời / vĩnh cửu.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "classifyHardWater(sample: HardWaterSample): Readonly<{ readonly kind: \"HardWaterClassification\"; } & { readonly sampleId: string; readonly hardnessType: HardWaterType; readonly hardnessTypeVi: string; readonly totalHardnessMmolL: number; readonly temporaryHardnessMmolL: number; readonly permanentHardnessMmolL: number; readonly effectsVi: readonly string[]; readonly chargeBalanced: boolean; }>",
                "parameters": [
                  {
                    "name": "sample",
                    "type": "HardWaterSample",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"HardWaterClassification\"; } & { readonly sampleId: string; readonly hardnessType: HardWaterType; readonly hardnessTypeVi: string; readonly totalHardnessMmolL: number; readonly temporaryHardnessMmolL: number; readonly permanentHardnessMmolL: number; readonly effectsVi: readonly string[]; readonly chargeBalanced: boolean; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"HardWaterClassification\"; } & { readonly sampleId: string; readonly hardnessType: HardWaterType; readonly hardnessTypeVi: string; readonly totalHardnessMmolL: number; readonly temporaryHardnessMmolL: number; readonly permanentHardnessMmolL: number; readonly effectsVi: readonly string[]; readonly chargeBalanced: boolean; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HardWaterClassification\""
                  },
                  {
                    "name": "sampleId",
                    "type": "string"
                  },
                  {
                    "name": "hardnessType",
                    "type": "HardWaterType"
                  },
                  {
                    "name": "hardnessTypeVi",
                    "type": "string"
                  },
                  {
                    "name": "totalHardnessMmolL",
                    "type": "number"
                  },
                  {
                    "name": "temporaryHardnessMmolL",
                    "type": "number"
                  },
                  {
                    "name": "permanentHardnessMmolL",
                    "type": "number"
                  },
                  {
                    "name": "effectsVi",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "chargeBalanced",
                    "type": "boolean"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "sampleId",
                    "hardnessType",
                    "hardnessTypeVi",
                    "totalHardnessMmolL",
                    "temporaryHardnessMmolL",
                    "permanentHardnessMmolL",
                    "effectsVi",
                    "chargeBalanced"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createHardWaterSample, classifyHardWater } from 'fastinorganicchemistry';\nconst water = createHardWaterSample('RiverWater', {\n  volumeLiters: 20,\n  caMolar: 0.003,\n  mgMolar: 0.001,\n  hco3Molar: 0.005,\n  clMolar: 0.003,\n});\nreturn classifyHardWater(water);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"HardWaterClassification\"; } & { readonly sampleId: string; readonly hardnessType: HardWaterType; readonly hardnessTypeVi: string; readonly totalHardnessMmolL: number; readonly temporaryHardnessMmolL: number; readonly permanentHardnessMmolL: number; readonly effectsVi: readonly string[]; readonly chargeBalanced: boolean; }>."
            },
            {
              "id": "fastinorganicchemistry-computewatersoftening",
              "groupId": "fastinorganicchemistry-ichem-alkali",
              "name": "computeWaterSoftening",
              "title": "computeWaterSoftening(sample, method)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "WaterSoftening"
              },
              "summary": "Đánh giá hiệu quả và tính chính xác số mol/khối lượng hóa chất làm mềm nước cứng (đun sôi, Na₂CO₃, Na₃PO₄, Ca(OH)₂, trao đổi ion).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeWaterSoftening(sample: HardWaterSample, method: WaterSofteningMethod): Readonly<{ readonly kind: \"WaterSofteningResult\"; } & { readonly method: WaterSofteningMethod; readonly effectiveForSample: boolean; readonly reagentMolesRequired: number; readonly reagentMassGrams: number; readonly precipitateFormedMoles: number; readonly ionicEquation: string; readonly noteVi: string; }>",
                "parameters": [
                  {
                    "name": "sample",
                    "type": "HardWaterSample",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "method",
                    "type": "WaterSofteningMethod",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"WaterSofteningResult\"; } & { readonly method: WaterSofteningMethod; readonly effectiveForSample: boolean; readonly reagentMolesRequired: number; readonly reagentMassGrams: number; readonly precipitateFormedMoles: number; readonly ionicEquation: string; readonly noteVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"WaterSofteningResult\"; } & { readonly method: WaterSofteningMethod; readonly effectiveForSample: boolean; readonly reagentMolesRequired: number; readonly reagentMassGrams: number; readonly precipitateFormedMoles: number; readonly ionicEquation: string; readonly noteVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"WaterSofteningResult\""
                  },
                  {
                    "name": "method",
                    "type": "WaterSofteningMethod"
                  },
                  {
                    "name": "effectiveForSample",
                    "type": "boolean"
                  },
                  {
                    "name": "reagentMolesRequired",
                    "type": "number"
                  },
                  {
                    "name": "reagentMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "precipitateFormedMoles",
                    "type": "number"
                  },
                  {
                    "name": "ionicEquation",
                    "type": "string"
                  },
                  {
                    "name": "noteVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "method",
                    "effectiveForSample",
                    "reagentMolesRequired",
                    "reagentMassGrams",
                    "precipitateFormedMoles",
                    "ionicEquation",
                    "noteVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createHardWaterSample, computeWaterSoftening } from 'fastinorganicchemistry';\nconst water = createHardWaterSample('BoilerFeed', {\n  volumeLiters: 100,\n  caMolar: 0.002,\n  mgMolar: 0.001,\n  hco3Molar: 0.004,\n  so4Molar: 0.001,\n});\nreturn {\n  boiling: computeWaterSoftening(water, 'boiling'),\n  soda: computeWaterSoftening(water, 'Na2CO3'),\n  phosphate: computeWaterSoftening(water, 'Na3PO4'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"WaterSofteningResult\"; } & { readonly method: WaterSofteningMethod; readonly effectiveForSample: boolean; readonly reagentMolesRequired: number; readonly reagentMassGrams: number; readonly precipitateFormedMoles: number; readonly ionicEquation: string; readonly noteVi: string; }>."
            }
          ]
        },
        {
          "id": "fastinorganicchemistry-ichem-complexes",
          "name": "Kim loại Chuyển tiếp, Phức chất & Tra cứu",
          "description": "Kim loại chuyển tiếp d, phức chất, chuẩn độ KMnO4, độ tan và tra cứu chất.",
          "items": [
            {
              "id": "fastinorganicchemistry-createcoordinationcomplex",
              "groupId": "fastinorganicchemistry-ichem-complexes",
              "name": "createCoordinationComplex",
              "title": "createCoordinationComplex(id, input)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "create",
                "targetObject": "CoordinationComplex"
              },
              "summary": "Khởi tạo thực thể phức chất bất biến với nguyên tử trung tâm, phối tử, số phối trí (2/4/6) và dạng hình học.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createCoordinationComplex(id: Identifier, input: CreateCoordinationComplexInput): CoordinationComplex",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "CreateCoordinationComplexInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "CoordinationComplex"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "CoordinationComplex",
                "fields": [
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "centralMetal",
                    "type": "string"
                  },
                  {
                    "name": "oxidationState",
                    "type": "number"
                  },
                  {
                    "name": "ligands",
                    "type": "readonly LigandSpec[]"
                  },
                  {
                    "name": "coordinationNumber",
                    "type": "2 | 4 | 6"
                  },
                  {
                    "name": "geometry",
                    "type": "ComplexGeometry"
                  },
                  {
                    "name": "netCharge",
                    "type": "number"
                  },
                  {
                    "name": "color",
                    "type": "string"
                  },
                  {
                    "name": "colorHex",
                    "type": "string"
                  },
                  {
                    "name": "kind",
                    "type": "\"CoordinationComplex\""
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
                    "formula",
                    "centralMetal",
                    "oxidationState",
                    "ligands",
                    "coordinationNumber",
                    "geometry",
                    "netCharge",
                    "color",
                    "colorHex",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCoordinationComplex } from 'fastinorganicchemistry';\nconst cx = createCoordinationComplex('CuTetraAmmine', {\n  formula: '[Cu(NH3)4(H2O)2]2+',\n  centralMetal: 'Cu',\n  oxidationState: 2,\n  ligands: [\n    { formula: 'NH3', count: 4 },\n    { formula: 'H2O', count: 2 },\n  ],\n  geometry: 'octahedral',\n});\nreturn cx;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CoordinationComplex."
            },
            {
              "id": "fastinorganicchemistry-analyzetransitionmetal",
              "groupId": "fastinorganicchemistry-ichem-complexes",
              "name": "analyzeTransitionMetal",
              "title": "analyzeTransitionMetal(symbolOrZ)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "TransitionMetal"
              },
              "summary": "Phân tích cấu hình electron (kể cả ngoại lệ Cr, Cu), số electron độc thân, số oxi hóa và màu ion dãy chuyển tiếp 3d.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeTransitionMetal(symbolOrZ: string | number): Readonly<{ readonly kind: \"TransitionMetalAnalysis\"; } & { readonly record: TransitionMetalRecord; readonly unpairedElectronsNeutral: number; readonly isTrueTransitionElement: boolean; readonly characteristicNoteVi: string; }>",
                "parameters": [
                  {
                    "name": "symbolOrZ",
                    "type": "string | number",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"TransitionMetalAnalysis\"; } & { readonly record: TransitionMetalRecord; readonly unpairedElectronsNeutral: number; readonly isTrueTransitionElement: boolean; readonly characteristicNoteVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"TransitionMetalAnalysis\"; } & { readonly record: TransitionMetalRecord; readonly unpairedElectronsNeutral: number; readonly isTrueTransitionElement: boolean; readonly characteristicNoteVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"TransitionMetalAnalysis\""
                  },
                  {
                    "name": "record",
                    "type": "TransitionMetalRecord"
                  },
                  {
                    "name": "unpairedElectronsNeutral",
                    "type": "number"
                  },
                  {
                    "name": "isTrueTransitionElement",
                    "type": "boolean"
                  },
                  {
                    "name": "characteristicNoteVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "record",
                    "unpairedElectronsNeutral",
                    "isTrueTransitionElement",
                    "characteristicNoteVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeTransitionMetal } from 'fastinorganicchemistry';\nreturn {\n  Cr: analyzeTransitionMetal('Cr'),\n  Mn: analyzeTransitionMetal(25),\n  Cu: analyzeTransitionMetal('Cu'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"TransitionMetalAnalysis\"; } & { readonly record: TransitionMetalRecord; readonly unpairedElectronsNeutral: number; readonly isTrueTransitionElement: boolean; readonly characteristicNoteVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-analyzecoordinationcomplex",
              "groupId": "fastinorganicchemistry-ichem-complexes",
              "name": "analyzeCoordinationComplex",
              "title": "analyzeCoordinationComplex(complex)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "analyze",
                "targetObject": "CoordinationComplex"
              },
              "summary": "Phân tích nguyên tử trung tâm, phối tử, số phối trí, dạng hình học và góc liên kết chuẩn của phức chất.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeCoordinationComplex(complex: CoordinationComplex): Readonly<{ readonly kind: \"CoordinationComplexAnalysis\"; } & { readonly formula: string; readonly centralAtom: string; readonly centralOxidationState: number; readonly coordinationNumber: 2 | 4 | 6; readonly geometry: ComplexGeometry; readonly geometryVi: string; readonly bondAnglesDeg: readonly number[]; readonly totalLigandCount: number; readonly ligandSummary: readonly string[]; readonly netCharge: number; readonly colorVi: string; }>",
                "parameters": [
                  {
                    "name": "complex",
                    "type": "CoordinationComplex",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"CoordinationComplexAnalysis\"; } & { readonly formula: string; readonly centralAtom: string; readonly centralOxidationState: number; readonly coordinationNumber: 2 | 4 | 6; readonly geometry: ComplexGeometry; readonly geometryVi: string; readonly bondAnglesDeg: readonly number[]; readonly totalLigandCount: number; readonly ligandSummary: readonly string[]; readonly netCharge: number; readonly colorVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"CoordinationComplexAnalysis\"; } & { readonly formula: string; readonly centralAtom: string; readonly centralOxidationState: number; readonly coordinationNumber: 2 | 4 | 6; readonly geometry: ComplexGeometry; readonly geometryVi: string; readonly bondAnglesDeg: readonly number[]; readonly totalLigandCount: number; readonly ligandSummary: readonly string[]; readonly netCharge: number; readonly colorVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CoordinationComplexAnalysis\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "centralAtom",
                    "type": "string"
                  },
                  {
                    "name": "centralOxidationState",
                    "type": "number"
                  },
                  {
                    "name": "coordinationNumber",
                    "type": "2 | 4 | 6"
                  },
                  {
                    "name": "geometry",
                    "type": "ComplexGeometry"
                  },
                  {
                    "name": "geometryVi",
                    "type": "string"
                  },
                  {
                    "name": "bondAnglesDeg",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "totalLigandCount",
                    "type": "number"
                  },
                  {
                    "name": "ligandSummary",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "netCharge",
                    "type": "number"
                  },
                  {
                    "name": "colorVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "formula",
                    "centralAtom",
                    "centralOxidationState",
                    "coordinationNumber",
                    "geometry",
                    "geometryVi",
                    "bondAnglesDeg",
                    "totalLigandCount",
                    "ligandSummary",
                    "netCharge",
                    "colorVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCoordinationComplex, analyzeCoordinationComplex } from 'fastinorganicchemistry';\nconst pt = createCoordinationComplex('CisplatinLike', {\n  formula: '[Pt(NH3)2Cl2]',\n  centralMetal: 'Pt',\n  oxidationState: 2,\n  ligands: [\n    { formula: 'NH3', count: 2 },\n    { formula: 'Cl-', count: 2 },\n  ],\n  geometry: 'square-planar',\n});\nreturn analyzeCoordinationComplex(pt);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"CoordinationComplexAnalysis\"; } & { readonly formula: string; readonly centralAtom: string; readonly centralOxidationState: number; readonly coordinationNumber: 2 | 4 | 6; readonly geometry: ComplexGeometry; readonly geometryVi: string; readonly bondAnglesDeg: readonly number[]; readonly totalLigandCount: number; readonly ligandSummary: readonly string[]; readonly netCharge: number; readonly colorVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-predictligandsubstitution",
              "groupId": "fastinorganicchemistry-ichem-complexes",
              "name": "predictLigandSubstitution",
              "title": "predictLigandSubstitution(preset)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "predictLigandSubstitution"
              },
              "summary": "Mô phỏng các phản ứng thế phối tử đổi màu đặc trưng như [Cu(H₂O)₆]²⁺ → [Cu(NH₃)₄(H₂O)₂]²⁺ hay [Co(H₂O)₆]²⁺ → [CoCl₄]²⁻.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "predictLigandSubstitution(preset: LigandSubstitutionPreset): Readonly<{ readonly kind: \"LigandSubstitutionResult\"; } & { readonly preset: LigandSubstitutionPreset; readonly reactantComplex: CoordinationComplex; readonly productComplex: CoordinationComplex; readonly incomingLigand: string; readonly equation: string; readonly colorShiftVi: string; readonly beforeHex: string; readonly afterHex: string; }>",
                "parameters": [
                  {
                    "name": "preset",
                    "type": "LigandSubstitutionPreset",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"LigandSubstitutionResult\"; } & { readonly preset: LigandSubstitutionPreset; readonly reactantComplex: CoordinationComplex; readonly productComplex: CoordinationComplex; readonly incomingLigand: string; readonly equation: string; readonly colorShiftVi: string; readonly beforeHex: string; readonly afterHex: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"LigandSubstitutionResult\"; } & { readonly preset: LigandSubstitutionPreset; readonly reactantComplex: CoordinationComplex; readonly productComplex: CoordinationComplex; readonly incomingLigand: string; readonly equation: string; readonly colorShiftVi: string; readonly beforeHex: string; readonly afterHex: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"LigandSubstitutionResult\""
                  },
                  {
                    "name": "preset",
                    "type": "LigandSubstitutionPreset"
                  },
                  {
                    "name": "reactantComplex",
                    "type": "CoordinationComplex"
                  },
                  {
                    "name": "productComplex",
                    "type": "CoordinationComplex"
                  },
                  {
                    "name": "incomingLigand",
                    "type": "string"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "colorShiftVi",
                    "type": "string"
                  },
                  {
                    "name": "beforeHex",
                    "type": "string"
                  },
                  {
                    "name": "afterHex",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "preset",
                    "reactantComplex",
                    "productComplex",
                    "incomingLigand",
                    "equation",
                    "colorShiftVi",
                    "beforeHex",
                    "afterHex"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { predictLigandSubstitution } from 'fastinorganicchemistry';\nreturn predictLigandSubstitution('Cu_H2O_to_NH3');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"LigandSubstitutionResult\"; } & { readonly preset: LigandSubstitutionPreset; readonly reactantComplex: CoordinationComplex; readonly productComplex: CoordinationComplex; readonly incomingLigand: string; readonly equation: string; readonly colorShiftVi: string; readonly beforeHex: string; readonly afterHex: string; }>."
            },
            {
              "id": "fastinorganicchemistry-solvepermanganatetitration",
              "groupId": "fastinorganicchemistry-ichem-complexes",
              "name": "solvePermanganateTitration",
              "title": "solvePermanganateTitration(input)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "solve",
                "targetObject": "PermanganateTitration"
              },
              "summary": "Giải bài toán chuẩn độ dung dịch Fe²⁺ bằng KMnO₄ trong môi trường H₂SO₄ loãng.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "solvePermanganateTitration(input: PermanganateTitrationInput): Readonly<{ readonly kind: \"PermanganateTitrationResult\"; } & { readonly ionicEquation: \"5Fe2+ + MnO4- + 8H+ → 5Fe3+ + Mn2+ + 4H2O\"; readonly kmno4Moles: number; readonly fe2Moles: number; readonly fe2Molarity: number; readonly feSO4MassGramsInSample: number; readonly hPlusMinimumMoles: number; readonly endpointIndicatorVi: string; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "PermanganateTitrationInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"PermanganateTitrationResult\"; } & { readonly ionicEquation: \"5Fe2+ + MnO4- + 8H+ → 5Fe3+ + Mn2+ + 4H2O\"; readonly kmno4Moles: number; readonly fe2Moles: number; readonly fe2Molarity: number; readonly feSO4MassGramsInSample: number; readonly hPlusMinimumMoles: number; readonly endpointIndicatorVi: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"PermanganateTitrationResult\"; } & { readonly ionicEquation: \"5Fe2+ + MnO4- + 8H+ → 5Fe3+ + Mn2+ + 4H2O\"; readonly kmno4Moles: number; readonly fe2Moles: number; readonly fe2Molarity: number; readonly feSO4MassGramsInSample: number; readonly hPlusMinimumMoles: number; readonly endpointIndicatorVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"PermanganateTitrationResult\""
                  },
                  {
                    "name": "ionicEquation",
                    "type": "\"5Fe2+ + MnO4- + 8H+ → 5Fe3+ + Mn2+ + 4H2O\""
                  },
                  {
                    "name": "kmno4Moles",
                    "type": "number"
                  },
                  {
                    "name": "fe2Moles",
                    "type": "number"
                  },
                  {
                    "name": "fe2Molarity",
                    "type": "number"
                  },
                  {
                    "name": "feSO4MassGramsInSample",
                    "type": "number"
                  },
                  {
                    "name": "hPlusMinimumMoles",
                    "type": "number"
                  },
                  {
                    "name": "endpointIndicatorVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "ionicEquation",
                    "kmno4Moles",
                    "fe2Moles",
                    "fe2Molarity",
                    "feSO4MassGramsInSample",
                    "hPlusMinimumMoles",
                    "endpointIndicatorVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { solvePermanganateTitration } from 'fastinorganicchemistry';\nreturn solvePermanganateTitration({\n  fe2VolumeMl: 25,\n  kmno4Molarity: 0.02,\n  kmno4VolumeMl: 18.5,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"PermanganateTitrationResult\"; } & { readonly ionicEquation: \"5Fe2+ + MnO4- + 8H+ → 5Fe3+ + Mn2+ + 4H2O\"; readonly kmno4Moles: number; readonly fe2Moles: number; readonly fe2Molarity: number; readonly feSO4MassGramsInSample: number; readonly hPlusMinimumMoles: number; readonly endpointIndicatorVi: string; }>."
            },
            {
              "id": "fastinorganicchemistry-createinorganicsubstance",
              "groupId": "fastinorganicchemistry-ichem-complexes",
              "name": "createInorganicSubstance",
              "title": "createInorganicSubstance(id, input)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "create",
                "targetObject": "InorganicSubstance"
              },
              "summary": "Khởi tạo thực thể chất vô cơ bất biến (tự động nạp màu sắc, khối lượng mol, độ tan từ kho chuẩn).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createInorganicSubstance(id: Identifier, input: CreateInorganicSubstanceInput): InorganicSubstance",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "CreateInorganicSubstanceInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "InorganicSubstance"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "InorganicSubstance",
                "fields": [
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "category",
                    "type": "SubstanceCategory"
                  },
                  {
                    "name": "state",
                    "type": "PhysicalState"
                  },
                  {
                    "name": "color",
                    "type": "string"
                  },
                  {
                    "name": "colorHex",
                    "type": "string"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "solubility",
                    "type": "SolubilityClass | undefined",
                    "optional": true
                  },
                  {
                    "name": "odor",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "note",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"InorganicSubstance\""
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
                    "formula",
                    "name",
                    "category",
                    "state",
                    "color",
                    "colorHex",
                    "molarMass",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createInorganicSubstance } from 'fastinorganicchemistry';\nconst ppt = createInorganicSubstance('PptCuOH2', { formula: 'Cu(OH)2' });\nreturn ppt;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InorganicSubstance."
            },
            {
              "id": "fastinorganicchemistry-lookupsubstance",
              "groupId": "fastinorganicchemistry-ichem-complexes",
              "name": "lookupSubstance",
              "title": "lookupSubstance(formulaOrName)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "lookupSubstance"
              },
              "summary": "Tra cứu thông tin chuẩn của đơn chất, khí, kết tủa hoặc ion theo công thức/tên.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "lookupSubstance(formulaOrName: string): Readonly<{ readonly kind: \"SubstanceLookupResult\"; } & { readonly found: boolean; readonly substance: SubstanceReferenceRecord; }>",
                "parameters": [
                  {
                    "name": "formulaOrName",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"SubstanceLookupResult\"; } & { readonly found: boolean; readonly substance: SubstanceReferenceRecord; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"SubstanceLookupResult\"; } & { readonly found: boolean; readonly substance: SubstanceReferenceRecord; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SubstanceLookupResult\""
                  },
                  {
                    "name": "found",
                    "type": "boolean"
                  },
                  {
                    "name": "substance",
                    "type": "SubstanceReferenceRecord"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "found",
                    "substance"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { lookupSubstance } from 'fastinorganicchemistry';\nreturn lookupSubstance('Fe(OH)3');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"SubstanceLookupResult\"; } & { readonly found: boolean; readonly substance: SubstanceReferenceRecord; }>."
            },
            {
              "id": "fastinorganicchemistry-checksolubility",
              "groupId": "fastinorganicchemistry-ichem-complexes",
              "name": "checkSolubility",
              "title": "checkSolubility(cation, anion)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "check",
                "targetObject": "Solubility"
              },
              "summary": "Kiểm tra tính tan, khả năng tạo kết tủa, công thức muối và màu kết tủa cho cặp cation – anion.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "checkSolubility(cation: string, anion: string): Readonly<{ readonly kind: \"SolubilityResult\"; } & { readonly cation: string; readonly anion: string; readonly compoundFormula: string; readonly solubility: SolubilityClass; readonly formsPrecipitate: boolean; readonly labelVi: string; readonly colorVi: string; }>",
                "parameters": [
                  {
                    "name": "cation",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "anion",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"SolubilityResult\"; } & { readonly cation: string; readonly anion: string; readonly compoundFormula: string; readonly solubility: SolubilityClass; readonly formsPrecipitate: boolean; readonly labelVi: string; readonly colorVi: string; }>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<{ readonly kind: \"SolubilityResult\"; } & { readonly cation: string; readonly anion: string; readonly compoundFormula: string; readonly solubility: SolubilityClass; readonly formsPrecipitate: boolean; readonly labelVi: string; readonly colorVi: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SolubilityResult\""
                  },
                  {
                    "name": "cation",
                    "type": "string"
                  },
                  {
                    "name": "anion",
                    "type": "string"
                  },
                  {
                    "name": "compoundFormula",
                    "type": "string"
                  },
                  {
                    "name": "solubility",
                    "type": "SolubilityClass"
                  },
                  {
                    "name": "formsPrecipitate",
                    "type": "boolean"
                  },
                  {
                    "name": "labelVi",
                    "type": "string"
                  },
                  {
                    "name": "colorVi",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "cation",
                    "anion",
                    "compoundFormula",
                    "solubility",
                    "formsPrecipitate",
                    "labelVi",
                    "colorVi"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { checkSolubility } from 'fastinorganicchemistry';\nreturn {\n  baSo4: checkSolubility('Ba2+', 'SO4^2-'),\n  agCl: checkSolubility('Ag+', 'Cl-'),\n  naCl: checkSolubility('Na+', 'Cl-'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"SolubilityResult\"; } & { readonly cation: string; readonly anion: string; readonly compoundFormula: string; readonly solubility: SolubilityClass; readonly formsPrecipitate: boolean; readonly labelVi: string; readonly colorVi: string; }>."
            }
          ]
        }
      ]
    },
    {
      "id": "fastinorganicchemistry-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "fastinorganicchemistry-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": [
            {
              "id": "fastinorganicchemistry-axeslayer",
              "groupId": "fastinorganicchemistry-graphics-scenes",
              "name": "axesLayer",
              "title": "axesLayer(viewport, themeId?, options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Tạo lớp hệ trục tọa độ, lưới nền và nhãn trục chuẩn theo theme.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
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
              "exampleCode": "import { fitViewport, axesLayer, buildScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 40], y: [0.4, 1.7] }, { width: 520, height: 280 });\nconst layer = axesLayer(vp, 'sgk-vietnam', { grid: true, xLabel: 'V(KMnO₄) mL', yLabel: 'E (V)' });\nconst scene = buildScene([layer], { width: 520, height: 280, bounds: vp.bounds });\nreturn { primitiveCount: layer.primitives.length, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastinorganicchemistry-legendlayer",
              "groupId": "fastinorganicchemistry-graphics-scenes",
              "name": "legendLayer",
              "title": "legendLayer(entries, viewport, themeId?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Tạo lớp chú giải màu sắc & nhãn KaTeX đặt gọn ở góc trên phải khung đồ thị.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "legendLayer(entries: readonly { readonly label: string; readonly color: string; readonly latex?: string | undefined; }[], viewport: Viewport, themeId?: ThemeId): SceneLayer",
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
              "exampleCode": "import { fitViewport, axesLayer, legendLayer, buildScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 520, height: 280 });\nconst leg = legendLayer([\n  { label: 'Fe²⁺ (lục nhạt)', color: '#16A34A', latex: '\\text{Fe}^{2+}' },\n  { label: 'MnO₄⁻ (tím đậm)', color: '#7E22CE', latex: '\\text{MnO}_4^-' },\n], vp, 'sgk-vietnam');\nconst scene = buildScene([axesLayer(vp), leg], { width: 520, height: 280, bounds: vp.bounds });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastinorganicchemistry-createscenebuilder",
              "groupId": "fastinorganicchemistry-graphics-scenes",
              "name": "createSceneBuilder",
              "title": "createSceneBuilder(options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Builder thuần chuỗi lệnh (fluent) để tự dựng SceneIR đa lớp tùy biến với lưới, trục và nhãn KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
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
                    "name": "addPolygon",
                    "type": "(p: Omit<PolygonPrimitive, \"kind\">) => SceneBuilder"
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
                    "name": "addArrow",
                    "type": "(p: Omit<ArrowPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(p: Omit<TextPrimitive, \"kind\">) => SceneBuilder"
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
              "exampleCode": "import { createSceneBuilder } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = createSceneBuilder({\n  width: 560,\n  height: 320,\n  theme: 'nordic-textbook',\n  grid: true,\n  showAxes: true,\n  xLabel: 'Số hiệu Z (Halogen)',\n  yLabel: 't° sôi (°C)',\n})\n  .setViewport({ x: [0, 60], y: [-220, 220] })\n  .addPolyline({ id: 'bp-curve', points: [[9, -188.1], [17, -34], [35, 58.8], [53, 184.3]], stroke: '#0369A1', strokeWidth: 2.5 })\n  .addCircle({ id: 'f2', center: [9, -188.1], radiusPx: 5, fill: '#0369A1' })\n  .addCircle({ id: 'cl2', center: [17, -34], radiusPx: 5, fill: '#0369A1' })\n  .addCircle({ id: 'br2', center: [35, 58.8], radiusPx: 5, fill: '#0369A1' })\n  .addCircle({ id: 'i2', center: [53, 184.3], radiusPx: 5, fill: '#0369A1' })\n  .addText({ id: 't-i2', at: [53, 184.3], text: 'I₂ (184.3°C)', latex: '\\text{I}_2', dxPx: -12, dyPx: -14, align: 'end', fontWeight: 'bold' })\n  .build();\nreturn { scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastinorganicchemistry-buildscene",
              "groupId": "fastinorganicchemistry-graphics-scenes",
              "name": "buildScene",
              "title": "buildScene(layers, options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Đóng gói mảng SceneLayer thành đối tượng SceneIR bất biến hoàn chỉnh kèm chỉ mục latexLabels.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildScene(layers: readonly SceneLayer[], options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly bounds?: Bounds2D | undefined; readonly padding?: Partial<Viewport['padding']> | undefined; readonly title?: string | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "layers",
                    "type": "readonly SceneLayer[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; readonly bounds?: Bounds2D | undefined; readonly padding?: Partial<Viewport['padding']> | undefined; readonly title?: string | undefined; readonly meta?: Readonly<Record<string, unknown>> | undefined; }",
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
              "exampleCode": "import { buildScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst curve = { id: 'curve', kind: 'primitives', visible: true, label: 'Đường kết tủa', primitives: [{ kind: 'polyline', id: 'triangle', points: [[0, 0], [2, 2], [4, 0]], stroke: '#1d4ed8', strokeWidth: 2.4 }] };\nconst scene = buildScene([curve], { width: 520, height: 300, theme: 'sgk-vietnam', bounds: { x: [0, 5], y: [0, 4] } });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastinorganicchemistry-buildcrystallatticescene",
              "groupId": "fastinorganicchemistry-graphics-scenes",
              "name": "buildCrystalLatticeScene",
              "title": "buildCrystalLatticeScene(lattice, options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "scene",
                "targetObject": "CrystalLatticeScene"
              },
              "summary": "Dựng SceneIR 5 lớp chiếu 3D ô mạng cơ sở kim loại (BCC / LPTK, FCC / LPTD, HCP / lục phương) kèm nhãn KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildCrystalLatticeScene(lattice: CrystalLatticeType, options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "lattice",
                    "type": "CrystalLatticeType",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }",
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
              "exampleCode": "import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';\nreturn buildCrystalLatticeScene('FCC', { theme: 'sgk-vietnam', width: 600, height: 360 });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
            },
            {
              "id": "fastinorganicchemistry-buildcomplexgeometryscene",
              "groupId": "fastinorganicchemistry-graphics-scenes",
              "name": "buildComplexGeometryScene",
              "title": "buildComplexGeometryScene(complex, options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "scene",
                "targetObject": "ComplexGeometryScene"
              },
              "summary": "Dựng SceneIR 4 lớp chiếu 3D hình học phức chất (tuyến tính, tứ diện, vuông phẳng, bát diện) kèm mũi tên cho–nhận.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildComplexGeometryScene(complex: CoordinationComplex, options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "complex",
                    "type": "CoordinationComplex",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }",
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
              "exampleCode": "import { createCoordinationComplex } from 'fastinorganicchemistry';\nimport { buildComplexGeometryScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst cx = createCoordinationComplex('CuAmm', {\n  formula: '[Cu(NH3)4(H2O)2]2+',\n  centralMetal: 'Cu',\n  oxidationState: 2,\n  ligands: [\n    { formula: 'NH3', count: 4 },\n    { formula: 'H2O', count: 2 },\n  ],\n  geometry: 'octahedral',\n});\nconst scene = buildComplexGeometryScene(cx, { theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastinorganicchemistry-buildelectrochemicalcorrosionscene",
              "groupId": "fastinorganicchemistry-graphics-scenes",
              "name": "buildElectrochemicalCorrosionScene",
              "title": "buildElectrochemicalCorrosionScene(options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "scene",
                "targetObject": "ElectrochemicalCorrosionScene"
              },
              "summary": "Dựng sơ đồ ăn mòn điện hóa pin vi mô Fe–C trong không khí ẩm / dung dịch acid tách 4 lớp trình diễn.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildElectrochemicalCorrosionScene(options?: { readonly theme?: ThemeId | undefined; readonly environment?: 'moist-air' | 'acid-solution' | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly theme?: ThemeId | undefined; readonly environment?: 'moist-air' | 'acid-solution' | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }",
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
              "exampleCode": "import { buildElectrochemicalCorrosionScene } from 'fastinorganicchemistry/ir';\nreturn buildElectrochemicalCorrosionScene({ theme: 'sgk-vietnam', environment: 'moist-air' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
            },
            {
              "id": "fastinorganicchemistry-buildmetalextractionscene",
              "groupId": "fastinorganicchemistry-graphics-scenes",
              "name": "buildMetalExtractionScene",
              "title": "buildMetalExtractionScene(method, metal, options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "scene",
                "targetObject": "MetalExtractionScene"
              },
              "summary": "Dựng sơ đồ quy trình điều chế/tách kim loại (điện phân nóng chảy, nhiệt luyện lò cao, thủy luyện).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildMetalExtractionScene(method: 'pyrometallurgy' | 'molten-electrolysis' | 'hydrometallurgy', metal: string, options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "method",
                    "type": "'pyrometallurgy' | 'molten-electrolysis' | 'hydrometallurgy'",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "metal",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }",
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
              "exampleCode": "import { buildMetalExtractionScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildMetalExtractionScene('molten-electrolysis', 'Al', { theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastinorganicchemistry-buildco2precipitatescene",
              "groupId": "fastinorganicchemistry-graphics-scenes",
              "name": "buildCo2PrecipitateScene",
              "title": "buildCo2PrecipitateScene(input, options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "scene",
                "targetObject": "Co2PrecipitateScene"
              },
              "summary": "Dựng đồ thị số mol kết tủa CaCO₃/BaCO₃ theo n(CO₂) (dạng tam giác cân hoặc hình thang cân) có đánh dấu điểm làm việc.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildCo2PrecipitateScene(input: Co2IntoAlkaliInput, options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "input",
                    "type": "Co2IntoAlkaliInput",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }",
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
              "exampleCode": "import { buildCo2PrecipitateScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildCo2PrecipitateScene(\n  { co2Moles: 0.35, caOrBaOH2Moles: 0.2, naOrKOHMoles: 0.15, alkalineEarthCation: 'Ca2+' },\n  { theme: 'sgk-vietnam' },\n);\nreturn { scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastinorganicchemistry-buildtitrationcurvescene",
              "groupId": "fastinorganicchemistry-graphics-scenes",
              "name": "buildTitrationCurveScene",
              "title": "buildTitrationCurveScene(input, options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "scene",
                "targetObject": "TitrationCurveScene"
              },
              "summary": "Dựng đường cong chuẩn độ thế oxi hóa–khử E(V) theo thể tích KMnO₄ cho bài toán chuẩn độ Fe²⁺/H₂SO₄.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildTitrationCurveScene(input: PermanganateTitrationInput, options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "input",
                    "type": "PermanganateTitrationInput",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }",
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
              "exampleCode": "import { buildTitrationCurveScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildTitrationCurveScene(\n  { fe2VolumeMl: 25, kmno4Molarity: 0.02, kmno4VolumeMl: 20 },\n  { theme: 'sgk-vietnam' },\n);\nreturn { scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastinorganicchemistry-buildconversionchainscene",
              "groupId": "fastinorganicchemistry-graphics-scenes",
              "name": "buildConversionChainScene",
              "title": "buildConversionChainScene(family, options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "scene",
                "targetObject": "ConversionChainScene"
              },
              "summary": "Dựng sơ đồ chuỗi chuyển hóa Nitrogen, Sulfur hoặc Halogen theo bậc số oxi hóa kèm tác nhân và nhãn KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildConversionChainScene(family: 'nitrogen' | 'sulfur' | 'halogen', options?: { readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "family",
                    "type": "'nitrogen' | 'sulfur' | 'halogen'",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly theme?: ThemeId | undefined; readonly width?: number | undefined; readonly height?: number | undefined; }",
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
              "exampleCode": "import { buildConversionChainScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildConversionChainScene('nitrogen', { theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            }
          ]
        },
        {
          "id": "fastinorganicchemistry-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": [
            {
              "id": "fastinorganicchemistry-rendercanvas",
              "groupId": "fastinorganicchemistry-graphics-drivers",
              "name": "renderCanvas",
              "title": "renderCanvas(scene, ctx, options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/canvas",
              "exportSubpaths": [
                "fastinorganicchemistry/canvas"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Vẽ toàn bộ các lớp SceneIR lên CanvasRenderingContext2D hoặc bất kỳ Canvas2DContextLike nào.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/canvas) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/canvas",
                  "purpose": "Subpath export fastinorganicchemistry/canvas"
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
              "exampleCode": "import { buildElectrochemicalCorrosionScene } from 'fastinorganicchemistry/ir';\nimport { renderCanvas } from 'fastinorganicchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst scene = buildElectrochemicalCorrosionScene({ theme: 'cinema-dark' });\nreturn { summary: renderCanvas(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
            },
            {
              "id": "fastinorganicchemistry-canvasdriver",
              "groupId": "fastinorganicchemistry-graphics-drivers",
              "name": "CanvasDriver",
              "title": "CanvasDriver",
              "kind": "class",
              "subpath": "fastinorganicchemistry/canvas",
              "exportSubpaths": [
                "fastinorganicchemistry/canvas"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Đối tượng Driver chuẩn đóng gói hàm renderCanvas cho kết xuất raster tốc độ cao.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/canvas) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/canvas",
                  "purpose": "Subpath export fastinorganicchemistry/canvas"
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
                    "name": "render",
                    "type": "(scene: SceneIR, target: CanvasLike | Canvas2DContextLike, options?: CanvasRenderOptions | undefined) => CanvasRenderSummary"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Canvas 2D được vẽ lên target truyền vào; giá trị trả về là CanvasRenderSummary."
              },
              "exampleCode": "import { buildTitrationCurveScene } from 'fastinorganicchemistry/ir';\nimport { CanvasDriver } from 'fastinorganicchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst scene = buildTitrationCurveScene({ fe2VolumeMl: 25, kmno4Molarity: 0.02, kmno4VolumeMl: 20 });\nreturn { summary: new CanvasDriver({ scale: 2 }).render(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
            },
            {
              "id": "fastinorganicchemistry-fitviewport",
              "groupId": "fastinorganicchemistry-graphics-drivers",
              "name": "fitViewport",
              "title": "fitViewport(bounds, options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Khởi tạo Viewport bất biến ánh xạ miền dữ liệu 2D (bounds) vào khung pixel (width, height, padding).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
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
              "exampleCode": "import { fitViewport } from 'fastinorganicchemistry/ir';\nreturn fitViewport({ x: [0, 10], y: [-3.2, 1.8] }, { width: 600, height: 360 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Viewport."
            },
            {
              "id": "fastinorganicchemistry-toviewportpoint",
              "groupId": "fastinorganicchemistry-graphics-drivers",
              "name": "toViewportPoint",
              "title": "toViewportPoint(point, viewport)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Chuyển đổi tọa độ dữ liệu (x, y) sang tọa độ pixel (px, py) trên màn hình SVG/Canvas.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastinorganicchemistry/ir';\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 600, height: 400 });\nreturn { originPx: toViewportPoint([0, 0], vp), centerPx: toViewportPoint([5, 5], vp) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Point2D."
            },
            {
              "id": "fastinorganicchemistry-niceticks",
              "groupId": "fastinorganicchemistry-graphics-drivers",
              "name": "niceTicks",
              "title": "niceTicks(min, max, targetCount?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Sinh dãy vạch chia trục đẹp (bội số của 1, 2, 5 × 10ⁿ) trong đoạn [min, max].",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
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
              "exampleCode": "import { niceTicks } from 'fastinorganicchemistry/ir';\nreturn { ticksPotential: niceTicks(-3.1, 1.6, 6), ticksMoles: niceTicks(0, 0.85, 5) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly number[]."
            },
            {
              "id": "fastinorganicchemistry-getscenelatexlabels",
              "groupId": "fastinorganicchemistry-graphics-drivers",
              "name": "getSceneLatexLabels",
              "title": "getSceneLatexLabels(scene)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Trích xuất toàn bộ danh sách nhãn KaTeX (latexLabels) gắn trong SceneIR để render lớp toán/hóa sắc nét.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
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
              "exampleCode": "import { buildConversionChainScene, getSceneLatexLabels } from 'fastinorganicchemistry/ir';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst scene = buildConversionChainScene('sulfur');\nconst labels = getSceneLatexLabels(scene);\nreturn {\n  count: labels.length,\n  table: toTable(\n    labels.map((l) => ({ id: l.id, layerId: l.layerId, text: l.text, latex: l.latex })),\n    [\n      { key: 'id', label: 'ID' },\n      { key: 'layerId', label: 'Lớp' },\n      { key: 'text', label: 'Nhãn văn bản' },\n      { key: 'latex', label: 'Biểu thức KaTeX' },\n    ],\n    'Danh sách nhãn KaTeX trích xuất từ chuỗi Sulfur',\n  ),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly LatexLabel[]."
            },
            {
              "id": "fastinorganicchemistry-hittestscene",
              "groupId": "fastinorganicchemistry-graphics-drivers",
              "name": "hitTestScene",
              "title": "hitTestScene(scene, pixelPoint, tolerancePx?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Kiểm tra va chạm tọa độ chuột (px, py) với các hình học trong SceneIR để hỗ trợ tương tác chọn nguyên tử/điểm.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "hitTestScene(scene: SceneIR, pixelPoint: Point2D, tolerancePx?: number): HitTestResult | null",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "pixelPoint",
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
                "returnType": "HitTestResult | null"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HitTestResult | null",
                "fields": [],
                "runtime": {
                  "types": [
                    "null",
                    "object"
                  ],
                  "requiredKeys": [
                    "layerId",
                    "primitiveId",
                    "kind",
                    "distancePx"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createSceneBuilder, fitViewport, toViewportPoint, hitTestScene } from 'fastinorganicchemistry/ir';\nconst bounds = { x: [0, 4], y: [0, 4] };\nconst scene = createSceneBuilder({ width: 400, height: 300 })\n  .setViewport(bounds)\n  .addCircle({ id: 'ion', center: [2, 2], radiusPx: 8 })\n  .build();\nconst viewport = fitViewport(bounds, { width: 400, height: 300, padding: scene.viewport.padding });\nreturn hitTestScene(scene, toViewportPoint([2, 2], viewport), 12);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả HitTestResult | null."
            },
            {
              "id": "fastinorganicchemistry-rendersvg",
              "groupId": "fastinorganicchemistry-graphics-drivers",
              "name": "renderSvg",
              "title": "renderSvg(scene, options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/svg",
              "exportSubpaths": [
                "fastinorganicchemistry/svg"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Kết xuất SceneIR thành chuỗi XML <svg> thuần không chứa script/inline event, kèm <g data-layer=\"...\">.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/svg) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/svg",
                  "purpose": "Subpath export fastinorganicchemistry/svg"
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
              "exampleCode": "import { buildConversionChainScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildConversionChainScene('halogen', { theme: 'blueprint-cad' });\nconst svg = renderSvg(scene);\nreturn { scene, svg, byteLength: svg.length };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastinorganicchemistry-svgdriver",
              "groupId": "fastinorganicchemistry-graphics-drivers",
              "name": "SvgDriver",
              "title": "SvgDriver",
              "kind": "class",
              "subpath": "fastinorganicchemistry/svg",
              "exportSubpaths": [
                "fastinorganicchemistry/svg"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Đối tượng Driver chuẩn đóng gói hàm renderSvg cho hệ thống kết xuất thống nhất.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/svg) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/svg",
                  "purpose": "Subpath export fastinorganicchemistry/svg"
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
                    "name": "renderToString",
                    "type": "(scene: SceneIR, options?: SvgRenderOptions | undefined) => string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Chuỗi <svg> hoàn chỉnh; nhúng trực tiếp hoặc ghi ra tệp."
              },
              "exampleCode": "import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';\nimport { SvgDriver } from 'fastinorganicchemistry/svg';\nconst scene = buildCrystalLatticeScene('HCP', { theme: 'manuscript-parchment' });\nreturn new SvgDriver({ title: 'Mạng lục phương' }).renderToString(scene);",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            }
          ]
        },
        {
          "id": "fastinorganicchemistry-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": [
            {
              "id": "fastinorganicchemistry-encodejson",
              "groupId": "fastinorganicchemistry-graphics-tables-io",
              "name": "encodeJson",
              "title": "encodeJson(target)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/serialization",
              "exportSubpaths": [
                "fastinorganicchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Đóng gói dữ liệu trong envelope chuẩn { schemaVersion: \"2.0\", package: \"fastinorganicchemistry\", data }, bảo toàn BigInt và số đặc biệt.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/serialization) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/serialization",
                  "purpose": "Subpath export fastinorganicchemistry/serialization"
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
              "exampleCode": "import { encodeJson } from 'fastinorganicchemistry/serialization';\nconst encoded = encodeJson({\n  stoichRatio: { num: 5n, den: 1n },\n  infiniteRatio: Number.POSITIVE_INFINITY,\n  species: 'KMnO4 / FeSO4',\n});\nreturn { encoded, length: encoded.length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            },
            {
              "id": "fastinorganicchemistry-decodejson",
              "groupId": "fastinorganicchemistry-graphics-tables-io",
              "name": "decodeJson",
              "title": "decodeJson(json)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/serialization",
              "exportSubpaths": [
                "fastinorganicchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Giải mã chuỗi JSON envelope v2.0, khôi phục chính xác kiểu BigInt, NaN/Infinity và đóng băng kết quả.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/serialization) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/serialization",
                  "purpose": "Subpath export fastinorganicchemistry/serialization"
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
              "exampleCode": "import { encodeJson, decodeJson } from 'fastinorganicchemistry/serialization';\nconst raw = encodeJson({ ratio: { num: 3n, den: 2n }, limit: Number.POSITIVE_INFINITY });\nconst restored = decodeJson(raw);\nreturn {\n  restored,\n  isBigIntRestored: typeof restored.ratio.num === 'bigint',\n  isFrozen: Object.isFrozen(restored),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
            },
            {
              "id": "fastinorganicchemistry-totable",
              "groupId": "fastinorganicchemistry-graphics-tables-io",
              "name": "toTable",
              "title": "toTable(rows, columns?, title?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/serialization",
              "exportSubpaths": [
                "fastinorganicchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "compute",
                "targetObject": "toTable"
              },
              "summary": "Tạo đối tượng DataTable chuẩn bất biến để hiển thị trên tab Table hoặc xuất sang CSV.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/serialization) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/serialization",
                  "purpose": "Subpath export fastinorganicchemistry/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toTable(rows: readonly Readonly<Record<string, unknown>>[], columns?: readonly DataTableColumn[], title?: string): DataTable",
                "parameters": [
                  {
                    "name": "rows",
                    "type": "readonly Readonly<Record<string, unknown>>[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "columns",
                    "type": "readonly DataTableColumn[]",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "title",
                    "type": "string",
                    "required": false,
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
                    "type": "\"DataTable\""
                  },
                  {
                    "name": "title",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "columns",
                    "type": "readonly DataTableColumn[]"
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
              "exampleCode": "import { HALOGEN_DATA } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn toTable(\n  HALOGEN_DATA.map((h) => ({ formula: h.formula, Z: h.atomicNumber, EN: h.electronegativity, E0: h.standardPotentialV })),\n  [\n    { key: 'formula', label: 'Đơn chất' },\n    { key: 'Z', label: 'Z', align: 'right' },\n    { key: 'EN', label: 'Độ âm điện', align: 'right' },\n    { key: 'E0', label: 'E° (V)', align: 'right' },\n  ],\n  'Bảng tóm tắt nhóm VIIA',\n);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DataTable."
            },
            {
              "id": "fastinorganicchemistry-tocsv",
              "groupId": "fastinorganicchemistry-graphics-tables-io",
              "name": "toCsv",
              "title": "toCsv(source)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/serialization",
              "exportSubpaths": [
                "fastinorganicchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Xuất DataTable hoặc mảng đối tượng sang chuỗi CSV chuẩn RFC 4180.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/serialization) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/serialization",
                  "purpose": "Subpath export fastinorganicchemistry/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toCsv(source: DataTable | readonly Readonly<Record<string, unknown>>[]): string",
                "parameters": [
                  {
                    "name": "source",
                    "type": "DataTable | readonly Readonly<Record<string, unknown>>[]",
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
              "exampleCode": "import { FLAME_TEST_COLORS } from 'fastinorganicchemistry';\nimport { toCsv } from 'fastinorganicchemistry/serialization';\nconst csv = toCsv(FLAME_TEST_COLORS);\nreturn { csv, lineCount: csv.split('\\n').length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            }
          ]
        }
      ]
    },
    {
      "id": "fastinorganicchemistry-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "fastinorganicchemistry-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": [
            {
              "id": "fastinorganicchemistry-version",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "VERSION",
              "title": "VERSION",
              "kind": "const",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "VERSION"
              },
              "summary": "Chuỗi phiên bản ngữ nghĩa hiện tại của gói fastinorganicchemistry (\"2.0.0\").",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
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
              "exampleCode": "import { VERSION, VERSION_DATE } from 'fastinorganicchemistry';\nreturn { version: VERSION, releaseDate: VERSION_DATE };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2.0.0\"."
            },
            {
              "id": "fastinorganicchemistry-version-date",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "VERSION_DATE",
              "title": "VERSION_DATE",
              "kind": "const",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "VERSION_DATE"
              },
              "summary": "Ngày phát hành chuẩn ISO (YYYY-MM-DD) của bản build hiện tại.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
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
              "exampleCode": "import { VERSION_DATE } from 'fastinorganicchemistry';\nreturn { versionDate: VERSION_DATE };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2026-12-12\"."
            },
            {
              "id": "fastinorganicchemistry-requireversion",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "requireVersion",
              "title": "requireVersion(minVersion)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "requireVersion"
              },
              "summary": "Kiểm định phiên bản hiện tại đạt ít nhất minVersion; ném lỗi chuẩn nếu không đạt.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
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
              "exampleCode": "import { requireVersion, VERSION } from 'fastinorganicchemistry';\nconst compatible = requireVersion('2.0.0');\nreturn { currentVersion: VERSION, minRequired: '2.0.0', compatible };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastinorganicchemistry-configureglobal",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "configureGlobal",
              "title": "configureGlobal(options)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "configureGlobal"
              },
              "summary": "Thiết lập cấu hình mặc định toàn cục (locale, theme, tolerance, precision).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "configureGlobal(options: GlobalSetupOptions): InternalGlobalSetup",
                "parameters": [
                  {
                    "name": "options",
                    "type": "GlobalSetupOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "InternalGlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InternalGlobalSetup",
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
              "exampleCode": "import { configureGlobal } from 'fastinorganicchemistry';\nconst setup = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 4 });\nreturn setup;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InternalGlobalSetup."
            },
            {
              "id": "fastinorganicchemistry-getglobalsetup",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "getGlobalSetup",
              "title": "getGlobalSetup()",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "GlobalSetup"
              },
              "summary": "Trả về bản chụp bất biến của cấu hình toàn cục hiện hành.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "getGlobalSetup(): InternalGlobalSetup",
                "parameters": [],
                "returnType": "InternalGlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InternalGlobalSetup",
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
              "exampleCode": "import { getGlobalSetup } from 'fastinorganicchemistry';\nreturn getGlobalSetup();",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InternalGlobalSetup."
            },
            {
              "id": "fastinorganicchemistry-createcontext",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "createContext",
              "title": "createContext(options?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Khởi tạo đối tượng ngữ cảnh cục bộ bất biến FastInorganicChemistryContext.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createContext(options?: GlobalSetupOptions): FastInorganicChemistryContext",
                "parameters": [
                  {
                    "name": "options",
                    "type": "GlobalSetupOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastInorganicChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastInorganicChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"FastInorganicChemistryContext\""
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
              "exampleCode": "import { createContext } from 'fastinorganicchemistry';\nconst ctx = createContext({ locale: 'vi', theme: 'nordic-textbook', precision: 5 });\nreturn { ctx, isFrozen: Object.isFrozen(ctx) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastInorganicChemistryContext."
            },
            {
              "id": "fastinorganicchemistry-defaultcontext",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "defaultContext",
              "title": "defaultContext",
              "kind": "const",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "defaultContext"
              },
              "summary": "Ngữ cảnh mặc định đóng băng sẵn dùng cho các phép tính chuẩn.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const defaultContext: FastInorganicChemistryContext",
                "parameters": [],
                "returnType": "FastInorganicChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastInorganicChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"FastInorganicChemistryContext\""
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
              "exampleCode": "import { defaultContext } from 'fastinorganicchemistry';\nreturn defaultContext;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastInorganicChemistryContext."
            },
            {
              "id": "fastinorganicchemistry-inorganic-substances",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "INORGANIC_SUBSTANCES",
              "title": "INORGANIC_SUBSTANCES",
              "kind": "const",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "INORGANIC_SUBSTANCES"
              },
              "summary": "Danh mục chuẩn các đơn chất, khí, kết tủa, ion dung dịch và hợp chất vô cơ kèm màu sắc và khối lượng mol.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const INORGANIC_SUBSTANCES: readonly SubstanceReferenceRecord[]",
                "parameters": [],
                "returnType": "readonly SubstanceReferenceRecord[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly SubstanceReferenceRecord[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { INORGANIC_SUBSTANCES } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst precipitates = INORGANIC_SUBSTANCES.filter((s) => s.category === 'precipitate');\nreturn {\n  totalSubstances: INORGANIC_SUBSTANCES.length,\n  table: toTable(\n    precipitates.map((p) => ({ formula: p.formula, name: p.name, color: p.color, M: p.molarMass })),\n    [\n      { key: 'formula', label: 'Công thức' },\n      { key: 'name', label: 'Tên gọi' },\n      { key: 'color', label: 'Màu sắc' },\n      { key: 'M', label: 'M (g/mol)', align: 'right' },\n    ],\n    'Danh mục kết tủa vô cơ chuẩn',\n  ),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly SubstanceReferenceRecord[]."
            },
            {
              "id": "fastinorganicchemistry-flame-test-colors",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "FLAME_TEST_COLORS",
              "title": "FLAME_TEST_COLORS",
              "kind": "const",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "FLAME_TEST_COLORS"
              },
              "summary": "Bảng màu ngọn lửa đặc trưng khi đốt muối kim loại kiềm, kiềm thổ và đồng.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const FLAME_TEST_COLORS: readonly FlameColorRecord[]",
                "parameters": [],
                "returnType": "readonly FlameColorRecord[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly FlameColorRecord[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FLAME_TEST_COLORS } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  count: FLAME_TEST_COLORS.length,\n  table: toTable(FLAME_TEST_COLORS, [\n    { key: 'symbol', label: 'Kim loại' },\n    { key: 'ion', label: 'Ion' },\n    { key: 'colorVi', label: 'Màu ngọn lửa' },\n    { key: 'wavelengthNm', label: 'λ (nm)', align: 'right' },\n    { key: 'colorHex', label: 'Mã Hex' },\n  ], 'Màu ngọn lửa kim loại kiềm & kiềm thổ'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly FlameColorRecord[]."
            },
            {
              "id": "fastinorganicchemistry-standard-electrode-potentials",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "STANDARD_ELECTRODE_POTENTIALS",
              "title": "STANDARD_ELECTRODE_POTENTIALS",
              "kind": "const",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "STANDARD_ELECTRODE_POTENTIALS"
              },
              "summary": "Dãy thế điện cực chuẩn E° (V) sắp xếp tăng dần từ Li⁺/Li (-3.04 V) đến Au³⁺/Au (+1.50 V).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const STANDARD_ELECTRODE_POTENTIALS: readonly ElectrodePotentialRecord[]",
                "parameters": [],
                "returnType": "readonly ElectrodePotentialRecord[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly ElectrodePotentialRecord[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { STANDARD_ELECTRODE_POTENTIALS } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  couples: STANDARD_ELECTRODE_POTENTIALS.length,\n  table: toTable(STANDARD_ELECTRODE_POTENTIALS, [\n    { key: 'couple', label: 'Cặp oxi hóa–khử' },\n    { key: 'potentialV', label: 'E° (V)', align: 'right' },\n    { key: 'electrons', label: 'Số e', align: 'right' },\n    { key: 'group', label: 'Nhóm hoạt động' },\n  ], 'Dãy thế điện cực chuẩn kim loại'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ElectrodePotentialRecord[]."
            },
            {
              "id": "fastinorganicchemistry-metals-database",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "METALS_DATABASE",
              "title": "METALS_DATABASE",
              "kind": "const",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "METALS_DATABASE"
              },
              "summary": "Cơ sở dữ liệu 18 kim loại phổ biến (nguyên tử khối, hóa trị, kiểu mạng tinh thể, mật độ, thụ động hóa, phương pháp tách).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const METALS_DATABASE: Readonly<Record<string, MetalDatabaseEntry>>",
                "parameters": [],
                "returnType": "Readonly<Record<string, MetalDatabaseEntry>>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<Record<string, MetalDatabaseEntry>>",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { METALS_DATABASE } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst rows = Object.values(METALS_DATABASE);\nreturn {\n  metalCount: rows.length,\n  table: toTable(rows, [\n    { key: 'symbol', label: 'Ký hiệu' },\n    { key: 'atomicMass', label: 'M (g/mol)', align: 'right' },\n    { key: 'lattice', label: 'Mạng tinh thể' },\n    { key: 'densityGcm3', label: 'D (g/cm³)', align: 'right' },\n    { key: 'extractionMethod', label: 'Phương pháp tách' },\n  ], 'Cơ sở dữ liệu kim loại'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, MetalDatabaseEntry>>."
            },
            {
              "id": "fastinorganicchemistry-halogen-data",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "HALOGEN_DATA",
              "title": "HALOGEN_DATA",
              "kind": "const",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "HALOGEN_DATA"
              },
              "summary": "Dữ liệu chuẩn 4 đơn chất nhóm VIIA (F₂, Cl₂, Br₂, I₂): trạng thái, màu sắc, nhiệt độ sôi, độ âm điện, thế điện cực.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const HALOGEN_DATA: readonly HalogenElementRecord[]",
                "parameters": [],
                "returnType": "readonly HalogenElementRecord[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly HalogenElementRecord[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { HALOGEN_DATA } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  table: toTable(HALOGEN_DATA, [\n    { key: 'formula', label: 'Đơn chất' },\n    { key: 'stateAt25C', label: 'Trạng thái (25°C)' },\n    { key: 'colorVi', label: 'Màu sắc' },\n    { key: 'boilingPointC', label: 't° sôi (°C)', align: 'right' },\n    { key: 'standardPotentialV', label: 'E° (V)', align: 'right' },\n  ], 'Thông số đơn chất nhóm VIIA'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly HalogenElementRecord[]."
            },
            {
              "id": "fastinorganicchemistry-transition-metals-3d",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "TRANSITION_METALS_3D",
              "title": "TRANSITION_METALS_3D",
              "kind": "const",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "TRANSITION_METALS_3D"
              },
              "summary": "Dữ liệu 10 nguyên tố dãy chuyển tiếp thứ nhất từ Sc (Z=21) đến Zn (Z=30) kèm cấu hình electron và màu ion.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const TRANSITION_METALS_3D: readonly TransitionMetalRecord[]",
                "parameters": [],
                "returnType": "readonly TransitionMetalRecord[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly TransitionMetalRecord[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { TRANSITION_METALS_3D } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  table: toTable(\n    TRANSITION_METALS_3D.map((m) => ({\n      Z: m.atomicNumber,\n      symbol: m.symbol,\n      shortConfig: m.shortConfig,\n      isException: m.isException ? 'Có' : 'Không',\n      oxidationStates: m.oxidationStates.map((s) => '+' + s).join(', '),\n    })),\n    [\n      { key: 'Z', label: 'Z', align: 'right' },\n      { key: 'symbol', label: 'Nguyên tố' },\n      { key: 'shortConfig', label: 'Cấu hình thu gọn' },\n      { key: 'isException', label: 'Ngoại lệ' },\n      { key: 'oxidationStates', label: 'Số oxi hóa phổ biến' },\n    ],\n    'Kim loại chuyển tiếp dãy thứ nhất (Sc – Zn)',\n  ),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly TransitionMetalRecord[]."
            },
            {
              "id": "fastinorganicchemistry-solubility-matrix",
              "groupId": "fastinorganicchemistry-sdk-config",
              "name": "SOLUBILITY_MATRIX",
              "title": "SOLUBILITY_MATRIX",
              "kind": "const",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "sdk",
                "targetObject": "SOLUBILITY_MATRIX"
              },
              "summary": "Bảng tính tan hai chiều giữa 13 cation và 9 anion vô cơ phổ biến.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const SOLUBILITY_MATRIX: Readonly<Record<string, Readonly<Record<string, SolubilityClass>>>>",
                "parameters": [],
                "returnType": "Readonly<Record<string, Readonly<Record<string, SolubilityClass>>>>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<Record<string, Readonly<Record<string, SolubilityClass>>>>",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { SOLUBILITY_MATRIX } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst rows = Object.entries(SOLUBILITY_MATRIX).map(([cation, map]) => ({\n  cation,\n  'Cl-': map['Cl-'],\n  'SO4^2-': map['SO4^2-'],\n  'CO3^2-': map['CO3^2-'],\n  'OH-': map['OH-'],\n}));\nreturn {\n  cationsCount: rows.length,\n  table: toTable(rows, [\n    { key: 'cation', label: 'Cation' },\n    { key: 'Cl-', label: 'Cl⁻' },\n    { key: 'SO4^2-', label: 'SO₄²⁻' },\n    { key: 'CO3^2-', label: 'CO₃²⁻' },\n    { key: 'OH-', label: 'OH⁻' },\n  ], 'Trích lục Bảng tính tan Vô cơ'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, Readonly<Record<string, SolubilityClass>>>>."
            }
          ]
        },
        {
          "id": "fastinorganicchemistry-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": [
            {
              "id": "fastinorganicchemistry-relativeluminance",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "relativeLuminance",
              "title": "relativeLuminance(hexColor)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "relativeLuminance"
              },
              "summary": "Tính độ chói tương đối theo chuẩn W3C WCAG 2.1 (0 cho đen tuyệt đối, 1 cho trắng tuyệt đối).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "relativeLuminance(hexColor: string): number",
                "parameters": [
                  {
                    "name": "hexColor",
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
              "exampleCode": "import { relativeLuminance } from 'fastinorganicchemistry/themes';\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  cobalt: relativeLuminance('#1D4ED8'),\n  slateInk: relativeLuminance('#0F172A'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
            },
            {
              "id": "fastinorganicchemistry-contrastratio",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "contrastRatio",
              "title": "contrastRatio(foregroundHex, backgroundHex)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "contrastRatio"
              },
              "summary": "Tính tỷ số tương phản WCAG 2.1 trong khoảng [1, 21] giữa hai mã màu hex.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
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
              "exampleCode": "import { contrastRatio, getTheme } from 'fastinorganicchemistry/themes';\nconst t = getTheme('sgk-vietnam');\nreturn {\n  theme: t,\n  inkOnCanvas: contrastRatio(t.slots.ink, t.slots.canvas),\n  primaryOnCanvas: contrastRatio(t.slots.primary, t.slots.canvas),\n  accentOnCanvas: contrastRatio(t.slots.accent, t.slots.canvas),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
            },
            {
              "id": "fastinorganicchemistry-iswcagaa",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "isWcagAA",
              "title": "isWcagAA(foregroundHex, backgroundHex, largeText?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "WcagAA"
              },
              "summary": "Kiểm tra cặp màu có đạt chuẩn WCAG AA (>= 4.5 cho chữ thường, >= 3.0 cho chữ lớn) hay không.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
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
              "exampleCode": "import { isWcagAA, THEME_IDS, getTheme } from 'fastinorganicchemistry/themes';\nconst allPass = THEME_IDS.every((id) => {\n  const t = getTheme(id);\n  return isWcagAA(t.slots.ink, t.slots.canvas);\n});\nreturn { checkedThemes: THEME_IDS.length, allPassWcagAA: allPass };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastinorganicchemistry-gettheme",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "getTheme",
              "title": "getTheme(id)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "Theme"
              },
              "summary": "Lấy đặc tả ThemeSpec theo ThemeId; ném lỗi NOT_FOUND nếu ID không hợp lệ.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "getTheme(id: ThemeId | string): ThemeSpec",
                "parameters": [
                  {
                    "name": "id",
                    "type": "ThemeId | string",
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
              "exampleCode": "import { getTheme } from 'fastinorganicchemistry/themes';\nreturn getTheme('blueprint-cad');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastinorganicchemistry-definetheme",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "defineTheme",
              "title": "defineTheme (fastinorganicchemistry/themes)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "defineTheme"
              },
              "summary": "Đăng ký hoặc mở rộng một ThemeSpec tùy biến bất biến theo id.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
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
              "exampleCode": "import { defineTheme, getTheme } from 'fastinorganicchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastinorganicchemistry-resolvetheme",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "resolveTheme",
              "title": "resolveTheme(idOrSpec?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "resolveTheme"
              },
              "summary": "Chuẩn hóa đầu vào undefined / ThemeId / ThemeSpec thành đối tượng ThemeSpec hoàn chỉnh.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "resolveTheme(idOrSpec?: ThemeId | ThemeSpec | string, overrides?: Partial<Omit<ThemeSpec, 'slots'>> & { readonly slots?: Partial<ThemeSpec['slots']>; }): ThemeSpec",
                "parameters": [
                  {
                    "name": "idOrSpec",
                    "type": "ThemeId | ThemeSpec | string",
                    "required": false,
                    "description": ""
                  },
                  {
                    "name": "overrides",
                    "type": "Partial<Omit<ThemeSpec, 'slots'>> & { readonly slots?: Partial<ThemeSpec['slots']>; }",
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
              "exampleCode": "import { resolveTheme } from 'fastinorganicchemistry/themes';\nreturn resolveTheme('chalkboard-atelier');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastinorganicchemistry-withtheme",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "withTheme",
              "title": "withTheme (fastinorganicchemistry/themes)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "withTheme"
              },
              "summary": "Thực thi callback trong phạm vi một theme chỉ định và tự khôi phục stack sau khi xong.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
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
              "exampleCode": "import { withTheme } from 'fastinorganicchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
            },
            {
              "id": "fastinorganicchemistry-resolvecontrastsafecolor",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastinorganicchemistry/themes)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "resolveContrastSafeColor"
              },
              "summary": "Chọn màu chữ/nét đạt ngưỡng tương phản WCAG (>= 4.5) trên nền cho trước.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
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
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastinorganicchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            },
            {
              "id": "fastinorganicchemistry-tothemecssvars",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastinorganicchemistry/themes)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "toThemeCssVars"
              },
              "summary": "Chuyển đổi ThemeSpec thành bản đồ CSS custom properties (--fc-*) bất biến.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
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
              "exampleCode": "import { toThemeCssVars } from 'fastinorganicchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
            },
            {
              "id": "fastinorganicchemistry-listthemes",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "listThemes",
              "title": "listThemes(mode?)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "listThemes"
              },
              "summary": "Liệt kê toàn bộ 12 theme hoặc lọc riêng theo chế độ \"light\" (7) / \"dark\" (5).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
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
              "exampleCode": "import { listThemes } from 'fastinorganicchemistry/themes';\nconst darkThemes = listThemes('dark');\nreturn {\n  lightCount: listThemes('light').length,\n  darkCount: darkThemes.length,\n  theme: darkThemes[0],\n  darkIds: darkThemes.map((t) => t.id),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeSpec[]."
            },
            {
              "id": "fastinorganicchemistry-theme-ids",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "THEME_IDS",
              "title": "THEME_IDS",
              "kind": "const",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "_IDS"
              },
              "summary": "Danh sách bất biến gồm đúng 12 định danh ThemeId chuẩn hệ sinh thái.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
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
              "exampleCode": "import { THEME_IDS, getTheme, contrastRatio } from 'fastinorganicchemistry/themes';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst rows = THEME_IDS.map((id) => {\n  const t = getTheme(id);\n  return {\n    id,\n    name: t.meta.name,\n    mode: t.meta.mode,\n    inkCanvasContrast: contrastRatio(t.slots.ink, t.slots.canvas),\n    wcagAA: contrastRatio(t.slots.ink, t.slots.canvas) >= 4.5 ? 'PASS' : 'FAIL',\n  };\n});\nreturn {\n  count: THEME_IDS.length,\n  table: toTable(rows, [\n    { key: 'id', label: 'ThemeId' },\n    { key: 'name', label: 'Tên hiển thị' },\n    { key: 'mode', label: 'Chế độ' },\n    { key: 'inkCanvasContrast', label: 'Tương phản', align: 'right' },\n    { key: 'wcagAA', label: 'WCAG AA' },\n  ], 'Kiểm định WCAG AA của 12 ThemeId chuẩn'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeId[]."
            },
            {
              "id": "fastinorganicchemistry-themes",
              "groupId": "fastinorganicchemistry-sdk-themes",
              "name": "THEMES",
              "title": "THEMES",
              "kind": "const",
              "subpath": "fastinorganicchemistry/themes",
              "exportSubpaths": [
                "fastinorganicchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
              },
              "summary": "Bản đồ bất biến chứa toàn bộ 12 ThemeSpec (slots màu & metadata).",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/themes) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/themes",
                  "purpose": "Subpath export fastinorganicchemistry/themes"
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
              "exampleCode": "import { THEMES } from 'fastinorganicchemistry/themes';\nreturn { theme: THEMES['sgk-vietnam'], totalThemes: Object.keys(THEMES).length };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
            }
          ]
        },
        {
          "id": "fastinorganicchemistry-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": [
            {
              "id": "fastinorganicchemistry-isfastinorganicchemistryerror",
              "groupId": "fastinorganicchemistry-sdk-errors",
              "name": "isFastInorganicChemistryError",
              "title": "isFastInorganicChemistryError(value)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/errors",
              "exportSubpaths": [
                "fastinorganicchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "error",
                "targetObject": "boolean"
              },
              "summary": "Type guard kiểm tra một ngoại lệ bắt được có phải là FastInorganicChemistryError hay không.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/errors) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/errors",
                  "purpose": "Subpath export fastinorganicchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isFastInorganicChemistryError(value: unknown): boolean",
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
              "exampleCode": "import { lookupSubstance } from 'fastinorganicchemistry';\nimport { isFastInorganicChemistryError } from 'fastinorganicchemistry/errors';\ntry {\n  lookupSubstance('Unobtainium999');\n  return { caught: false };\n} catch (err) {\n  return {\n    caught: isFastInorganicChemistryError(err),\n    code: isFastInorganicChemistryError(err) ? err.code : null,\n    message: err.message,\n  };\n}",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastinorganicchemistry-isfastinorganicchemistryerrorcode",
              "groupId": "fastinorganicchemistry-sdk-errors",
              "name": "isFastInorganicChemistryErrorCode",
              "title": "isFastInorganicChemistryErrorCode(value)",
              "kind": "function",
              "subpath": "fastinorganicchemistry/errors",
              "exportSubpaths": [
                "fastinorganicchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "error",
                "targetObject": "boolean"
              },
              "summary": "Type guard kiểm tra một chuỗi có nằm trong 12 ErrorCode chuẩn hay không.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/errors) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/errors",
                  "purpose": "Subpath export fastinorganicchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isFastInorganicChemistryErrorCode(value: unknown): boolean",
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
              "exampleCode": "import { isFastInorganicChemistryErrorCode } from 'fastinorganicchemistry/errors';\nreturn {\n  validCode: isFastInorganicChemistryErrorCode('COMPUTATION_FAILED'),\n  invalidCode: isFastInorganicChemistryErrorCode('RANDOM_ERROR'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastinorganicchemistry-fastinorganicchemistry-error-codes",
              "groupId": "fastinorganicchemistry-sdk-errors",
              "name": "FASTINORGANICCHEMISTRY_ERROR_CODES",
              "title": "FASTINORGANICCHEMISTRY_ERROR_CODES",
              "kind": "const",
              "subpath": "fastinorganicchemistry/errors",
              "exportSubpaths": [
                "fastinorganicchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "error",
                "targetObject": "FASTINORGANICCHEMISTRY_ERROR_CODES"
              },
              "summary": "Danh sách bất biến gồm đúng 12 mã lỗi chuẩn hệ sinh thái js-compute-packages.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/errors) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/errors",
                  "purpose": "Subpath export fastinorganicchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const FASTINORGANICCHEMISTRY_ERROR_CODES: readonly [\"INVALID_OPTION\", \"INVALID_SCENE\", \"SCHEMA_VERSION_UNSUPPORTED\", \"PACKAGE_ID_MISMATCH\", \"INVALID_CANVAS_TARGET\", \"UNSUPPORTED_LAYER\", \"RENDER_FAILED\", \"INVALID_ID\", \"MISSING_FIELD\", \"NOT_FOUND\", \"DUPLICATE_ID\", \"WRONG_KIND\", \"INVALID_INPUT\", \"PARSE_ERROR\", \"COMPUTATION_FAILED\", \"LIMIT_EXCEEDED\", \"ABORTED\", \"IO_ERROR\"]",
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
              "exampleCode": "import { FASTINORGANICCHEMISTRY_ERROR_CODES } from 'fastinorganicchemistry/errors';\nreturn { totalCodes: FASTINORGANICCHEMISTRY_ERROR_CODES.length, codes: FASTINORGANICCHEMISTRY_ERROR_CODES };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly [\"INVALID_OPTION\", \"INVALID_SCENE\", \"SCHEMA_VERSION_UNSUPPORTED\", \"PACKAGE_ID_MISMATCH\", \"INVALID_CANVAS_TARGET\", \"UNSUPPORTED_LAYER\", \"RENDER_FAILED\", \"INVALID_ID\", \"MISSING_FIELD\", \"NOT_FOUND\", \"DUPLICATE_ID\", \"WRONG_KIND\", \"INVALID_INPUT\", \"PARSE_ERROR\", \"COMPUTATION_FAILED\", \"LIMIT_EXCEEDED\", \"ABORTED\", \"IO_ERROR\"]."
            },
            {
              "id": "fastinorganicchemistry-fastinorganicchemistryerror",
              "groupId": "fastinorganicchemistry-sdk-errors",
              "name": "FastInorganicChemistryError",
              "title": "new FastInorganicChemistryError(code, operation, message, details?)",
              "kind": "class",
              "subpath": "fastinorganicchemistry/errors",
              "exportSubpaths": [
                "fastinorganicchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "error",
                "targetObject": "FastInorganicChemistryError"
              },
              "summary": "Lớp lỗi chuyên biệt bất biến với thuộc tính code, operation và details.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/errors) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/errors",
                  "purpose": "Subpath export fastinorganicchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "new FastInorganicChemistryError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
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
                "returnType": "FastInorganicChemistryError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastInorganicChemistryError",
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
              "exampleCode": "import { FastInorganicChemistryError } from 'fastinorganicchemistry/errors';\nconst err = new FastInorganicChemistryError('INVALID_INPUT', 'solveCo2IntoAlkali', 'Số mol CO2 không được âm.', { field: 'co2Moles', received: -0.2 });\nreturn { name: err.name, code: err.code, operation: err.operation, message: err.message, details: err.details };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastInorganicChemistryError."
            }
          ]
        },
        {
          "id": "fastinorganicchemistry-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": [
            {
              "id": "fastinorganicchemistry-canvasrenderoptions",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastinorganicchemistry/canvas)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/canvas",
              "exportSubpaths": [
                "fastinorganicchemistry/canvas",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CanvasRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/canvas) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/canvas",
                  "purpose": "Subpath export fastinorganicchemistry/canvas"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasRenderOptions } from 'fastinorganicchemistry/canvas';",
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
              "exampleCode": "import type { CanvasRenderOptions } from 'fastinorganicchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-canvasrendersummary",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastinorganicchemistry/canvas)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/canvas",
              "exportSubpaths": [
                "fastinorganicchemistry/canvas",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CanvasRenderSummary"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/canvas) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/canvas",
                  "purpose": "Subpath export fastinorganicchemistry/canvas"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasRenderSummary } from 'fastinorganicchemistry/canvas';",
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
              "exampleCode": "import type { CanvasRenderSummary } from 'fastinorganicchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-canvaslike",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CanvasLike",
              "title": "CanvasLike (fastinorganicchemistry/canvas)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/canvas",
              "exportSubpaths": [
                "fastinorganicchemistry/canvas",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CanvasLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/canvas) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/canvas",
                  "purpose": "Subpath export fastinorganicchemistry/canvas"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasLike } from 'fastinorganicchemistry/canvas';",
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
              "exampleCode": "import type { CanvasLike } from 'fastinorganicchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-canvas2dcontextlike",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastinorganicchemistry/canvas)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/canvas",
              "exportSubpaths": [
                "fastinorganicchemistry/canvas",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "Canvas2DContextLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/canvas) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/canvas",
                  "purpose": "Subpath export fastinorganicchemistry/canvas"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Canvas2DContextLike } from 'fastinorganicchemistry/canvas';",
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
                    "type": "(x: number, y: number, radius: number, startAngle: number, endAngle: number) => void"
                  },
                  {
                    "name": "ellipse",
                    "type": "(x: number, y: number, radiusX: number, radiusY: number, rotation: number, startAngle: number, endAngle: number) => void"
                  },
                  {
                    "name": "fill",
                    "type": "() => void"
                  },
                  {
                    "name": "stroke",
                    "type": "() => void"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Canvas2DContextLike } from 'fastinorganicchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-renderoptions",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "RenderOptions",
              "title": "RenderOptions (fastinorganicchemistry/canvas)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/canvas",
              "exportSubpaths": [
                "fastinorganicchemistry/canvas",
                "fastinorganicchemistry/svg",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "RenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/canvas) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/canvas",
                  "purpose": "Subpath export fastinorganicchemistry/canvas"
                },
                {
                  "name": "fastinorganicchemistry/svg",
                  "purpose": "Subpath export fastinorganicchemistry/svg"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RenderOptions } from 'fastinorganicchemistry/canvas';",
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
              "exampleCode": "import type { RenderOptions } from 'fastinorganicchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-packageid",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "PackageId",
              "title": "PackageId (fastinorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "PackageId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PackageId } from 'fastinorganicchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PackageId } from 'fastinorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-sceneir",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SceneIR",
              "title": "interface SceneIR",
              "kind": "type",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SceneIR"
              },
              "summary": "Hợp đồng đồ họa trung gian phiên bản 2.0 gồm viewport, layers phân bước và latexLabels.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneIR } from 'fastinorganicchemistry/ir';",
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
              "exampleCode": "import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';\nconst scene = buildCrystalLatticeScene('BCC');\nreturn { kind: scene.kind, version: scene.version, width: scene.width, height: scene.height, layerCount: scene.layers.length, scene };",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-sceneviewport",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SceneViewport",
              "title": "SceneViewport (fastinorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SceneViewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneViewport } from 'fastinorganicchemistry/ir';",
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
              "exampleCode": "import type { SceneViewport } from 'fastinorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-scenelayer",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SceneLayer",
              "title": "SceneLayer (fastinorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SceneLayer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneLayer } from 'fastinorganicchemistry/ir';",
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
              "exampleCode": "import type { SceneLayer } from 'fastinorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-scenelayerbase",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SceneLayerBase",
              "title": "SceneLayerBase (fastinorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SceneLayerBase"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneLayerBase } from 'fastinorganicchemistry/ir';",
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
              "exampleCode": "import type { SceneLayerBase } from 'fastinorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-scenemetadatavalue",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SceneMetadataValue",
              "title": "SceneMetadataValue (fastinorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SceneMetadataValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneMetadataValue } from 'fastinorganicchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneMetadataValue } from 'fastinorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-scenebuilder",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SceneBuilder",
              "title": "SceneBuilder (fastinorganicchemistry/ir)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/ir",
              "exportSubpaths": [
                "fastinorganicchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/ir) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/ir",
                  "purpose": "Subpath export fastinorganicchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneBuilder } from 'fastinorganicchemistry/ir';",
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
                    "name": "addPolygon",
                    "type": "(p: Omit<PolygonPrimitive, \"kind\">) => SceneBuilder"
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
                    "name": "addArrow",
                    "type": "(p: Omit<ArrowPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(p: Omit<TextPrimitive, \"kind\">) => SceneBuilder"
                  },
                  {
                    "name": "build",
                    "type": "() => SceneIR"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilder } from 'fastinorganicchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-svgrenderoptions",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastinorganicchemistry/svg)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/svg",
              "exportSubpaths": [
                "fastinorganicchemistry/svg",
                "fastinorganicchemistry/types"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SvgRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/svg) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/svg",
                  "purpose": "Subpath export fastinorganicchemistry/svg"
                },
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SvgRenderOptions } from 'fastinorganicchemistry/svg';",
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
              "exampleCode": "import type { SvgRenderOptions } from 'fastinorganicchemistry/svg';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-identifier",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "Identifier",
              "title": "Identifier (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "Identifier"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Identifier } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Identifier } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-locale",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "Locale",
              "title": "Locale (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "Locale"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Locale } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Locale",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Locale } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-angleunit",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "AngleUnit",
              "title": "AngleUnit (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "AngleUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AngleUnit } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AngleUnit } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-baseentity",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "BaseEntity",
              "title": "BaseEntity (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "BaseEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BaseEntity } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import type { BaseEntity } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-payload",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "Payload",
              "title": "Payload (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "Payload"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Payload } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import type { Payload } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-mathvalue",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "MathValue",
              "title": "MathValue (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "MathValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MathValue } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import type { MathValue } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-bigrat",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "BigRat",
              "title": "BigRat (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "BigRat"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BigRat } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import type { BigRat } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-globalsetupoptions",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "GlobalSetupOptions",
              "title": "GlobalSetupOptions (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "GlobalSetupOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { GlobalSetupOptions } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import type { GlobalSetupOptions } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-fastinorganicchemistrycontext",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "FastInorganicChemistryContext",
              "title": "FastInorganicChemistryContext (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "FastInorganicChemistryContext"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FastInorganicChemistryContext } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FastInorganicChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"FastInorganicChemistryContext\""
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
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FastInorganicChemistryContext } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-errorcode",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ErrorCode",
              "title": "type ErrorCode",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ErrorCode"
              },
              "summary": "Kiểu union gồm đúng 12 mã lỗi chuẩn dùng chung toàn bộ hệ sinh thái js-compute-packages.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ErrorCode } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import { FASTINORGANICCHEMISTRY_ERROR_CODES } from 'fastinorganicchemistry/errors';\nreturn { count: FASTINORGANICCHEMISTRY_ERROR_CODES.length, errorCodes: FASTINORGANICCHEMISTRY_ERROR_CODES };",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-errordetails",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ErrorDetails"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ErrorDetails } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import type { ErrorDetails } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-themeid",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ThemeId",
              "title": "ThemeId (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ThemeId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeId } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeId } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-thememode",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ThemeMode",
              "title": "ThemeMode (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ThemeMode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeMode } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeMode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeMode } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-thememeta",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ThemeMeta"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeMeta } from 'fastinorganicchemistry/types';",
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
                    "type": "\"textbook\" | \"editorial\" | \"technical\" | \"cinema\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeMeta } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-themeslots",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ThemeSlots"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeSlots } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import type { ThemeSlots } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-themespec",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ThemeSpec",
              "title": "interface ThemeSpec",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ThemeSpec"
              },
              "summary": "Hợp đồng bảng màu ThemeSpec gồm id, meta (mode, printSafe, colorblindSafe) và 10 slots màu chuẩn.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeSpec } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import { getTheme } from 'fastinorganicchemistry/themes';\nreturn getTheme('nordic-textbook');",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-physicalstate",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "PhysicalState",
              "title": "PhysicalState (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "PhysicalState"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PhysicalState } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PhysicalState",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PhysicalState } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-substancecategory",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SubstanceCategory",
              "title": "SubstanceCategory (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SubstanceCategory"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SubstanceCategory } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SubstanceCategory",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SubstanceCategory } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-solubilityclass",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SolubilityClass",
              "title": "SolubilityClass (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SolubilityClass"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SolubilityClass } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SolubilityClass",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolubilityClass } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-inorganicsubstance",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "InorganicSubstance",
              "title": "interface InorganicSubstance",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "InorganicSubstance"
              },
              "summary": "Hợp đồng BaseEntity<\"InorganicSubstance\"> mô tả một chất vô cơ bất biến.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { InorganicSubstance } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "InorganicSubstance",
                "fields": [
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "category",
                    "type": "SubstanceCategory"
                  },
                  {
                    "name": "state",
                    "type": "PhysicalState"
                  },
                  {
                    "name": "color",
                    "type": "string"
                  },
                  {
                    "name": "colorHex",
                    "type": "string"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "solubility",
                    "type": "SolubilityClass | undefined",
                    "optional": true
                  },
                  {
                    "name": "odor",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "note",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"InorganicSubstance\""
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
              "exampleCode": "import { createInorganicSubstance } from 'fastinorganicchemistry';\nconst entity = createInorganicSubstance('BaSO4Spec', { formula: 'BaSO4' });\nreturn { kind: entity.kind, id: entity.id, formula: entity.formula, color: entity.color, molarMass: entity.molarMass };",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-crystallatticetype",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CrystalLatticeType",
              "title": "CrystalLatticeType (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CrystalLatticeType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CrystalLatticeType } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CrystalLatticeType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CrystalLatticeType } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-metalsample",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "MetalSample",
              "title": "interface MetalSample",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "MetalSample"
              },
              "summary": "Hợp đồng BaseEntity<\"MetalSample\"> biểu diễn mẫu kim loại với mạng tinh thể và tính khử.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MetalSample } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MetalSample",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "atomicMass",
                    "type": "number"
                  },
                  {
                    "name": "valence",
                    "type": "number"
                  },
                  {
                    "name": "standardPotentialV",
                    "type": "number"
                  },
                  {
                    "name": "lattice",
                    "type": "CrystalLatticeType"
                  },
                  {
                    "name": "massGrams",
                    "type": "number"
                  },
                  {
                    "name": "moles",
                    "type": "number"
                  },
                  {
                    "name": "densityGcm3",
                    "type": "number"
                  },
                  {
                    "name": "reducingRank",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"MetalSample\""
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
              "exampleCode": "import { createMetalSample } from 'fastinorganicchemistry';\nconst m = createMetalSample('AlSample', { symbol: 'Al', massGrams: 5.4 });\nreturn m;",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-alloycomponent",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "AlloyComponent",
              "title": "AlloyComponent (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "AlloyComponent"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AlloyComponent } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AlloyComponent",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "massPercent",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AlloyComponent } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-alloyspec",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "AlloySpec",
              "title": "AlloySpec (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "AlloySpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AlloySpec } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AlloySpec",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "alloyType",
                    "type": "\"ferrous\" | \"light\" | \"copper-based\" | \"specialty\""
                  },
                  {
                    "name": "components",
                    "type": "readonly AlloyComponent[]"
                  },
                  {
                    "name": "carbonPercent",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "properties",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "applications",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"AlloySpec\""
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
              "exampleCode": "import type { AlloySpec } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-hardwatersample",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HardWaterSample",
              "title": "interface HardWaterSample",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HardWaterSample"
              },
              "summary": "Hợp đồng BaseEntity<\"HardWaterSample\"> biểu diễn mẫu nước chứa Ca²⁺, Mg²⁺ và các anion.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HardWaterSample } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HardWaterSample",
                "fields": [
                  {
                    "name": "volumeLiters",
                    "type": "number"
                  },
                  {
                    "name": "caMolar",
                    "type": "number"
                  },
                  {
                    "name": "mgMolar",
                    "type": "number"
                  },
                  {
                    "name": "hco3Molar",
                    "type": "number"
                  },
                  {
                    "name": "clMolar",
                    "type": "number"
                  },
                  {
                    "name": "so4Molar",
                    "type": "number"
                  },
                  {
                    "name": "naMolar",
                    "type": "number"
                  },
                  {
                    "name": "totalHardnessMmolL",
                    "type": "number"
                  },
                  {
                    "name": "chargeBalanceDelta",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"HardWaterSample\""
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
              "exampleCode": "import { createHardWaterSample } from 'fastinorganicchemistry';\nreturn createHardWaterSample('TempHard', { volumeLiters: 2, caMolar: 0.002, mgMolar: 0.001, hco3Molar: 0.006 });",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-complexgeometry",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ComplexGeometry",
              "title": "ComplexGeometry (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ComplexGeometry"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ComplexGeometry } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ComplexGeometry",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ComplexGeometry } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-ligandspec",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "LigandSpec",
              "title": "LigandSpec (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "LigandSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LigandSpec } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LigandSpec",
                "fields": [
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "charge",
                    "type": "number"
                  },
                  {
                    "name": "denticity",
                    "type": "number"
                  },
                  {
                    "name": "count",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LigandSpec } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-coordinationcomplex",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CoordinationComplex",
              "title": "interface CoordinationComplex",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CoordinationComplex"
              },
              "summary": "Hợp đồng BaseEntity<\"CoordinationComplex\"> mô tả phức chất kim loại chuyển tiếp.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CoordinationComplex } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CoordinationComplex",
                "fields": [
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "centralMetal",
                    "type": "string"
                  },
                  {
                    "name": "oxidationState",
                    "type": "number"
                  },
                  {
                    "name": "ligands",
                    "type": "readonly LigandSpec[]"
                  },
                  {
                    "name": "coordinationNumber",
                    "type": "2 | 4 | 6"
                  },
                  {
                    "name": "geometry",
                    "type": "ComplexGeometry"
                  },
                  {
                    "name": "netCharge",
                    "type": "number"
                  },
                  {
                    "name": "color",
                    "type": "string"
                  },
                  {
                    "name": "colorHex",
                    "type": "string"
                  },
                  {
                    "name": "kind",
                    "type": "\"CoordinationComplex\""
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
              "exampleCode": "import { createCoordinationComplex } from 'fastinorganicchemistry';\nreturn createCoordinationComplex('CoCl4', {\n  formula: '[CoCl4]2-',\n  centralMetal: 'Co',\n  oxidationState: 2,\n  ligands: [{ formula: 'Cl-', count: 4 }],\n  geometry: 'tetrahedral',\n});",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-flamecolorrecord",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "FlameColorRecord",
              "title": "FlameColorRecord (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "FlameColorRecord"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FlameColorRecord } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FlameColorRecord",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "ion",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "colorVi",
                    "type": "string"
                  },
                  {
                    "name": "colorEn",
                    "type": "string"
                  },
                  {
                    "name": "colorHex",
                    "type": "string"
                  },
                  {
                    "name": "wavelengthNm",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FlameColorRecord } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-electrodepotentialrecord",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ElectrodePotentialRecord",
              "title": "ElectrodePotentialRecord (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ElectrodePotentialRecord"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ElectrodePotentialRecord } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElectrodePotentialRecord",
                "fields": [
                  {
                    "name": "couple",
                    "type": "string"
                  },
                  {
                    "name": "oxidized",
                    "type": "string"
                  },
                  {
                    "name": "reduced",
                    "type": "string"
                  },
                  {
                    "name": "metal",
                    "type": "string"
                  },
                  {
                    "name": "electrons",
                    "type": "number"
                  },
                  {
                    "name": "potentialV",
                    "type": "number"
                  },
                  {
                    "name": "group",
                    "type": "\"active\" | \"medium\" | \"noble\" | \"reference\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElectrodePotentialRecord } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-halogenelementrecord",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HalogenElementRecord",
              "title": "HalogenElementRecord (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HalogenElementRecord"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HalogenElementRecord } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HalogenElementRecord",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "\"F\" | \"Cl\" | \"Br\" | \"I\""
                  },
                  {
                    "name": "formula",
                    "type": "\"F2\" | \"Cl2\" | \"Br2\" | \"I2\""
                  },
                  {
                    "name": "atomicNumber",
                    "type": "number"
                  },
                  {
                    "name": "atomicMass",
                    "type": "number"
                  },
                  {
                    "name": "electronegativity",
                    "type": "number"
                  },
                  {
                    "name": "standardPotentialV",
                    "type": "number"
                  },
                  {
                    "name": "stateAt25C",
                    "type": "PhysicalState"
                  },
                  {
                    "name": "colorVi",
                    "type": "string"
                  },
                  {
                    "name": "colorHex",
                    "type": "string"
                  },
                  {
                    "name": "boilingPointC",
                    "type": "number"
                  },
                  {
                    "name": "meltingPointC",
                    "type": "number"
                  },
                  {
                    "name": "oxidizingRank",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HalogenElementRecord } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-transitionmetalrecord",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "TransitionMetalRecord",
              "title": "TransitionMetalRecord (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "TransitionMetalRecord"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { TransitionMetalRecord } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TransitionMetalRecord",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "atomicNumber",
                    "type": "number"
                  },
                  {
                    "name": "atomicMass",
                    "type": "number"
                  },
                  {
                    "name": "electronConfig",
                    "type": "string"
                  },
                  {
                    "name": "shortConfig",
                    "type": "string"
                  },
                  {
                    "name": "dElectrons",
                    "type": "number"
                  },
                  {
                    "name": "isException",
                    "type": "boolean"
                  },
                  {
                    "name": "oxidationStates",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "commonIons",
                    "type": "readonly { readonly formula: string; readonly oxidationState: number; readonly colorVi: string; readonly colorHex: string; }[]"
                  },
                  {
                    "name": "densityGcm3",
                    "type": "number"
                  },
                  {
                    "name": "meltingPointC",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TransitionMetalRecord } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-point2d",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "Point2D",
              "title": "Point2D (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "Point2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Point2D } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Point2D } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-bounds2d",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "Bounds2D",
              "title": "Bounds2D (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "Bounds2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Bounds2D } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import type { Bounds2D } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-viewport",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "Viewport",
              "title": "Viewport (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "Viewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Viewport } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import type { Viewport } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-strokedash",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "StrokeDash",
              "title": "StrokeDash (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "StrokeDash"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { StrokeDash } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "StrokeDash",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { StrokeDash } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-baseprimitive",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "BasePrimitive",
              "title": "BasePrimitive (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "BasePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BasePrimitive } from 'fastinorganicchemistry/types';",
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
                    "type": "StrokeDash | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BasePrimitive } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-lineprimitive",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "LinePrimitive",
              "title": "LinePrimitive (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "LinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LinePrimitive } from 'fastinorganicchemistry/types';",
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
                    "type": "StrokeDash | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LinePrimitive } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-polylineprimitive",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "PolylinePrimitive",
              "title": "PolylinePrimitive (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "PolylinePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PolylinePrimitive } from 'fastinorganicchemistry/types';",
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
                    "type": "StrokeDash | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolylinePrimitive } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-polygonprimitive",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "PolygonPrimitive",
              "title": "PolygonPrimitive (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "PolygonPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PolygonPrimitive } from 'fastinorganicchemistry/types';",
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
                    "type": "StrokeDash | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PolygonPrimitive } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-circleprimitive",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CirclePrimitive",
              "title": "CirclePrimitive (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CirclePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CirclePrimitive } from 'fastinorganicchemistry/types';",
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
                    "type": "StrokeDash | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CirclePrimitive } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-ellipseprimitive",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "EllipsePrimitive",
              "title": "EllipsePrimitive (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "EllipsePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { EllipsePrimitive } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EllipsePrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ellipse\""
                  },
                  {
                    "name": "center",
                    "type": "Point2D"
                  },
                  {
                    "name": "rxPx",
                    "type": "number"
                  },
                  {
                    "name": "ryPx",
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
                    "type": "StrokeDash | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EllipsePrimitive } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-rectprimitive",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "RectPrimitive",
              "title": "RectPrimitive (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "RectPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RectPrimitive } from 'fastinorganicchemistry/types';",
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
                    "type": "Point2D"
                  },
                  {
                    "name": "widthPx",
                    "type": "number"
                  },
                  {
                    "name": "heightPx",
                    "type": "number"
                  },
                  {
                    "name": "rx",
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
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dash",
                    "type": "StrokeDash | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RectPrimitive } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-arrowprimitive",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ArrowPrimitive",
              "title": "ArrowPrimitive (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ArrowPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ArrowPrimitive } from 'fastinorganicchemistry/types';",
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
                    "name": "headSizePx",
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
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dash",
                    "type": "StrokeDash | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ArrowPrimitive } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-textprimitive",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "TextPrimitive",
              "title": "TextPrimitive (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "TextPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { TextPrimitive } from 'fastinorganicchemistry/types';",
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
                    "type": "\"medium\" | \"normal\" | \"semibold\" | \"bold\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "align",
                    "type": "\"start\" | \"middle\" | \"end\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "baseline",
                    "type": "\"middle\" | \"alphabetic\" | \"hanging\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "dxPx",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "dyPx",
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
              "exampleCode": "import type { TextPrimitive } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-pathprimitive",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "PathPrimitive",
              "title": "PathPrimitive (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "PathPrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PathPrimitive } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PathPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"path\""
                  },
                  {
                    "name": "d",
                    "type": "string"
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
                    "type": "StrokeDash | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PathPrimitive } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-sceneprimitive",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ScenePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ScenePrimitive } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ScenePrimitive } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-latexlabel",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "LatexLabel",
              "title": "LatexLabel (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "LatexLabel"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LatexLabel } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import type { LatexLabel } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-scenebuilderoptions",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SceneBuilderOptions",
              "title": "SceneBuilderOptions (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SceneBuilderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneBuilderOptions } from 'fastinorganicchemistry/types';",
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
                    "name": "title",
                    "type": "string | undefined",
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
              "exampleCode": "import type { SceneBuilderOptions } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-hittestresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HitTestResult",
              "title": "HitTestResult (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HitTestResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HitTestResult } from 'fastinorganicchemistry/types';",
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
                    "type": "\"text\" | \"line\" | \"polyline\" | \"polygon\" | \"circle\" | \"ellipse\" | \"rect\" | \"arrow\" | \"path\""
                  },
                  {
                    "name": "distancePx",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HitTestResult } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-datatablecolumn",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "DataTableColumn",
              "title": "DataTableColumn (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "DataTableColumn"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { DataTableColumn } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DataTableColumn",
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
                    "name": "align",
                    "type": "\"center\" | \"left\" | \"right\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "unit",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DataTableColumn } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-datatable",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "DataTable",
              "title": "interface DataTable",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "DataTable"
              },
              "summary": "Hợp đồng bảng dữ liệu chuẩn hóa gồm title, columns và rows bất biến.",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { DataTable } from 'fastinorganicchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DataTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"DataTable\""
                  },
                  {
                    "name": "title",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "columns",
                    "type": "readonly DataTableColumn[]"
                  },
                  {
                    "name": "rows",
                    "type": "readonly Readonly<Record<string, string | number | boolean | null>>[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import { toTable } from 'fastinorganicchemistry/serialization';\nreturn toTable(\n  [{ ion: 'Cu2+', color: 'Xanh lam' }, { ion: 'Fe3+', color: 'Vàng nâu' }, { ion: 'MnO4-', color: 'Tím đậm' }],\n  [{ key: 'ion', label: 'Ion dung dịch' }, { key: 'color', label: 'Màu đặc trưng' }],\n  'Mẫu đối tượng DataTable',\n);",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-serializedenvelope",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SerializedEnvelope",
              "title": "SerializedEnvelope (fastinorganicchemistry/types)",
              "kind": "type",
              "subpath": "fastinorganicchemistry/types",
              "exportSubpaths": [
                "fastinorganicchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SerializedEnvelope"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry/types) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry/types",
                  "purpose": "Subpath export fastinorganicchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SerializedEnvelope } from 'fastinorganicchemistry/types';",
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
                    "type": "\"fastinorganicchemistry\""
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SerializedEnvelope } from 'fastinorganicchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-substancelookupresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SubstanceLookupResult",
              "title": "SubstanceLookupResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SubstanceLookupResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SubstanceLookupResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SubstanceLookupResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SubstanceLookupResult\""
                  },
                  {
                    "name": "found",
                    "type": "boolean"
                  },
                  {
                    "name": "substance",
                    "type": "SubstanceReferenceRecord"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SubstanceLookupResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-solubilityresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SolubilityResult",
              "title": "SolubilityResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SolubilityResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SolubilityResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SolubilityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SolubilityResult\""
                  },
                  {
                    "name": "cation",
                    "type": "string"
                  },
                  {
                    "name": "anion",
                    "type": "string"
                  },
                  {
                    "name": "compoundFormula",
                    "type": "string"
                  },
                  {
                    "name": "solubility",
                    "type": "SolubilityClass"
                  },
                  {
                    "name": "formsPrecipitate",
                    "type": "boolean"
                  },
                  {
                    "name": "labelVi",
                    "type": "string"
                  },
                  {
                    "name": "colorVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolubilityResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-flamecolorresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "FlameColorResult",
              "title": "FlameColorResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "FlameColorResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FlameColorResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FlameColorResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"FlameColorResult\""
                  },
                  {
                    "name": "record",
                    "type": "FlameColorRecord"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FlameColorResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-reducingpowercomparison",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ReducingPowerComparison",
              "title": "ReducingPowerComparison (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ReducingPowerComparison"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ReducingPowerComparison } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ReducingPowerComparison",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ReducingPowerComparison\""
                  },
                  {
                    "name": "orderedStrongestToWeakest",
                    "type": "readonly ElectrodePotentialRecord[]"
                  },
                  {
                    "name": "strongestReducer",
                    "type": "string"
                  },
                  {
                    "name": "strongestOxidizerIon",
                    "type": "string"
                  },
                  {
                    "name": "summaryVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ReducingPowerComparison } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-redoxspontaneityresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "RedoxSpontaneityResult",
              "title": "RedoxSpontaneityResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "RedoxSpontaneityResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RedoxSpontaneityResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RedoxSpontaneityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"RedoxSpontaneityResult\""
                  },
                  {
                    "name": "oxidizerCouple",
                    "type": "ElectrodePotentialRecord"
                  },
                  {
                    "name": "reducerCouple",
                    "type": "ElectrodePotentialRecord"
                  },
                  {
                    "name": "eCellStandardV",
                    "type": "number"
                  },
                  {
                    "name": "spontaneous",
                    "type": "boolean"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "explanationVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RedoxSpontaneityResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-halogensymbol",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HalogenSymbol",
              "title": "HalogenSymbol (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HalogenSymbol"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HalogenSymbol } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HalogenSymbol",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HalogenSymbol } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-halideion",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HalideIon",
              "title": "HalideIon (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HalideIon"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HalideIon } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HalideIon",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HalideIon } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-halogentrendsresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HalogenTrendsResult",
              "title": "HalogenTrendsResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HalogenTrendsResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HalogenTrendsResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HalogenTrendsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HalogenTrendsResult\""
                  },
                  {
                    "name": "elements",
                    "type": "readonly HalogenElementRecord[]"
                  },
                  {
                    "name": "oxidizingOrder",
                    "type": "readonly HalogenSymbol[]"
                  },
                  {
                    "name": "boilingPointTrendVi",
                    "type": "string"
                  },
                  {
                    "name": "oxidizingTrendVi",
                    "type": "string"
                  },
                  {
                    "name": "colorTrendVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HalogenTrendsResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-halogenreactiontarget",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HalogenReactionTarget",
              "title": "HalogenReactionTarget (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HalogenReactionTarget"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HalogenReactionTarget } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HalogenReactionTarget",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HalogenReactionTarget } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-halogenreactionresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HalogenReactionResult",
              "title": "HalogenReactionResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HalogenReactionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HalogenReactionResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HalogenReactionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HalogenReactionResult\""
                  },
                  {
                    "name": "halogen",
                    "type": "HalogenSymbol"
                  },
                  {
                    "name": "target",
                    "type": "HalogenReactionTarget"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "condition",
                    "type": "string"
                  },
                  {
                    "name": "productNoteVi",
                    "type": "string"
                  },
                  {
                    "name": "isDisproportionation",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HalogenReactionResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-halogendisplacementresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HalogenDisplacementResult",
              "title": "HalogenDisplacementResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HalogenDisplacementResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HalogenDisplacementResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HalogenDisplacementResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HalogenDisplacementResult\""
                  },
                  {
                    "name": "halogen",
                    "type": "HalogenSymbol"
                  },
                  {
                    "name": "halideIon",
                    "type": "HalideIon"
                  },
                  {
                    "name": "reactsInAqueous",
                    "type": "boolean"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "deltaEV",
                    "type": "number"
                  },
                  {
                    "name": "observationVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HalogenDisplacementResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-hydrogenhalidesanalysis",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HydrogenHalidesAnalysis",
              "title": "HydrogenHalidesAnalysis (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HydrogenHalidesAnalysis"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HydrogenHalidesAnalysis } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HydrogenHalidesAnalysis",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HydrogenHalidesAnalysis\""
                  },
                  {
                    "name": "acids",
                    "type": "readonly { readonly formula: \"HF\" | \"HCl\" | \"HBr\" | \"HI\"; readonly boilingPointC: number; readonly pKa: number; readonly bondEnergyKJmol: number; readonly acidStrengthVi: string; readonly specialPropertyVi: string; }[]"
                  },
                  {
                    "name": "boilingPointAnomalyVi",
                    "type": "string"
                  },
                  {
                    "name": "acidStrengthTrendVi",
                    "type": "string"
                  },
                  {
                    "name": "glassEtchingEquation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HydrogenHalidesAnalysis } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-halideconch2so4result",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HalideConcH2SO4Result",
              "title": "HalideConcH2SO4Result (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HalideConcH2SO4Result"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HalideConcH2SO4Result } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HalideConcH2SO4Result",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HalideConcH2SO4Result\""
                  },
                  {
                    "name": "halideIon",
                    "type": "HalideIon"
                  },
                  {
                    "name": "isRedox",
                    "type": "boolean"
                  },
                  {
                    "name": "sulfurProduct",
                    "type": "string"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "observationVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HalideConcH2SO4Result } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-halideagno3result",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HalideAgNO3Result",
              "title": "HalideAgNO3Result (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HalideAgNO3Result"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HalideAgNO3Result } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HalideAgNO3Result",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HalideAgNO3Result\""
                  },
                  {
                    "name": "halideIon",
                    "type": "HalideIon"
                  },
                  {
                    "name": "precipitateFormula",
                    "type": "string | null"
                  },
                  {
                    "name": "colorVi",
                    "type": "string"
                  },
                  {
                    "name": "colorHex",
                    "type": "string"
                  },
                  {
                    "name": "ionicEquation",
                    "type": "string"
                  },
                  {
                    "name": "solubilityInNH3Vi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HalideAgNO3Result } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-nitrogenmoleculeanalysis",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "NitrogenMoleculeAnalysis",
              "title": "NitrogenMoleculeAnalysis (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "NitrogenMoleculeAnalysis"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { NitrogenMoleculeAnalysis } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "NitrogenMoleculeAnalysis",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"NitrogenMoleculeAnalysis\""
                  },
                  {
                    "name": "formula",
                    "type": "\"N2\""
                  },
                  {
                    "name": "bondOrder",
                    "type": "3"
                  },
                  {
                    "name": "bondEnergyKJmol",
                    "type": "945"
                  },
                  {
                    "name": "bondLengthPm",
                    "type": "109.8"
                  },
                  {
                    "name": "inertnessExplanationVi",
                    "type": "string"
                  },
                  {
                    "name": "highTempReactions",
                    "type": "readonly { readonly equation: string; readonly roleOfN2: string; readonly condition: string; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { NitrogenMoleculeAnalysis } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-haberboschinput",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HaberBoschInput",
              "title": "HaberBoschInput (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HaberBoschInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HaberBoschInput } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HaberBoschInput",
                "fields": [
                  {
                    "name": "n2Moles",
                    "type": "number"
                  },
                  {
                    "name": "h2Moles",
                    "type": "number"
                  },
                  {
                    "name": "conversionEfficiencyPercent",
                    "type": "number"
                  },
                  {
                    "name": "temperatureC",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "pressureBar",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HaberBoschInput } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-haberboschresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HaberBoschResult",
              "title": "HaberBoschResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HaberBoschResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HaberBoschResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HaberBoschResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HaberBoschResult\""
                  },
                  {
                    "name": "limitingReactant",
                    "type": "\"H2\" | \"N2\" | \"stoichiometric\""
                  },
                  {
                    "name": "maxNh3Moles",
                    "type": "number"
                  },
                  {
                    "name": "actualNh3Moles",
                    "type": "number"
                  },
                  {
                    "name": "remainingN2Moles",
                    "type": "number"
                  },
                  {
                    "name": "remainingH2Moles",
                    "type": "number"
                  },
                  {
                    "name": "totalMolesAfter",
                    "type": "number"
                  },
                  {
                    "name": "enthalpyReleasedKJ",
                    "type": "number"
                  },
                  {
                    "name": "leChatelierAdviceVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HaberBoschResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-ammoniaammoniumanalysis",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "AmmoniaAmmoniumAnalysis",
              "title": "AmmoniaAmmoniumAnalysis (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "AmmoniaAmmoniumAnalysis"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AmmoniaAmmoniumAnalysis } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AmmoniaAmmoniumAnalysis",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"AmmoniaAmmoniumAnalysis\""
                  },
                  {
                    "name": "geometry",
                    "type": "\"Chóp tam giác (lai hóa sp3, góc H-N-H ≈ 107°)\""
                  },
                  {
                    "name": "basicityEquation",
                    "type": "\"NH3 + H2O ⇌ NH4+ + OH-\""
                  },
                  {
                    "name": "reducingReactions",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "ammoniumTestEquation",
                    "type": "\"NH4+ + OH- → NH3↑ + H2O (đun nhẹ, làm xanh giấy quỳ ẩm)\""
                  },
                  {
                    "name": "thermalDecompositionExamples",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AmmoniaAmmoniumAnalysis } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-hno3condition",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "Hno3Condition",
              "title": "Hno3Condition (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "Hno3Condition"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Hno3Condition } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Hno3Condition",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Hno3Condition } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-nitricacidreactionresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "NitricAcidReactionResult",
              "title": "NitricAcidReactionResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "NitricAcidReactionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { NitricAcidReactionResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "NitricAcidReactionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"NitricAcidReactionResult\""
                  },
                  {
                    "name": "reactant",
                    "type": "string"
                  },
                  {
                    "name": "condition",
                    "type": "Hno3Condition"
                  },
                  {
                    "name": "reacts",
                    "type": "boolean"
                  },
                  {
                    "name": "passivated",
                    "type": "boolean"
                  },
                  {
                    "name": "majorGasProduct",
                    "type": "string | null"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "noteVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { NitricAcidReactionResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-environmentalphenomenon",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "EnvironmentalPhenomenon",
              "title": "EnvironmentalPhenomenon (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "EnvironmentalPhenomenon"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { EnvironmentalPhenomenon } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EnvironmentalPhenomenon",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EnvironmentalPhenomenon } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-environmentalimpactanalysis",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "EnvironmentalImpactAnalysis",
              "title": "EnvironmentalImpactAnalysis (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "EnvironmentalImpactAnalysis"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { EnvironmentalImpactAnalysis } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "EnvironmentalImpactAnalysis",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"EnvironmentalImpactAnalysis\""
                  },
                  {
                    "name": "phenomenon",
                    "type": "EnvironmentalPhenomenon"
                  },
                  {
                    "name": "titleVi",
                    "type": "string"
                  },
                  {
                    "name": "primaryPollutants",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "chemicalEquations",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "thresholdIndicator",
                    "type": "string"
                  },
                  {
                    "name": "mitigationVi",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { EnvironmentalImpactAnalysis } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-sulfurredoxresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SulfurRedoxResult",
              "title": "SulfurRedoxResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SulfurRedoxResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SulfurRedoxResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SulfurRedoxResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SulfurRedoxResult\""
                  },
                  {
                    "name": "species",
                    "type": "\"S\" | \"SO2\""
                  },
                  {
                    "name": "oxidationState",
                    "type": "0 | 4"
                  },
                  {
                    "name": "asOxidizer",
                    "type": "readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]"
                  },
                  {
                    "name": "asReducer",
                    "type": "readonly { readonly reagent: string; readonly equation: string; readonly productOxidation: number; }[]"
                  },
                  {
                    "name": "summaryVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SulfurRedoxResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-sulfuricacidmode",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SulfuricAcidMode",
              "title": "SulfuricAcidMode (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SulfuricAcidMode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SulfuricAcidMode } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SulfuricAcidMode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SulfuricAcidMode } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-sulfuricacidreactionresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SulfuricAcidReactionResult",
              "title": "SulfuricAcidReactionResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SulfuricAcidReactionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SulfuricAcidReactionResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SulfuricAcidReactionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SulfuricAcidReactionResult\""
                  },
                  {
                    "name": "reactant",
                    "type": "string"
                  },
                  {
                    "name": "mode",
                    "type": "SulfuricAcidMode"
                  },
                  {
                    "name": "reacts",
                    "type": "boolean"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "noteVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SulfuricAcidReactionResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-sulfateidentificationresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SulfateIdentificationResult",
              "title": "SulfateIdentificationResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SulfateIdentificationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SulfateIdentificationResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SulfateIdentificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SulfateIdentificationResult\""
                  },
                  {
                    "name": "reagent",
                    "type": "\"BaCl2 hoặc Ba(NO3)2 trong môi trường acid loãng\""
                  },
                  {
                    "name": "ionicEquation",
                    "type": "\"Ba2+ + SO4^2- → BaSO4↓ (trắng)\""
                  },
                  {
                    "name": "precipitateMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "sulfateMoles",
                    "type": "number"
                  },
                  {
                    "name": "distinguishesFromCarbonateVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SulfateIdentificationResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-crystallatticeanalysis",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CrystalLatticeAnalysis",
              "title": "CrystalLatticeAnalysis (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CrystalLatticeAnalysis"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CrystalLatticeAnalysis } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CrystalLatticeAnalysis",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CrystalLatticeAnalysis\""
                  },
                  {
                    "name": "lattice",
                    "type": "CrystalLatticeType"
                  },
                  {
                    "name": "nameVi",
                    "type": "string"
                  },
                  {
                    "name": "atomsPerUnitCell",
                    "type": "number"
                  },
                  {
                    "name": "coordinationNumber",
                    "type": "number"
                  },
                  {
                    "name": "packingEfficiencyPercent",
                    "type": "number"
                  },
                  {
                    "name": "voidPercent",
                    "type": "number"
                  },
                  {
                    "name": "edgeToRadiusRelation",
                    "type": "string"
                  },
                  {
                    "name": "exampleMetals",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "metallicBondNoteVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CrystalLatticeAnalysis } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-acidkind",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "AcidKind",
              "title": "AcidKind (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "AcidKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AcidKind } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AcidKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AcidKind } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-metalacidreactionresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "MetalAcidReactionResult",
              "title": "MetalAcidReactionResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "MetalAcidReactionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MetalAcidReactionResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MetalAcidReactionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"MetalAcidReactionResult\""
                  },
                  {
                    "name": "metal",
                    "type": "string"
                  },
                  {
                    "name": "acid",
                    "type": "AcidKind"
                  },
                  {
                    "name": "reacts",
                    "type": "boolean"
                  },
                  {
                    "name": "electronsTransferredMol",
                    "type": "number"
                  },
                  {
                    "name": "gasFormula",
                    "type": "string | null"
                  },
                  {
                    "name": "gasMoles",
                    "type": "number"
                  },
                  {
                    "name": "gasVolumeLitersAt25C",
                    "type": "number"
                  },
                  {
                    "name": "saltMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MetalAcidReactionResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-metalsaltdisplacementinput",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "MetalSaltDisplacementInput",
              "title": "MetalSaltDisplacementInput (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "MetalSaltDisplacementInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MetalSaltDisplacementInput } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MetalSaltDisplacementInput",
                "fields": [
                  {
                    "name": "stripMetal",
                    "type": "string"
                  },
                  {
                    "name": "stripInitialMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "saltCationMetal",
                    "type": "string"
                  },
                  {
                    "name": "saltMoles",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MetalSaltDisplacementInput } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-metalsaltdisplacementresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "MetalSaltDisplacementResult",
              "title": "MetalSaltDisplacementResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "MetalSaltDisplacementResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MetalSaltDisplacementResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MetalSaltDisplacementResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"MetalSaltDisplacementResult\""
                  },
                  {
                    "name": "reacts",
                    "type": "boolean"
                  },
                  {
                    "name": "reactedStripMoles",
                    "type": "number"
                  },
                  {
                    "name": "depositedMetalMoles",
                    "type": "number"
                  },
                  {
                    "name": "massChangeGrams",
                    "type": "number"
                  },
                  {
                    "name": "finalStripMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "directionVi",
                    "type": "string"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MetalSaltDisplacementResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-electronconservationinput",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ElectronConservationInput",
              "title": "ElectronConservationInput (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ElectronConservationInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ElectronConservationInput } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElectronConservationInput",
                "fields": [
                  {
                    "name": "metals",
                    "type": "readonly { readonly symbol: string; readonly moles: number; readonly finalValence?: number | undefined; }[]"
                  },
                  {
                    "name": "oxygenMolesInOxide",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "reductionProduct",
                    "type": "\"H2\" | \"N2\" | \"SO2\" | \"NO\" | \"NO2\" | \"N2O\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElectronConservationInput } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-electronconservationresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "ElectronConservationResult",
              "title": "ElectronConservationResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "ElectronConservationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ElectronConservationResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ElectronConservationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"ElectronConservationResult\""
                  },
                  {
                    "name": "totalElectronsLostMol",
                    "type": "number"
                  },
                  {
                    "name": "electronsAcceptedByOxygenMol",
                    "type": "number"
                  },
                  {
                    "name": "netElectronsForAcidMol",
                    "type": "number"
                  },
                  {
                    "name": "gasProduct",
                    "type": "string"
                  },
                  {
                    "name": "gasMoles",
                    "type": "number"
                  },
                  {
                    "name": "gasVolumeLitersAt25C",
                    "type": "number"
                  },
                  {
                    "name": "equationSummaryVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ElectronConservationResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-metalextractionrecommendation",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "MetalExtractionRecommendation",
              "title": "MetalExtractionRecommendation (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "MetalExtractionRecommendation"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MetalExtractionRecommendation } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MetalExtractionRecommendation",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"MetalExtractionRecommendation\""
                  },
                  {
                    "name": "metal",
                    "type": "string"
                  },
                  {
                    "name": "method",
                    "type": "\"molten-electrolysis\" | \"pyrometallurgy\" | \"hydrometallurgy\" | \"aqueous-electrolysis\""
                  },
                  {
                    "name": "methodNameVi",
                    "type": "string"
                  },
                  {
                    "name": "oreOrFeedstock",
                    "type": "string"
                  },
                  {
                    "name": "representativeEquation",
                    "type": "string"
                  },
                  {
                    "name": "rationaleVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MetalExtractionRecommendation } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-alloyanalysisresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "AlloyAnalysisResult",
              "title": "AlloyAnalysisResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "AlloyAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AlloyAnalysisResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AlloyAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"AlloyAnalysisResult\""
                  },
                  {
                    "name": "alloyName",
                    "type": "string"
                  },
                  {
                    "name": "classificationVi",
                    "type": "string"
                  },
                  {
                    "name": "baseMetal",
                    "type": "string"
                  },
                  {
                    "name": "carbonPercent",
                    "type": "number | null"
                  },
                  {
                    "name": "keyAdvantagesVi",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AlloyAnalysisResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-corrosionanalysisinput",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CorrosionAnalysisInput",
              "title": "CorrosionAnalysisInput (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CorrosionAnalysisInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CorrosionAnalysisInput } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CorrosionAnalysisInput",
                "fields": [
                  {
                    "name": "primaryMetal",
                    "type": "string"
                  },
                  {
                    "name": "secondaryConductiveMaterial",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "environment",
                    "type": "\"dry-gas\" | \"moist-air\" | \"acid-solution\" | \"seawater\""
                  },
                  {
                    "name": "protectorMetal",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CorrosionAnalysisInput } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-corrosionanalysisresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CorrosionAnalysisResult",
              "title": "CorrosionAnalysisResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CorrosionAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CorrosionAnalysisResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CorrosionAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CorrosionAnalysisResult\""
                  },
                  {
                    "name": "corrosionType",
                    "type": "\"chemical\" | \"electrochemical\""
                  },
                  {
                    "name": "anodeMetal",
                    "type": "string"
                  },
                  {
                    "name": "cathodeMaterial",
                    "type": "string"
                  },
                  {
                    "name": "anodeHalfReaction",
                    "type": "string"
                  },
                  {
                    "name": "cathodeHalfReaction",
                    "type": "string"
                  },
                  {
                    "name": "sacrificialProtectionWorks",
                    "type": "boolean | null"
                  },
                  {
                    "name": "protectionAdviceVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CorrosionAnalysisResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-groupiaiiatrendsresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "GroupIAIIATrendsResult",
              "title": "GroupIAIIATrendsResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "GroupIAIIATrendsResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { GroupIAIIATrendsResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "GroupIAIIATrendsResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"GroupIAIIATrendsResult\""
                  },
                  {
                    "name": "group",
                    "type": "\"IA\" | \"IIA\""
                  },
                  {
                    "name": "elements",
                    "type": "readonly { readonly symbol: string; readonly name: string; readonly meltingPointC: number; readonly densityGcm3: number; readonly standardPotentialV: number; readonly waterReactionVi: string; readonly flameColorVi: string; }[]"
                  },
                  {
                    "name": "keyTrendsVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { GroupIAIIATrendsResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-solvayprocessresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "SolvayProcessResult",
              "title": "SolvayProcessResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "SolvayProcessResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SolvayProcessResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SolvayProcessResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"SolvayProcessResult\""
                  },
                  {
                    "name": "rawMaterials",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "steps",
                    "type": "readonly { readonly step: number; readonly nameVi: string; readonly equation: string; }[]"
                  },
                  {
                    "name": "targetNa2CO3MassKg",
                    "type": "number"
                  },
                  {
                    "name": "requiredNaClMassKg",
                    "type": "number"
                  },
                  {
                    "name": "requiredCaCO3MassKg",
                    "type": "number"
                  },
                  {
                    "name": "recycledReagents",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SolvayProcessResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-co2intoalkaliinput",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "Co2IntoAlkaliInput",
              "title": "Co2IntoAlkaliInput (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "Co2IntoAlkaliInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Co2IntoAlkaliInput } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Co2IntoAlkaliInput",
                "fields": [
                  {
                    "name": "co2Moles",
                    "type": "number"
                  },
                  {
                    "name": "ohMoles",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "caOrBaOH2Moles",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "naOrKOHMoles",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "alkalineEarthCation",
                    "type": "\"Ca2+\" | \"Ba2+\" | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Co2IntoAlkaliInput } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-co2intoalkaliresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "Co2IntoAlkaliResult",
              "title": "Co2IntoAlkaliResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "Co2IntoAlkaliResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Co2IntoAlkaliResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Co2IntoAlkaliResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"Co2IntoAlkaliResult\""
                  },
                  {
                    "name": "co2Moles",
                    "type": "number"
                  },
                  {
                    "name": "totalOHMoles",
                    "type": "number"
                  },
                  {
                    "name": "alkalineEarthMoles",
                    "type": "number"
                  },
                  {
                    "name": "ratioOHtoCO2",
                    "type": "number"
                  },
                  {
                    "name": "carbonateMoles",
                    "type": "number"
                  },
                  {
                    "name": "bicarbonateMoles",
                    "type": "number"
                  },
                  {
                    "name": "precipitateFormula",
                    "type": "\"CaCO3\" | \"BaCO3\" | null"
                  },
                  {
                    "name": "precipitateMoles",
                    "type": "number"
                  },
                  {
                    "name": "precipitateMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "regimeVi",
                    "type": "string"
                  },
                  {
                    "name": "vertices",
                    "type": "readonly { readonly nCO2: number; readonly nPrecipitate: number; readonly label: string; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Co2IntoAlkaliResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-carbonatesaltformula",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CarbonateSaltFormula",
              "title": "CarbonateSaltFormula (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CarbonateSaltFormula"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CarbonateSaltFormula } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CarbonateSaltFormula",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CarbonateSaltFormula } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-carbonatethermolysisresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CarbonateThermolysisResult",
              "title": "CarbonateThermolysisResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CarbonateThermolysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CarbonateThermolysisResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CarbonateThermolysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CarbonateThermolysisResult\""
                  },
                  {
                    "name": "salt",
                    "type": "CarbonateSaltFormula"
                  },
                  {
                    "name": "decomposesOnHeating",
                    "type": "boolean"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "solidResidueFormula",
                    "type": "string"
                  },
                  {
                    "name": "solidResidueMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "co2ReleasedMoles",
                    "type": "number"
                  },
                  {
                    "name": "co2VolumeLitersAt25C",
                    "type": "number"
                  },
                  {
                    "name": "massLossGrams",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CarbonateThermolysisResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-hardwatertype",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HardWaterType",
              "title": "HardWaterType (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HardWaterType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HardWaterType } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HardWaterType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HardWaterType } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-hardwaterclassification",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "HardWaterClassification",
              "title": "HardWaterClassification (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "HardWaterClassification"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HardWaterClassification } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HardWaterClassification",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"HardWaterClassification\""
                  },
                  {
                    "name": "sampleId",
                    "type": "string"
                  },
                  {
                    "name": "hardnessType",
                    "type": "HardWaterType"
                  },
                  {
                    "name": "hardnessTypeVi",
                    "type": "string"
                  },
                  {
                    "name": "totalHardnessMmolL",
                    "type": "number"
                  },
                  {
                    "name": "temporaryHardnessMmolL",
                    "type": "number"
                  },
                  {
                    "name": "permanentHardnessMmolL",
                    "type": "number"
                  },
                  {
                    "name": "effectsVi",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "chargeBalanced",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HardWaterClassification } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-watersofteningmethod",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "WaterSofteningMethod",
              "title": "WaterSofteningMethod (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "WaterSofteningMethod"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { WaterSofteningMethod } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "WaterSofteningMethod",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { WaterSofteningMethod } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-watersofteningresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "WaterSofteningResult",
              "title": "WaterSofteningResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "WaterSofteningResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { WaterSofteningResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "WaterSofteningResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"WaterSofteningResult\""
                  },
                  {
                    "name": "method",
                    "type": "WaterSofteningMethod"
                  },
                  {
                    "name": "effectiveForSample",
                    "type": "boolean"
                  },
                  {
                    "name": "reagentMolesRequired",
                    "type": "number"
                  },
                  {
                    "name": "reagentMassGrams",
                    "type": "number"
                  },
                  {
                    "name": "precipitateFormedMoles",
                    "type": "number"
                  },
                  {
                    "name": "ionicEquation",
                    "type": "string"
                  },
                  {
                    "name": "noteVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { WaterSofteningResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-transitionmetalanalysis",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "TransitionMetalAnalysis",
              "title": "TransitionMetalAnalysis (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "TransitionMetalAnalysis"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { TransitionMetalAnalysis } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TransitionMetalAnalysis",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"TransitionMetalAnalysis\""
                  },
                  {
                    "name": "record",
                    "type": "TransitionMetalRecord"
                  },
                  {
                    "name": "unpairedElectronsNeutral",
                    "type": "number"
                  },
                  {
                    "name": "isTrueTransitionElement",
                    "type": "boolean"
                  },
                  {
                    "name": "characteristicNoteVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TransitionMetalAnalysis } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-permanganatetitrationinput",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "PermanganateTitrationInput",
              "title": "PermanganateTitrationInput (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "PermanganateTitrationInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PermanganateTitrationInput } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PermanganateTitrationInput",
                "fields": [
                  {
                    "name": "fe2VolumeMl",
                    "type": "number"
                  },
                  {
                    "name": "kmno4Molarity",
                    "type": "number"
                  },
                  {
                    "name": "kmno4VolumeMl",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PermanganateTitrationInput } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-permanganatetitrationresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "PermanganateTitrationResult",
              "title": "PermanganateTitrationResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "PermanganateTitrationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PermanganateTitrationResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PermanganateTitrationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"PermanganateTitrationResult\""
                  },
                  {
                    "name": "ionicEquation",
                    "type": "\"5Fe2+ + MnO4- + 8H+ → 5Fe3+ + Mn2+ + 4H2O\""
                  },
                  {
                    "name": "kmno4Moles",
                    "type": "number"
                  },
                  {
                    "name": "fe2Moles",
                    "type": "number"
                  },
                  {
                    "name": "fe2Molarity",
                    "type": "number"
                  },
                  {
                    "name": "feSO4MassGramsInSample",
                    "type": "number"
                  },
                  {
                    "name": "hPlusMinimumMoles",
                    "type": "number"
                  },
                  {
                    "name": "endpointIndicatorVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PermanganateTitrationResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-coordinationcomplexanalysis",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "CoordinationComplexAnalysis",
              "title": "CoordinationComplexAnalysis (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "CoordinationComplexAnalysis"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CoordinationComplexAnalysis } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CoordinationComplexAnalysis",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"CoordinationComplexAnalysis\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "centralAtom",
                    "type": "string"
                  },
                  {
                    "name": "centralOxidationState",
                    "type": "number"
                  },
                  {
                    "name": "coordinationNumber",
                    "type": "2 | 4 | 6"
                  },
                  {
                    "name": "geometry",
                    "type": "ComplexGeometry"
                  },
                  {
                    "name": "geometryVi",
                    "type": "string"
                  },
                  {
                    "name": "bondAnglesDeg",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "totalLigandCount",
                    "type": "number"
                  },
                  {
                    "name": "ligandSummary",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "netCharge",
                    "type": "number"
                  },
                  {
                    "name": "colorVi",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CoordinationComplexAnalysis } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-ligandsubstitutionpreset",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "LigandSubstitutionPreset",
              "title": "LigandSubstitutionPreset (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "LigandSubstitutionPreset"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LigandSubstitutionPreset } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LigandSubstitutionPreset",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LigandSubstitutionPreset } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastinorganicchemistry-ligandsubstitutionresult",
              "groupId": "fastinorganicchemistry-sdk-types",
              "name": "LigandSubstitutionResult",
              "title": "LigandSubstitutionResult (fastinorganicchemistry)",
              "kind": "type",
              "subpath": "fastinorganicchemistry",
              "exportSubpaths": [
                "fastinorganicchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "type",
                "targetObject": "LigandSubstitutionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastinorganicchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastinorganicchemistry) của fastinorganicchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastinorganicchemistry",
                  "purpose": "Subpath export fastinorganicchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LigandSubstitutionResult } from 'fastinorganicchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LigandSubstitutionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"LigandSubstitutionResult\""
                  },
                  {
                    "name": "preset",
                    "type": "LigandSubstitutionPreset"
                  },
                  {
                    "name": "reactantComplex",
                    "type": "CoordinationComplex"
                  },
                  {
                    "name": "productComplex",
                    "type": "CoordinationComplex"
                  },
                  {
                    "name": "incomingLigand",
                    "type": "string"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "colorShiftVi",
                    "type": "string"
                  },
                  {
                    "name": "beforeHex",
                    "type": "string"
                  },
                  {
                    "name": "afterHex",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LigandSubstitutionResult } from 'fastinorganicchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            }
          ]
        }
      ]
    },
    {
      "id": "fastinorganicchemistry-internal",
      "scope": "internal",
      "pillarKind": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastinorganicchemistry-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "fastinorganicchemistry-internal-scene-ir-ts",
              "groupId": "fastinorganicchemistry-internal-modules",
              "name": "internal/scene-ir.ts",
              "title": "Module nội bộ scene-ir.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/scene-ir.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastinorganicchemistry.",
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
              "id": "fastinorganicchemistry-internal-utils-freeze-ts",
              "groupId": "fastinorganicchemistry-internal-modules",
              "name": "internal/utils/freeze.ts",
              "title": "Module nội bộ utils/freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastinorganicchemistry.",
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
              "id": "fastinorganicchemistry-internal-validation-index-ts",
              "groupId": "fastinorganicchemistry-internal-modules",
              "name": "internal/validation/index.ts",
              "title": "Module nội bộ validation/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastinorganicchemistry.",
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
