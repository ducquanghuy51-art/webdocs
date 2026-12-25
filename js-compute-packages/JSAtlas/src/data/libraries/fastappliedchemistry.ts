import type { JsLibrary } from '../../types/atlas';

export const fastappliedchemistryLibrary: JsLibrary = {
  "id": "fastappliedchemistry",
  "name": "FastAppliedChemistry",
  "packageName": "fastappliedchemistry",
  "version": "2.0.0",
  "description": "Hóa học ứng dụng: An toàn cháy nổ, Phân bón NPK, Chế biến dầu mỏ, Cơ chế phản ứng hữu cơ, Phức chất VB/CFT & Hóa tin học phòng thí nghiệm kèm SceneIR.",
  "stats": {
    "computeCount": 28,
    "sceneBuilderCount": 9,
    "typeCount": 107,
    "internalCount": 4,
    "visualExampleCount": 19,
    "handwrittenMweCount": 80,
    "exampleCount": 0
  },
  "capabilities": {
    "supported": [
      {
        "id": "ac-safety-agri",
        "title": "Tam giác cháy nổ, Phân bón NPK & Chế biến dầu mỏ",
        "summary": "Phân loại đám cháy, áp suất nổ, phối trộn phân bón NPK, chưng cất phân đoạn & chỉ số Octane.",
        "apiIds": [
          "fastappliedchemistry-analyzefiretriangle",
          "fastappliedchemistry-formulatennpkblend",
          "fastappliedchemistry-simulatefractionaldistillation"
        ],
        "outputs": [
          "number",
          "table",
          "svg",
          "scene-ir"
        ]
      },
      {
        "id": "ac-complex-chem",
        "title": "Cơ chế phản ứng, Phức chất VB/CFT, Chuẩn độ & Cân bằng BigRat",
        "summary": "Tách trường tinh thể CFT, cân bằng EDTA, cân bằng phương trình hóa học bằng BigRat & đường cong chuẩn độ.",
        "apiIds": [
          "fastappliedchemistry-analyzecomplexcft",
          "fastappliedchemistry-balancechemicalequation",
          "fastappliedchemistry-computetitrationcurve"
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
      "Mô phỏng tháp chưng cất và phản ứng công nghiệp dùng mô hình bậc cân bằng lý thuyết."
    ],
    "gaps": [
      "Chưa tích hợp mô phỏng dòng chảy công nghiệp thời gian thực (Aspen-style PFD động)."
    ],
    "roadmap": [
      "Mở rộng thêm các ví dụ SMILES nâng cao và đồ họa tháp chưng cất đa đĩa."
    ]
  },
  "examples": [],
  "majorGroups": [
    {
      "id": "fastappliedchemistry-compute",
      "scope": "public",
      "pillarKind": "compute",
      "name": "1. Tính toán & Mô hình (Compute)",
      "description": "Các nhóm hàm khởi tạo, tính toán, giải bài toán và kiểm tra chia theo đối tượng miền.",
      "groups": [
        {
          "id": "fastappliedchemistry-achem-fire",
          "name": "An toàn Cháy nổ",
          "description": "Tam giác cháy, phân loại đám cháy, chất chữa cháy và tính toán cháy nổ.",
          "items": [
            {
              "id": "fastappliedchemistry-createcombustiblefuel",
              "groupId": "fastappliedchemistry-achem-fire",
              "name": "createCombustibleFuel",
              "title": "Khởi tạo thực thể chất cháy (CombustibleFuel)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "create",
                "targetObject": "CombustibleFuel"
              },
              "summary": "Tạo thực thể chất cháy bất biến với thông số LEL, UEL, điểm chớp cháy, nhiệt tự bốc cháy và ΔH cháy.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createCombustibleFuel(id: Identifier, options: CreateCombustibleFuelOptions): CombustibleFuel",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateCombustibleFuelOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "CombustibleFuel"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "CombustibleFuel",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "state",
                    "type": "FuelState"
                  },
                  {
                    "name": "fireClass",
                    "type": "FireClass"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "lelPct",
                    "type": "number"
                  },
                  {
                    "name": "uelPct",
                    "type": "number"
                  },
                  {
                    "name": "flashPointC",
                    "type": "number"
                  },
                  {
                    "name": "autoIgnitionC",
                    "type": "number"
                  },
                  {
                    "name": "enthalpyCombustionKJ",
                    "type": "number"
                  },
                  {
                    "name": "carbonAtoms",
                    "type": "number"
                  },
                  {
                    "name": "hydrogenAtoms",
                    "type": "number"
                  },
                  {
                    "name": "oxygenAtoms",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"combustible-fuel\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "name",
                    "formula",
                    "state",
                    "fireClass",
                    "molarMass",
                    "lelPct",
                    "uelPct",
                    "flashPointC",
                    "autoIgnitionC",
                    "enthalpyCombustionKJ",
                    "carbonAtoms",
                    "hydrogenAtoms",
                    "oxygenAtoms",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCombustibleFuel } from 'fastappliedchemistry';\nconst acetone = createCombustibleFuel('acetone_01', {\n  name: 'Acetone (Propanone)',\n  formula: 'C3H6O',\n  state: 'liquid',\n  fireClass: 'B',\n  molarMass: 58.08,\n  lelPct: 2.5,\n  uelPct: 12.8,\n  flashPointC: -20,\n  autoIgnitionC: 465,\n  enthalpyCombustionKJ: -1790,\n  carbonAtoms: 3,\n  hydrogenAtoms: 6,\n  oxygenAtoms: 1,\n});\nreturn acetone;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CombustibleFuel."
            },
            {
              "id": "fastappliedchemistry-analyzefiretriangle",
              "groupId": "fastappliedchemistry-achem-fire",
              "name": "analyzeFireTriangle",
              "title": "Phân tích Tam giác Cháy nổ & Dải LEL–UEL",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "analyze",
                "targetObject": "FireTriangle"
              },
              "summary": "Kiểm tra đủ 3 đỉnh tam giác cháy (chất cháy, O₂ ≥ 14%, nguồn nhiệt) và vị trí nồng độ so với dải nổ LEL–UEL.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeFireTriangle(input: FireTriangleInput): Readonly<{ readonly kind: \"fire-triangle-analysis\"; } & { readonly fuelId: string; readonly fuelName: string; readonly hasFuel: boolean; readonly hasOxidizer: boolean; readonly hasHeat: boolean; readonly ignitionPossible: boolean; readonly explosionRisk: boolean; readonly zone: ExplosionZone; readonly lelPct: number; readonly uelPct: number; readonly fuelConcentrationPct: number; readonly flashPointC: number; readonly autoIgnitionC: number; readonly oxygenPct: number; readonly safetyMarginToLelPct: number; readonly explanation: string; readonly preventionMeasures: readonly string[]; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "FireTriangleInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"fire-triangle-analysis\"; } & { readonly fuelId: string; readonly fuelName: string; readonly hasFuel: boolean; readonly hasOxidizer: boolean; readonly hasHeat: boolean; readonly ignitionPossible: boolean; readonly explosionRisk: boolean; readonly zone: ExplosionZone; readonly lelPct: number; readonly uelPct: number; readonly fuelConcentrationPct: number; readonly flashPointC: number; readonly autoIgnitionC: number; readonly oxygenPct: number; readonly safetyMarginToLelPct: number; readonly explanation: string; readonly preventionMeasures: readonly string[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"fire-triangle-analysis\"; } & { readonly fuelId: string; readonly fuelName: string; readonly hasFuel: boolean; readonly hasOxidizer: boolean; readonly hasHeat: boolean; readonly ignitionPossible: boolean; readonly explosionRisk: boolean; readonly zone: ExplosionZone; readonly lelPct: number; readonly uelPct: number; readonly fuelConcentrationPct: number; readonly flashPointC: number; readonly autoIgnitionC: number; readonly oxygenPct: number; readonly safetyMarginToLelPct: number; readonly explanation: string; readonly preventionMeasures: readonly string[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fire-triangle-analysis\""
                  },
                  {
                    "name": "fuelId",
                    "type": "string"
                  },
                  {
                    "name": "fuelName",
                    "type": "string"
                  },
                  {
                    "name": "hasFuel",
                    "type": "boolean"
                  },
                  {
                    "name": "hasOxidizer",
                    "type": "boolean"
                  },
                  {
                    "name": "hasHeat",
                    "type": "boolean"
                  },
                  {
                    "name": "ignitionPossible",
                    "type": "boolean"
                  },
                  {
                    "name": "explosionRisk",
                    "type": "boolean"
                  },
                  {
                    "name": "zone",
                    "type": "ExplosionZone"
                  },
                  {
                    "name": "lelPct",
                    "type": "number"
                  },
                  {
                    "name": "uelPct",
                    "type": "number"
                  },
                  {
                    "name": "fuelConcentrationPct",
                    "type": "number"
                  },
                  {
                    "name": "flashPointC",
                    "type": "number"
                  },
                  {
                    "name": "autoIgnitionC",
                    "type": "number"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "fuelId",
                    "fuelName",
                    "hasFuel",
                    "hasOxidizer",
                    "hasHeat",
                    "ignitionPossible",
                    "explosionRisk",
                    "zone",
                    "lelPct",
                    "uelPct",
                    "fuelConcentrationPct",
                    "flashPointC",
                    "autoIgnitionC",
                    "oxygenPct",
                    "safetyMarginToLelPct",
                    "explanation",
                    "preventionMeasures"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildFireTriangleScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst res = analyzeFireTriangle({\n  fuel: FUEL_PRESETS.methane,\n  fuelConcentrationPct: 9.2,\n  oxygenPct: 21,\n  ambientTempC: 28,\n  hasSpark: true,\n});\nconst scene = buildFireTriangleScene(res, { theme: 'sgk-vietnam' });\nreturn { ...res, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-classifyfireandextinguisher",
              "groupId": "fastappliedchemistry-achem-fire",
              "name": "classifyFireAndExtinguisher",
              "title": "Phân loại đám cháy (A–F) & cảnh báo chất chữa cháy nguy hiểm",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "classifyFireAndExtinguisher"
              },
              "summary": "Xếp loại đám cháy chuẩn, đề xuất bình chữa cháy phù hợp và cảnh báo phản ứng nguy hiểm (nước với Na/Mg hoặc xăng dầu).",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "classifyFireAndExtinguisher(input: FireClassificationInput): Readonly<{ readonly kind: \"fire-classification\"; } & { readonly fireClass: FireClass; readonly classDescription: string; readonly recommendedAgents: readonly ExtinguishingAgent[]; readonly forbiddenAgents: readonly ExtinguishingAgent[]; readonly proposedAgentSafe: boolean | null; readonly warnings: readonly HazardWarning[]; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "FireClassificationInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"fire-classification\"; } & { readonly fireClass: FireClass; readonly classDescription: string; readonly recommendedAgents: readonly ExtinguishingAgent[]; readonly forbiddenAgents: readonly ExtinguishingAgent[]; readonly proposedAgentSafe: boolean | null; readonly warnings: readonly HazardWarning[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"fire-classification\"; } & { readonly fireClass: FireClass; readonly classDescription: string; readonly recommendedAgents: readonly ExtinguishingAgent[]; readonly forbiddenAgents: readonly ExtinguishingAgent[]; readonly proposedAgentSafe: boolean | null; readonly warnings: readonly HazardWarning[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fire-classification\""
                  },
                  {
                    "name": "fireClass",
                    "type": "FireClass"
                  },
                  {
                    "name": "classDescription",
                    "type": "string"
                  },
                  {
                    "name": "recommendedAgents",
                    "type": "readonly ExtinguishingAgent[]"
                  },
                  {
                    "name": "forbiddenAgents",
                    "type": "readonly ExtinguishingAgent[]"
                  },
                  {
                    "name": "proposedAgentSafe",
                    "type": "boolean | null"
                  },
                  {
                    "name": "warnings",
                    "type": "readonly HazardWarning[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "fireClass",
                    "classDescription",
                    "recommendedAgents",
                    "forbiddenAgents",
                    "proposedAgentSafe",
                    "warnings"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { classifyFireAndExtinguisher } from 'fastappliedchemistry';\nreturn classifyFireAndExtinguisher({\n  material: 'Kim loại Magnesium (Mg) và Natri (Na) trong phòng thí nghiệm',\n  proposedAgent: 'water',\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"fire-classification\"; } & { readonly fireClass: FireClass; readonly classDescription: string; readonly recommendedAgents: readonly ExtinguishingAgent[]; readonly forbiddenAgents: readonly ExtinguishingAgent[]; readonly proposedAgentSafe: boolean | null; readonly warnings: readonly HazardWarning[]; }>."
            },
            {
              "id": "fastappliedchemistry-computecombustionandexplosion",
              "groupId": "fastappliedchemistry-achem-fire",
              "name": "computeCombustionAndExplosion",
              "title": "Tính nhiệt cháy, thể tích không khí & áp suất nổ",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "CombustionAndExplosion"
              },
              "summary": "Tính nhiệt tỏa ra (kJ), lượng O₂/không khí cần thiết, áp suất khí cực đại khi nổ kín và chỉ số nổ bụi.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeCombustionAndExplosion(fuel: CombustibleFuel, options: CombustionExplosionOptions): Readonly<{ readonly kind: \"combustion-explosion\"; } & { readonly fuelName: string; readonly formula: string; readonly balancedEquation: string; readonly molesBurned: MathValue; readonly heatReleasedKJ: MathValue; readonly o2RequiredMol: MathValue; readonly airVolumeSTP_L: MathValue; readonly productGasMol: MathValue; readonly estimatedPeakTempK: MathValue; readonly estimatedPeakPressureAtm: MathValue; readonly overpressureBar: MathValue; readonly dustExplosionIndex: string; readonly rateFactors: readonly string[]; }>",
                "parameters": [
                  {
                    "name": "fuel",
                    "type": "CombustibleFuel",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CombustionExplosionOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"combustion-explosion\"; } & { readonly fuelName: string; readonly formula: string; readonly balancedEquation: string; readonly molesBurned: MathValue; readonly heatReleasedKJ: MathValue; readonly o2RequiredMol: MathValue; readonly airVolumeSTP_L: MathValue; readonly productGasMol: MathValue; readonly estimatedPeakTempK: MathValue; readonly estimatedPeakPressureAtm: MathValue; readonly overpressureBar: MathValue; readonly dustExplosionIndex: string; readonly rateFactors: readonly string[]; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"combustion-explosion\"; } & { readonly fuelName: string; readonly formula: string; readonly balancedEquation: string; readonly molesBurned: MathValue; readonly heatReleasedKJ: MathValue; readonly o2RequiredMol: MathValue; readonly airVolumeSTP_L: MathValue; readonly productGasMol: MathValue; readonly estimatedPeakTempK: MathValue; readonly estimatedPeakPressureAtm: MathValue; readonly overpressureBar: MathValue; readonly dustExplosionIndex: string; readonly rateFactors: readonly string[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"combustion-explosion\""
                  },
                  {
                    "name": "fuelName",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "balancedEquation",
                    "type": "string"
                  },
                  {
                    "name": "molesBurned",
                    "type": "MathValue"
                  },
                  {
                    "name": "heatReleasedKJ",
                    "type": "MathValue"
                  },
                  {
                    "name": "o2RequiredMol",
                    "type": "MathValue"
                  },
                  {
                    "name": "airVolumeSTP_L",
                    "type": "MathValue"
                  },
                  {
                    "name": "productGasMol",
                    "type": "MathValue"
                  },
                  {
                    "name": "estimatedPeakTempK",
                    "type": "MathValue"
                  },
                  {
                    "name": "estimatedPeakPressureAtm",
                    "type": "MathValue"
                  },
                  {
                    "name": "overpressureBar",
                    "type": "MathValue"
                  },
                  {
                    "name": "dustExplosionIndex",
                    "type": "string"
                  },
                  {
                    "name": "rateFactors",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "fuelName",
                    "formula",
                    "balancedEquation",
                    "molesBurned",
                    "heatReleasedKJ",
                    "o2RequiredMol",
                    "airVolumeSTP_L",
                    "productGasMol",
                    "estimatedPeakTempK",
                    "estimatedPeakPressureAtm",
                    "overpressureBar",
                    "dustExplosionIndex",
                    "rateFactors"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FUEL_PRESETS, computeCombustionAndExplosion } from 'fastappliedchemistry';\nreturn computeCombustionAndExplosion(FUEL_PRESETS['lpg-propane'], {\n  massGrams: 88.2,\n  chamberVolumeLiters: 500,\n  initialTempC: 25,\n  initialPressureAtm: 1.0,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"combustion-explosion\"; } & { readonly fuelName: string; readonly formula: string; readonly balancedEquation: string; readonly molesBurned: MathValue; readonly heatReleasedKJ: MathValue; readonly o2RequiredMol: MathValue; readonly airVolumeSTP_L: MathValue; readonly productGasMol: MathValue; readonly estimatedPeakTempK: MathValue; readonly estimatedPeakPressureAtm: MathValue; readonly overpressureBar: MathValue; readonly dustExplosionIndex: string; readonly rateFactors: readonly string[]; }>."
            }
          ]
        },
        {
          "id": "fastappliedchemistry-achem-petroleum",
          "name": "Chế biến Dầu mỏ & Nhiên liệu",
          "description": "Chưng cất phân đoạn, quá trình lọc hóa dầu, chỉ số octan và nhiên liệu sinh học.",
          "items": [
            {
              "id": "fastappliedchemistry-createcrudeoilfeed",
              "groupId": "fastappliedchemistry-achem-petroleum",
              "name": "createCrudeOilFeed",
              "title": "Khởi tạo nguồn dầu thô (CrudeOilFeed)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "create",
                "targetObject": "CrudeOilFeed"
              },
              "summary": "Tạo mẫu dầu thô theo chỉ số tỷ trọng API, hàm lượng lưu huỳnh (%S) và khối lượng nạp tháp.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createCrudeOilFeed(id: Identifier, options: CreateCrudeOilFeedOptions): CrudeOilFeed",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateCrudeOilFeedOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "CrudeOilFeed"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "CrudeOilFeed",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "apiGravity",
                    "type": "number"
                  },
                  {
                    "name": "sulfurPct",
                    "type": "number"
                  },
                  {
                    "name": "massTonnes",
                    "type": "number"
                  },
                  {
                    "name": "yieldsPct",
                    "type": "Readonly<Record<string, number>> | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"crude-oil-feed\""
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
                    "apiGravity",
                    "sulfurPct",
                    "massTonnes",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCrudeOilFeed } from 'fastappliedchemistry';\nconst bachHo = createCrudeOilFeed('crude_bach_ho', {\n  name: 'Dầu thô mỏ Bạch Hổ (Việt Nam)',\n  apiGravity: 38.6,\n  sulfurPct: 0.04,\n  massTonnes: 1000,\n});\nreturn bachHo;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CrudeOilFeed."
            },
            {
              "id": "fastappliedchemistry-simulatefractionaldistillation",
              "groupId": "fastappliedchemistry-achem-petroleum",
              "name": "simulateFractionalDistillation",
              "title": "Mô phỏng chưng cất phân đoạn dầu mỏ (7 tầng sôi)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "simulate",
                "targetObject": "FractionalDistillation"
              },
              "summary": "Tính hiệu suất và khối lượng 7 phân đoạn từ khí đồng hành (<40°C) đến nhựa đường (>500°C) theo độ API.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "simulateFractionalDistillation(feed: CrudeOilFeed, options?: { readonly furnaceTempC?: number | undefined; }): Readonly<{ readonly kind: \"fractional-distillation\"; } & { readonly feedName: string; readonly apiGravity: number; readonly crudeGrade: \"light\" | \"medium\" | \"heavy\"; readonly sulfurClass: \"sweet\" | \"sour\"; readonly totalMassTonnes: number; readonly furnaceTempC: number; readonly fractions: readonly DistillationFraction[]; }>",
                "parameters": [
                  {
                    "name": "feed",
                    "type": "CrudeOilFeed",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly furnaceTempC?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"fractional-distillation\"; } & { readonly feedName: string; readonly apiGravity: number; readonly crudeGrade: \"light\" | \"medium\" | \"heavy\"; readonly sulfurClass: \"sweet\" | \"sour\"; readonly totalMassTonnes: number; readonly furnaceTempC: number; readonly fractions: readonly DistillationFraction[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"fractional-distillation\"; } & { readonly feedName: string; readonly apiGravity: number; readonly crudeGrade: \"light\" | \"medium\" | \"heavy\"; readonly sulfurClass: \"sweet\" | \"sour\"; readonly totalMassTonnes: number; readonly furnaceTempC: number; readonly fractions: readonly DistillationFraction[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fractional-distillation\""
                  },
                  {
                    "name": "feedName",
                    "type": "string"
                  },
                  {
                    "name": "apiGravity",
                    "type": "number"
                  },
                  {
                    "name": "crudeGrade",
                    "type": "\"light\" | \"medium\" | \"heavy\""
                  },
                  {
                    "name": "sulfurClass",
                    "type": "\"sweet\" | \"sour\""
                  },
                  {
                    "name": "totalMassTonnes",
                    "type": "number"
                  },
                  {
                    "name": "furnaceTempC",
                    "type": "number"
                  },
                  {
                    "name": "fractions",
                    "type": "readonly DistillationFraction[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "feedName",
                    "apiGravity",
                    "crudeGrade",
                    "sulfurClass",
                    "totalMassTonnes",
                    "furnaceTempC",
                    "fractions"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';\nimport { buildDistillationColumnScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst feed = createCrudeOilFeed('bach_ho', { name: 'Dầu thô Bạch Hổ', apiGravity: 38.6, sulfurPct: 0.04, massTonnes: 1000 });\nconst result = simulateFractionalDistillation(feed);\nconst scene = buildDistillationColumnScene(result, { theme: 'sgk-vietnam' });\nreturn { ...result, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-computerefiningprocess",
              "groupId": "fastappliedchemistry-achem-petroleum",
              "name": "computeRefiningProcess",
              "title": "Mô phỏng Cracking, Reforming xúc tác & Khử lưu huỳnh HDS",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "RefiningProcess"
              },
              "summary": "Tính hiệu suất xăng, mức tăng chỉ số octane (RON), lượng H₂ sinh/tiêu thụ và tỉ lệ khử lưu huỳnh.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeRefiningProcess(processType: RefiningProcessType, input: RefiningProcessInput): Readonly<{ readonly kind: \"refining-process\"; } & { readonly processType: RefiningProcessType; readonly processLabel: string; readonly conditions: string; readonly representativeReaction: string; readonly feedMassTonnes: number; readonly gasolineYieldPct: MathValue; readonly octaneGain: MathValue; readonly resultingOctane: MathValue; readonly sulfurRemovedPct: MathValue; readonly h2ConsumedOrProducedKg: MathValue; readonly productDistribution: readonly { readonly product: string; readonly pct: number; readonly massTonnes: number; }[]; }>",
                "parameters": [
                  {
                    "name": "processType",
                    "type": "RefiningProcessType",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "RefiningProcessInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"refining-process\"; } & { readonly processType: RefiningProcessType; readonly processLabel: string; readonly conditions: string; readonly representativeReaction: string; readonly feedMassTonnes: number; readonly gasolineYieldPct: MathValue; readonly octaneGain: MathValue; readonly resultingOctane: MathValue; readonly sulfurRemovedPct: MathValue; readonly h2ConsumedOrProducedKg: MathValue; readonly productDistribution: readonly { readonly product: string; readonly pct: number; readonly massTonnes: number; }[]; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"refining-process\"; } & { readonly processType: RefiningProcessType; readonly processLabel: string; readonly conditions: string; readonly representativeReaction: string; readonly feedMassTonnes: number; readonly gasolineYieldPct: MathValue; readonly octaneGain: MathValue; readonly resultingOctane: MathValue; readonly sulfurRemovedPct: MathValue; readonly h2ConsumedOrProducedKg: MathValue; readonly productDistribution: readonly { readonly product: string; readonly pct: number; readonly massTonnes: number; }[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"refining-process\""
                  },
                  {
                    "name": "processType",
                    "type": "RefiningProcessType"
                  },
                  {
                    "name": "processLabel",
                    "type": "string"
                  },
                  {
                    "name": "conditions",
                    "type": "string"
                  },
                  {
                    "name": "representativeReaction",
                    "type": "string"
                  },
                  {
                    "name": "feedMassTonnes",
                    "type": "number"
                  },
                  {
                    "name": "gasolineYieldPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "octaneGain",
                    "type": "MathValue"
                  },
                  {
                    "name": "resultingOctane",
                    "type": "MathValue"
                  },
                  {
                    "name": "sulfurRemovedPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "h2ConsumedOrProducedKg",
                    "type": "MathValue"
                  },
                  {
                    "name": "productDistribution",
                    "type": "readonly { readonly product: string; readonly pct: number; readonly massTonnes: number; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "processType",
                    "processLabel",
                    "conditions",
                    "representativeReaction",
                    "feedMassTonnes",
                    "gasolineYieldPct",
                    "octaneGain",
                    "resultingOctane",
                    "sulfurRemovedPct",
                    "h2ConsumedOrProducedKg",
                    "productDistribution"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeRefiningProcess } from 'fastappliedchemistry';\nreturn computeRefiningProcess('catalytic-reforming', {\n  feedMassTonnes: 400,\n  initialOctane: 64,\n  temperatureC: 495,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"refining-process\"; } & { readonly processType: RefiningProcessType; readonly processLabel: string; readonly conditions: string; readonly representativeReaction: string; readonly feedMassTonnes: number; readonly gasolineYieldPct: MathValue; readonly octaneGain: MathValue; readonly resultingOctane: MathValue; readonly sulfurRemovedPct: MathValue; readonly h2ConsumedOrProducedKg: MathValue; readonly productDistribution: readonly { readonly product: string; readonly pct: number; readonly massTonnes: number; }[]; }>."
            },
            {
              "id": "fastappliedchemistry-computeoctaneandbiofuel",
              "groupId": "fastappliedchemistry-achem-petroleum",
              "name": "computeOctaneAndBiofuel",
              "title": "Tính chỉ số Octane (RON), xăng sinh học E5/E10 & phát thải CO₂",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "OctaneAndBiofuel"
              },
              "summary": "Tính chỉ số octane hỗn hợp (isooctane = 100, heptane = 0, ethanol = 108) và lượng CO₂ sinh ra khi đốt cháy.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeOctaneAndBiofuel(components: readonly FuelBlendComponent[], options?: OctaneBiofuelOptions): Readonly<{ readonly kind: \"octane-biofuel\"; } & { readonly blendLabel: string; readonly isBiofuel: boolean; readonly ethanolPct: number; readonly researchOctaneNumber: MathValue; readonly antiKnockGrade: string; readonly co2PerLiterKg: MathValue; readonly totalCo2Kg: MathValue; readonly co2ReductionVsPureGasolinePct: MathValue; readonly components: readonly { readonly name: string; readonly volumePct: number; readonly octane: number; readonly co2KgPerL: number; }[]; }>",
                "parameters": [
                  {
                    "name": "components",
                    "type": "readonly FuelBlendComponent[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "OctaneBiofuelOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"octane-biofuel\"; } & { readonly blendLabel: string; readonly isBiofuel: boolean; readonly ethanolPct: number; readonly researchOctaneNumber: MathValue; readonly antiKnockGrade: string; readonly co2PerLiterKg: MathValue; readonly totalCo2Kg: MathValue; readonly co2ReductionVsPureGasolinePct: MathValue; readonly components: readonly { readonly name: string; readonly volumePct: number; readonly octane: number; readonly co2KgPerL: number; }[]; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"octane-biofuel\"; } & { readonly blendLabel: string; readonly isBiofuel: boolean; readonly ethanolPct: number; readonly researchOctaneNumber: MathValue; readonly antiKnockGrade: string; readonly co2PerLiterKg: MathValue; readonly totalCo2Kg: MathValue; readonly co2ReductionVsPureGasolinePct: MathValue; readonly components: readonly { readonly name: string; readonly volumePct: number; readonly octane: number; readonly co2KgPerL: number; }[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"octane-biofuel\""
                  },
                  {
                    "name": "blendLabel",
                    "type": "string"
                  },
                  {
                    "name": "isBiofuel",
                    "type": "boolean"
                  },
                  {
                    "name": "ethanolPct",
                    "type": "number"
                  },
                  {
                    "name": "researchOctaneNumber",
                    "type": "MathValue"
                  },
                  {
                    "name": "antiKnockGrade",
                    "type": "string"
                  },
                  {
                    "name": "co2PerLiterKg",
                    "type": "MathValue"
                  },
                  {
                    "name": "totalCo2Kg",
                    "type": "MathValue"
                  },
                  {
                    "name": "co2ReductionVsPureGasolinePct",
                    "type": "MathValue"
                  },
                  {
                    "name": "components",
                    "type": "readonly { readonly name: string; readonly volumePct: number; readonly octane: number; readonly co2KgPerL: number; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "blendLabel",
                    "isBiofuel",
                    "ethanolPct",
                    "researchOctaneNumber",
                    "antiKnockGrade",
                    "co2PerLiterKg",
                    "totalCo2Kg",
                    "co2ReductionVsPureGasolinePct",
                    "components"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeOctaneAndBiofuel } from 'fastappliedchemistry';\nreturn computeOctaneAndBiofuel(\n  [\n    { name: 'RON92', volumePct: 90 },\n    { name: 'Ethanol', volumePct: 10 },\n  ],\n  { distanceKm: 250, fuelConsumptionLPer100Km: 6.8 }\n);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"octane-biofuel\"; } & { readonly blendLabel: string; readonly isBiofuel: boolean; readonly ethanolPct: number; readonly researchOctaneNumber: MathValue; readonly antiKnockGrade: string; readonly co2PerLiterKg: MathValue; readonly totalCo2Kg: MathValue; readonly co2ReductionVsPureGasolinePct: MathValue; readonly components: readonly { readonly name: string; readonly volumePct: number; readonly octane: number; readonly co2KgPerL: number; }[]; }>."
            }
          ]
        },
        {
          "id": "fastappliedchemistry-achem-fertilizers",
          "name": "Phân bón & Nông hóa",
          "description": "Độ dinh dưỡng N-P-K, phối trộn phân bón và kế hoạch bón phân cây trồng.",
          "items": [
            {
              "id": "fastappliedchemistry-createfertilizer",
              "groupId": "fastappliedchemistry-achem-fertilizers",
              "name": "createFertilizer",
              "title": "Khởi tạo thực thể phân bón (Fertilizer)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "create",
                "targetObject": "Fertilizer"
              },
              "summary": "Tạo thực thể phân bón với thành phần %N, %P₂O₅, %K₂O, bản chất pH và cờ ion tương kỵ.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createFertilizer(id: Identifier, options: CreateFertilizerOptions): Fertilizer",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateFertilizerOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Fertilizer"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "Fertilizer",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "chemicalFormula",
                    "type": "string"
                  },
                  {
                    "name": "category",
                    "type": "FertilizerCategory"
                  },
                  {
                    "name": "purityPct",
                    "type": "number"
                  },
                  {
                    "name": "nPct",
                    "type": "number"
                  },
                  {
                    "name": "p2o5Pct",
                    "type": "number"
                  },
                  {
                    "name": "k2oPct",
                    "type": "number"
                  },
                  {
                    "name": "phNature",
                    "type": "FertilizerPhNature"
                  },
                  {
                    "name": "containsAmmonium",
                    "type": "boolean"
                  },
                  {
                    "name": "containsNitrate",
                    "type": "boolean"
                  },
                  {
                    "name": "containsWaterSolublePhosphate",
                    "type": "boolean"
                  },
                  {
                    "name": "containsLimeOrAlkali",
                    "type": "boolean"
                  },
                  {
                    "name": "pricePerKg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"fertilizer\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "name",
                    "chemicalFormula",
                    "category",
                    "purityPct",
                    "nPct",
                    "p2o5Pct",
                    "k2oPct",
                    "phNature",
                    "containsAmmonium",
                    "containsNitrate",
                    "containsWaterSolublePhosphate",
                    "containsLimeOrAlkali",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createFertilizer } from 'fastappliedchemistry';\nconst dap = createFertilizer('fert_dap', {\n  name: 'Diammonium Phosphate (DAP)',\n  chemicalFormula: '(NH4)2HPO4',\n  category: 'npk-complex',\n  purityPct: 98,\n  nPct: 18,\n  p2o5Pct: 46,\n  k2oPct: 0,\n  phNature: 'alkaline',\n  containsAmmonium: true,\n  containsWaterSolublePhosphate: true,\n});\nreturn dap;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Fertilizer."
            },
            {
              "id": "fastappliedchemistry-computefertilizernutrition",
              "groupId": "fastappliedchemistry-achem-fertilizers",
              "name": "computeFertilizerNutrition",
              "title": "Đánh giá độ dinh dưỡng phân bón (%N, %P₂O₅, %K₂O)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "FertilizerNutrition"
              },
              "summary": "Tính hàm lượng dinh dưỡng thực tế hiệu chỉnh theo độ tinh khiết và xuất nhãn độ dinh dưỡng NPK.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeFertilizerNutrition(fertilizer: Fertilizer, overridePurityPct?: number): Readonly<{ readonly kind: \"fertilizer-nutrition\"; } & { readonly fertilizerId: string; readonly name: string; readonly formula: string; readonly purityPct: number; readonly nPct: MathValue; readonly p2o5Pct: MathValue; readonly k2oPct: MathValue; readonly totalNutritionPct: MathValue; readonly gradeLabel: string; readonly classification: string; }>",
                "parameters": [
                  {
                    "name": "fertilizer",
                    "type": "Fertilizer",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "overridePurityPct",
                    "type": "number",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"fertilizer-nutrition\"; } & { readonly fertilizerId: string; readonly name: string; readonly formula: string; readonly purityPct: number; readonly nPct: MathValue; readonly p2o5Pct: MathValue; readonly k2oPct: MathValue; readonly totalNutritionPct: MathValue; readonly gradeLabel: string; readonly classification: string; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"fertilizer-nutrition\"; } & { readonly fertilizerId: string; readonly name: string; readonly formula: string; readonly purityPct: number; readonly nPct: MathValue; readonly p2o5Pct: MathValue; readonly k2oPct: MathValue; readonly totalNutritionPct: MathValue; readonly gradeLabel: string; readonly classification: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fertilizer-nutrition\""
                  },
                  {
                    "name": "fertilizerId",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "purityPct",
                    "type": "number"
                  },
                  {
                    "name": "nPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "p2o5Pct",
                    "type": "MathValue"
                  },
                  {
                    "name": "k2oPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "totalNutritionPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "gradeLabel",
                    "type": "string"
                  },
                  {
                    "name": "classification",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "fertilizerId",
                    "name",
                    "formula",
                    "purityPct",
                    "nPct",
                    "p2o5Pct",
                    "k2oPct",
                    "totalNutritionPct",
                    "gradeLabel",
                    "classification"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FERTILIZER_PRESETS, computeFertilizerNutrition } from 'fastappliedchemistry';\nreturn computeFertilizerNutrition(FERTILIZER_PRESETS['superphosphate-double'], 72);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"fertilizer-nutrition\"; } & { readonly fertilizerId: string; readonly name: string; readonly formula: string; readonly purityPct: number; readonly nPct: MathValue; readonly p2o5Pct: MathValue; readonly k2oPct: MathValue; readonly totalNutritionPct: MathValue; readonly gradeLabel: string; readonly classification: string; }>."
            },
            {
              "id": "fastappliedchemistry-formulatenpkblend",
              "groupId": "fastappliedchemistry-achem-fertilizers",
              "name": "formulateNpkBlend",
              "title": "Giải bài toán phối trộn phân bón đạt tỉ lệ NPK mục tiêu",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "formulateNpkBlend"
              },
              "summary": "Giải hệ tuyến tính 3×3 xác định khối lượng từng loại phân đơn/phức hợp và chất độn kèm kiểm tra tương kỵ.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "formulateNpkBlend(input: NpkBlendInput): Readonly<{ readonly kind: \"npk-blend\"; } & { readonly feasible: boolean; readonly components: readonly { readonly fertilizerId: string; readonly name: string; readonly massKg: number; readonly massFractionPct: number; }[]; readonly fillerMassKg: number; readonly totalMassKg: number; readonly achievedN_Pct: MathValue; readonly achievedP2O5_Pct: MathValue; readonly achievedK2O_Pct: MathValue; readonly npkRatio: string; readonly warnings: readonly string[]; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "NpkBlendInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"npk-blend\"; } & { readonly feasible: boolean; readonly components: readonly { readonly fertilizerId: string; readonly name: string; readonly massKg: number; readonly massFractionPct: number; }[]; readonly fillerMassKg: number; readonly totalMassKg: number; readonly achievedN_Pct: MathValue; readonly achievedP2O5_Pct: MathValue; readonly achievedK2O_Pct: MathValue; readonly npkRatio: string; readonly warnings: readonly string[]; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"npk-blend\"; } & { readonly feasible: boolean; readonly components: readonly { readonly fertilizerId: string; readonly name: string; readonly massKg: number; readonly massFractionPct: number; }[]; readonly fillerMassKg: number; readonly totalMassKg: number; readonly achievedN_Pct: MathValue; readonly achievedP2O5_Pct: MathValue; readonly achievedK2O_Pct: MathValue; readonly npkRatio: string; readonly warnings: readonly string[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"npk-blend\""
                  },
                  {
                    "name": "feasible",
                    "type": "boolean"
                  },
                  {
                    "name": "components",
                    "type": "readonly { readonly fertilizerId: string; readonly name: string; readonly massKg: number; readonly massFractionPct: number; }[]"
                  },
                  {
                    "name": "fillerMassKg",
                    "type": "number"
                  },
                  {
                    "name": "totalMassKg",
                    "type": "number"
                  },
                  {
                    "name": "achievedN_Pct",
                    "type": "MathValue"
                  },
                  {
                    "name": "achievedP2O5_Pct",
                    "type": "MathValue"
                  },
                  {
                    "name": "achievedK2O_Pct",
                    "type": "MathValue"
                  },
                  {
                    "name": "npkRatio",
                    "type": "string"
                  },
                  {
                    "name": "warnings",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "feasible",
                    "components",
                    "fillerMassKg",
                    "totalMassKg",
                    "achievedN_Pct",
                    "achievedP2O5_Pct",
                    "achievedK2O_Pct",
                    "npkRatio",
                    "warnings"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FERTILIZER_PRESETS, formulateNpkBlend } from 'fastappliedchemistry';\nreturn formulateNpkBlend({\n  nitrogenSource: FERTILIZER_PRESETS.urea,\n  phosphorusSource: FERTILIZER_PRESETS['superphosphate-double'],\n  potassiumSource: FERTILIZER_PRESETS['potassium-chloride'],\n  targetN_Kg: 16,\n  targetP2O5_Kg: 16,\n  targetK2O_Kg: 8,\n  totalBatchKg: 100,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"npk-blend\"; } & { readonly feasible: boolean; readonly components: readonly { readonly fertilizerId: string; readonly name: string; readonly massKg: number; readonly massFractionPct: number; }[]; readonly fillerMassKg: number; readonly totalMassKg: number; readonly achievedN_Pct: MathValue; readonly achievedP2O5_Pct: MathValue; readonly achievedK2O_Pct: MathValue; readonly npkRatio: string; readonly warnings: readonly string[]; }>."
            },
            {
              "id": "fastappliedchemistry-checkfertilizercompatibility",
              "groupId": "fastappliedchemistry-achem-fertilizers",
              "name": "checkFertilizerCompatibility",
              "title": "Phát hiện tương kỵ hóa học khi phối trộn phân bón",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "check",
                "targetObject": "FertilizerCompatibility"
              },
              "summary": "Cảnh báo mất đạm NH₃ (phân ammonium + vôi Ca(OH)₂), thoái hóa lân kết tủa Ca₃(PO₄)₂ và hiện tượng chảy rữa.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "checkFertilizerCompatibility(fertilizers: readonly Fertilizer[]): Readonly<{ readonly kind: \"fertilizer-compatibility\"; } & { readonly compatible: boolean; readonly checkedCount: number; readonly issues: readonly FertilizerIncompatibility[]; readonly summary: string; }>",
                "parameters": [
                  {
                    "name": "fertilizers",
                    "type": "readonly Fertilizer[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"fertilizer-compatibility\"; } & { readonly compatible: boolean; readonly checkedCount: number; readonly issues: readonly FertilizerIncompatibility[]; readonly summary: string; }>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<{ readonly kind: \"fertilizer-compatibility\"; } & { readonly compatible: boolean; readonly checkedCount: number; readonly issues: readonly FertilizerIncompatibility[]; readonly summary: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fertilizer-compatibility\""
                  },
                  {
                    "name": "compatible",
                    "type": "boolean"
                  },
                  {
                    "name": "checkedCount",
                    "type": "number"
                  },
                  {
                    "name": "issues",
                    "type": "readonly FertilizerIncompatibility[]"
                  },
                  {
                    "name": "summary",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "compatible",
                    "checkedCount",
                    "issues",
                    "summary"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FERTILIZER_PRESETS, checkFertilizerCompatibility } from 'fastappliedchemistry';\nreturn checkFertilizerCompatibility([\n  FERTILIZER_PRESETS['ammonium-sulfate'],\n  FERTILIZER_PRESETS['superphosphate-single'],\n  FERTILIZER_PRESETS['hydrated-lime'],\n]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"fertilizer-compatibility\"; } & { readonly compatible: boolean; readonly checkedCount: number; readonly issues: readonly FertilizerIncompatibility[]; readonly summary: string; }>."
            },
            {
              "id": "fastappliedchemistry-computecropfertilizerplan",
              "groupId": "fastappliedchemistry-achem-fertilizers",
              "name": "computeCropFertilizerPlan",
              "title": "Tính lượng phân bón theo diện tích & tác động môi trường",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "CropFertilizerPlan"
              },
              "summary": "Tính khối lượng từng loại phân bón theo hecta cây trồng kèm đánh giá nguy cơ rửa trôi NO₃⁻ và phú dưỡng.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeCropFertilizerPlan(input: CropFertilizerPlanInput): Readonly<{ readonly kind: \"crop-fertilizer-plan\"; } & { readonly cropName: string; readonly areaHectares: number; readonly totalN_Kg: MathValue; readonly totalP2O5_Kg: MathValue; readonly totalK2O_Kg: MathValue; readonly recommendedDoses: readonly { readonly fertilizerName: string; readonly massKg: number; readonly kgPerHa: number; }[]; readonly nitrateLeachingRisk: \"moderate\" | \"low\" | \"high\"; readonly eutrophicationRisk: \"moderate\" | \"low\" | \"high\"; readonly environmentalNotes: readonly string[]; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "CropFertilizerPlanInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"crop-fertilizer-plan\"; } & { readonly cropName: string; readonly areaHectares: number; readonly totalN_Kg: MathValue; readonly totalP2O5_Kg: MathValue; readonly totalK2O_Kg: MathValue; readonly recommendedDoses: readonly { readonly fertilizerName: string; readonly massKg: number; readonly kgPerHa: number; }[]; readonly nitrateLeachingRisk: \"moderate\" | \"low\" | \"high\"; readonly eutrophicationRisk: \"moderate\" | \"low\" | \"high\"; readonly environmentalNotes: readonly string[]; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"crop-fertilizer-plan\"; } & { readonly cropName: string; readonly areaHectares: number; readonly totalN_Kg: MathValue; readonly totalP2O5_Kg: MathValue; readonly totalK2O_Kg: MathValue; readonly recommendedDoses: readonly { readonly fertilizerName: string; readonly massKg: number; readonly kgPerHa: number; }[]; readonly nitrateLeachingRisk: \"moderate\" | \"low\" | \"high\"; readonly eutrophicationRisk: \"moderate\" | \"low\" | \"high\"; readonly environmentalNotes: readonly string[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"crop-fertilizer-plan\""
                  },
                  {
                    "name": "cropName",
                    "type": "string"
                  },
                  {
                    "name": "areaHectares",
                    "type": "number"
                  },
                  {
                    "name": "totalN_Kg",
                    "type": "MathValue"
                  },
                  {
                    "name": "totalP2O5_Kg",
                    "type": "MathValue"
                  },
                  {
                    "name": "totalK2O_Kg",
                    "type": "MathValue"
                  },
                  {
                    "name": "recommendedDoses",
                    "type": "readonly { readonly fertilizerName: string; readonly massKg: number; readonly kgPerHa: number; }[]"
                  },
                  {
                    "name": "nitrateLeachingRisk",
                    "type": "\"moderate\" | \"low\" | \"high\""
                  },
                  {
                    "name": "eutrophicationRisk",
                    "type": "\"moderate\" | \"low\" | \"high\""
                  },
                  {
                    "name": "environmentalNotes",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "cropName",
                    "areaHectares",
                    "totalN_Kg",
                    "totalP2O5_Kg",
                    "totalK2O_Kg",
                    "recommendedDoses",
                    "nitrateLeachingRisk",
                    "eutrophicationRisk",
                    "environmentalNotes"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FERTILIZER_PRESETS, computeCropFertilizerPlan } from 'fastappliedchemistry';\nreturn computeCropFertilizerPlan({\n  cropName: 'Lúa vụ Đông Xuân',\n  areaHectares: 3.5,\n  targetN_KgPerHa: 110,\n  targetP2O5_KgPerHa: 60,\n  targetK2O_KgPerHa: 65,\n  soilRainfallMmPerYear: 1950,\n  fertilizers: [\n    FERTILIZER_PRESETS.urea,\n    FERTILIZER_PRESETS['superphosphate-single'],\n    FERTILIZER_PRESETS['potassium-chloride'],\n  ],\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"crop-fertilizer-plan\"; } & { readonly cropName: string; readonly areaHectares: number; readonly totalN_Kg: MathValue; readonly totalP2O5_Kg: MathValue; readonly totalK2O_Kg: MathValue; readonly recommendedDoses: readonly { readonly fertilizerName: string; readonly massKg: number; readonly kgPerHa: number; }[]; readonly nitrateLeachingRisk: \"moderate\" | \"low\" | \"high\"; readonly eutrophicationRisk: \"moderate\" | \"low\" | \"high\"; readonly environmentalNotes: readonly string[]; }>."
            }
          ]
        },
        {
          "id": "fastappliedchemistry-achem-mechanisms",
          "name": "Cơ chế Phản ứng Hữu cơ",
          "description": "Cắt mạch liên kết, độ bền gốc/cacbocation và mô phỏng cơ chế phản ứng.",
          "items": [
            {
              "id": "fastappliedchemistry-createorganicsubstrate",
              "groupId": "fastappliedchemistry-achem-mechanisms",
              "name": "createOrganicSubstrate",
              "title": "Khởi tạo cơ chất hữu cơ (OrganicSubstrate)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "create",
                "targetObject": "OrganicSubstrate"
              },
              "summary": "Mô tả cơ chất hữu cơ (alkane, alkene, dẫn xuất halogen, arene, carbonyl) cùng bậc carbon và dung môi.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createOrganicSubstrate(id: Identifier, options: CreateOrganicSubstrateOptions): OrganicSubstrate",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateOrganicSubstrateOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "OrganicSubstrate"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "OrganicSubstrate",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "degree",
                    "type": "CarbonDegree"
                  },
                  {
                    "name": "functionalGroup",
                    "type": "\"alkane\" | \"alkene\" | \"haloalkane\" | \"arene\" | \"carbonyl\""
                  },
                  {
                    "name": "substituent",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "leavingGroup",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "nucleophileOrReagent",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "solvent",
                    "type": "\"polar-protic\" | \"polar-aprotic\" | \"nonpolar\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"organic-substrate\""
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
                    "formula",
                    "degree",
                    "functionalGroup",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createOrganicSubstrate } from 'fastappliedchemistry';\nconst tBuBr = createOrganicSubstrate('tbu_br', {\n  name: 'tert-Butyl bromide',\n  formula: '(CH3)3C-Br',\n  degree: 'tertiary',\n  functionalGroup: 'haloalkane',\n  leavingGroup: 'Br-',\n  solvent: 'polar-protic',\n});\nreturn tBuBr;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả OrganicSubstrate."
            },
            {
              "id": "fastappliedchemistry-analyzebondcleavageandstability",
              "groupId": "fastappliedchemistry-achem-mechanisms",
              "name": "analyzeBondCleavageAndStability",
              "title": "Phân tích phân cắt liên kết & so sánh độ bền gốc tự do / carbocation",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "analyze",
                "targetObject": "BondCleavageAndStability"
              },
              "summary": "Phân biệt phân cắt đồng li vs dị li và xếp hạng độ bền theo bậc C, hiệu ứng +I/-I, siêu liên hợp α-H và cộng hưởng.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeBondCleavageAndStability(speciesList: readonly OrganicSpeciesSpec[]): Readonly<{ readonly kind: \"bond-cleavage-stability\"; } & { readonly cleavageType: BondCleavageType; readonly intermediateType: IntermediateType; readonly rankedSpecies: readonly { readonly rank: number; readonly label: string; readonly formula: string; readonly stabilityScore: number; readonly hyperconjugationCount: number; readonly factors: readonly string[]; }[]; readonly orderExpression: string; readonly electronicSummary: string; }>",
                "parameters": [
                  {
                    "name": "speciesList",
                    "type": "readonly OrganicSpeciesSpec[]",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"bond-cleavage-stability\"; } & { readonly cleavageType: BondCleavageType; readonly intermediateType: IntermediateType; readonly rankedSpecies: readonly { readonly rank: number; readonly label: string; readonly formula: string; readonly stabilityScore: number; readonly hyperconjugationCount: number; readonly factors: readonly string[]; }[]; readonly orderExpression: string; readonly electronicSummary: string; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"bond-cleavage-stability\"; } & { readonly cleavageType: BondCleavageType; readonly intermediateType: IntermediateType; readonly rankedSpecies: readonly { readonly rank: number; readonly label: string; readonly formula: string; readonly stabilityScore: number; readonly hyperconjugationCount: number; readonly factors: readonly string[]; }[]; readonly orderExpression: string; readonly electronicSummary: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"bond-cleavage-stability\""
                  },
                  {
                    "name": "cleavageType",
                    "type": "BondCleavageType"
                  },
                  {
                    "name": "intermediateType",
                    "type": "IntermediateType"
                  },
                  {
                    "name": "rankedSpecies",
                    "type": "readonly { readonly rank: number; readonly label: string; readonly formula: string; readonly stabilityScore: number; readonly hyperconjugationCount: number; readonly factors: readonly string[]; }[]"
                  },
                  {
                    "name": "orderExpression",
                    "type": "string"
                  },
                  {
                    "name": "electronicSummary",
                    "type": "string"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "cleavageType",
                    "intermediateType",
                    "rankedSpecies",
                    "orderExpression",
                    "electronicSummary"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeBondCleavageAndStability } from 'fastappliedchemistry';\nreturn analyzeBondCleavageAndStability([\n  { label: 'Methyl', formula: 'CH3+', intermediateType: 'carbocation', degree: 'methyl', alphaHydrogens: 0 },\n  { label: 'Bậc 1 (Ethyl)', formula: 'CH3CH2+', intermediateType: 'carbocation', degree: 'primary', alphaHydrogens: 3 },\n  { label: 'Bậc 2 (Isopropyl)', formula: '(CH3)2CH+', intermediateType: 'carbocation', degree: 'secondary', alphaHydrogens: 6 },\n  { label: 'Bậc 3 (tert-Butyl)', formula: '(CH3)3C+', intermediateType: 'carbocation', degree: 'tertiary', alphaHydrogens: 9 },\n  { label: 'Benzylic', formula: 'C6H5CH2+', intermediateType: 'carbocation', degree: 'benzylic', alphaHydrogens: 0, resonanceStructures: 4 },\n]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"bond-cleavage-stability\"; } & { readonly cleavageType: BondCleavageType; readonly intermediateType: IntermediateType; readonly rankedSpecies: readonly { readonly rank: number; readonly label: string; readonly formula: string; readonly stabilityScore: number; readonly hyperconjugationCount: number; readonly factors: readonly string[]; }[]; readonly orderExpression: string; readonly electronicSummary: string; }>."
            },
            {
              "id": "fastappliedchemistry-simulateorganicmechanism",
              "groupId": "fastappliedchemistry-achem-mechanisms",
              "name": "simulateOrganicMechanism",
              "title": "Mô phỏng bước sơ cấp 8 cơ chế phản ứng hữu cơ chuẩn",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "simulate",
                "targetObject": "OrganicMechanism"
              },
              "summary": "Phân tích tốc độ, hóa học lập thể, quy tắc chọn lọc (Markovnikov, Zaitsev, ortho/para–meta) và từng bước sơ cấp.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "simulateOrganicMechanism(mechanismType: MechanismKind, input: OrganicMechanismInput): Readonly<{ readonly kind: \"organic-mechanism\"; } & { readonly mechanism: MechanismKind; readonly mechanismName: string; readonly substrateName: string; readonly reagent: string; readonly rateLaw: string; readonly stereochemistry: string; readonly selectivityRule: string; readonly majorProduct: string; readonly directingEffect?: \"ortho/para\" | \"meta\" | undefined; readonly steps: readonly MechanismStep[]; }>",
                "parameters": [
                  {
                    "name": "mechanismType",
                    "type": "MechanismKind",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "input",
                    "type": "OrganicMechanismInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"organic-mechanism\"; } & { readonly mechanism: MechanismKind; readonly mechanismName: string; readonly substrateName: string; readonly reagent: string; readonly rateLaw: string; readonly stereochemistry: string; readonly selectivityRule: string; readonly majorProduct: string; readonly directingEffect?: \"ortho/para\" | \"meta\" | undefined; readonly steps: readonly MechanismStep[]; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"organic-mechanism\"; } & { readonly mechanism: MechanismKind; readonly mechanismName: string; readonly substrateName: string; readonly reagent: string; readonly rateLaw: string; readonly stereochemistry: string; readonly selectivityRule: string; readonly majorProduct: string; readonly directingEffect?: \"ortho/para\" | \"meta\" | undefined; readonly steps: readonly MechanismStep[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"organic-mechanism\""
                  },
                  {
                    "name": "mechanism",
                    "type": "MechanismKind"
                  },
                  {
                    "name": "mechanismName",
                    "type": "string"
                  },
                  {
                    "name": "substrateName",
                    "type": "string"
                  },
                  {
                    "name": "reagent",
                    "type": "string"
                  },
                  {
                    "name": "rateLaw",
                    "type": "string"
                  },
                  {
                    "name": "stereochemistry",
                    "type": "string"
                  },
                  {
                    "name": "selectivityRule",
                    "type": "string"
                  },
                  {
                    "name": "majorProduct",
                    "type": "string"
                  },
                  {
                    "name": "directingEffect",
                    "type": "\"ortho/para\" | \"meta\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "steps",
                    "type": "readonly MechanismStep[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "mechanism",
                    "mechanismName",
                    "substrateName",
                    "reagent",
                    "rateLaw",
                    "stereochemistry",
                    "selectivityRule",
                    "majorProduct",
                    "steps"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createOrganicSubstrate, simulateOrganicMechanism } from 'fastappliedchemistry';\nimport { buildMechanismScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst propene = createOrganicSubstrate('propene', {\n  name: 'Propene',\n  formula: 'CH3-CH=CH2',\n  degree: 'secondary',\n  functionalGroup: 'alkene',\n});\nconst mech = simulateOrganicMechanism('A_E', { substrate: propene, reagent: 'HBr' });\nconst scene = buildMechanismScene(mech, { theme: 'sgk-vietnam' });\nreturn { ...mech, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            }
          ]
        },
        {
          "id": "fastappliedchemistry-achem-coordination",
          "name": "Phức chất (VB, CFT & Cân bằng)",
          "description": "Thuyết liên kết hóa trị VB, thuyết trường tinh thể CFT và hằng số bền phức chất.",
          "items": [
            {
              "id": "fastappliedchemistry-createcoordinationcomplex",
              "groupId": "fastappliedchemistry-achem-coordination",
              "name": "createCoordinationComplex",
              "title": "Khởi tạo phức chất kim loại chuyển tiếp",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "create",
                "targetObject": "CoordinationComplex"
              },
              "summary": "Khởi tạo phức chất với ion trung tâm, số electron d, phối tử, độ mạnh trường phối tử và số phối trí.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createCoordinationComplex(id: Identifier, options: CreateCoordinationComplexOptions): CoordinationComplex",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateCoordinationComplexOptions",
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
                    "name": "dElectrons",
                    "type": "number"
                  },
                  {
                    "name": "ligand",
                    "type": "string"
                  },
                  {
                    "name": "ligandFieldStrength",
                    "type": "LigandFieldStrength"
                  },
                  {
                    "name": "coordinationNumber",
                    "type": "2 | 4 | 6"
                  },
                  {
                    "name": "denticity",
                    "type": "number"
                  },
                  {
                    "name": "deltaSplittingCm1",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "pairingEnergyCm1",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "logBeta",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"coordination-complex\""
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
                    "dElectrons",
                    "ligand",
                    "ligandFieldStrength",
                    "coordinationNumber",
                    "denticity",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCoordinationComplex } from 'fastappliedchemistry';\nconst complex = createCoordinationComplex('fe_cn6', {\n  formula: '[Fe(CN)6]4-',\n  centralMetal: 'Fe',\n  oxidationState: 2,\n  dElectrons: 6,\n  ligand: 'CN-',\n  ligandFieldStrength: 'strong',\n  coordinationNumber: 6,\n  deltaSplittingCm1: 33000,\n  pairingEnergyCm1: 17600,\n});\nreturn complex;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả CoordinationComplex."
            },
            {
              "id": "fastappliedchemistry-analyzecomplexvb",
              "groupId": "fastappliedchemistry-achem-coordination",
              "name": "analyzeComplexVB",
              "title": "Dự đoán lai hóa, hình học & từ tính phức chất (Thuyết VB)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "analyze",
                "targetObject": "ComplexVB"
              },
              "summary": "Xác định lai hóa (sp, sp³, dsp², d²sp³, sp³d²), phức orbital trong/ngoài, số electron độc thân và momen từ μ (BM).",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeComplexVB(complex: CoordinationComplex): Readonly<{ readonly kind: \"complex-vb-analysis\"; } & { readonly formula: string; readonly centralMetalIon: string; readonly dElectrons: number; readonly hybridization: HybridizationType; readonly geometry: ComplexGeometry; readonly orbitalType: \"inner-orbital\" | \"outer-orbital\" | \"standard\"; readonly unpairedElectrons: number; readonly magnetism: \"paramagnetic\" | \"diamagnetic\"; readonly spinOnlyMagneticMomentBM: MathValue; readonly explanation: string; }>",
                "parameters": [
                  {
                    "name": "complex",
                    "type": "CoordinationComplex",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"complex-vb-analysis\"; } & { readonly formula: string; readonly centralMetalIon: string; readonly dElectrons: number; readonly hybridization: HybridizationType; readonly geometry: ComplexGeometry; readonly orbitalType: \"inner-orbital\" | \"outer-orbital\" | \"standard\"; readonly unpairedElectrons: number; readonly magnetism: \"paramagnetic\" | \"diamagnetic\"; readonly spinOnlyMagneticMomentBM: MathValue; readonly explanation: string; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"complex-vb-analysis\"; } & { readonly formula: string; readonly centralMetalIon: string; readonly dElectrons: number; readonly hybridization: HybridizationType; readonly geometry: ComplexGeometry; readonly orbitalType: \"inner-orbital\" | \"outer-orbital\" | \"standard\"; readonly unpairedElectrons: number; readonly magnetism: \"paramagnetic\" | \"diamagnetic\"; readonly spinOnlyMagneticMomentBM: MathValue; readonly explanation: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"complex-vb-analysis\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "centralMetalIon",
                    "type": "string"
                  },
                  {
                    "name": "dElectrons",
                    "type": "number"
                  },
                  {
                    "name": "hybridization",
                    "type": "HybridizationType"
                  },
                  {
                    "name": "geometry",
                    "type": "ComplexGeometry"
                  },
                  {
                    "name": "orbitalType",
                    "type": "\"inner-orbital\" | \"outer-orbital\" | \"standard\""
                  },
                  {
                    "name": "unpairedElectrons",
                    "type": "number"
                  },
                  {
                    "name": "magnetism",
                    "type": "\"paramagnetic\" | \"diamagnetic\""
                  },
                  {
                    "name": "spinOnlyMagneticMomentBM",
                    "type": "MathValue"
                  },
                  {
                    "name": "explanation",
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
                    "centralMetalIon",
                    "dElectrons",
                    "hybridization",
                    "geometry",
                    "orbitalType",
                    "unpairedElectrons",
                    "magnetism",
                    "spinOnlyMagneticMomentBM",
                    "explanation"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCoordinationComplex, analyzeComplexVB } from 'fastappliedchemistry';\nconst niCn4 = createCoordinationComplex('ni_cn4', {\n  formula: '[Ni(CN)4]2-',\n  centralMetal: 'Ni',\n  oxidationState: 2,\n  dElectrons: 8,\n  ligand: 'CN-',\n  ligandFieldStrength: 'strong',\n  coordinationNumber: 4,\n});\nreturn analyzeComplexVB(niCn4);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"complex-vb-analysis\"; } & { readonly formula: string; readonly centralMetalIon: string; readonly dElectrons: number; readonly hybridization: HybridizationType; readonly geometry: ComplexGeometry; readonly orbitalType: \"inner-orbital\" | \"outer-orbital\" | \"standard\"; readonly unpairedElectrons: number; readonly magnetism: \"paramagnetic\" | \"diamagnetic\"; readonly spinOnlyMagneticMomentBM: MathValue; readonly explanation: string; }>."
            },
            {
              "id": "fastappliedchemistry-analyzecomplexcft",
              "groupId": "fastappliedchemistry-achem-coordination",
              "name": "analyzeComplexCFT",
              "title": "Phân tích tách mức orbital d & màu sắc phức chất (Thuyết CFT)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "analyze",
                "targetObject": "ComplexCFT"
              },
              "summary": "Tính tách mức Δ_o/Δ_t, phức spin cao/thấp, năng lượng bền hóa trường tinh thể CFSE, bước sóng λ hấp thụ và màu quan sát.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeComplexCFT(complex: CoordinationComplex): Readonly<{ readonly kind: \"complex-cft-analysis\"; } & { readonly formula: string; readonly geometry: \"tetrahedral\" | \"square-planar\" | \"octahedral\"; readonly spinState: \"high-spin\" | \"low-spin\" | \"unique\"; readonly dElectrons: number; readonly configuration: string; readonly lowerOrbitalsElectrons: number; readonly upperOrbitalsElectrons: number; readonly unpairedElectrons: number; readonly deltaCm1: MathValue; readonly deltaKJPerMol: MathValue; readonly cfseInDelta: MathValue; readonly cfseKJPerMol: MathValue; readonly absorbedWavelengthNm: MathValue; readonly absorbedColor: string; readonly observedColor: string; readonly observedHex: string; }>",
                "parameters": [
                  {
                    "name": "complex",
                    "type": "CoordinationComplex",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"complex-cft-analysis\"; } & { readonly formula: string; readonly geometry: \"tetrahedral\" | \"square-planar\" | \"octahedral\"; readonly spinState: \"high-spin\" | \"low-spin\" | \"unique\"; readonly dElectrons: number; readonly configuration: string; readonly lowerOrbitalsElectrons: number; readonly upperOrbitalsElectrons: number; readonly unpairedElectrons: number; readonly deltaCm1: MathValue; readonly deltaKJPerMol: MathValue; readonly cfseInDelta: MathValue; readonly cfseKJPerMol: MathValue; readonly absorbedWavelengthNm: MathValue; readonly absorbedColor: string; readonly observedColor: string; readonly observedHex: string; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"complex-cft-analysis\"; } & { readonly formula: string; readonly geometry: \"tetrahedral\" | \"square-planar\" | \"octahedral\"; readonly spinState: \"high-spin\" | \"low-spin\" | \"unique\"; readonly dElectrons: number; readonly configuration: string; readonly lowerOrbitalsElectrons: number; readonly upperOrbitalsElectrons: number; readonly unpairedElectrons: number; readonly deltaCm1: MathValue; readonly deltaKJPerMol: MathValue; readonly cfseInDelta: MathValue; readonly cfseKJPerMol: MathValue; readonly absorbedWavelengthNm: MathValue; readonly absorbedColor: string; readonly observedColor: string; readonly observedHex: string; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"complex-cft-analysis\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "geometry",
                    "type": "\"tetrahedral\" | \"square-planar\" | \"octahedral\""
                  },
                  {
                    "name": "spinState",
                    "type": "\"high-spin\" | \"low-spin\" | \"unique\""
                  },
                  {
                    "name": "dElectrons",
                    "type": "number"
                  },
                  {
                    "name": "configuration",
                    "type": "string"
                  },
                  {
                    "name": "lowerOrbitalsElectrons",
                    "type": "number"
                  },
                  {
                    "name": "upperOrbitalsElectrons",
                    "type": "number"
                  },
                  {
                    "name": "unpairedElectrons",
                    "type": "number"
                  },
                  {
                    "name": "deltaCm1",
                    "type": "MathValue"
                  },
                  {
                    "name": "deltaKJPerMol",
                    "type": "MathValue"
                  },
                  {
                    "name": "cfseInDelta",
                    "type": "MathValue"
                  },
                  {
                    "name": "cfseKJPerMol",
                    "type": "MathValue"
                  },
                  {
                    "name": "absorbedWavelengthNm",
                    "type": "MathValue"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "formula",
                    "geometry",
                    "spinState",
                    "dElectrons",
                    "configuration",
                    "lowerOrbitalsElectrons",
                    "upperOrbitalsElectrons",
                    "unpairedElectrons",
                    "deltaCm1",
                    "deltaKJPerMol",
                    "cfseInDelta",
                    "cfseKJPerMol",
                    "absorbedWavelengthNm",
                    "absorbedColor",
                    "observedColor",
                    "observedHex"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst tiAq = createCoordinationComplex('ti_h2o6', {\n  formula: '[Ti(H2O)6]3+',\n  centralMetal: 'Ti',\n  oxidationState: 3,\n  dElectrons: 1,\n  ligand: 'H2O',\n  ligandFieldStrength: 'moderate',\n  coordinationNumber: 6,\n  deltaSplittingCm1: 20300,\n});\nconst cft = analyzeComplexCFT(tiAq);\nconst scene = buildCrystalFieldScene(cft, { theme: 'sgk-vietnam' });\nreturn { ...cft, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-computecomplexequilibrium",
              "groupId": "fastappliedchemistry-achem-coordination",
              "name": "computeComplexEquilibrium",
              "title": "Tính cân bằng tạo phức qua hằng số bền β & hiệu ứng Chelate",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "ComplexEquilibrium"
              },
              "summary": "Giải cân bằng M + nL ⇌ MLₙ tìm nồng độ ion kim loại tự do [M], pM, % tạo phức và thể tích chuẩn độ EDTA.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeComplexEquilibrium(input: ComplexEquilibriumInput): Readonly<{ readonly kind: \"complex-equilibrium\"; } & { readonly complexFormula: string; readonly logBeta: number; readonly betaValue: MathValue; readonly freeMetalConcentrationM: MathValue; readonly complexConcentrationM: MathValue; readonly pM: MathValue; readonly formationPct: MathValue; readonly chelateStabilization: string; readonly equivalenceVolumeMl?: MathValue | undefined; readonly applications: readonly string[]; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "ComplexEquilibriumInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"complex-equilibrium\"; } & { readonly complexFormula: string; readonly logBeta: number; readonly betaValue: MathValue; readonly freeMetalConcentrationM: MathValue; readonly complexConcentrationM: MathValue; readonly pM: MathValue; readonly formationPct: MathValue; readonly chelateStabilization: string; readonly equivalenceVolumeMl?: MathValue | undefined; readonly applications: readonly string[]; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"complex-equilibrium\"; } & { readonly complexFormula: string; readonly logBeta: number; readonly betaValue: MathValue; readonly freeMetalConcentrationM: MathValue; readonly complexConcentrationM: MathValue; readonly pM: MathValue; readonly formationPct: MathValue; readonly chelateStabilization: string; readonly equivalenceVolumeMl?: MathValue | undefined; readonly applications: readonly string[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"complex-equilibrium\""
                  },
                  {
                    "name": "complexFormula",
                    "type": "string"
                  },
                  {
                    "name": "logBeta",
                    "type": "number"
                  },
                  {
                    "name": "betaValue",
                    "type": "MathValue"
                  },
                  {
                    "name": "freeMetalConcentrationM",
                    "type": "MathValue"
                  },
                  {
                    "name": "complexConcentrationM",
                    "type": "MathValue"
                  },
                  {
                    "name": "pM",
                    "type": "MathValue"
                  },
                  {
                    "name": "formationPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "chelateStabilization",
                    "type": "string"
                  },
                  {
                    "name": "equivalenceVolumeMl",
                    "type": "MathValue | undefined",
                    "optional": true
                  },
                  {
                    "name": "applications",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "complexFormula",
                    "logBeta",
                    "betaValue",
                    "freeMetalConcentrationM",
                    "complexConcentrationM",
                    "pM",
                    "formationPct",
                    "chelateStabilization",
                    "applications"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeComplexEquilibrium } from 'fastappliedchemistry';\nreturn computeComplexEquilibrium({\n  metalName: 'Ca2+',\n  ligandName: 'EDTA4-',\n  metalConcentrationM: 0.01,\n  ligandConcentrationM: 0.012,\n  stoichiometryN: 1,\n  logBeta: 10.69,\n  isChelate: true,\n  analyteVolumeMl: 50,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"complex-equilibrium\"; } & { readonly complexFormula: string; readonly logBeta: number; readonly betaValue: MathValue; readonly freeMetalConcentrationM: MathValue; readonly complexConcentrationM: MathValue; readonly pM: MathValue; readonly formationPct: MathValue; readonly chelateStabilization: string; readonly equivalenceVolumeMl?: MathValue | undefined; readonly applications: readonly string[]; }>."
            }
          ]
        },
        {
          "id": "fastappliedchemistry-achem-lab",
          "name": "Hóa tin học & Thí nghiệm Chuẩn độ",
          "description": "Đồ thị chuẩn độ, phân tích thí nghiệm, đồ thị phân tử và cân bằng phương trình.",
          "items": [
            {
              "id": "fastappliedchemistry-createtitrationexperiment",
              "groupId": "fastappliedchemistry-achem-lab",
              "name": "createTitrationExperiment",
              "title": "Khởi tạo cấu hình thí nghiệm chuẩn độ",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "create",
                "targetObject": "TitrationExperiment"
              },
              "summary": "Đóng gói thông số bình định mức, nồng độ chất cần chuẩn/chất chuẩn và số liệu các lần lặp thực nghiệm.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createTitrationExperiment(id: Identifier, options: CreateTitrationExperimentOptions): TitrationExperiment",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateTitrationExperimentOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "TitrationExperiment"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "TitrationExperiment",
                "fields": [
                  {
                    "name": "kindType",
                    "type": "TitrationKind"
                  },
                  {
                    "name": "analyteName",
                    "type": "string"
                  },
                  {
                    "name": "titrantName",
                    "type": "string"
                  },
                  {
                    "name": "analyteVolumeMl",
                    "type": "number"
                  },
                  {
                    "name": "analyteConcentrationM",
                    "type": "number"
                  },
                  {
                    "name": "titrantConcentrationM",
                    "type": "number"
                  },
                  {
                    "name": "pKa",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "maxTitrantVolumeMl",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "trialsMl",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"titration-experiment\""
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
                    "kindType",
                    "analyteName",
                    "titrantName",
                    "analyteVolumeMl",
                    "analyteConcentrationM",
                    "titrantConcentrationM",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createTitrationExperiment } from 'fastappliedchemistry';\nconst exp = createTitrationExperiment('tit_ch3cooh', {\n  kindType: 'weak-acid-strong-base',\n  analyteName: 'CH3COOH',\n  titrantName: 'NaOH',\n  analyteVolumeMl: 25,\n  analyteConcentrationM: 0.1,\n  titrantConcentrationM: 0.1,\n  pKa: 4.76,\n  trialsMl: [24.9, 25.05, 25.0],\n});\nreturn exp;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả TitrationExperiment."
            },
            {
              "id": "fastappliedchemistry-computetitrationcurve",
              "groupId": "fastappliedchemistry-achem-lab",
              "name": "computeTitrationCurve",
              "title": "Tính đường cong chuẩn độ Acid–Base & Oxi hóa–Khử (KMnO₄)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "TitrationCurve"
              },
              "summary": "Sinh tập điểm đường cong chuẩn độ (pH hoặc thế E theo V), điểm tương đương, chất chỉ thị và sai số thực nghiệm.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeTitrationCurve(experiment: TitrationExperiment, options?: { readonly steps?: number | undefined; }): Readonly<{ readonly kind: \"titration-curve\"; } & { readonly experimentId: string; readonly kindType: TitrationKind; readonly yAxisLabel: string; readonly equivalenceVolumeMl: MathValue; readonly equivalenceYValue: MathValue; readonly recommendedIndicator: string; readonly points: readonly TitrationPoint[]; readonly trialStats?: { readonly meanMl: MathValue; readonly stdDevMl: MathValue; readonly relativeErrorPct: MathValue; } | undefined; }>",
                "parameters": [
                  {
                    "name": "experiment",
                    "type": "TitrationExperiment",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly steps?: number | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"titration-curve\"; } & { readonly experimentId: string; readonly kindType: TitrationKind; readonly yAxisLabel: string; readonly equivalenceVolumeMl: MathValue; readonly equivalenceYValue: MathValue; readonly recommendedIndicator: string; readonly points: readonly TitrationPoint[]; readonly trialStats?: { readonly meanMl: MathValue; readonly stdDevMl: MathValue; readonly relativeErrorPct: MathValue; } | undefined; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"titration-curve\"; } & { readonly experimentId: string; readonly kindType: TitrationKind; readonly yAxisLabel: string; readonly equivalenceVolumeMl: MathValue; readonly equivalenceYValue: MathValue; readonly recommendedIndicator: string; readonly points: readonly TitrationPoint[]; readonly trialStats?: { readonly meanMl: MathValue; readonly stdDevMl: MathValue; readonly relativeErrorPct: MathValue; } | undefined; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"titration-curve\""
                  },
                  {
                    "name": "experimentId",
                    "type": "string"
                  },
                  {
                    "name": "kindType",
                    "type": "TitrationKind"
                  },
                  {
                    "name": "yAxisLabel",
                    "type": "string"
                  },
                  {
                    "name": "equivalenceVolumeMl",
                    "type": "MathValue"
                  },
                  {
                    "name": "equivalenceYValue",
                    "type": "MathValue"
                  },
                  {
                    "name": "recommendedIndicator",
                    "type": "string"
                  },
                  {
                    "name": "points",
                    "type": "readonly TitrationPoint[]"
                  },
                  {
                    "name": "trialStats",
                    "type": "{ readonly meanMl: MathValue; readonly stdDevMl: MathValue; readonly relativeErrorPct: MathValue; } | undefined",
                    "optional": true
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "experimentId",
                    "kindType",
                    "yAxisLabel",
                    "equivalenceVolumeMl",
                    "equivalenceYValue",
                    "recommendedIndicator",
                    "points"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createTitrationExperiment, computeTitrationCurve } from 'fastappliedchemistry';\nimport { buildTitrationLabScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst exp = createTitrationExperiment('redox_fe_kmno4', {\n  kindType: 'redox-fe2-kmno4',\n  analyteName: 'FeSO4 (0.1M)',\n  titrantName: 'KMnO4 (0.02M)',\n  analyteVolumeMl: 25,\n  analyteConcentrationM: 0.1,\n  titrantConcentrationM: 0.02,\n  trialsMl: [24.9, 25.05, 25.0],\n});\nconst result = computeTitrationCurve(exp);\nconst scene = buildTitrationLabScene(result, { theme: 'sgk-vietnam' });\nreturn { ...result, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-analyzelabexperiment",
              "groupId": "fastappliedchemistry-achem-lab",
              "name": "analyzeLabExperiment",
              "title": "Thiết kế & xử lý thí nghiệm thực hành (Ester, Xà phòng, Sai số, GHS)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "analyze",
                "targetObject": "LabExperiment"
              },
              "summary": "Tính hiệu suất cân bằng điều chế ethyl acetate, xà phòng hóa, định tính vô cơ–hữu cơ, sai số thực nghiệm và nhãn GHS.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeLabExperiment(input: LabExperimentInput): Readonly<{ readonly kind: \"lab-experiment\"; } & { readonly experimentKind: LabExperimentKind; readonly title: string; readonly primaryMetric: MathValue; readonly secondaryMetric?: MathValue | undefined; readonly procedureSteps: readonly string[]; readonly ghsPictograms: readonly string[]; readonly safetyPrecautions: readonly string[]; readonly conclusions: readonly string[]; }>",
                "parameters": [
                  {
                    "name": "input",
                    "type": "LabExperimentInput",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"lab-experiment\"; } & { readonly experimentKind: LabExperimentKind; readonly title: string; readonly primaryMetric: MathValue; readonly secondaryMetric?: MathValue | undefined; readonly procedureSteps: readonly string[]; readonly ghsPictograms: readonly string[]; readonly safetyPrecautions: readonly string[]; readonly conclusions: readonly string[]; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"lab-experiment\"; } & { readonly experimentKind: LabExperimentKind; readonly title: string; readonly primaryMetric: MathValue; readonly secondaryMetric?: MathValue | undefined; readonly procedureSteps: readonly string[]; readonly ghsPictograms: readonly string[]; readonly safetyPrecautions: readonly string[]; readonly conclusions: readonly string[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lab-experiment\""
                  },
                  {
                    "name": "experimentKind",
                    "type": "LabExperimentKind"
                  },
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "primaryMetric",
                    "type": "MathValue"
                  },
                  {
                    "name": "secondaryMetric",
                    "type": "MathValue | undefined",
                    "optional": true
                  },
                  {
                    "name": "procedureSteps",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "ghsPictograms",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "safetyPrecautions",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "conclusions",
                    "type": "readonly string[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "experimentKind",
                    "title",
                    "primaryMetric",
                    "procedureSteps",
                    "ghsPictograms",
                    "safetyPrecautions",
                    "conclusions"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeLabExperiment } from 'fastappliedchemistry';\nreturn analyzeLabExperiment({\n  kind: 'ester-synthesis',\n  acidMol: 0.5,\n  alcoholMol: 0.75,\n  equilibriumK: 4.0,\n});",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"lab-experiment\"; } & { readonly experimentKind: LabExperimentKind; readonly title: string; readonly primaryMetric: MathValue; readonly secondaryMetric?: MathValue | undefined; readonly procedureSteps: readonly string[]; readonly ghsPictograms: readonly string[]; readonly safetyPrecautions: readonly string[]; readonly conclusions: readonly string[]; }>."
            },
            {
              "id": "fastappliedchemistry-createmoleculegraph",
              "groupId": "fastappliedchemistry-achem-lab",
              "name": "createMoleculeGraph",
              "title": "Khởi tạo đồ thị phân tử (MoleculeGraph)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "create",
                "targetObject": "MoleculeGraph"
              },
              "summary": "Tạo biểu diễn đồ thị hóa học gồm danh sách nguyên tử (đỉnh) và liên kết bậc 1/2/3/1.5 (cạnh).",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createMoleculeGraph(id: Identifier, options: CreateMoleculeGraphOptions): MoleculeGraph",
                "parameters": [
                  {
                    "name": "id",
                    "type": "Identifier",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "CreateMoleculeGraphOptions",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "MoleculeGraph"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "MoleculeGraph",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "smiles",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "atoms",
                    "type": "readonly { readonly index: number; readonly element: string; readonly implicitH?: number | undefined; }[]"
                  },
                  {
                    "name": "bonds",
                    "type": "readonly { readonly from: number; readonly to: number; readonly order: 2 | 1 | 3 | 1.5; }[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"molecule-graph\""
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
                    "atoms",
                    "bonds",
                    "kind",
                    "id"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createMoleculeGraph } from 'fastappliedchemistry';\nconst cyclopropane = createMoleculeGraph('mol_c3h6', {\n  name: 'Cyclopropane',\n  smiles: 'C1CC1',\n  atoms: [\n    { index: 0, element: 'C' },\n    { index: 1, element: 'C' },\n    { index: 2, element: 'C' },\n  ],\n  bonds: [\n    { from: 0, to: 1, order: 1 },\n    { from: 1, to: 2, order: 1 },\n    { from: 2, to: 0, order: 1 },\n  ],\n});\nreturn cyclopropane;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả MoleculeGraph."
            },
            {
              "id": "fastappliedchemistry-analyzemoleculargraph",
              "groupId": "fastappliedchemistry-achem-lab",
              "name": "analyzeMolecularGraph",
              "title": "Phân tích đồ thị phân tử & chuỗi SMILES rút gọn (Cheminformatics)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "analyze",
                "targetObject": "MolecularGraph"
              },
              "summary": "Đọc chuỗi SMILES hoặc MoleculeGraph để tính bậc đỉnh, số vòng (E - V + C), độ bất bão hòa IHD và chỉ số topo Wiener.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "analyzeMolecularGraph(smilesOrGraph: string | MoleculeGraph): Readonly<{ readonly kind: \"molecular-graph-analysis\"; } & { readonly name: string; readonly smiles: string; readonly molecularFormula: string; readonly heavyAtomCount: number; readonly bondCount: number; readonly ringCount: number; readonly degreeOfUnsaturation: number; readonly vertexDegrees: readonly number[]; readonly maxDegree: number; readonly wienerIndex: number; readonly isAromatic: boolean; }>",
                "parameters": [
                  {
                    "name": "smilesOrGraph",
                    "type": "string | MoleculeGraph",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"molecular-graph-analysis\"; } & { readonly name: string; readonly smiles: string; readonly molecularFormula: string; readonly heavyAtomCount: number; readonly bondCount: number; readonly ringCount: number; readonly degreeOfUnsaturation: number; readonly vertexDegrees: readonly number[]; readonly maxDegree: number; readonly wienerIndex: number; readonly isAromatic: boolean; }>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<{ readonly kind: \"molecular-graph-analysis\"; } & { readonly name: string; readonly smiles: string; readonly molecularFormula: string; readonly heavyAtomCount: number; readonly bondCount: number; readonly ringCount: number; readonly degreeOfUnsaturation: number; readonly vertexDegrees: readonly number[]; readonly maxDegree: number; readonly wienerIndex: number; readonly isAromatic: boolean; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"molecular-graph-analysis\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "smiles",
                    "type": "string"
                  },
                  {
                    "name": "molecularFormula",
                    "type": "string"
                  },
                  {
                    "name": "heavyAtomCount",
                    "type": "number"
                  },
                  {
                    "name": "bondCount",
                    "type": "number"
                  },
                  {
                    "name": "ringCount",
                    "type": "number"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "vertexDegrees",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "maxDegree",
                    "type": "number"
                  },
                  {
                    "name": "wienerIndex",
                    "type": "number"
                  },
                  {
                    "name": "isAromatic",
                    "type": "boolean"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "name",
                    "smiles",
                    "molecularFormula",
                    "heavyAtomCount",
                    "bondCount",
                    "ringCount",
                    "degreeOfUnsaturation",
                    "vertexDegrees",
                    "maxDegree",
                    "wienerIndex",
                    "isAromatic"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { analyzeMolecularGraph } from 'fastappliedchemistry';\nreturn {\n  benzene: analyzeMolecularGraph('c1ccccc1'),\n  ethylAcetate: analyzeMolecularGraph('CC(=O)OCC'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"molecular-graph-analysis\"; } & { readonly name: string; readonly smiles: string; readonly molecularFormula: string; readonly heavyAtomCount: number; readonly bondCount: number; readonly ringCount: number; readonly degreeOfUnsaturation: number; readonly vertexDegrees: readonly number[]; readonly maxDegree: number; readonly wienerIndex: number; readonly isAromatic: boolean; }>."
            },
            {
              "id": "fastappliedchemistry-parsechemicalformula",
              "groupId": "fastappliedchemistry-achem-lab",
              "name": "parseChemicalFormula",
              "title": "Phân tích công thức hóa học thành số nguyên tử",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "create",
                "targetObject": "parseChemicalFormula"
              },
              "summary": "Hỗ trợ dấu ngoặc đơn/vuông lồng nhau và tinh thể ngậm nước (ví dụ CuSO4·5H2O, Fe2(SO4)3).",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "parseChemicalFormula(formula: string): Readonly<Record<string, number>>",
                "parameters": [
                  {
                    "name": "formula",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<Record<string, number>>"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "Readonly<Record<string, number>>",
                "fields": [],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { parseChemicalFormula } from 'fastappliedchemistry';\nreturn {\n  'Ca(H2PO4)2': parseChemicalFormula('Ca(H2PO4)2'),\n  'CuSO4.5H2O': parseChemicalFormula('CuSO4.5H2O'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, number>>."
            },
            {
              "id": "fastappliedchemistry-computemolecularmass",
              "groupId": "fastappliedchemistry-achem-lab",
              "name": "computeMolecularMass",
              "title": "Tính phân tử khối chính xác (Monoisotopic & Average Mass)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "MolecularMass"
              },
              "summary": "Tính phân tử khối trung bình IUPAC (g/mol), khối lượng đơn đồng vị (Da) và % khối lượng từng nguyên tố.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "computeMolecularMass(formula: string): Readonly<{ readonly kind: \"molecular-mass\"; } & { readonly formula: string; readonly averageMass: MathValue; readonly monoisotopicMass: MathValue; readonly atomCounts: Readonly<Record<string, number>>; readonly elementalCompositionPct: readonly { readonly element: string; readonly count: number; readonly massPct: number; }[]; }>",
                "parameters": [
                  {
                    "name": "formula",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"molecular-mass\"; } & { readonly formula: string; readonly averageMass: MathValue; readonly monoisotopicMass: MathValue; readonly atomCounts: Readonly<Record<string, number>>; readonly elementalCompositionPct: readonly { readonly element: string; readonly count: number; readonly massPct: number; }[]; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"molecular-mass\"; } & { readonly formula: string; readonly averageMass: MathValue; readonly monoisotopicMass: MathValue; readonly atomCounts: Readonly<Record<string, number>>; readonly elementalCompositionPct: readonly { readonly element: string; readonly count: number; readonly massPct: number; }[]; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"molecular-mass\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "averageMass",
                    "type": "MathValue"
                  },
                  {
                    "name": "monoisotopicMass",
                    "type": "MathValue"
                  },
                  {
                    "name": "atomCounts",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "elementalCompositionPct",
                    "type": "readonly { readonly element: string; readonly count: number; readonly massPct: number; }[]"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "formula",
                    "averageMass",
                    "monoisotopicMass",
                    "atomCounts",
                    "elementalCompositionPct"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { computeMolecularMass } from 'fastappliedchemistry';\nreturn computeMolecularMass('CH3COOC2H5');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"molecular-mass\"; } & { readonly formula: string; readonly averageMass: MathValue; readonly monoisotopicMass: MathValue; readonly atomCounts: Readonly<Record<string, number>>; readonly elementalCompositionPct: readonly { readonly element: string; readonly count: number; readonly massPct: number; }[]; }>."
            },
            {
              "id": "fastappliedchemistry-balancechemicalequation",
              "groupId": "fastappliedchemistry-achem-lab",
              "name": "balanceChemicalEquation",
              "title": "Cân bằng phương trình hóa học bằng Đại số tuyến tính (BigRat)",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "balanceChemicalEquation"
              },
              "summary": "Giải không gian nghiệm rỗng (nullspace) của ma trận bảo toàn nguyên tố bằng số hữu tỷ chính xác BigInt/BigRat.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "balanceChemicalEquation(equation: string): Readonly<{ readonly kind: \"balanced-equation\"; } & { readonly input: string; readonly balanced: string; readonly reactants: readonly { readonly formula: string; readonly coefficient: number; }[]; readonly products: readonly { readonly formula: string; readonly coefficient: number; }[]; readonly coefficientsRat: readonly BigRat[]; readonly elementsConserved: readonly string[]; readonly method: \"linear-algebra-nullspace-bigrat\"; }>",
                "parameters": [
                  {
                    "name": "equation",
                    "type": "string",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "Readonly<{ readonly kind: \"balanced-equation\"; } & { readonly input: string; readonly balanced: string; readonly reactants: readonly { readonly formula: string; readonly coefficient: number; }[]; readonly products: readonly { readonly formula: string; readonly coefficient: number; }[]; readonly coefficientsRat: readonly BigRat[]; readonly elementsConserved: readonly string[]; readonly method: \"linear-algebra-nullspace-bigrat\"; }>"
              },
              "outputContract": {
                "kind": "math-value",
                "typeName": "Readonly<{ readonly kind: \"balanced-equation\"; } & { readonly input: string; readonly balanced: string; readonly reactants: readonly { readonly formula: string; readonly coefficient: number; }[]; readonly products: readonly { readonly formula: string; readonly coefficient: number; }[]; readonly coefficientsRat: readonly BigRat[]; readonly elementsConserved: readonly string[]; readonly method: \"linear-algebra-nullspace-bigrat\"; }>",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"balanced-equation\""
                  },
                  {
                    "name": "input",
                    "type": "string"
                  },
                  {
                    "name": "balanced",
                    "type": "string"
                  },
                  {
                    "name": "reactants",
                    "type": "readonly { readonly formula: string; readonly coefficient: number; }[]"
                  },
                  {
                    "name": "products",
                    "type": "readonly { readonly formula: string; readonly coefficient: number; }[]"
                  },
                  {
                    "name": "coefficientsRat",
                    "type": "readonly BigRat[]"
                  },
                  {
                    "name": "elementsConserved",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "method",
                    "type": "\"linear-algebra-nullspace-bigrat\""
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "kind",
                    "input",
                    "balanced",
                    "reactants",
                    "products",
                    "coefficientsRat",
                    "elementsConserved",
                    "method"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { balanceChemicalEquation } from 'fastappliedchemistry';\nreturn balanceChemicalEquation('KMnO4 + FeSO4 + H2SO4 -> Fe2(SO4)3 + MnSO4 + K2SO4 + H2O');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<{ readonly kind: \"balanced-equation\"; } & { readonly input: string; readonly balanced: string; readonly reactants: readonly { readonly formula: string; readonly coefficient: number; }[]; readonly products: readonly { readonly formula: string; readonly coefficient: number; }[]; readonly coefficientsRat: readonly BigRat[]; readonly elementsConserved: readonly string[]; readonly method: \"linear-algebra-nullspace-bigrat\"; }>."
            }
          ]
        }
      ]
    },
    {
      "id": "fastappliedchemistry-graphics",
      "scope": "public",
      "pillarKind": "graphics",
      "name": "2. Đồ họa, Bảng biểu & Xuất dữ liệu",
      "description": "Dựng SceneIR theo đối tượng, driver SVG/Canvas, bảng biểu và tuần tự hóa JSON.",
      "groups": [
        {
          "id": "fastappliedchemistry-graphics-scenes",
          "name": "Dựng hình theo Đối tượng (Scenes & Layers)",
          "description": "Các hàm dựng SceneIR và lớp đồ họa đặc trưng cho từng đối tượng bài toán.",
          "items": [
            {
              "id": "fastappliedchemistry-axeslayer",
              "groupId": "fastappliedchemistry-graphics-scenes",
              "name": "axesLayer",
              "title": "Tạo lớp hệ trục & lưới tọa độ (SceneLayer)",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "scene",
                "targetObject": "axesLayer"
              },
              "summary": "Tạo lớp SceneLayer hoàn chỉnh gồm lưới, trục có mũi tên, vạch chia và tiêu đề trục X/Y.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "axesLayer(viewport: Viewport2D, themeId?: ThemeId, options?: { readonly id?: string | undefined; readonly label?: string | undefined; readonly grid?: boolean | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; }): SceneLayer",
                "parameters": [
                  {
                    "name": "viewport",
                    "type": "Viewport2D",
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
                    "type": "{ readonly id?: string | undefined; readonly label?: string | undefined; readonly grid?: boolean | undefined; readonly xLabel?: string | undefined; readonly yLabel?: string | undefined; }",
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
              "exampleCode": "import { fitViewport, axesLayer, legendLayer, buildScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst vp = fitViewport({ x: [0, 50], y: [0, 14] }, { width: 580, height: 320 });\nconst scene = buildScene([\n  axesLayer(vp, 'sgk-vietnam', { xLabel: 'Thể tích NaOH (mL)', yLabel: 'pH' }),\n  legendLayer([{ label: 'Đường chuẩn độ HCl', color: '#1D4ED8' }], { x: 360, y: 24 }),\n], { width: 580, height: 320, theme: 'sgk-vietnam', bounds: vp.bounds });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-legendlayer",
              "groupId": "fastappliedchemistry-graphics-scenes",
              "name": "legendLayer",
              "title": "Tạo lớp chú giải màu (Legend SceneLayer)",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "scene",
                "targetObject": "legendLayer"
              },
              "summary": "Dựng hộp chú giải gồm ô màu đại diện và nhãn văn bản theo bảng màu ThemeSpec.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "legendLayer(entries: readonly { readonly label: string; readonly color: string; }[], options?: { readonly id?: string | undefined; readonly x?: number | undefined; readonly y?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneLayer",
                "parameters": [
                  {
                    "name": "entries",
                    "type": "readonly { readonly label: string; readonly color: string; }[]",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly id?: string | undefined; readonly x?: number | undefined; readonly y?: number | undefined; readonly theme?: ThemeId | undefined; }",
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
              "exampleCode": "import { legendLayer, buildScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst leg = legendLayer([\n  { label: 'Vùng an toàn (< LEL)', color: '#0F766E' },\n  { label: 'Vùng dễ nổ (LEL – UEL)', color: '#C2410C' },\n  { label: 'Vùng giàu nhiên liệu (> UEL)', color: '#B45309' },\n], { x: 36, y: 32, theme: 'sgk-vietnam' });\nconst scene = buildScene([leg], { width: 320, height: 140, theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-createscenebuilder",
              "groupId": "fastappliedchemistry-graphics-scenes",
              "name": "createSceneBuilder",
              "title": "Trình dựng SceneIR dạng chuỗi (Fluent SceneBuilder)",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "scene",
                "targetObject": "SceneBuilder"
              },
              "summary": "Tạo SceneIR tùy biến theo hệ tọa độ thế giới (setViewport) hoặc tọa độ pixel với polyline, arrow, curvedArrow, text/KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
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
                    "type": "(spec: { readonly id: string; readonly from: Point2D; readonly to: Point2D; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(spec: { readonly id: string; readonly points: readonly Point2D[]; readonly width?: number | undefined; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(spec: { readonly id: string; readonly x: number; readonly y: number; readonly width: number; readonly height: number; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(spec: { readonly id: string; readonly center: Point2D; readonly radius: number; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addArrow",
                    "type": "(spec: { readonly id: string; readonly from: Point2D; readonly to: Point2D; readonly headSize?: number | undefined; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addCurvedArrow",
                    "type": "(spec: { readonly id: string; readonly from: Point2D; readonly control: Point2D; readonly to: Point2D; readonly headSize?: number | undefined; readonly doubleBarbed?: boolean | undefined; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(spec: { readonly id: string; readonly at: Point2D; readonly text: string; readonly latex?: string | undefined; readonly rotationDeg?: number | undefined; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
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
              "exampleCode": "import { createSceneBuilder } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst scene = createSceneBuilder({ width: 580, height: 320, theme: 'sgk-vietnam', title: 'Áp suất nổ theo % CH4' })\n  .setViewport({ x: [0, 18], y: [0, 9] })\n  .addPolyline({ id: 'pressure', points: [[5, 1], [6.5, 4.2], [8.5, 7.6], [9.5, 8.4], [11.5, 6.9], [13.5, 3.8], [15, 1]] })\n  .addCircle({ id: 'peak', center: [9.5, 8.4], radius: 5 })\n  .addText({ id: 'peakLabel', at: [9.8, 8.2], text: 'P_max ≈ 8,4 bar' })\n  .build();\nreturn { scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-buildfiretrianglescene",
              "groupId": "fastappliedchemistry-graphics-scenes",
              "name": "buildFireTriangleScene",
              "title": "Dựng SceneIR Tam giác Cháy nổ & Dải LEL–UEL",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "scene",
                "targetObject": "FireTriangleScene"
              },
              "summary": "Dựng sơ đồ 3 lớp tách bước: Tam giác cháy (Nhiên liệu – O₂ – Nhiệt), thanh LEL–UEL và hộp thông số an toàn.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildFireTriangleScene(analysis: FireTriangleResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "analysis",
                    "type": "FireTriangleResult",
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
              "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildFireTriangleScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst analysis = analyzeFireTriangle({\n  fuel: FUEL_PRESETS.gasoline,\n  fuelConcentrationPct: 4.2,\n  oxygenPct: 21,\n  ambientTempC: 30,\n  hasSpark: true,\n});\nconst scene = buildFireTriangleScene(analysis, { theme: 'sgk-vietnam' });\nreturn { title: scene.title, layerCount: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-builddistillationcolumnscene",
              "groupId": "fastappliedchemistry-graphics-scenes",
              "name": "buildDistillationColumnScene",
              "title": "Dựng SceneIR Tháp Chưng cất Phân đoạn Dầu mỏ",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "scene",
                "targetObject": "DistillationColumnScene"
              },
              "summary": "Trực quan hóa lò gia nhiệt, tháp 7 đĩa phân đoạn, dải nhiệt độ sôi và biểu đồ thanh hiệu suất sản phẩm từng tầng.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildDistillationColumnScene(result: FractionalDistillationResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "result",
                    "type": "FractionalDistillationResult",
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
              "exampleCode": "import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';\nimport { buildDistillationColumnScene } from 'fastappliedchemistry/ir';\nconst feed = createCrudeOilFeed('brent', { name: 'Dầu thô Brent', apiGravity: 38, sulfurPct: 0.37, massTonnes: 500 });\nreturn buildDistillationColumnScene(simulateFractionalDistillation(feed), { theme: 'nordic-textbook' });",
              "exampleOutput": "scene-ir",
              "exampleCaption": "Kết quả ví dụ: SceneIR v1, xem trước bằng renderer SVG của package."
            },
            {
              "id": "fastappliedchemistry-buildmechanismscene",
              "groupId": "fastappliedchemistry-graphics-scenes",
              "name": "buildMechanismScene",
              "title": "Dựng SceneIR Sơ đồ Cơ chế Phản ứng & Mũi tên cong",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "scene",
                "targetObject": "MechanismScene"
              },
              "summary": "Vẽ các bước sơ cấp, bước quyết định tốc độ (RDS), mũi tên cong biểu diễn dịch chuyển cặp electron và sản phẩm chính.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildMechanismScene(mechanism: OrganicMechanismResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "mechanism",
                    "type": "OrganicMechanismResult",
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
              "exampleCode": "import { createOrganicSubstrate, simulateOrganicMechanism } from 'fastappliedchemistry';\nimport { buildMechanismScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst toluene = createOrganicSubstrate('toluene', {\n  name: 'Toluene',\n  formula: 'C6H5-CH3',\n  degree: 'benzylic',\n  functionalGroup: 'arene',\n  substituent: '-CH3',\n});\nconst mech = simulateOrganicMechanism('S_EAr', { substrate: toluene, reagent: 'HNO3 / H2SO4 đặc' });\nconst scene = buildMechanismScene(mech, { theme: 'sgk-vietnam' });\nreturn { mechanism: mech.mechanism, directingEffect: mech.directingEffect, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-buildcrystalfieldscene",
              "groupId": "fastappliedchemistry-graphics-scenes",
              "name": "buildCrystalFieldScene",
              "title": "Dựng SceneIR Giản đồ Tách mức Orbital d (Thuyết CFT)",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "scene",
                "targetObject": "CrystalFieldScene"
              },
              "summary": "Vẽ giản đồ năng lượng ion tự do → trường cầu → tách mức t₂g/eg (hoặc e/t₂) kèm mũi tên spin, Δ_o và ô màu thực tế.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildCrystalFieldScene(cft: ComplexCFTResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "cft",
                    "type": "ComplexCFTResult",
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
              "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst feH2O = createCoordinationComplex('fe_h2o6', {\n  formula: '[Fe(H2O)6]2+',\n  centralMetal: 'Fe',\n  oxidationState: 2,\n  dElectrons: 6,\n  ligand: 'H2O',\n  ligandFieldStrength: 'weak',\n  coordinationNumber: 6,\n  deltaSplittingCm1: 10400,\n});\nconst cft = analyzeComplexCFT(feH2O);\nconst scene = buildCrystalFieldScene(cft, { theme: 'sgk-vietnam' });\nreturn { configuration: cft.configuration, spinState: cft.spinState, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-buildtitrationlabscene",
              "groupId": "fastappliedchemistry-graphics-scenes",
              "name": "buildTitrationLabScene",
              "title": "Dựng SceneIR Bộ Burette & Đồ thị Đường cong Chuẩn độ",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "scene",
                "targetObject": "TitrationLabScene"
              },
              "summary": "Kết hợp sơ đồ lắp ráp giá đỡ–burette–bình tam giác bên trái và đồ thị chuẩn độ kèm điểm tương đương bên phải.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildTitrationLabScene(titration: TitrationCurveResult, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "titration",
                    "type": "TitrationCurveResult",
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
              "exampleCode": "import { createTitrationExperiment, computeTitrationCurve } from 'fastappliedchemistry';\nimport { buildTitrationLabScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst exp = createTitrationExperiment('ch3cooh_naoh', {\n  kindType: 'weak-acid-strong-base',\n  analyteName: 'CH3COOH',\n  titrantName: 'NaOH',\n  analyteVolumeMl: 25,\n  analyteConcentrationM: 0.1,\n  titrantConcentrationM: 0.1,\n  pKa: 4.76,\n});\nconst curve = computeTitrationCurve(exp);\nconst scene = buildTitrationLabScene(curve, { theme: 'sgk-vietnam' });\nreturn { equivalenceVolumeMl: curve.equivalenceVolumeMl, equivalenceYValue: curve.equivalenceYValue, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-buildesterapparatusscene",
              "groupId": "fastappliedchemistry-graphics-scenes",
              "name": "buildEsterApparatusScene",
              "title": "Dựng SceneIR Sơ đồ Lắp ráp Bình cầu Điều chế Ester",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "scene",
                "targetObject": "EsterApparatusScene"
              },
              "summary": "Vẽ bộ dụng cụ chưng cất điều chế ethyl acetate gồm bình cầu đun cách thủy, nhiệt kế, ống sinh hàn Liebig và bình hứng.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildEsterApparatusScene(options?: { readonly esterName?: string | undefined; readonly boilingTempC?: number | undefined; readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }): SceneIR",
                "parameters": [
                  {
                    "name": "options",
                    "type": "{ readonly esterName?: string | undefined; readonly boilingTempC?: number | undefined; readonly width?: number | undefined; readonly height?: number | undefined; readonly theme?: ThemeId | undefined; }",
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
              "exampleCode": "import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst scene = buildEsterApparatusScene({\n  esterName: 'Ethyl Acetate (CH₃COOC₂H₅)',\n  boilingTempC: 77,\n  theme: 'sgk-vietnam',\n});\nreturn { title: scene.title, layerCount: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-buildscene",
              "groupId": "fastappliedchemistry-graphics-scenes",
              "name": "buildScene",
              "title": "Lắp ráp SceneIR đa hình từ Layer hoặc Kết quả Compute",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "scene",
                "targetObject": "Scene"
              },
              "summary": "Chấp nhận mảng SceneLayer[] hoặc bất kỳ kết quả compute trực quan hóa nào để tạo SceneIR bất biến.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "buildScene(input: BuildSceneInput, options?: SceneBuilderOptions): SceneIR",
                "parameters": [
                  {
                    "name": "input",
                    "type": "BuildSceneInput",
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
              "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst fire = analyzeFireTriangle({ fuel: FUEL_PRESETS.ethanol, fuelConcentrationPct: 6.5, oxygenPct: 21, ambientTempC: 25, hasSpark: true });\nconst scene = buildScene(fire, { theme: 'blueprint-cad' });\nreturn { theme: scene.theme, scene, svg: renderSvg(scene) };",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            }
          ]
        },
        {
          "id": "fastappliedchemistry-graphics-drivers",
          "name": "Engine Render (SVG, Canvas & Viewport)",
          "description": "Driver xuất SVG/Canvas, quản lý Viewport, trục tọa độ và tương tác hit-test.",
          "items": [
            {
              "id": "fastappliedchemistry-rendercanvas",
              "groupId": "fastappliedchemistry-graphics-drivers",
              "name": "renderCanvas",
              "title": "Kết xuất SceneIR lên bề mặt Canvas 2D",
              "kind": "function",
              "subpath": "fastappliedchemistry/canvas",
              "exportSubpaths": [
                "fastappliedchemistry/canvas"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "render",
                "targetObject": "Canvas"
              },
              "summary": "Vẽ toàn bộ các nguyên thủy hình học và mũi tên cong của SceneIR lên CanvasContext2DLike (không phụ thuộc DOM).",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/canvas) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/canvas",
                  "purpose": "Subpath export fastappliedchemistry/canvas"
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
              "exampleCode": "import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';\nimport { buildDistillationColumnScene } from 'fastappliedchemistry/ir';\nimport { renderCanvas } from 'fastappliedchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst feed = createCrudeOilFeed('c1', { name: 'Dầu thô Rạng Đông', apiGravity: 37.5, sulfurPct: 0.05, massTonnes: 800 });\nconst scene = buildDistillationColumnScene(simulateFractionalDistillation(feed), { theme: 'blueprint-cad' });\nreturn { summary: renderCanvas(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
            },
            {
              "id": "fastappliedchemistry-canvasdriver",
              "groupId": "fastappliedchemistry-graphics-drivers",
              "name": "CanvasDriver",
              "title": "Lớp trình kết xuất Canvas 2D (CanvasDriver)",
              "kind": "class",
              "subpath": "fastappliedchemistry/canvas",
              "exportSubpaths": [
                "fastappliedchemistry/canvas"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "render",
                "targetObject": "CanvasDriver"
              },
              "summary": "Đóng gói renderCanvas với cấu hình DPR và bộ lọc lớp mặc định cho trình duyệt và OffscreenCanvas.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/canvas) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/canvas",
                  "purpose": "Subpath export fastappliedchemistry/canvas"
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
                    "type": "(scene: SceneIR, target: CanvasLike | Canvas2DContextLike, options?: CanvasRenderOptions | undefined) => CanvasRenderSummary"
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
              "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene } from 'fastappliedchemistry/ir';\nimport { CanvasDriver } from 'fastappliedchemistry/canvas';\nconst ctx = Object.fromEntries(['save','restore','setTransform','scale','translate','rotate','clearRect','fillRect','strokeRect','beginPath','closePath','moveTo','lineTo','arc','ellipse','quadraticCurveTo','rect','clip','fill','stroke','fillText','setLineDash'].map((m) => [m, () => {}]));\nconst complex = createCoordinationComplex('co_f6', { formula: '[CoF6]3-', centralMetal: 'Co', oxidationState: 3, dElectrons: 6, ligand: 'F-', ligandFieldStrength: 'weak', coordinationNumber: 6, deltaSplittingCm1: 13000 });\nconst scene = buildCrystalFieldScene(analyzeComplexCFT(complex), { theme: 'obsidian-glass' });\nconst driver = new CanvasDriver({ scale: 1.5 });\nreturn { summary: driver.render(scene, ctx), scene };",
              "exampleOutput": "canvas",
              "exampleCaption": "Kết quả ví dụ: CanvasRenderSummary sau khi vẽ lên target mẫu."
            },
            {
              "id": "fastappliedchemistry-fitviewport",
              "groupId": "fastappliedchemistry-graphics-drivers",
              "name": "fitViewport",
              "title": "Tính khung chiếu tọa độ Viewport2D",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "fitViewport"
              },
              "summary": "Ánh xạ miền giá trị thế giới (Bounds2D) vào kích thước khung vẽ kèm vùng lề padding.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "fitViewport(bounds: Bounds2D, options?: { readonly width?: number | undefined; readonly height?: number | undefined; readonly padding?: Partial<Viewport2D['padding']> | undefined; }): Viewport2D",
                "parameters": [
                  {
                    "name": "bounds",
                    "type": "Bounds2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "options",
                    "type": "{ readonly width?: number | undefined; readonly height?: number | undefined; readonly padding?: Partial<Viewport2D['padding']> | undefined; }",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "Viewport2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Viewport2D",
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
              "exampleCode": "import { fitViewport } from 'fastappliedchemistry/ir';\nreturn fitViewport({ x: [0, 50], y: [0, 14] }, { width: 600, height: 340 });",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Viewport2D."
            },
            {
              "id": "fastappliedchemistry-toviewportpoint",
              "groupId": "fastappliedchemistry-graphics-drivers",
              "name": "toViewportPoint",
              "title": "Chuyển tọa độ thế giới sang tọa độ pixel",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "toViewportPoint"
              },
              "summary": "Biến đổi điểm [x, y] từ miền khoa học sang [px, py] trên khung SVG/Canvas.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "toViewportPoint(point: Point2D, viewport: Viewport2D): Point2D",
                "parameters": [
                  {
                    "name": "point",
                    "type": "Point2D",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "viewport",
                    "type": "Viewport2D",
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastappliedchemistry/ir';\nconst vp = fitViewport({ x: [0, 50], y: [0, 14] }, { width: 600, height: 340 });\nconst eqPoint = toViewportPoint([25, 7], vp);\nreturn { world: '(25 mL, pH 7)', pixelX: eqPoint[0], pixelY: eqPoint[1] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Point2D."
            },
            {
              "id": "fastappliedchemistry-niceticks",
              "groupId": "fastappliedchemistry-graphics-drivers",
              "name": "niceTicks",
              "title": "Sinh vạch chia trục đẹp tự động",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "niceTicks"
              },
              "summary": "Tính danh sách các mốc chia chẵn (1, 2, 5 × 10ⁿ) trong khoảng [min, max].",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "niceTicks(min: number, max: number, maxTicks?: number): readonly number[]",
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
                    "name": "maxTicks",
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
              "exampleCode": "import { niceTicks } from 'fastappliedchemistry/ir';\nreturn { pHTicks: niceTicks(0, 14, 8), volumeTicks: niceTicks(0, 50, 6) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly number[]."
            },
            {
              "id": "fastappliedchemistry-getscenelatexlabels",
              "groupId": "fastappliedchemistry-graphics-drivers",
              "name": "getSceneLatexLabels",
              "title": "Trích xuất danh sách nhãn KaTeX từ SceneIR",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "SceneLatexLabels"
              },
              "summary": "Trả về mọi nhãn công thức LaTeX kèm tọa độ (x, y) và layerId để lớp trình chiếu overlay bằng KaTeX.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "getSceneLatexLabels(scene: SceneIR): readonly SceneLatexLabel[]",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  }
                ],
                "returnType": "readonly SceneLatexLabel[]"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly SceneLatexLabel[]",
                "fields": [],
                "runtime": {
                  "types": [
                    "array"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene, getSceneLatexLabels } from 'fastappliedchemistry/ir';\nconst cft = analyzeComplexCFT(createCoordinationComplex('cu_aq', { formula: '[Cu(H2O)6]2+', centralMetal: 'Cu', oxidationState: 2, dElectrons: 9, ligand: 'H2O', ligandFieldStrength: 'moderate', coordinationNumber: 6, deltaSplittingCm1: 12600 }));\nconst scene = buildCrystalFieldScene(cft);\nreturn { count: getSceneLatexLabels(scene).length, labels: getSceneLatexLabels(scene) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly SceneLatexLabel[]."
            },
            {
              "id": "fastappliedchemistry-hittestscene",
              "groupId": "fastappliedchemistry-graphics-drivers",
              "name": "hitTestScene",
              "title": "Dò đối tượng đồ họa theo tọa độ con trỏ (Hit Testing)",
              "kind": "function",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "compute",
                "targetObject": "hitTestScene"
              },
              "summary": "Tìm tất cả phần tử đồ họa nằm trong bán kính tolerancePx quanh tọa độ (x, y) sắp theo khoảng cách tăng dần.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "hitTestScene(scene: SceneIR, point: readonly [number, number], tolerancePx?: number): readonly HitTestMatch[]",
                "parameters": [
                  {
                    "name": "scene",
                    "type": "SceneIR",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "point",
                    "type": "readonly [number, number]",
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
              "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildFireTriangleScene, hitTestScene } from 'fastappliedchemistry/ir';\nconst scene = buildFireTriangleScene(analyzeFireTriangle({ fuel: FUEL_PRESETS.methane, fuelConcentrationPct: 8, oxygenPct: 21, ambientTempC: 25, hasSpark: true }));\nreturn { queryPoint: [185, 76], hits: hitTestScene(scene, [185, 76], 24) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly HitTestMatch[]."
            },
            {
              "id": "fastappliedchemistry-rendersvg",
              "groupId": "fastappliedchemistry-graphics-drivers",
              "name": "renderSvg",
              "title": "Kết xuất SceneIR thành chuỗi SVG chuẩn",
              "kind": "function",
              "subpath": "fastappliedchemistry/svg",
              "exportSubpaths": [
                "fastappliedchemistry/svg"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "render",
                "targetObject": "Svg"
              },
              "summary": "Sinh thẻ <svg xmlns=\"http://www.w3.org/2000/svg\"> có cấu trúc <g data-layer=\"...\"> và tuyệt đối không chứa script.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/svg) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/svg",
                  "purpose": "Subpath export fastappliedchemistry/svg"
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
              "exampleCode": "import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nreturn renderSvg(buildEsterApparatusScene({ theme: 'cinema-dark' }), { title: 'Bộ dụng cụ điều chế este' });",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            },
            {
              "id": "fastappliedchemistry-svgdriver",
              "groupId": "fastappliedchemistry-graphics-drivers",
              "name": "SvgDriver",
              "title": "Lớp trình kết xuất SVG (SvgDriver)",
              "kind": "class",
              "subpath": "fastappliedchemistry/svg",
              "exportSubpaths": [
                "fastappliedchemistry/svg"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "render",
                "targetObject": "SvgDriver"
              },
              "summary": "Driver hướng đối tượng lưu cấu hình kết xuất SVG mặc định cho nhiều SceneIR liên tiếp.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/svg) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/svg",
                  "purpose": "Subpath export fastappliedchemistry/svg"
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
                    "type": "(scene: SceneIR, options?: SvgRenderOptions | undefined) => string"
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
              "exampleCode": "import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';\nimport { SvgDriver } from 'fastappliedchemistry/svg';\nconst driver = new SvgDriver({ scale: 1.2 });\nreturn driver.renderToString(buildEsterApparatusScene({ theme: 'manuscript-parchment' }));",
              "exampleOutput": "svg",
              "exampleCaption": "Kết quả ví dụ: chuỗi SVG (tab SVG)."
            }
          ]
        },
        {
          "id": "fastappliedchemistry-graphics-tables-io",
          "name": "Bảng biểu, Đề thi & Tuần tự hóa",
          "description": "Bảng biến thiên, bảng dữ liệu DataTable, xuất CSV/Markdown và JSON serialization.",
          "items": [
            {
              "id": "fastappliedchemistry-encodejson",
              "groupId": "fastappliedchemistry-graphics-tables-io",
              "name": "encodeJson",
              "title": "Tuần tự hóa dữ liệu sang JSON Envelope v2.0",
              "kind": "function",
              "subpath": "fastappliedchemistry/serialization",
              "exportSubpaths": [
                "fastappliedchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Bọc dữ liệu trong { schemaVersion: \"2.0\", package: \"fastappliedchemistry\", data }, bảo toàn BigInt, NaN và Infinity.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/serialization) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/serialization",
                  "purpose": "Subpath export fastappliedchemistry/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "encodeJson(target: unknown, pretty?: boolean): string",
                "parameters": [
                  {
                    "name": "target",
                    "type": "unknown",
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
              "exampleCode": "import { balanceChemicalEquation } from 'fastappliedchemistry';\nimport { encodeJson } from 'fastappliedchemistry/serialization';\nconst bal = balanceChemicalEquation('Fe + Cl2 -> FeCl3');\nconst json = encodeJson({ balanced: bal.balanced, rat: bal.coefficientsRat, inf: Number.POSITIVE_INFINITY });\nreturn { length: json.length, preview: JSON.parse(json) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            },
            {
              "id": "fastappliedchemistry-decodejson",
              "groupId": "fastappliedchemistry-graphics-tables-io",
              "name": "decodeJson",
              "title": "Giải mã JSON Envelope khôi phục BigInt & số đặc biệt",
              "kind": "function",
              "subpath": "fastappliedchemistry/serialization",
              "exportSubpaths": [
                "fastappliedchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "format",
                "targetObject": "Json"
              },
              "summary": "Kiểm định schemaVersion và package, khôi phục nguyên vẹn kiểu bigint, NaN, Infinity/-Infinity rồi deepFreeze.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/serialization) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/serialization",
                  "purpose": "Subpath export fastappliedchemistry/serialization"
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
              "exampleCode": "import { encodeJson, decodeJson } from 'fastappliedchemistry/serialization';\nconst encoded = encodeJson({ ratio: { num: 5n, den: 8n }, special: Number.POSITIVE_INFINITY });\nconst restored = decodeJson(encoded);\nreturn {\n  numType: typeof restored.ratio.num,\n  numValue: restored.ratio.num,\n  denValue: restored.ratio.den,\n  isInfinity: restored.special === Number.POSITIVE_INFINITY,\n  isFrozen: Object.isFrozen(restored),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<T>."
            },
            {
              "id": "fastappliedchemistry-createdatatable",
              "groupId": "fastappliedchemistry-graphics-tables-io",
              "name": "createDataTable",
              "title": "Khởi tạo bảng dữ liệu bất biến (DataTable)",
              "kind": "function",
              "subpath": "fastappliedchemistry/serialization",
              "exportSubpaths": [
                "fastappliedchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "create",
                "targetObject": "DataTable"
              },
              "summary": "Đóng gói cột (key, label, unit, align) và các hàng dữ liệu vào cấu trúc DataTable đã deepFreeze.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/serialization) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/serialization",
                  "purpose": "Subpath export fastappliedchemistry/serialization"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createDataTable(title: string, columns: readonly DataTableColumn[], rows: readonly Readonly<Record<string, string | number | boolean | null>>[]): DataTable",
                "parameters": [
                  {
                    "name": "title",
                    "type": "string",
                    "required": true,
                    "description": ""
                  },
                  {
                    "name": "columns",
                    "type": "readonly DataTableColumn[]",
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
                "returnType": "DataTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "DataTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"data-table\""
                  },
                  {
                    "name": "title",
                    "type": "string"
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
                    "title",
                    "columns",
                    "rows"
                  ]
                },
                "consumerHint": "Dữ liệu bảng để hiển thị hoặc xuất CSV/Markdown."
              },
              "exampleCode": "import { createDataTable } from 'fastappliedchemistry/serialization';\nreturn createDataTable('So sánh 3 quá trình chế biến dầu mỏ', [\n  { key: 'process', label: 'Quá trình' },\n  { key: 'temp', label: 'Nhiệt độ', unit: '°C', align: 'right' },\n  { key: 'catalyst', label: 'Xúc tác' },\n  { key: 'goal', label: 'Mục tiêu chính' },\n], [\n  { process: 'Cracking xúc tác (FCC)', temp: 500, catalyst: 'Zeolite', goal: 'Tăng hiệu suất xăng từ dầu nặng' },\n  { process: 'Reforming xúc tác', temp: 490, catalyst: 'Pt–Re / Al₂O₃', goal: 'Tăng chỉ số octane (RON) & arene' },\n  { process: 'Khử lưu huỳnh (HDS)', temp: 360, catalyst: 'Co–Mo / Al₂O₃', goal: 'Loại bỏ S thành H₂S đạt chuẩn Euro 5' },\n]);",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả DataTable."
            },
            {
              "id": "fastappliedchemistry-tocsv",
              "groupId": "fastappliedchemistry-graphics-tables-io",
              "name": "toCsv",
              "title": "Xuất DataTable sang chuỗi CSV chuẩn RFC-4180",
              "kind": "function",
              "subpath": "fastappliedchemistry/serialization",
              "exportSubpaths": [
                "fastappliedchemistry/serialization"
              ],
              "importSource": "/serialization",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "format",
                "targetObject": "toCsv"
              },
              "summary": "Chuyển đổi bảng DataTable sang chuỗi CSV có escape dấu phẩy, ngoặc kép và đơn vị ở tiêu đề cột.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/serialization) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/serialization",
                  "purpose": "Subpath export fastappliedchemistry/serialization"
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
              "exampleCode": "import { createDataTable, toCsv } from 'fastappliedchemistry/serialization';\nconst table = createDataTable('Độ dinh dưỡng phân đạm', [\n  { key: 'name', label: 'Loại phân' },\n  { key: 'n', label: 'Hàm lượng N', unit: '%' },\n], [\n  { name: 'Urea (NH2)2CO', n: 46.0 },\n  { name: 'NH4NO3', n: 34.0 },\n  { name: '(NH4)2SO4', n: 21.0 },\n]);\nreturn { csv: toCsv(table), table };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            }
          ]
        }
      ]
    },
    {
      "id": "fastappliedchemistry-sdk",
      "scope": "public",
      "pillarKind": "sdk",
      "name": "3. Hạ tầng SDK & Hợp đồng Kiểu",
      "description": "Cấu hình, bộ 12 Theme WCAG, lớp lỗi chuẩn hóa và hợp đồng TypeScript.",
      "groups": [
        {
          "id": "fastappliedchemistry-sdk-config",
          "name": "Ngữ cảnh, Hằng số & Cấu hình",
          "description": "Khởi tạo Context/Workspace, phiên bản, hằng số vật lý/hóa học và cấu hình toàn cục.",
          "items": [
            {
              "id": "fastappliedchemistry-version",
              "groupId": "fastappliedchemistry-sdk-config",
              "name": "VERSION",
              "title": "Hằng số phiên bản thư viện",
              "kind": "const",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "sdk",
                "targetObject": "VERSION"
              },
              "summary": "Chuỗi phiên bản semver chuẩn của gói fastappliedchemistry (\"2.0.0\").",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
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
              "exampleCode": "import { VERSION, VERSION_DATE } from 'fastappliedchemistry';\nreturn { package: 'fastappliedchemistry', VERSION, VERSION_DATE };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2.0.0\"."
            },
            {
              "id": "fastappliedchemistry-version-date",
              "groupId": "fastappliedchemistry-sdk-config",
              "name": "VERSION_DATE",
              "title": "Ngày phát hành phiên bản",
              "kind": "const",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "sdk",
                "targetObject": "VERSION_DATE"
              },
              "summary": "Chuỗi ngày phát hành theo định dạng ISO YYYY-MM-DD.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const VERSION_DATE: \"2026-12-13\"",
                "parameters": [],
                "returnType": "\"2026-12-13\""
              },
              "outputContract": {
                "kind": "string",
                "typeName": "\"2026-12-13\"",
                "fields": [],
                "runtime": {
                  "types": [
                    "string"
                  ],
                  "requiredKeys": []
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { VERSION, VERSION_DATE } from 'fastappliedchemistry';\nreturn { VERSION, VERSION_DATE, formatValid: /^\\d{4}-\\d{2}-\\d{2}$/.test(VERSION_DATE) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả \"2026-12-13\"."
            },
            {
              "id": "fastappliedchemistry-requireversion",
              "groupId": "fastappliedchemistry-sdk-config",
              "name": "requireVersion",
              "title": "Kiểm tra yêu cầu phiên bản tối thiểu",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "sdk",
                "targetObject": "requireVersion"
              },
              "summary": "Xác minh gói hiện tại đáp ứng phiên bản tối thiểu minVersion, ngược lại ném FastAppliedChemistryError.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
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
              "exampleCode": "import { requireVersion, VERSION } from 'fastappliedchemistry';\nconst compatible = requireVersion('2.0.0');\nreturn { currentVersion: VERSION, required: '2.0.0', compatible };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả true."
            },
            {
              "id": "fastappliedchemistry-configureglobal",
              "groupId": "fastappliedchemistry-sdk-config",
              "name": "configureGlobal",
              "title": "Cập nhật thiết lập mặc định toàn cục",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "sdk",
                "targetObject": "configureGlobal"
              },
              "summary": "Cấu hình locale, theme, độ chính xác số học và tolerance mặc định cho ngữ cảnh mới.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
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
              "exampleCode": "import { configureGlobal } from 'fastappliedchemistry';\nconst updated = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 3 });\nreturn updated;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InternalGlobalSetup."
            },
            {
              "id": "fastappliedchemistry-getglobalsetup",
              "groupId": "fastappliedchemistry-sdk-config",
              "name": "getGlobalSetup",
              "title": "Đọc thiết lập toàn cục hiện hành",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "sdk",
                "targetObject": "GlobalSetup"
              },
              "summary": "Trả về đối tượng thiết lập toàn cục đang có hiệu lực ở trạng thái bất biến.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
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
              "exampleCode": "import { getGlobalSetup } from 'fastappliedchemistry';\nconst setup = getGlobalSetup();\nreturn { ...setup, isFrozen: Object.isFrozen(setup) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả InternalGlobalSetup."
            },
            {
              "id": "fastappliedchemistry-createcontext",
              "groupId": "fastappliedchemistry-sdk-config",
              "name": "createContext",
              "title": "Khởi tạo ngữ cảnh tính toán cục bộ",
              "kind": "function",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "sdk",
                "targetObject": "Context"
              },
              "summary": "Tạo FastAppliedChemistryContext bất biến tách biệt với trạng thái toàn cục.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createContext(options?: GlobalSetupOptions): FastAppliedChemistryContext",
                "parameters": [
                  {
                    "name": "options",
                    "type": "GlobalSetupOptions",
                    "required": false,
                    "description": ""
                  }
                ],
                "returnType": "FastAppliedChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastAppliedChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"context\""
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
              "exampleCode": "import { createContext } from 'fastappliedchemistry';\nconst ctx = createContext({ theme: 'blueprint-cad', precision: 4, locale: 'vi' });\nreturn { ...ctx, frozen: Object.isFrozen(ctx) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastAppliedChemistryContext."
            },
            {
              "id": "fastappliedchemistry-defaultcontext",
              "groupId": "fastappliedchemistry-sdk-config",
              "name": "defaultContext",
              "title": "Ngữ cảnh tính toán mặc định",
              "kind": "const",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "sdk",
                "targetObject": "defaultContext"
              },
              "summary": "Thực thể FastAppliedChemistryContext mặc định đã được deepFreeze sẵn sàng sử dụng.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const defaultContext: FastAppliedChemistryContext",
                "parameters": [],
                "returnType": "FastAppliedChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastAppliedChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"context\""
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
              "exampleCode": "import { defaultContext } from 'fastappliedchemistry';\nreturn defaultContext;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastAppliedChemistryContext."
            },
            {
              "id": "fastappliedchemistry-fuel-presets",
              "groupId": "fastappliedchemistry-sdk-config",
              "name": "FUEL_PRESETS",
              "title": "Bộ dữ liệu chuẩn 5 nhiên liệu cháy nổ",
              "kind": "const",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "sdk",
                "targetObject": "FUEL_PRESETS"
              },
              "summary": "Chứa các nhiên liệu chuẩn: methane, gasoline, ethanol, hydrogen và lpg-propane.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const FUEL_PRESETS: Readonly<Record<\"methane\" | \"gasoline\" | \"ethanol\" | \"hydrogen\" | \"lpg-propane\", CombustibleFuel>>",
                "parameters": [],
                "returnType": "Readonly<Record<\"methane\" | \"gasoline\" | \"ethanol\" | \"hydrogen\" | \"lpg-propane\", CombustibleFuel>>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<Record<\"methane\" | \"gasoline\" | \"ethanol\" | \"hydrogen\" | \"lpg-propane\", CombustibleFuel>>",
                "fields": [
                  {
                    "name": "methane",
                    "type": "CombustibleFuel"
                  },
                  {
                    "name": "gasoline",
                    "type": "CombustibleFuel"
                  },
                  {
                    "name": "ethanol",
                    "type": "CombustibleFuel"
                  },
                  {
                    "name": "hydrogen",
                    "type": "CombustibleFuel"
                  },
                  {
                    "name": "lpg-propane",
                    "type": "CombustibleFuel"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "methane",
                    "gasoline",
                    "ethanol",
                    "hydrogen",
                    "lpg-propane"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FUEL_PRESETS } from 'fastappliedchemistry';\nimport { createDataTable } from 'fastappliedchemistry/serialization';\nconst rows = Object.values(FUEL_PRESETS).map((f) => ({\n  name: f.name,\n  formula: f.formula,\n  fireClass: f.fireClass,\n  lelPct: f.lelPct,\n  uelPct: f.uelPct,\n  flashPointC: f.flashPointC,\n}));\nconst table = createDataTable('Danh mục nhiên liệu chuẩn FUEL_PRESETS', [\n  { key: 'name', label: 'Nhiên liệu' },\n  { key: 'formula', label: 'Công thức' },\n  { key: 'fireClass', label: 'Loại cháy' },\n  { key: 'lelPct', label: 'LEL', unit: '%' },\n  { key: 'uelPct', label: 'UEL', unit: '%' },\n  { key: 'flashPointC', label: 'Điểm chớp cháy', unit: '°C' },\n], rows);\nreturn { count: rows.length, table };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<\"methane\" | \"gasoline\" | \"ethanol\" | \"hydrogen\" | \"lpg-propane\", CombustibleFuel>>."
            },
            {
              "id": "fastappliedchemistry-fertilizer-presets",
              "groupId": "fastappliedchemistry-sdk-config",
              "name": "FERTILIZER_PRESETS",
              "title": "Bộ dữ liệu chuẩn 11 loại phân bón hóa học",
              "kind": "const",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "sdk",
                "targetObject": "FERTILIZER_PRESETS"
              },
              "summary": "Đầy đủ phân đạm (urea, NH₄NO₃, SA), phân lân (supe đơn/kép, lân nung chảy), kali (KCl, K₂SO₄), NPK và vôi.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const FERTILIZER_PRESETS: Readonly<Record<\"urea\" | \"ammonium-nitrate\" | \"ammonium-sulfate\" | \"superphosphate-single\" | \"superphosphate-double\" | \"fused-phosphate\" | \"potassium-chloride\" | \"potassium-sulfate\" | \"ammophos\" | \"nitrophoska\" | \"hydrated-lime\", Fertilizer>>",
                "parameters": [],
                "returnType": "Readonly<Record<\"urea\" | \"ammonium-nitrate\" | \"ammonium-sulfate\" | \"superphosphate-single\" | \"superphosphate-double\" | \"fused-phosphate\" | \"potassium-chloride\" | \"potassium-sulfate\" | \"ammophos\" | \"nitrophoska\" | \"hydrated-lime\", Fertilizer>>"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Readonly<Record<\"urea\" | \"ammonium-nitrate\" | \"ammonium-sulfate\" | \"superphosphate-single\" | \"superphosphate-double\" | \"fused-phosphate\" | \"potassium-chloride\" | \"potassium-sulfate\" | \"ammophos\" | \"nitrophoska\" | \"hydrated-lime\", Fertilizer>>",
                "fields": [
                  {
                    "name": "urea",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "ammonium-nitrate",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "ammonium-sulfate",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "superphosphate-single",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "superphosphate-double",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "fused-phosphate",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "potassium-chloride",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "potassium-sulfate",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "ammophos",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "nitrophoska",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "hydrated-lime",
                    "type": "Fertilizer"
                  }
                ],
                "runtime": {
                  "types": [
                    "object"
                  ],
                  "requiredKeys": [
                    "urea",
                    "ammonium-nitrate",
                    "ammonium-sulfate",
                    "superphosphate-single",
                    "superphosphate-double",
                    "fused-phosphate",
                    "potassium-chloride",
                    "potassium-sulfate",
                    "ammophos",
                    "nitrophoska",
                    "hydrated-lime"
                  ]
                },
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { FERTILIZER_PRESETS } from 'fastappliedchemistry';\nimport { createDataTable } from 'fastappliedchemistry/serialization';\nconst rows = Object.values(FERTILIZER_PRESETS).map((f) => ({\n  name: f.name,\n  formula: f.chemicalFormula,\n  nPct: f.nPct,\n  p2o5Pct: f.p2o5Pct,\n  k2oPct: f.k2oPct,\n  phNature: f.phNature,\n}));\nconst table = createDataTable('Danh mục phân bón chuẩn FERTILIZER_PRESETS', [\n  { key: 'name', label: 'Loại phân bón' },\n  { key: 'formula', label: 'Công thức' },\n  { key: 'nPct', label: '%N' },\n  { key: 'p2o5Pct', label: '%P₂O₅' },\n  { key: 'k2oPct', label: '%K₂O' },\n  { key: 'phNature', label: 'Tính pH' },\n], rows);\nreturn { count: rows.length, table };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<\"urea\" | \"ammonium-nitrate\" | \"ammonium-sulfate\" | \"superphosphate-single\" | \"superphosphate-double\" | \"fused-phosphate\" | \"potassium-chloride\" | \"potassium-sulfate\" | \"ammophos\" | \"nitrophoska\" | \"hydrated-lime\", Fertilizer>>."
            }
          ]
        },
        {
          "id": "fastappliedchemistry-sdk-themes",
          "name": "Theme & Màu sắc WCAG",
          "description": "12 bộ theme chuẩn, tùy biến theo scope, kiểm tra tương phản WCAG và xuất biến CSS.",
          "items": [
            {
              "id": "fastappliedchemistry-isthemeid",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "isThemeId",
              "title": "Type guard kiểm tra ThemeId hợp lệ",
              "kind": "function",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "ThemeId"
              },
              "summary": "Kiểm tra giá trị bất kỳ có thuộc danh sách 12 ThemeId chuẩn hay không.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { isThemeId } from 'fastappliedchemistry/themes';\nreturn {\n  sgkVietnam: isThemeId('sgk-vietnam'),\n  obsidianGlass: isThemeId('obsidian-glass'),\n  randomName: isThemeId('neon-custom'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastappliedchemistry-relativeluminance",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "relativeLuminance",
              "title": "relativeLuminance (fastappliedchemistry/themes)",
              "kind": "function",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "relativeLuminance"
              },
              "summary": "Tính độ chói tương đối (0..1) của mã màu hex theo chuẩn WCAG 2.1.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { relativeLuminance } from 'fastappliedchemistry/themes';\n\nreturn {\n  white: Number(relativeLuminance('#FFFFFF').toFixed(4)),\n  black: Number(relativeLuminance('#000000').toFixed(4)),\n  navy: Number(relativeLuminance('#1E3A8A').toFixed(4)),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
            },
            {
              "id": "fastappliedchemistry-contrastratio",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "contrastRatio",
              "title": "Tính tỉ số tương phản màu WCAG 2.1",
              "kind": "function",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "contrastRatio"
              },
              "summary": "Tính tỉ số tương phản (1.00–21.00) giữa hai mã màu hex theo độ chói tương đối sRGB.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { contrastRatio, getTheme } from 'fastappliedchemistry/themes';\nconst sgk = getTheme('sgk-vietnam');\nconst cad = getTheme('blueprint-cad');\nreturn {\n  sgkInkVsCanvas: contrastRatio(sgk.slots.ink, sgk.slots.canvas),\n  sgkPrimaryVsCanvas: contrastRatio(sgk.slots.primary, sgk.slots.canvas),\n  cadInkVsCanvas: contrastRatio(cad.slots.ink, cad.slots.canvas),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả number."
            },
            {
              "id": "fastappliedchemistry-iswcagaa",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "isWcagAA",
              "title": "Kiểm tra đạt chuẩn WCAG AA",
              "kind": "function",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "WcagAA"
              },
              "summary": "Kiểm tra cặp màu có đạt >= 4.5 (chữ thường) hoặc >= 3.0 (chữ lớn) theo tiêu chuẩn WCAG 2.1 AA.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { THEME_IDS, getTheme, isWcagAA } from 'fastappliedchemistry/themes';\nconst allPass = THEME_IDS.every((id) => {\n  const t = getTheme(id);\n  return isWcagAA(t.slots.ink, t.slots.canvas);\n});\nreturn { checkedThemes: THEME_IDS.length, allPassWcagAA: allPass };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastappliedchemistry-gettheme",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "getTheme",
              "title": "Lấy ThemeSpec theo mã ThemeId",
              "kind": "function",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "Theme"
              },
              "summary": "Trả về ThemeSpec bất biến tương ứng với ThemeId, ném NOT_FOUND nếu mã không hợp lệ.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { getTheme } from 'fastappliedchemistry/themes';\nreturn getTheme('blueprint-cad');",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastappliedchemistry-definetheme",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "defineTheme",
              "title": "defineTheme (fastappliedchemistry/themes)",
              "kind": "function",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "defineTheme"
              },
              "summary": "Đăng ký hoặc mở rộng một ThemeSpec tùy biến bất biến theo id.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { defineTheme, getTheme } from 'fastappliedchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastappliedchemistry-resolvetheme",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "resolveTheme",
              "title": "Chuẩn hóa ThemeId hoặc ThemeSpec",
              "kind": "function",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "resolveTheme"
              },
              "summary": "Trả về ThemeSpec mặc định (sgk-vietnam) khi undefined, hoặc phân giải từ ID/object truyền vào.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { resolveTheme } from 'fastappliedchemistry/themes';\nreturn { theme: resolveTheme('chalkboard-atelier') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả ThemeSpec."
            },
            {
              "id": "fastappliedchemistry-withtheme",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "withTheme",
              "title": "withTheme (fastappliedchemistry/themes)",
              "kind": "function",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "withTheme"
              },
              "summary": "Thực thi callback trong phạm vi một theme chỉ định và tự khôi phục stack sau khi xong.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { withTheme } from 'fastappliedchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả T."
            },
            {
              "id": "fastappliedchemistry-resolvecontrastsafecolor",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "resolveContrastSafeColor",
              "title": "resolveContrastSafeColor (fastappliedchemistry/themes)",
              "kind": "function",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "resolveContrastSafeColor"
              },
              "summary": "Chọn màu chữ/nét đạt ngưỡng tương phản WCAG (>= 4.5) trên nền cho trước.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastappliedchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả string."
            },
            {
              "id": "fastappliedchemistry-tothemecssvars",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "toThemeCssVars",
              "title": "toThemeCssVars (fastappliedchemistry/themes)",
              "kind": "function",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "toThemeCssVars"
              },
              "summary": "Chuyển đổi ThemeSpec thành bản đồ CSS custom properties (--fc-*) bất biến.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { toThemeCssVars } from 'fastappliedchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<string, string>>."
            },
            {
              "id": "fastappliedchemistry-listthemes",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "listThemes",
              "title": "Liệt kê danh sách Theme theo chế độ sáng/tối",
              "kind": "function",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "listThemes"
              },
              "summary": "Lọc toàn bộ 12 theme hoặc tách riêng 7 theme sáng (\"light\") và 5 theme tối (\"dark\").",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { listThemes } from 'fastappliedchemistry/themes';\nconst darkThemes = listThemes('dark');\nreturn { mode: 'dark', count: darkThemes.length, themes: darkThemes };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeSpec[]."
            },
            {
              "id": "fastappliedchemistry-theme-ids",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "THEME_IDS",
              "title": "Danh sách 12 ThemeId tiêu chuẩn",
              "kind": "const",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "_IDS"
              },
              "summary": "Mảng bất biến liệt kê đầy đủ 12 mã giao diện chuẩn webdocs (sgk-vietnam đến risograph-studio).",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { THEME_IDS, listThemes } from 'fastappliedchemistry/themes';\nreturn { count: THEME_IDS.length, ids: THEME_IDS, themes: listThemes() };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ThemeId[]."
            },
            {
              "id": "fastappliedchemistry-theme-specs",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "THEME_SPECS",
              "title": "Từ điển thông số đầy đủ của 12 ThemeSpec",
              "kind": "const",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "_SPECS"
              },
              "summary": "Bản đồ từ ThemeId sang ThemeSpec (meta, showBackground, slots màu canvas/grid/axis/ink/series).",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const THEME_SPECS: Readonly<Record<ThemeId, ThemeSpec>>",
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
              "exampleCode": "import { THEME_SPECS, contrastRatio } from 'fastappliedchemistry/themes';\nconst themes = Object.values(THEME_SPECS);\nconst minContrast = Math.min(...themes.map((t) => contrastRatio(t.slots.ink, t.slots.canvas)));\nreturn { totalThemes: themes.length, minContrastRatio: minContrast, themes };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
            },
            {
              "id": "fastappliedchemistry-themes",
              "groupId": "fastappliedchemistry-sdk-themes",
              "name": "THEMES",
              "title": "THEMES (fastappliedchemistry/themes)",
              "kind": "const",
              "subpath": "fastappliedchemistry/themes",
              "exportSubpaths": [
                "fastappliedchemistry/themes"
              ],
              "importSource": "/themes",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "Readonly<Record<ThemeId, ThemeSpec>>"
              },
              "summary": "Từ điển bất biến chứa toàn bộ 12 preset ThemeSpec đạt chuẩn WCAG AA.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/themes) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/themes",
                  "purpose": "Subpath export fastappliedchemistry/themes"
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
              "exampleCode": "import { THEMES, THEME_IDS } from 'fastappliedchemistry/themes';\n\nreturn {\n  count: THEME_IDS.length,\n  sgkCanvas: THEMES['sgk-vietnam'].slots.canvas,\n  cadInk: THEMES['blueprint-cad'].slots.ink,\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả Readonly<Record<ThemeId, ThemeSpec>>."
            }
          ]
        },
        {
          "id": "fastappliedchemistry-sdk-errors",
          "name": "Lỗi, Kiểm định & Chẩn đoán",
          "description": "Lớp lỗi chuẩn hóa, mã lỗi, kiểm định payload và chẩn đoán.",
          "items": [
            {
              "id": "fastappliedchemistry-isfastappliedchemistryerrorcode",
              "groupId": "fastappliedchemistry-sdk-errors",
              "name": "isFastAppliedChemistryErrorCode",
              "title": "Type guard kiểm tra mã ErrorCode hợp lệ",
              "kind": "function",
              "subpath": "fastappliedchemistry/errors",
              "exportSubpaths": [
                "fastappliedchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "error",
                "targetObject": "boolean"
              },
              "summary": "Xác minh một chuỗi bất kỳ có nằm trong 12 ErrorCode tiêu chuẩn hay không.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/errors) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/errors",
                  "purpose": "Subpath export fastappliedchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isFastAppliedChemistryErrorCode(value: unknown): boolean",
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
              "exampleCode": "import { isFastAppliedChemistryErrorCode } from 'fastappliedchemistry/errors';\nreturn {\n  validCode: isFastAppliedChemistryErrorCode('COMPUTATION_FAILED'),\n  invalidCode: isFastAppliedChemistryErrorCode('SOMETHING_ELSE'),\n};",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastappliedchemistry-isfastappliedchemistryerror",
              "groupId": "fastappliedchemistry-sdk-errors",
              "name": "isFastAppliedChemistryError",
              "title": "Type guard nhận diện FastAppliedChemistryError",
              "kind": "function",
              "subpath": "fastappliedchemistry/errors",
              "exportSubpaths": [
                "fastappliedchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "error",
                "targetObject": "boolean"
              },
              "summary": "Kiểm tra ngoại lệ bắt được trong khối catch có phải FastAppliedChemistryError hay không.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/errors) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/errors",
                  "purpose": "Subpath export fastappliedchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "isFastAppliedChemistryError(value: unknown): boolean",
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
              "exampleCode": "import { balanceChemicalEquation } from 'fastappliedchemistry';\nimport { isFastAppliedChemistryError } from 'fastappliedchemistry/errors';\nlet caught = null;\ntry {\n  balanceChemicalEquation('H2 + O2');\n} catch (err) {\n  if (isFastAppliedChemistryError(err)) {\n    caught = { code: err.code, operation: err.operation, message: err.message };\n  }\n}\nreturn { detectedCorrectly: caught !== null, caught };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả boolean."
            },
            {
              "id": "fastappliedchemistry-createerror",
              "groupId": "fastappliedchemistry-sdk-errors",
              "name": "createError",
              "title": "Hàm tiện ích khởi tạo FastAppliedChemistryError",
              "kind": "function",
              "subpath": "fastappliedchemistry/errors",
              "exportSubpaths": [
                "fastappliedchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "error",
                "targetObject": "Error"
              },
              "summary": "Tạo thực thể FastAppliedChemistryError theo phong cách functional không cần toán tử new.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/errors) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/errors",
                  "purpose": "Subpath export fastappliedchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "createError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails): FastAppliedChemistryError",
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
                "returnType": "FastAppliedChemistryError"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastAppliedChemistryError",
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
                "consumerHint": "Giá trị trả về đúng kiểu khai báo của package."
              },
              "exampleCode": "import { createError } from 'fastappliedchemistry/errors';\nconst e = createError('PARSE_ERROR', 'parseChemicalFormula', 'Thiếu dấu ngoặc đóng trong Ca(OH2.');\nreturn { code: e.code, operation: e.operation, message: e.message };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastAppliedChemistryError."
            },
            {
              "id": "fastappliedchemistry-fastappliedchemistry-error-codes",
              "groupId": "fastappliedchemistry-sdk-errors",
              "name": "FASTAPPLIEDCHEMISTRY_ERROR_CODES",
              "title": "Danh sách 12 mã lỗi chuẩn (ErrorCode)",
              "kind": "const",
              "subpath": "fastappliedchemistry/errors",
              "exportSubpaths": [
                "fastappliedchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "error",
                "targetObject": "FASTAPPLIEDCHEMISTRY_ERROR_CODES"
              },
              "summary": "Đủ 12 mã chuẩn: INVALID_OPTION, INVALID_ID, MISSING_FIELD, NOT_FOUND, DUPLICATE_ID, WRONG_KIND, INVALID_INPUT, PARSE_ERROR, COMPUTATION_FAILED, LIMIT_EXCEEDED, ABORTED, IO_ERROR.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/errors) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/errors",
                  "purpose": "Subpath export fastappliedchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "const FASTAPPLIEDCHEMISTRY_ERROR_CODES: readonly ErrorCode[]",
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
              "exampleCode": "import { FASTAPPLIEDCHEMISTRY_ERROR_CODES } from 'fastappliedchemistry/errors';\nreturn { count: FASTAPPLIEDCHEMISTRY_ERROR_CODES.length, codes: FASTAPPLIEDCHEMISTRY_ERROR_CODES };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả readonly ErrorCode[]."
            },
            {
              "id": "fastappliedchemistry-fastappliedchemistryerror",
              "groupId": "fastappliedchemistry-sdk-errors",
              "name": "FastAppliedChemistryError",
              "title": "Lớp ngoại lệ chuẩn FastAppliedChemistryError",
              "kind": "class",
              "subpath": "fastappliedchemistry/errors",
              "exportSubpaths": [
                "fastappliedchemistry/errors"
              ],
              "importSource": "/errors",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "error",
                "targetObject": "FastAppliedChemistryError"
              },
              "summary": "Kế thừa Error với các thuộc tính bất biến code, operation, details và thông điệp định dạng [CODE] operation: message.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/errors) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/errors",
                  "purpose": "Subpath export fastappliedchemistry/errors"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "new FastAppliedChemistryError(code: ErrorCode, operation: string, message: string, details?: ErrorDetails)",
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
                "returnType": "FastAppliedChemistryError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastAppliedChemistryError",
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
              "exampleCode": "import { FastAppliedChemistryError, isFastAppliedChemistryError } from 'fastappliedchemistry/errors';\nconst err = new FastAppliedChemistryError('INVALID_INPUT', 'analyzeFireTriangle', 'Nồng độ O2 vượt ngoài [0, 100].', { field: 'oxygenPct', received: 120 });\nreturn { name: err.name, code: err.code, message: err.message, isTyped: isFastAppliedChemistryError(err) };",
              "exampleOutput": "data",
              "exampleCaption": "Kết quả ví dụ: dữ liệu (tab Data/JSON). API trả FastAppliedChemistryError."
            }
          ]
        },
        {
          "id": "fastappliedchemistry-sdk-types",
          "name": "Hợp đồng Kiểu TypeScript",
          "description": "Các kiểu Options đầu vào, Result đầu ra, Entity và SceneIR/Theme.",
          "items": [
            {
              "id": "fastappliedchemistry-canvasrenderoptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CanvasRenderOptions",
              "title": "CanvasRenderOptions (fastappliedchemistry/canvas)",
              "kind": "type",
              "subpath": "fastappliedchemistry/canvas",
              "exportSubpaths": [
                "fastappliedchemistry/canvas",
                "fastappliedchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CanvasRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/canvas) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/canvas",
                  "purpose": "Subpath export fastappliedchemistry/canvas"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasRenderOptions } from 'fastappliedchemistry/canvas';",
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
              "exampleCode": "import type { CanvasRenderOptions } from 'fastappliedchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-canvasrendersummary",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CanvasRenderSummary",
              "title": "CanvasRenderSummary (fastappliedchemistry/canvas)",
              "kind": "type",
              "subpath": "fastappliedchemistry/canvas",
              "exportSubpaths": [
                "fastappliedchemistry/canvas",
                "fastappliedchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CanvasRenderSummary"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/canvas) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/canvas",
                  "purpose": "Subpath export fastappliedchemistry/canvas"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasRenderSummary } from 'fastappliedchemistry/canvas';",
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
              "exampleCode": "import type { CanvasRenderSummary } from 'fastappliedchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-canvaslike",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CanvasLike",
              "title": "CanvasLike (fastappliedchemistry/canvas)",
              "kind": "type",
              "subpath": "fastappliedchemistry/canvas",
              "exportSubpaths": [
                "fastappliedchemistry/canvas",
                "fastappliedchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CanvasLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/canvas) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/canvas",
                  "purpose": "Subpath export fastappliedchemistry/canvas"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CanvasLike } from 'fastappliedchemistry/canvas';",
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
              "exampleCode": "import type { CanvasLike } from 'fastappliedchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-canvas2dcontextlike",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "Canvas2DContextLike",
              "title": "Canvas2DContextLike (fastappliedchemistry/canvas)",
              "kind": "type",
              "subpath": "fastappliedchemistry/canvas",
              "exportSubpaths": [
                "fastappliedchemistry/canvas",
                "fastappliedchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "Canvas2DContextLike"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/canvas) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/canvas",
                  "purpose": "Subpath export fastappliedchemistry/canvas"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Canvas2DContextLike } from 'fastappliedchemistry/canvas';",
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
                    "type": "\"left\" | \"right\" | \"center\" | \"start\" | \"end\""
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
              "exampleCode": "import type { Canvas2DContextLike } from 'fastappliedchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-renderoptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "RenderOptions",
              "title": "RenderOptions (fastappliedchemistry/canvas)",
              "kind": "type",
              "subpath": "fastappliedchemistry/canvas",
              "exportSubpaths": [
                "fastappliedchemistry/canvas",
                "fastappliedchemistry/svg",
                "fastappliedchemistry/types"
              ],
              "importSource": "/canvas",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "RenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/canvas\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/canvas) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/canvas",
                  "purpose": "Subpath export fastappliedchemistry/canvas"
                },
                {
                  "name": "fastappliedchemistry/svg",
                  "purpose": "Subpath export fastappliedchemistry/svg"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RenderOptions } from 'fastappliedchemistry/canvas';",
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
              "exampleCode": "import type { RenderOptions } from 'fastappliedchemistry/canvas';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-packageid",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "PackageId",
              "title": "PackageId (fastappliedchemistry/ir)",
              "kind": "type",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir",
                "fastappliedchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "PackageId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PackageId } from 'fastappliedchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PackageId } from 'fastappliedchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-sceneir",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "SceneIR",
              "title": "SceneIR (fastappliedchemistry/ir)",
              "kind": "type",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir",
                "fastappliedchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "SceneIR"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneIR } from 'fastappliedchemistry/ir';",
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
              "exampleCode": "import type { SceneIR } from 'fastappliedchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-sceneviewport",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "SceneViewport",
              "title": "SceneViewport (fastappliedchemistry/ir)",
              "kind": "type",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir",
                "fastappliedchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "SceneViewport"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneViewport } from 'fastappliedchemistry/ir';",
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
              "exampleCode": "import type { SceneViewport } from 'fastappliedchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-scenelayer",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "SceneLayer",
              "title": "SceneLayer (fastappliedchemistry/ir)",
              "kind": "type",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir",
                "fastappliedchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "SceneLayer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneLayer } from 'fastappliedchemistry/ir';",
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
              "exampleCode": "import type { SceneLayer } from 'fastappliedchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-scenelayerbase",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "SceneLayerBase",
              "title": "SceneLayerBase (fastappliedchemistry/ir)",
              "kind": "type",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir",
                "fastappliedchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "SceneLayerBase"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneLayerBase } from 'fastappliedchemistry/ir';",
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
              "exampleCode": "import type { SceneLayerBase } from 'fastappliedchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-scenemetadatavalue",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "SceneMetadataValue",
              "title": "SceneMetadataValue (fastappliedchemistry/ir)",
              "kind": "type",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir",
                "fastappliedchemistry/types"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "SceneMetadataValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneMetadataValue } from 'fastappliedchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneMetadataValue } from 'fastappliedchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-scenebuilder",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "SceneBuilder",
              "title": "SceneBuilder (fastappliedchemistry/ir)",
              "kind": "type",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "SceneBuilder"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneBuilder } from 'fastappliedchemistry/ir';",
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
                    "type": "(spec: { readonly id: string; readonly from: Point2D; readonly to: Point2D; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addPolyline",
                    "type": "(spec: { readonly id: string; readonly points: readonly Point2D[]; readonly width?: number | undefined; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addRect",
                    "type": "(spec: { readonly id: string; readonly x: number; readonly y: number; readonly width: number; readonly height: number; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addCircle",
                    "type": "(spec: { readonly id: string; readonly center: Point2D; readonly radius: number; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addArrow",
                    "type": "(spec: { readonly id: string; readonly from: Point2D; readonly to: Point2D; readonly headSize?: number | undefined; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addCurvedArrow",
                    "type": "(spec: { readonly id: string; readonly from: Point2D; readonly control: Point2D; readonly to: Point2D; readonly headSize?: number | undefined; readonly doubleBarbed?: boolean | undefined; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "addText",
                    "type": "(spec: { readonly id: string; readonly at: Point2D; readonly text: string; readonly latex?: string | undefined; readonly rotationDeg?: number | undefined; readonly layerId?: string | undefined; } & PrimitiveStyle) => SceneBuilder"
                  },
                  {
                    "name": "build",
                    "type": "() => SceneIR"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilder } from 'fastappliedchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-buildsceneinput",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "BuildSceneInput",
              "title": "BuildSceneInput (fastappliedchemistry/ir)",
              "kind": "type",
              "subpath": "fastappliedchemistry/ir",
              "exportSubpaths": [
                "fastappliedchemistry/ir"
              ],
              "importSource": "/ir",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "BuildSceneInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/ir\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/ir) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/ir",
                  "purpose": "Subpath export fastappliedchemistry/ir"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BuildSceneInput } from 'fastappliedchemistry/ir';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BuildSceneInput",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BuildSceneInput } from 'fastappliedchemistry/ir';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-svgrenderoptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "SvgRenderOptions",
              "title": "SvgRenderOptions (fastappliedchemistry/svg)",
              "kind": "type",
              "subpath": "fastappliedchemistry/svg",
              "exportSubpaths": [
                "fastappliedchemistry/svg",
                "fastappliedchemistry/types"
              ],
              "importSource": "/svg",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "SvgRenderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/svg\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/svg) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/svg",
                  "purpose": "Subpath export fastappliedchemistry/svg"
                },
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SvgRenderOptions } from 'fastappliedchemistry/svg';",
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
              "exampleCode": "import type { SvgRenderOptions } from 'fastappliedchemistry/svg';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-identifier",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "Identifier",
              "title": "Identifier (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "Identifier"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Identifier } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Identifier } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-angleunit",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "AngleUnit",
              "title": "AngleUnit (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "AngleUnit"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { AngleUnit } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { AngleUnit } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-locale",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "Locale",
              "title": "Locale (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "Locale"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Locale } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Locale",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Locale } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-baseentity",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "BaseEntity",
              "title": "BaseEntity (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "BaseEntity"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BaseEntity } from 'fastappliedchemistry/types';",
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
              "exampleCode": "import type { BaseEntity } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-payload",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "Payload",
              "title": "Payload (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "Payload"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Payload } from 'fastappliedchemistry/types';",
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
              "exampleCode": "import type { Payload } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-mathvalue",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "MathValue",
              "title": "MathValue (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "MathValue"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MathValue } from 'fastappliedchemistry/types';",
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
              "exampleCode": "import type { MathValue } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-bigrat",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "BigRat",
              "title": "BigRat (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "BigRat"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BigRat } from 'fastappliedchemistry/types';",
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
              "exampleCode": "import type { BigRat } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-globalsetupoptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "GlobalSetupOptions",
              "title": "Hợp đồng kiểu GlobalSetupOptions & Context",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "GlobalSetupOptions"
              },
              "summary": "Định nghĩa cấu trúc tùy chọn locale, theme, tolerance, seed, angleUnit và precision.",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { GlobalSetupOptions } from 'fastappliedchemistry/types';",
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
              "exampleCode": "import { createContext } from 'fastappliedchemistry';\nconst ctx = createContext({ locale: 'vi', theme: 'ams-classic', precision: 3, tolerance: 1e-7 });\nreturn { contract: 'GlobalSetupOptions -> FastAppliedChemistryContext', sample: ctx };",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fastappliedchemistrycontext",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FastAppliedChemistryContext",
              "title": "FastAppliedChemistryContext (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FastAppliedChemistryContext"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FastAppliedChemistryContext } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FastAppliedChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"context\""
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
              "exampleCode": "import type { FastAppliedChemistryContext } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-errorcode",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ErrorCode",
              "title": "ErrorCode (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ErrorCode"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ErrorCode } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ErrorCode } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-errordetails",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ErrorDetails",
              "title": "ErrorDetails (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ErrorDetails"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ErrorDetails } from 'fastappliedchemistry/types';",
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
                    "name": "unknownKeys",
                    "type": "readonly string[] | undefined",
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
              "exampleCode": "import type { ErrorDetails } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-themeid",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ThemeId",
              "title": "ThemeId (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ThemeId"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeId } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeId } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-thememeta",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ThemeMeta",
              "title": "ThemeMeta (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ThemeMeta"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeMeta } from 'fastappliedchemistry/types';",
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
                    "type": "\"book\" | \"editorial\" | \"technical\" | \"presentation\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeMeta } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-themeslots",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ThemeSlots",
              "title": "ThemeSlots (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ThemeSlots"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeSlots } from 'fastappliedchemistry/types';",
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
                    "type": "readonly [string, string, string, string, string, string]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ThemeSlots } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-themespec",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ThemeSpec",
              "title": "ThemeSpec (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ThemeSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ThemeSpec } from 'fastappliedchemistry/types';",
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
              "exampleCode": "import type { ThemeSpec } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fireclass",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FireClass",
              "title": "FireClass (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FireClass"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FireClass } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FireClass",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FireClass } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fuelstate",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FuelState",
              "title": "FuelState (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FuelState"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FuelState } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FuelState",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FuelState } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-extinguishingagent",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ExtinguishingAgent",
              "title": "ExtinguishingAgent (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ExtinguishingAgent"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ExtinguishingAgent } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ExtinguishingAgent",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ExtinguishingAgent } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-combustiblefuel",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CombustibleFuel",
              "title": "CombustibleFuel (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CombustibleFuel"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CombustibleFuel } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CombustibleFuel",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "state",
                    "type": "FuelState"
                  },
                  {
                    "name": "fireClass",
                    "type": "FireClass"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "lelPct",
                    "type": "number"
                  },
                  {
                    "name": "uelPct",
                    "type": "number"
                  },
                  {
                    "name": "flashPointC",
                    "type": "number"
                  },
                  {
                    "name": "autoIgnitionC",
                    "type": "number"
                  },
                  {
                    "name": "enthalpyCombustionKJ",
                    "type": "number"
                  },
                  {
                    "name": "carbonAtoms",
                    "type": "number"
                  },
                  {
                    "name": "hydrogenAtoms",
                    "type": "number"
                  },
                  {
                    "name": "oxygenAtoms",
                    "type": "number"
                  },
                  {
                    "name": "kind",
                    "type": "\"combustible-fuel\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CombustibleFuel } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-firetriangleinput",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FireTriangleInput",
              "title": "FireTriangleInput (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FireTriangleInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FireTriangleInput } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FireTriangleInput",
                "fields": [
                  {
                    "name": "fuel",
                    "type": "CombustibleFuel"
                  },
                  {
                    "name": "fuelConcentrationPct",
                    "type": "number"
                  },
                  {
                    "name": "oxygenPct",
                    "type": "number"
                  },
                  {
                    "name": "ambientTempC",
                    "type": "number"
                  },
                  {
                    "name": "ignitionSourceTempC",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "hasSpark",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FireTriangleInput } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-explosionzone",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ExplosionZone",
              "title": "ExplosionZone (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ExplosionZone"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ExplosionZone } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ExplosionZone",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ExplosionZone } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-firetriangleresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FireTriangleResult",
              "title": "FireTriangleResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FireTriangleResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FireTriangleResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FireTriangleResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fire-triangle-analysis\""
                  },
                  {
                    "name": "fuelId",
                    "type": "string"
                  },
                  {
                    "name": "fuelName",
                    "type": "string"
                  },
                  {
                    "name": "hasFuel",
                    "type": "boolean"
                  },
                  {
                    "name": "hasOxidizer",
                    "type": "boolean"
                  },
                  {
                    "name": "hasHeat",
                    "type": "boolean"
                  },
                  {
                    "name": "ignitionPossible",
                    "type": "boolean"
                  },
                  {
                    "name": "explosionRisk",
                    "type": "boolean"
                  },
                  {
                    "name": "zone",
                    "type": "ExplosionZone"
                  },
                  {
                    "name": "lelPct",
                    "type": "number"
                  },
                  {
                    "name": "uelPct",
                    "type": "number"
                  },
                  {
                    "name": "fuelConcentrationPct",
                    "type": "number"
                  },
                  {
                    "name": "flashPointC",
                    "type": "number"
                  },
                  {
                    "name": "autoIgnitionC",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FireTriangleResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fireclassificationinput",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FireClassificationInput",
              "title": "FireClassificationInput (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FireClassificationInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FireClassificationInput } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FireClassificationInput",
                "fields": [
                  {
                    "name": "material",
                    "type": "string"
                  },
                  {
                    "name": "fireClass",
                    "type": "FireClass | undefined",
                    "optional": true
                  },
                  {
                    "name": "proposedAgent",
                    "type": "ExtinguishingAgent | undefined",
                    "optional": true
                  },
                  {
                    "name": "electricalHazard",
                    "type": "boolean | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FireClassificationInput } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-hazardwarning",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "HazardWarning",
              "title": "HazardWarning (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "HazardWarning"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HazardWarning } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HazardWarning",
                "fields": [
                  {
                    "name": "severity",
                    "type": "\"critical\" | \"warning\" | \"info\""
                  },
                  {
                    "name": "agent",
                    "type": "ExtinguishingAgent"
                  },
                  {
                    "name": "reason",
                    "type": "string"
                  },
                  {
                    "name": "reactionEquation",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HazardWarning } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fireclassificationresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FireClassificationResult",
              "title": "FireClassificationResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FireClassificationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FireClassificationResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FireClassificationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fire-classification\""
                  },
                  {
                    "name": "fireClass",
                    "type": "FireClass"
                  },
                  {
                    "name": "classDescription",
                    "type": "string"
                  },
                  {
                    "name": "recommendedAgents",
                    "type": "readonly ExtinguishingAgent[]"
                  },
                  {
                    "name": "forbiddenAgents",
                    "type": "readonly ExtinguishingAgent[]"
                  },
                  {
                    "name": "proposedAgentSafe",
                    "type": "boolean | null"
                  },
                  {
                    "name": "warnings",
                    "type": "readonly HazardWarning[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FireClassificationResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-combustionexplosionoptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CombustionExplosionOptions",
              "title": "CombustionExplosionOptions (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CombustionExplosionOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CombustionExplosionOptions } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CombustionExplosionOptions",
                "fields": [
                  {
                    "name": "massGrams",
                    "type": "number"
                  },
                  {
                    "name": "chamberVolumeLiters",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "initialTempC",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "initialPressureAtm",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "particleDiameterMicron",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "turbulenceFactor",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CombustionExplosionOptions } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-combustionexplosionresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CombustionExplosionResult",
              "title": "CombustionExplosionResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CombustionExplosionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CombustionExplosionResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CombustionExplosionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"combustion-explosion\""
                  },
                  {
                    "name": "fuelName",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "balancedEquation",
                    "type": "string"
                  },
                  {
                    "name": "molesBurned",
                    "type": "MathValue"
                  },
                  {
                    "name": "heatReleasedKJ",
                    "type": "MathValue"
                  },
                  {
                    "name": "o2RequiredMol",
                    "type": "MathValue"
                  },
                  {
                    "name": "airVolumeSTP_L",
                    "type": "MathValue"
                  },
                  {
                    "name": "productGasMol",
                    "type": "MathValue"
                  },
                  {
                    "name": "estimatedPeakTempK",
                    "type": "MathValue"
                  },
                  {
                    "name": "estimatedPeakPressureAtm",
                    "type": "MathValue"
                  },
                  {
                    "name": "overpressureBar",
                    "type": "MathValue"
                  },
                  {
                    "name": "dustExplosionIndex",
                    "type": "string"
                  },
                  {
                    "name": "rateFactors",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CombustionExplosionResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fertilizercategory",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FertilizerCategory",
              "title": "FertilizerCategory (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FertilizerCategory"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FertilizerCategory } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FertilizerCategory",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FertilizerCategory } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fertilizerphnature",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FertilizerPhNature",
              "title": "FertilizerPhNature (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FertilizerPhNature"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FertilizerPhNature } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FertilizerPhNature",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FertilizerPhNature } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fertilizer",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "Fertilizer",
              "title": "Fertilizer (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "Fertilizer"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Fertilizer } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Fertilizer",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "chemicalFormula",
                    "type": "string"
                  },
                  {
                    "name": "category",
                    "type": "FertilizerCategory"
                  },
                  {
                    "name": "purityPct",
                    "type": "number"
                  },
                  {
                    "name": "nPct",
                    "type": "number"
                  },
                  {
                    "name": "p2o5Pct",
                    "type": "number"
                  },
                  {
                    "name": "k2oPct",
                    "type": "number"
                  },
                  {
                    "name": "phNature",
                    "type": "FertilizerPhNature"
                  },
                  {
                    "name": "containsAmmonium",
                    "type": "boolean"
                  },
                  {
                    "name": "containsNitrate",
                    "type": "boolean"
                  },
                  {
                    "name": "containsWaterSolublePhosphate",
                    "type": "boolean"
                  },
                  {
                    "name": "containsLimeOrAlkali",
                    "type": "boolean"
                  },
                  {
                    "name": "pricePerKg",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"fertilizer\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Fertilizer } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fertilizernutritionresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FertilizerNutritionResult",
              "title": "FertilizerNutritionResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FertilizerNutritionResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FertilizerNutritionResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FertilizerNutritionResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fertilizer-nutrition\""
                  },
                  {
                    "name": "fertilizerId",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "purityPct",
                    "type": "number"
                  },
                  {
                    "name": "nPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "p2o5Pct",
                    "type": "MathValue"
                  },
                  {
                    "name": "k2oPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "totalNutritionPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "gradeLabel",
                    "type": "string"
                  },
                  {
                    "name": "classification",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FertilizerNutritionResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-npkblendinput",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "NpkBlendInput",
              "title": "NpkBlendInput (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "NpkBlendInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { NpkBlendInput } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "NpkBlendInput",
                "fields": [
                  {
                    "name": "nitrogenSource",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "phosphorusSource",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "potassiumSource",
                    "type": "Fertilizer"
                  },
                  {
                    "name": "targetN_Kg",
                    "type": "number"
                  },
                  {
                    "name": "targetP2O5_Kg",
                    "type": "number"
                  },
                  {
                    "name": "targetK2O_Kg",
                    "type": "number"
                  },
                  {
                    "name": "totalBatchKg",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { NpkBlendInput } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-npkblendresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "NpkBlendResult",
              "title": "NpkBlendResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "NpkBlendResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { NpkBlendResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "NpkBlendResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"npk-blend\""
                  },
                  {
                    "name": "feasible",
                    "type": "boolean"
                  },
                  {
                    "name": "components",
                    "type": "readonly { readonly fertilizerId: string; readonly name: string; readonly massKg: number; readonly massFractionPct: number; }[]"
                  },
                  {
                    "name": "fillerMassKg",
                    "type": "number"
                  },
                  {
                    "name": "totalMassKg",
                    "type": "number"
                  },
                  {
                    "name": "achievedN_Pct",
                    "type": "MathValue"
                  },
                  {
                    "name": "achievedP2O5_Pct",
                    "type": "MathValue"
                  },
                  {
                    "name": "achievedK2O_Pct",
                    "type": "MathValue"
                  },
                  {
                    "name": "npkRatio",
                    "type": "string"
                  },
                  {
                    "name": "warnings",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { NpkBlendResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fertilizerincompatibility",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FertilizerIncompatibility",
              "title": "FertilizerIncompatibility (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FertilizerIncompatibility"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FertilizerIncompatibility } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FertilizerIncompatibility",
                "fields": [
                  {
                    "name": "pair",
                    "type": "readonly [string, string]"
                  },
                  {
                    "name": "severity",
                    "type": "\"critical\" | \"caution\""
                  },
                  {
                    "name": "mechanism",
                    "type": "string"
                  },
                  {
                    "name": "reactionEquation",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "recommendation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FertilizerIncompatibility } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fertilizercompatibilityresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FertilizerCompatibilityResult",
              "title": "FertilizerCompatibilityResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FertilizerCompatibilityResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FertilizerCompatibilityResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FertilizerCompatibilityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fertilizer-compatibility\""
                  },
                  {
                    "name": "compatible",
                    "type": "boolean"
                  },
                  {
                    "name": "checkedCount",
                    "type": "number"
                  },
                  {
                    "name": "issues",
                    "type": "readonly FertilizerIncompatibility[]"
                  },
                  {
                    "name": "summary",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FertilizerCompatibilityResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-cropfertilizerplaninput",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CropFertilizerPlanInput",
              "title": "CropFertilizerPlanInput (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CropFertilizerPlanInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CropFertilizerPlanInput } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CropFertilizerPlanInput",
                "fields": [
                  {
                    "name": "cropName",
                    "type": "string"
                  },
                  {
                    "name": "areaHectares",
                    "type": "number"
                  },
                  {
                    "name": "targetN_KgPerHa",
                    "type": "number"
                  },
                  {
                    "name": "targetP2O5_KgPerHa",
                    "type": "number"
                  },
                  {
                    "name": "targetK2O_KgPerHa",
                    "type": "number"
                  },
                  {
                    "name": "soilRainfallMmPerYear",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "fertilizers",
                    "type": "readonly [Fertilizer, Fertilizer, Fertilizer]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CropFertilizerPlanInput } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-cropfertilizerplanresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CropFertilizerPlanResult",
              "title": "CropFertilizerPlanResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CropFertilizerPlanResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CropFertilizerPlanResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CropFertilizerPlanResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"crop-fertilizer-plan\""
                  },
                  {
                    "name": "cropName",
                    "type": "string"
                  },
                  {
                    "name": "areaHectares",
                    "type": "number"
                  },
                  {
                    "name": "totalN_Kg",
                    "type": "MathValue"
                  },
                  {
                    "name": "totalP2O5_Kg",
                    "type": "MathValue"
                  },
                  {
                    "name": "totalK2O_Kg",
                    "type": "MathValue"
                  },
                  {
                    "name": "recommendedDoses",
                    "type": "readonly { readonly fertilizerName: string; readonly massKg: number; readonly kgPerHa: number; }[]"
                  },
                  {
                    "name": "nitrateLeachingRisk",
                    "type": "\"moderate\" | \"low\" | \"high\""
                  },
                  {
                    "name": "eutrophicationRisk",
                    "type": "\"moderate\" | \"low\" | \"high\""
                  },
                  {
                    "name": "environmentalNotes",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CropFertilizerPlanResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-crudeoilfeed",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CrudeOilFeed",
              "title": "CrudeOilFeed (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CrudeOilFeed"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CrudeOilFeed } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CrudeOilFeed",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "apiGravity",
                    "type": "number"
                  },
                  {
                    "name": "sulfurPct",
                    "type": "number"
                  },
                  {
                    "name": "massTonnes",
                    "type": "number"
                  },
                  {
                    "name": "yieldsPct",
                    "type": "Readonly<Record<string, number>> | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"crude-oil-feed\""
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
              "exampleCode": "import type { CrudeOilFeed } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-distillationfraction",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "DistillationFraction",
              "title": "DistillationFraction (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "DistillationFraction"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { DistillationFraction } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DistillationFraction",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "boilingRangeC",
                    "type": "readonly [number, number]"
                  },
                  {
                    "name": "carbonRange",
                    "type": "string"
                  },
                  {
                    "name": "yieldPct",
                    "type": "number"
                  },
                  {
                    "name": "massTonnes",
                    "type": "number"
                  },
                  {
                    "name": "trayLevel",
                    "type": "number"
                  },
                  {
                    "name": "primaryUses",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { DistillationFraction } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fractionaldistillationresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FractionalDistillationResult",
              "title": "FractionalDistillationResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FractionalDistillationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FractionalDistillationResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FractionalDistillationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"fractional-distillation\""
                  },
                  {
                    "name": "feedName",
                    "type": "string"
                  },
                  {
                    "name": "apiGravity",
                    "type": "number"
                  },
                  {
                    "name": "crudeGrade",
                    "type": "\"light\" | \"medium\" | \"heavy\""
                  },
                  {
                    "name": "sulfurClass",
                    "type": "\"sweet\" | \"sour\""
                  },
                  {
                    "name": "totalMassTonnes",
                    "type": "number"
                  },
                  {
                    "name": "furnaceTempC",
                    "type": "number"
                  },
                  {
                    "name": "fractions",
                    "type": "readonly DistillationFraction[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FractionalDistillationResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-refiningprocesstype",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "RefiningProcessType",
              "title": "RefiningProcessType (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "RefiningProcessType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RefiningProcessType } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RefiningProcessType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RefiningProcessType } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-refiningprocessinput",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "RefiningProcessInput",
              "title": "RefiningProcessInput (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "RefiningProcessInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RefiningProcessInput } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RefiningProcessInput",
                "fields": [
                  {
                    "name": "feedMassTonnes",
                    "type": "number"
                  },
                  {
                    "name": "feedCarbonLength",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "sulfurPct",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "initialOctane",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "temperatureC",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "catalyst",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RefiningProcessInput } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-refiningprocessresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "RefiningProcessResult",
              "title": "RefiningProcessResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "RefiningProcessResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { RefiningProcessResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "RefiningProcessResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"refining-process\""
                  },
                  {
                    "name": "processType",
                    "type": "RefiningProcessType"
                  },
                  {
                    "name": "processLabel",
                    "type": "string"
                  },
                  {
                    "name": "conditions",
                    "type": "string"
                  },
                  {
                    "name": "representativeReaction",
                    "type": "string"
                  },
                  {
                    "name": "feedMassTonnes",
                    "type": "number"
                  },
                  {
                    "name": "gasolineYieldPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "octaneGain",
                    "type": "MathValue"
                  },
                  {
                    "name": "resultingOctane",
                    "type": "MathValue"
                  },
                  {
                    "name": "sulfurRemovedPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "h2ConsumedOrProducedKg",
                    "type": "MathValue"
                  },
                  {
                    "name": "productDistribution",
                    "type": "readonly { readonly product: string; readonly pct: number; readonly massTonnes: number; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { RefiningProcessResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-fuelblendcomponent",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "FuelBlendComponent",
              "title": "FuelBlendComponent (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "FuelBlendComponent"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { FuelBlendComponent } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "FuelBlendComponent",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "volumePct",
                    "type": "number"
                  },
                  {
                    "name": "octaneNumber",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "densityKgPerL",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "carbonMassFraction",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { FuelBlendComponent } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-octanebiofueloptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "OctaneBiofuelOptions",
              "title": "OctaneBiofuelOptions (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "OctaneBiofuelOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { OctaneBiofuelOptions } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OctaneBiofuelOptions",
                "fields": [
                  {
                    "name": "fuelConsumptionLPer100Km",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "distanceKm",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "fuelVolumeLiters",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { OctaneBiofuelOptions } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-octanebiofuelresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "OctaneBiofuelResult",
              "title": "OctaneBiofuelResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "OctaneBiofuelResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { OctaneBiofuelResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OctaneBiofuelResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"octane-biofuel\""
                  },
                  {
                    "name": "blendLabel",
                    "type": "string"
                  },
                  {
                    "name": "isBiofuel",
                    "type": "boolean"
                  },
                  {
                    "name": "ethanolPct",
                    "type": "number"
                  },
                  {
                    "name": "researchOctaneNumber",
                    "type": "MathValue"
                  },
                  {
                    "name": "antiKnockGrade",
                    "type": "string"
                  },
                  {
                    "name": "co2PerLiterKg",
                    "type": "MathValue"
                  },
                  {
                    "name": "totalCo2Kg",
                    "type": "MathValue"
                  },
                  {
                    "name": "co2ReductionVsPureGasolinePct",
                    "type": "MathValue"
                  },
                  {
                    "name": "components",
                    "type": "readonly { readonly name: string; readonly volumePct: number; readonly octane: number; readonly co2KgPerL: number; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { OctaneBiofuelResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-bondcleavagetype",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "BondCleavageType",
              "title": "BondCleavageType (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "BondCleavageType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BondCleavageType } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BondCleavageType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BondCleavageType } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-intermediatetype",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "IntermediateType",
              "title": "IntermediateType (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "IntermediateType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { IntermediateType } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "IntermediateType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { IntermediateType } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-carbondegree",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CarbonDegree",
              "title": "CarbonDegree (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CarbonDegree"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CarbonDegree } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CarbonDegree",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CarbonDegree } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-organicspeciesspec",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "OrganicSpeciesSpec",
              "title": "OrganicSpeciesSpec (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "OrganicSpeciesSpec"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { OrganicSpeciesSpec } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OrganicSpeciesSpec",
                "fields": [
                  {
                    "name": "label",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "intermediateType",
                    "type": "IntermediateType"
                  },
                  {
                    "name": "degree",
                    "type": "CarbonDegree"
                  },
                  {
                    "name": "alphaHydrogens",
                    "type": "number"
                  },
                  {
                    "name": "electronDonatingGroups",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "electronWithdrawingGroups",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "resonanceStructures",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { OrganicSpeciesSpec } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-organicsubstrate",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "OrganicSubstrate",
              "title": "OrganicSubstrate (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "OrganicSubstrate"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { OrganicSubstrate } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OrganicSubstrate",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "degree",
                    "type": "CarbonDegree"
                  },
                  {
                    "name": "functionalGroup",
                    "type": "\"alkane\" | \"alkene\" | \"haloalkane\" | \"arene\" | \"carbonyl\""
                  },
                  {
                    "name": "substituent",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "leavingGroup",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "nucleophileOrReagent",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "solvent",
                    "type": "\"polar-protic\" | \"polar-aprotic\" | \"nonpolar\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"organic-substrate\""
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
              "exampleCode": "import type { OrganicSubstrate } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-bondcleavagestabilityresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "BondCleavageStabilityResult",
              "title": "BondCleavageStabilityResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "BondCleavageStabilityResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BondCleavageStabilityResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BondCleavageStabilityResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"bond-cleavage-stability\""
                  },
                  {
                    "name": "cleavageType",
                    "type": "BondCleavageType"
                  },
                  {
                    "name": "intermediateType",
                    "type": "IntermediateType"
                  },
                  {
                    "name": "rankedSpecies",
                    "type": "readonly { readonly rank: number; readonly label: string; readonly formula: string; readonly stabilityScore: number; readonly hyperconjugationCount: number; readonly factors: readonly string[]; }[]"
                  },
                  {
                    "name": "orderExpression",
                    "type": "string"
                  },
                  {
                    "name": "electronicSummary",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BondCleavageStabilityResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-mechanismkind",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "MechanismKind",
              "title": "MechanismKind (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "MechanismKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MechanismKind } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MechanismKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MechanismKind } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-mechanismstep",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "MechanismStep",
              "title": "MechanismStep (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "MechanismStep"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MechanismStep } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MechanismStep",
                "fields": [
                  {
                    "name": "stepNumber",
                    "type": "number"
                  },
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "equation",
                    "type": "string"
                  },
                  {
                    "name": "rateDetermining",
                    "type": "boolean"
                  },
                  {
                    "name": "arrowFlow",
                    "type": "string"
                  },
                  {
                    "name": "intermediate",
                    "type": "string"
                  },
                  {
                    "name": "description",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MechanismStep } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-organicmechanisminput",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "OrganicMechanismInput",
              "title": "OrganicMechanismInput (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "OrganicMechanismInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { OrganicMechanismInput } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OrganicMechanismInput",
                "fields": [
                  {
                    "name": "substrate",
                    "type": "OrganicSubstrate"
                  },
                  {
                    "name": "reagent",
                    "type": "string"
                  },
                  {
                    "name": "condition",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { OrganicMechanismInput } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-organicmechanismresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "OrganicMechanismResult",
              "title": "OrganicMechanismResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "OrganicMechanismResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { OrganicMechanismResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "OrganicMechanismResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"organic-mechanism\""
                  },
                  {
                    "name": "mechanism",
                    "type": "MechanismKind"
                  },
                  {
                    "name": "mechanismName",
                    "type": "string"
                  },
                  {
                    "name": "substrateName",
                    "type": "string"
                  },
                  {
                    "name": "reagent",
                    "type": "string"
                  },
                  {
                    "name": "rateLaw",
                    "type": "string"
                  },
                  {
                    "name": "stereochemistry",
                    "type": "string"
                  },
                  {
                    "name": "selectivityRule",
                    "type": "string"
                  },
                  {
                    "name": "majorProduct",
                    "type": "string"
                  },
                  {
                    "name": "directingEffect",
                    "type": "\"ortho/para\" | \"meta\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "steps",
                    "type": "readonly MechanismStep[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { OrganicMechanismResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-ligandfieldstrength",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "LigandFieldStrength",
              "title": "LigandFieldStrength (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "LigandFieldStrength"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LigandFieldStrength } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LigandFieldStrength",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LigandFieldStrength } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-complexgeometry",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ComplexGeometry",
              "title": "ComplexGeometry (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ComplexGeometry"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ComplexGeometry } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ComplexGeometry",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ComplexGeometry } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-hybridizationtype",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "HybridizationType",
              "title": "HybridizationType (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "HybridizationType"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HybridizationType } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "HybridizationType",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HybridizationType } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-coordinationcomplex",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CoordinationComplex",
              "title": "CoordinationComplex (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CoordinationComplex"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CoordinationComplex } from 'fastappliedchemistry/types';",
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
                    "name": "dElectrons",
                    "type": "number"
                  },
                  {
                    "name": "ligand",
                    "type": "string"
                  },
                  {
                    "name": "ligandFieldStrength",
                    "type": "LigandFieldStrength"
                  },
                  {
                    "name": "coordinationNumber",
                    "type": "2 | 4 | 6"
                  },
                  {
                    "name": "denticity",
                    "type": "number"
                  },
                  {
                    "name": "deltaSplittingCm1",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "pairingEnergyCm1",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "logBeta",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"coordination-complex\""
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
              "exampleCode": "import type { CoordinationComplex } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-complexvbresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ComplexVBResult",
              "title": "ComplexVBResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ComplexVBResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ComplexVBResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ComplexVBResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"complex-vb-analysis\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "centralMetalIon",
                    "type": "string"
                  },
                  {
                    "name": "dElectrons",
                    "type": "number"
                  },
                  {
                    "name": "hybridization",
                    "type": "HybridizationType"
                  },
                  {
                    "name": "geometry",
                    "type": "ComplexGeometry"
                  },
                  {
                    "name": "orbitalType",
                    "type": "\"inner-orbital\" | \"outer-orbital\" | \"standard\""
                  },
                  {
                    "name": "unpairedElectrons",
                    "type": "number"
                  },
                  {
                    "name": "magnetism",
                    "type": "\"paramagnetic\" | \"diamagnetic\""
                  },
                  {
                    "name": "spinOnlyMagneticMomentBM",
                    "type": "MathValue"
                  },
                  {
                    "name": "explanation",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ComplexVBResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-complexcftresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ComplexCFTResult",
              "title": "ComplexCFTResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ComplexCFTResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ComplexCFTResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ComplexCFTResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"complex-cft-analysis\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "geometry",
                    "type": "\"tetrahedral\" | \"square-planar\" | \"octahedral\""
                  },
                  {
                    "name": "spinState",
                    "type": "\"high-spin\" | \"low-spin\" | \"unique\""
                  },
                  {
                    "name": "dElectrons",
                    "type": "number"
                  },
                  {
                    "name": "configuration",
                    "type": "string"
                  },
                  {
                    "name": "lowerOrbitalsElectrons",
                    "type": "number"
                  },
                  {
                    "name": "upperOrbitalsElectrons",
                    "type": "number"
                  },
                  {
                    "name": "unpairedElectrons",
                    "type": "number"
                  },
                  {
                    "name": "deltaCm1",
                    "type": "MathValue"
                  },
                  {
                    "name": "deltaKJPerMol",
                    "type": "MathValue"
                  },
                  {
                    "name": "cfseInDelta",
                    "type": "MathValue"
                  },
                  {
                    "name": "cfseKJPerMol",
                    "type": "MathValue"
                  },
                  {
                    "name": "absorbedWavelengthNm",
                    "type": "MathValue"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ComplexCFTResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-complexequilibriuminput",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ComplexEquilibriumInput",
              "title": "ComplexEquilibriumInput (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ComplexEquilibriumInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ComplexEquilibriumInput } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ComplexEquilibriumInput",
                "fields": [
                  {
                    "name": "metalName",
                    "type": "string"
                  },
                  {
                    "name": "ligandName",
                    "type": "string"
                  },
                  {
                    "name": "metalConcentrationM",
                    "type": "number"
                  },
                  {
                    "name": "ligandConcentrationM",
                    "type": "number"
                  },
                  {
                    "name": "stoichiometryN",
                    "type": "number"
                  },
                  {
                    "name": "logBeta",
                    "type": "number"
                  },
                  {
                    "name": "isChelate",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "analyteVolumeMl",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ComplexEquilibriumInput } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-complexequilibriumresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ComplexEquilibriumResult",
              "title": "ComplexEquilibriumResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ComplexEquilibriumResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ComplexEquilibriumResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ComplexEquilibriumResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"complex-equilibrium\""
                  },
                  {
                    "name": "complexFormula",
                    "type": "string"
                  },
                  {
                    "name": "logBeta",
                    "type": "number"
                  },
                  {
                    "name": "betaValue",
                    "type": "MathValue"
                  },
                  {
                    "name": "freeMetalConcentrationM",
                    "type": "MathValue"
                  },
                  {
                    "name": "complexConcentrationM",
                    "type": "MathValue"
                  },
                  {
                    "name": "pM",
                    "type": "MathValue"
                  },
                  {
                    "name": "formationPct",
                    "type": "MathValue"
                  },
                  {
                    "name": "chelateStabilization",
                    "type": "string"
                  },
                  {
                    "name": "equivalenceVolumeMl",
                    "type": "MathValue | undefined",
                    "optional": true
                  },
                  {
                    "name": "applications",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ComplexEquilibriumResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-titrationkind",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "TitrationKind",
              "title": "TitrationKind (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "TitrationKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { TitrationKind } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TitrationKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TitrationKind } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-titrationexperiment",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "TitrationExperiment",
              "title": "TitrationExperiment (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "TitrationExperiment"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { TitrationExperiment } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TitrationExperiment",
                "fields": [
                  {
                    "name": "kindType",
                    "type": "TitrationKind"
                  },
                  {
                    "name": "analyteName",
                    "type": "string"
                  },
                  {
                    "name": "titrantName",
                    "type": "string"
                  },
                  {
                    "name": "analyteVolumeMl",
                    "type": "number"
                  },
                  {
                    "name": "analyteConcentrationM",
                    "type": "number"
                  },
                  {
                    "name": "titrantConcentrationM",
                    "type": "number"
                  },
                  {
                    "name": "pKa",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "maxTitrantVolumeMl",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "trialsMl",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "kind",
                    "type": "\"titration-experiment\""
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
              "exampleCode": "import type { TitrationExperiment } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-titrationpoint",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "TitrationPoint",
              "title": "TitrationPoint (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "TitrationPoint"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { TitrationPoint } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TitrationPoint",
                "fields": [
                  {
                    "name": "volumeMl",
                    "type": "number"
                  },
                  {
                    "name": "yValue",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TitrationPoint } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-titrationcurveresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "TitrationCurveResult",
              "title": "TitrationCurveResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "TitrationCurveResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { TitrationCurveResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "TitrationCurveResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"titration-curve\""
                  },
                  {
                    "name": "experimentId",
                    "type": "string"
                  },
                  {
                    "name": "kindType",
                    "type": "TitrationKind"
                  },
                  {
                    "name": "yAxisLabel",
                    "type": "string"
                  },
                  {
                    "name": "equivalenceVolumeMl",
                    "type": "MathValue"
                  },
                  {
                    "name": "equivalenceYValue",
                    "type": "MathValue"
                  },
                  {
                    "name": "recommendedIndicator",
                    "type": "string"
                  },
                  {
                    "name": "points",
                    "type": "readonly TitrationPoint[]"
                  },
                  {
                    "name": "trialStats",
                    "type": "{ readonly meanMl: MathValue; readonly stdDevMl: MathValue; readonly relativeErrorPct: MathValue; } | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { TitrationCurveResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-labexperimentkind",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "LabExperimentKind",
              "title": "LabExperimentKind (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "LabExperimentKind"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LabExperimentKind } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LabExperimentKind",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LabExperimentKind } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-labexperimentinput",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "LabExperimentInput",
              "title": "LabExperimentInput (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "LabExperimentInput"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LabExperimentInput } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LabExperimentInput",
                "fields": [
                  {
                    "name": "kind",
                    "type": "LabExperimentKind"
                  },
                  {
                    "name": "acidMol",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "alcoholMol",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "equilibriumK",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "esterFormula",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "esterMassGrams",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "naohMol",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "measuredValues",
                    "type": "readonly number[] | undefined",
                    "optional": true
                  },
                  {
                    "name": "trueValue",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "chemicalName",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "observedTest",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LabExperimentInput } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-labexperimentresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "LabExperimentResult",
              "title": "LabExperimentResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "LabExperimentResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { LabExperimentResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "LabExperimentResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"lab-experiment\""
                  },
                  {
                    "name": "experimentKind",
                    "type": "LabExperimentKind"
                  },
                  {
                    "name": "title",
                    "type": "string"
                  },
                  {
                    "name": "primaryMetric",
                    "type": "MathValue"
                  },
                  {
                    "name": "secondaryMetric",
                    "type": "MathValue | undefined",
                    "optional": true
                  },
                  {
                    "name": "procedureSteps",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "ghsPictograms",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "safetyPrecautions",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "conclusions",
                    "type": "readonly string[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { LabExperimentResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-balancedequationresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "BalancedEquationResult",
              "title": "BalancedEquationResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "BalancedEquationResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { BalancedEquationResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "BalancedEquationResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"balanced-equation\""
                  },
                  {
                    "name": "input",
                    "type": "string"
                  },
                  {
                    "name": "balanced",
                    "type": "string"
                  },
                  {
                    "name": "reactants",
                    "type": "readonly { readonly formula: string; readonly coefficient: number; }[]"
                  },
                  {
                    "name": "products",
                    "type": "readonly { readonly formula: string; readonly coefficient: number; }[]"
                  },
                  {
                    "name": "coefficientsRat",
                    "type": "readonly BigRat[]"
                  },
                  {
                    "name": "elementsConserved",
                    "type": "readonly string[]"
                  },
                  {
                    "name": "method",
                    "type": "\"linear-algebra-nullspace-bigrat\""
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { BalancedEquationResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-molecularmassresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "MolecularMassResult",
              "title": "MolecularMassResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "MolecularMassResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MolecularMassResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MolecularMassResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"molecular-mass\""
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "averageMass",
                    "type": "MathValue"
                  },
                  {
                    "name": "monoisotopicMass",
                    "type": "MathValue"
                  },
                  {
                    "name": "atomCounts",
                    "type": "Readonly<Record<string, number>>"
                  },
                  {
                    "name": "elementalCompositionPct",
                    "type": "readonly { readonly element: string; readonly count: number; readonly massPct: number; }[]"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MolecularMassResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-moleculegraph",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "MoleculeGraph",
              "title": "MoleculeGraph (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "MoleculeGraph"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MoleculeGraph } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MoleculeGraph",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "smiles",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "atoms",
                    "type": "readonly { readonly index: number; readonly element: string; readonly implicitH?: number | undefined; }[]"
                  },
                  {
                    "name": "bonds",
                    "type": "readonly { readonly from: number; readonly to: number; readonly order: 2 | 1 | 3 | 1.5; }[]"
                  },
                  {
                    "name": "kind",
                    "type": "\"molecule-graph\""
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
              "exampleCode": "import type { MoleculeGraph } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-moleculargraphanalysisresult",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "MolecularGraphAnalysisResult",
              "title": "MolecularGraphAnalysisResult (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "MolecularGraphAnalysisResult"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { MolecularGraphAnalysisResult } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "MolecularGraphAnalysisResult",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"molecular-graph-analysis\""
                  },
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "smiles",
                    "type": "string"
                  },
                  {
                    "name": "molecularFormula",
                    "type": "string"
                  },
                  {
                    "name": "heavyAtomCount",
                    "type": "number"
                  },
                  {
                    "name": "bondCount",
                    "type": "number"
                  },
                  {
                    "name": "ringCount",
                    "type": "number"
                  },
                  {
                    "name": "degreeOfUnsaturation",
                    "type": "number"
                  },
                  {
                    "name": "vertexDegrees",
                    "type": "readonly number[]"
                  },
                  {
                    "name": "maxDegree",
                    "type": "number"
                  },
                  {
                    "name": "wienerIndex",
                    "type": "number"
                  },
                  {
                    "name": "isAromatic",
                    "type": "boolean"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { MolecularGraphAnalysisResult } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-point2d",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "Point2D",
              "title": "Point2D (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "Point2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Point2D } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { Point2D } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-bounds2d",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "Bounds2D",
              "title": "Bounds2D (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "Bounds2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Bounds2D } from 'fastappliedchemistry/types';",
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
              "exampleCode": "import type { Bounds2D } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-viewport2d",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "Viewport2D",
              "title": "Viewport2D (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "Viewport2D"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { Viewport2D } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "Viewport2D",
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
              "exampleCode": "import type { Viewport2D } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-scenelatexlabel",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "SceneLatexLabel",
              "title": "SceneLatexLabel (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "SceneLatexLabel"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneLatexLabel } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "SceneLatexLabel",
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
                    "name": "layerId",
                    "type": "string"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneLatexLabel } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-primitivestyle",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "PrimitiveStyle",
              "title": "PrimitiveStyle (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "PrimitiveStyle"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { PrimitiveStyle } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "PrimitiveStyle",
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
                    "name": "strokeDasharray",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "opacity",
                    "type": "number | undefined",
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
                    "name": "fontFamily",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "textAnchor",
                    "type": "\"start\" | \"end\" | \"middle\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "dominantBaseline",
                    "type": "\"hanging\" | \"middle\" | \"alphabetic\" | \"auto\" | undefined",
                    "optional": true
                  },
                  {
                    "name": "cornerRadius",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { PrimitiveStyle } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-sceneprimitive",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "ScenePrimitive",
              "title": "ScenePrimitive (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "ScenePrimitive"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { ScenePrimitive } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { ScenePrimitive } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-scenebuilderoptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "SceneBuilderOptions",
              "title": "SceneBuilderOptions (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "SceneBuilderOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SceneBuilderOptions } from 'fastappliedchemistry/types';",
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
                    "name": "bounds",
                    "type": "Bounds2D | undefined",
                    "optional": true
                  },
                  {
                    "name": "padding",
                    "type": "Partial<{ readonly top: number; readonly right: number; readonly bottom: number; readonly left: number; }> | undefined",
                    "optional": true
                  },
                  {
                    "name": "metadata",
                    "type": "Readonly<Record<string, SceneMetadataValue>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SceneBuilderOptions } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-hittestmatch",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "HitTestMatch",
              "title": "HitTestMatch (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "HitTestMatch"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { HitTestMatch } from 'fastappliedchemistry/types';",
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
                    "type": "\"line\" | \"polyline\" | \"polygon\" | \"rect\" | \"circle\" | \"ellipse\" | \"arrow\" | \"curved-arrow\" | \"text\""
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { HitTestMatch } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-datatablecolumn",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "DataTableColumn",
              "title": "DataTableColumn (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "DataTableColumn"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { DataTableColumn } from 'fastappliedchemistry/types';",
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
                    "type": "\"left\" | \"right\" | \"center\" | undefined",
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
              "exampleCode": "import type { DataTableColumn } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-datatable",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "DataTable",
              "title": "DataTable (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "DataTable"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { DataTable } from 'fastappliedchemistry/types';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "DataTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "\"data-table\""
                  },
                  {
                    "name": "title",
                    "type": "string"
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
              "exampleCode": "import type { DataTable } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-serializedenvelope",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "SerializedEnvelope",
              "title": "SerializedEnvelope (fastappliedchemistry/types)",
              "kind": "type",
              "subpath": "fastappliedchemistry/types",
              "exportSubpaths": [
                "fastappliedchemistry/types"
              ],
              "importSource": "/types",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "SerializedEnvelope"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry/types\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry/types) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry/types",
                  "purpose": "Subpath export fastappliedchemistry/types"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { SerializedEnvelope } from 'fastappliedchemistry/types';",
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
                    "type": "\"fastappliedchemistry\""
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { SerializedEnvelope } from 'fastappliedchemistry/types';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-createcombustiblefueloptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CreateCombustibleFuelOptions",
              "title": "CreateCombustibleFuelOptions (fastappliedchemistry)",
              "kind": "type",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CreateCombustibleFuelOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CreateCombustibleFuelOptions } from 'fastappliedchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CreateCombustibleFuelOptions",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "state",
                    "type": "FuelState"
                  },
                  {
                    "name": "fireClass",
                    "type": "FireClass"
                  },
                  {
                    "name": "molarMass",
                    "type": "number"
                  },
                  {
                    "name": "lelPct",
                    "type": "number"
                  },
                  {
                    "name": "uelPct",
                    "type": "number"
                  },
                  {
                    "name": "flashPointC",
                    "type": "number"
                  },
                  {
                    "name": "autoIgnitionC",
                    "type": "number"
                  },
                  {
                    "name": "enthalpyCombustionKJ",
                    "type": "number"
                  },
                  {
                    "name": "carbonAtoms",
                    "type": "number"
                  },
                  {
                    "name": "hydrogenAtoms",
                    "type": "number"
                  },
                  {
                    "name": "oxygenAtoms",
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
              "exampleCode": "import type { CreateCombustibleFuelOptions } from 'fastappliedchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-createfertilizeroptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CreateFertilizerOptions",
              "title": "CreateFertilizerOptions (fastappliedchemistry)",
              "kind": "type",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CreateFertilizerOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CreateFertilizerOptions } from 'fastappliedchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CreateFertilizerOptions",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "chemicalFormula",
                    "type": "string"
                  },
                  {
                    "name": "category",
                    "type": "FertilizerCategory"
                  },
                  {
                    "name": "purityPct",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "nPct",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "p2o5Pct",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "k2oPct",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "phNature",
                    "type": "FertilizerPhNature | undefined",
                    "optional": true
                  },
                  {
                    "name": "containsAmmonium",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "containsNitrate",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "containsWaterSolublePhosphate",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "containsLimeOrAlkali",
                    "type": "boolean | undefined",
                    "optional": true
                  },
                  {
                    "name": "pricePerKg",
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
              "exampleCode": "import type { CreateFertilizerOptions } from 'fastappliedchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-createcrudeoilfeedoptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CreateCrudeOilFeedOptions",
              "title": "CreateCrudeOilFeedOptions (fastappliedchemistry)",
              "kind": "type",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CreateCrudeOilFeedOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CreateCrudeOilFeedOptions } from 'fastappliedchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CreateCrudeOilFeedOptions",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "apiGravity",
                    "type": "number"
                  },
                  {
                    "name": "sulfurPct",
                    "type": "number"
                  },
                  {
                    "name": "massTonnes",
                    "type": "number"
                  },
                  {
                    "name": "yieldsPct",
                    "type": "Readonly<Record<string, number>> | undefined",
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
              "exampleCode": "import type { CreateCrudeOilFeedOptions } from 'fastappliedchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-createorganicsubstrateoptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CreateOrganicSubstrateOptions",
              "title": "CreateOrganicSubstrateOptions (fastappliedchemistry)",
              "kind": "type",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CreateOrganicSubstrateOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CreateOrganicSubstrateOptions } from 'fastappliedchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CreateOrganicSubstrateOptions",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "degree",
                    "type": "CarbonDegree"
                  },
                  {
                    "name": "functionalGroup",
                    "type": "\"alkane\" | \"alkene\" | \"haloalkane\" | \"arene\" | \"carbonyl\""
                  },
                  {
                    "name": "substituent",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "leavingGroup",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "nucleophileOrReagent",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "solvent",
                    "type": "\"polar-protic\" | \"polar-aprotic\" | \"nonpolar\" | undefined",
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
              "exampleCode": "import type { CreateOrganicSubstrateOptions } from 'fastappliedchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-createcoordinationcomplexoptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CreateCoordinationComplexOptions",
              "title": "CreateCoordinationComplexOptions (fastappliedchemistry)",
              "kind": "type",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CreateCoordinationComplexOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CreateCoordinationComplexOptions } from 'fastappliedchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CreateCoordinationComplexOptions",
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
                    "name": "dElectrons",
                    "type": "number"
                  },
                  {
                    "name": "ligand",
                    "type": "string"
                  },
                  {
                    "name": "ligandFieldStrength",
                    "type": "LigandFieldStrength"
                  },
                  {
                    "name": "coordinationNumber",
                    "type": "2 | 4 | 6"
                  },
                  {
                    "name": "denticity",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "deltaSplittingCm1",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "pairingEnergyCm1",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "logBeta",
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
              "exampleCode": "import type { CreateCoordinationComplexOptions } from 'fastappliedchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-createtitrationexperimentoptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CreateTitrationExperimentOptions",
              "title": "CreateTitrationExperimentOptions (fastappliedchemistry)",
              "kind": "type",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CreateTitrationExperimentOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CreateTitrationExperimentOptions } from 'fastappliedchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CreateTitrationExperimentOptions",
                "fields": [
                  {
                    "name": "kindType",
                    "type": "TitrationKind"
                  },
                  {
                    "name": "analyteName",
                    "type": "string"
                  },
                  {
                    "name": "titrantName",
                    "type": "string"
                  },
                  {
                    "name": "analyteVolumeMl",
                    "type": "number"
                  },
                  {
                    "name": "analyteConcentrationM",
                    "type": "number"
                  },
                  {
                    "name": "titrantConcentrationM",
                    "type": "number"
                  },
                  {
                    "name": "pKa",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "maxTitrantVolumeMl",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "trialsMl",
                    "type": "readonly number[] | undefined",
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
              "exampleCode": "import type { CreateTitrationExperimentOptions } from 'fastappliedchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            },
            {
              "id": "fastappliedchemistry-createmoleculegraphoptions",
              "groupId": "fastappliedchemistry-sdk-types",
              "name": "CreateMoleculeGraphOptions",
              "title": "CreateMoleculeGraphOptions (fastappliedchemistry)",
              "kind": "type",
              "subpath": "fastappliedchemistry",
              "exportSubpaths": [
                "fastappliedchemistry"
              ],
              "importSource": "package",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "type",
                "targetObject": "CreateMoleculeGraphOptions"
              },
              "summary": "Biểu tượng type thuộc nhóm Hợp đồng Kiểu TypeScript, export từ \"fastappliedchemistry\".",
              "definition": "Thuộc hợp đồng công khai (fastappliedchemistry) của fastappliedchemistry v2.0.0.",
              "modules": [
                {
                  "name": "fastappliedchemistry",
                  "purpose": "Subpath export fastappliedchemistry"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "import type { CreateMoleculeGraphOptions } from 'fastappliedchemistry';",
                "parameters": []
              },
              "outputContract": {
                "kind": "type-only",
                "typeName": "CreateMoleculeGraphOptions",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "smiles",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "atoms",
                    "type": "readonly { readonly index: number; readonly element: string; readonly implicitH?: number | undefined; }[]"
                  },
                  {
                    "name": "bonds",
                    "type": "readonly { readonly from: number; readonly to: number; readonly order: 2 | 1 | 3 | 1.5; }[]"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hợp đồng kiểu TypeScript, không tồn tại ở runtime."
              },
              "exampleCode": "import type { CreateMoleculeGraphOptions } from 'fastappliedchemistry';",
              "exampleCaption": "Kiểu chỉ dùng lúc biên dịch, không có kết quả runtime."
            }
          ]
        }
      ]
    },
    {
      "id": "fastappliedchemistry-internal",
      "scope": "internal",
      "pillarKind": "internal",
      "name": "Lõi Nội bộ (Internal)",
      "description": "Các module nội bộ trong src/internal/ không export ra ngoài.",
      "groups": [
        {
          "id": "fastappliedchemistry-internal-modules",
          "name": "1. Modules trong src/internal/",
          "description": "Danh sách module lõi nội bộ.",
          "items": [
            {
              "id": "fastappliedchemistry-internal-scene-ir-ts",
              "groupId": "fastappliedchemistry-internal-modules",
              "name": "internal/scene-ir.ts",
              "title": "Module nội bộ scene-ir.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/scene-ir.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastappliedchemistry.",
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
              "id": "fastappliedchemistry-internal-utils-freeze-ts",
              "groupId": "fastappliedchemistry-internal-modules",
              "name": "internal/utils/freeze.ts",
              "title": "Module nội bộ utils/freeze.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/freeze.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastappliedchemistry.",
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
              "id": "fastappliedchemistry-internal-utils-math-ts",
              "groupId": "fastappliedchemistry-internal-modules",
              "name": "internal/utils/math.ts",
              "title": "Module nội bộ utils/math.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/utils/math.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastappliedchemistry.",
              "modules": [
                {
                  "name": "src/internal/utils/math.ts",
                  "purpose": "Tầng nội bộ (Internal)"
                }
              ],
              "relatedApis": [],
              "syntax": {
                "signature": "// Internal module: src/internal/utils/math.ts (not publicly exported)",
                "parameters": []
              },
              "exampleCode": "// Module nội bộ: src/internal/utils/math.ts"
            },
            {
              "id": "fastappliedchemistry-internal-validation-index-ts",
              "groupId": "fastappliedchemistry-internal-modules",
              "name": "internal/validation/index.ts",
              "title": "Module nội bộ validation/index.ts",
              "kind": "const",
              "subpath": "src/internal",
              "summary": "Module nội bộ tại src/internal/validation/index.ts (không thuộc public exports).",
              "definition": "Tiện ích lõi nội bộ phục vụ kiến trúc phân tách của fastappliedchemistry.",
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
