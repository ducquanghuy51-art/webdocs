import type { JsLibrary } from '../../types/atlas';

export const fastappliedchemistryLibrary: JsLibrary = {
  "id": "fastappliedchemistry",
  "name": "FastAppliedChemistry",
  "packageName": "fastappliedchemistry",
  "version": "2.0.0",
  "description": "Hóa học ứng dụng: An toàn cháy nổ, Phân bón NPK, Chế biến dầu mỏ, Cơ chế phản ứng hữu cơ, Phức chất VB/CFT & Hóa tin học phòng thí nghiệm kèm SceneIR.",
  "stats": {
    "computeCount": 28,
    "sceneBuilderCount": 22,
    "typeCount": 107,
    "internalCount": 4,
    "visualExampleCount": 17,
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCombustibleFuel } from 'fastappliedchemistry';\nconst acetone = createCombustibleFuel('acetone_01', {\n  name: 'Acetone (Propanone)',\n  formula: 'C3H6O',\n  state: 'liquid',\n  fireClass: 'B',\n  molarMass: 58.08,\n  lelPct: 2.5,\n  uelPct: 12.8,\n  flashPointC: -20,\n  autoIgnitionC: 465,\n  enthalpyCombustionKJ: -1790,\n  carbonAtoms: 3,\n  hydrogenAtoms: 6,\n  oxygenAtoms: 1,\n});\nreturn acetone;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CombustibleFuel (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeFireTriangle(input: FireTriangleInput): FireTriangleResult",
                "parameters": [],
                "returnType": "FireTriangleResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FireTriangleResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildFireTriangleScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst res = analyzeFireTriangle({\n  fuel: FUEL_PRESETS.methane,\n  fuelConcentrationPct: 9.2,\n  oxygenPct: 21,\n  ambientTempC: 28,\n  hasSpark: true,\n});\nconst scene = buildFireTriangleScene(res, { theme: 'sgk-vietnam' });\nreturn { ...res, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của analyzeFireTriangle → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "classifyFireAndExtinguisher(input: FireClassificationInput): FireClassificationResult",
                "parameters": [],
                "returnType": "FireClassificationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FireClassificationResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { classifyFireAndExtinguisher } from 'fastappliedchemistry';\nreturn classifyFireAndExtinguisher({\n  material: 'Kim loại Magnesium (Mg) và Natri (Na) trong phòng thí nghiệm',\n  proposedAgent: 'water',\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FireClassificationResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "computeCombustionAndExplosion(fuel: CombustibleFuel, options: CombustionExplosionOptions): CombustionExplosionResult",
                "parameters": [],
                "returnType": "CombustionExplosionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CombustionExplosionResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { FUEL_PRESETS, computeCombustionAndExplosion } from 'fastappliedchemistry';\nreturn computeCombustionAndExplosion(FUEL_PRESETS['lpg-propane'], {\n  massGrams: 88.2,\n  chamberVolumeLiters: 500,\n  initialTempC: 25,\n  initialPressureAtm: 1.0,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CombustionExplosionResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCrudeOilFeed } from 'fastappliedchemistry';\nconst bachHo = createCrudeOilFeed('crude_bach_ho', {\n  name: 'Dầu thô mỏ Bạch Hổ (Việt Nam)',\n  apiGravity: 38.6,\n  sulfurPct: 0.04,\n  massTonnes: 1000,\n});\nreturn bachHo;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CrudeOilFeed (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "simulateFractionalDistillation(feed: CrudeOilFeed, options?: { furnaceTempC?: number }): FractionalDistillationResult",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';\nimport { buildDistillationColumnScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst feed = createCrudeOilFeed('bach_ho', { name: 'Dầu thô Bạch Hổ', apiGravity: 38.6, sulfurPct: 0.04, massTonnes: 1000 });\nconst result = simulateFractionalDistillation(feed);\nconst scene = buildDistillationColumnScene(result, { theme: 'sgk-vietnam' });\nreturn { ...result, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của simulateFractionalDistillation → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "computeRefiningProcess(processType: RefiningProcessType, input: RefiningProcessInput): RefiningProcessResult",
                "parameters": [],
                "returnType": "RefiningProcessResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RefiningProcessResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeRefiningProcess } from 'fastappliedchemistry';\nreturn computeRefiningProcess('catalytic-reforming', {\n  feedMassTonnes: 400,\n  initialOctane: 64,\n  temperatureC: 495,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RefiningProcessResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "computeOctaneAndBiofuel(components: readonly FuelBlendComponent[], options?: OctaneBiofuelOptions): OctaneBiofuelResult",
                "parameters": [],
                "returnType": "OctaneBiofuelResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "OctaneBiofuelResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeOctaneAndBiofuel } from 'fastappliedchemistry';\nreturn computeOctaneAndBiofuel(\n  [\n    { name: 'RON92', volumePct: 90 },\n    { name: 'Ethanol', volumePct: 10 },\n  ],\n  { distanceKm: 250, fuelConsumptionLPer100Km: 6.8 }\n);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OctaneBiofuelResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createFertilizer } from 'fastappliedchemistry';\nconst dap = createFertilizer('fert_dap', {\n  name: 'Diammonium Phosphate (DAP)',\n  chemicalFormula: '(NH4)2HPO4',\n  category: 'npk-complex',\n  purityPct: 98,\n  nPct: 18,\n  p2o5Pct: 46,\n  k2oPct: 0,\n  phNature: 'alkaline',\n  containsAmmonium: true,\n  containsWaterSolublePhosphate: true,\n});\nreturn dap;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Fertilizer (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "computeFertilizerNutrition(fertilizer: Fertilizer, overridePurityPct?: number): FertilizerNutritionResult",
                "parameters": [],
                "returnType": "FertilizerNutritionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FertilizerNutritionResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { FERTILIZER_PRESETS, computeFertilizerNutrition } from 'fastappliedchemistry';\nreturn computeFertilizerNutrition(FERTILIZER_PRESETS['superphosphate-double'], 72);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FertilizerNutritionResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "formulateNpkBlend(input: NpkBlendInput): NpkBlendResult",
                "parameters": [],
                "returnType": "NpkBlendResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "NpkBlendResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { FERTILIZER_PRESETS, formulateNpkBlend } from 'fastappliedchemistry';\nreturn formulateNpkBlend({\n  nitrogenSource: FERTILIZER_PRESETS.urea,\n  phosphorusSource: FERTILIZER_PRESETS['superphosphate-double'],\n  potassiumSource: FERTILIZER_PRESETS['potassium-chloride'],\n  targetN_Kg: 16,\n  targetP2O5_Kg: 16,\n  targetK2O_Kg: 8,\n  totalBatchKg: 100,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NpkBlendResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "checkFertilizerCompatibility(fertilizers: readonly Fertilizer[]): FertilizerCompatibilityResult",
                "parameters": [],
                "returnType": "FertilizerCompatibilityResult"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "FertilizerCompatibilityResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FERTILIZER_PRESETS, checkFertilizerCompatibility } from 'fastappliedchemistry';\nreturn checkFertilizerCompatibility([\n  FERTILIZER_PRESETS['ammonium-sulfate'],\n  FERTILIZER_PRESETS['superphosphate-single'],\n  FERTILIZER_PRESETS['hydrated-lime'],\n]);",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "core",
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
                "signature": "computeCropFertilizerPlan(input: CropFertilizerPlanInput): CropFertilizerPlanResult",
                "parameters": [],
                "returnType": "CropFertilizerPlanResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CropFertilizerPlanResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { FERTILIZER_PRESETS, computeCropFertilizerPlan } from 'fastappliedchemistry';\nreturn computeCropFertilizerPlan({\n  cropName: 'Lúa vụ Đông Xuân',\n  areaHectares: 3.5,\n  targetN_KgPerHa: 110,\n  targetP2O5_KgPerHa: 60,\n  targetK2O_KgPerHa: 65,\n  soilRainfallMmPerYear: 1950,\n  fertilizers: [\n    FERTILIZER_PRESETS.urea,\n    FERTILIZER_PRESETS['superphosphate-single'],\n    FERTILIZER_PRESETS['potassium-chloride'],\n  ],\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CropFertilizerPlanResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                    "type": "'alkane' | 'alkene' | 'haloalkane' | 'arene' | 'carbonyl'"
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
                    "type": "'polar-protic' | 'polar-aprotic' | 'nonpolar' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createOrganicSubstrate } from 'fastappliedchemistry';\nconst tBuBr = createOrganicSubstrate('tbu_br', {\n  name: 'tert-Butyl bromide',\n  formula: '(CH3)3C-Br',\n  degree: 'tertiary',\n  functionalGroup: 'haloalkane',\n  leavingGroup: 'Br-',\n  solvent: 'polar-protic',\n});\nreturn tBuBr;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OrganicSubstrate (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeBondCleavageAndStability(speciesList: readonly OrganicSpeciesSpec[]): BondCleavageStabilityResult",
                "parameters": [],
                "returnType": "BondCleavageStabilityResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BondCleavageStabilityResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeBondCleavageAndStability } from 'fastappliedchemistry';\nreturn analyzeBondCleavageAndStability([\n  { label: 'Methyl', formula: 'CH3+', intermediateType: 'carbocation', degree: 'methyl', alphaHydrogens: 0 },\n  { label: 'Bậc 1 (Ethyl)', formula: 'CH3CH2+', intermediateType: 'carbocation', degree: 'primary', alphaHydrogens: 3 },\n  { label: 'Bậc 2 (Isopropyl)', formula: '(CH3)2CH+', intermediateType: 'carbocation', degree: 'secondary', alphaHydrogens: 6 },\n  { label: 'Bậc 3 (tert-Butyl)', formula: '(CH3)3C+', intermediateType: 'carbocation', degree: 'tertiary', alphaHydrogens: 9 },\n  { label: 'Benzylic', formula: 'C6H5CH2+', intermediateType: 'carbocation', degree: 'benzylic', alphaHydrogens: 0, resonanceStructures: 4 },\n]);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BondCleavageStabilityResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "simulateOrganicMechanism(mechanismType: MechanismKind, input: OrganicMechanismInput): OrganicMechanismResult",
                "parameters": [],
                "returnType": "OrganicMechanismResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "OrganicMechanismResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createOrganicSubstrate, simulateOrganicMechanism } from 'fastappliedchemistry';\nimport { buildMechanismScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst propene = createOrganicSubstrate('propene', {\n  name: 'Propene',\n  formula: 'CH3-CH=CH2',\n  degree: 'secondary',\n  functionalGroup: 'alkene',\n});\nconst mech = simulateOrganicMechanism('A_E', { substrate: propene, reagent: 'HBr' });\nconst scene = buildMechanismScene(mech, { theme: 'sgk-vietnam' });\nreturn { ...mech, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của simulateOrganicMechanism → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCoordinationComplex } from 'fastappliedchemistry';\nconst complex = createCoordinationComplex('fe_cn6', {\n  formula: '[Fe(CN)6]4-',\n  centralMetal: 'Fe',\n  oxidationState: 2,\n  dElectrons: 6,\n  ligand: 'CN-',\n  ligandFieldStrength: 'strong',\n  coordinationNumber: 6,\n  deltaSplittingCm1: 33000,\n  pairingEnergyCm1: 17600,\n});\nreturn complex;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoordinationComplex (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeComplexVB(complex: CoordinationComplex): ComplexVBResult",
                "parameters": [],
                "returnType": "ComplexVBResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ComplexVBResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCoordinationComplex, analyzeComplexVB } from 'fastappliedchemistry';\nconst niCn4 = createCoordinationComplex('ni_cn4', {\n  formula: '[Ni(CN)4]2-',\n  centralMetal: 'Ni',\n  oxidationState: 2,\n  dElectrons: 8,\n  ligand: 'CN-',\n  ligandFieldStrength: 'strong',\n  coordinationNumber: 4,\n});\nreturn analyzeComplexVB(niCn4);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComplexVBResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeComplexCFT(complex: CoordinationComplex): ComplexCFTResult",
                "parameters": [],
                "returnType": "ComplexCFTResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ComplexCFTResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst tiAq = createCoordinationComplex('ti_h2o6', {\n  formula: '[Ti(H2O)6]3+',\n  centralMetal: 'Ti',\n  oxidationState: 3,\n  dElectrons: 1,\n  ligand: 'H2O',\n  ligandFieldStrength: 'moderate',\n  coordinationNumber: 6,\n  deltaSplittingCm1: 20300,\n});\nconst cft = analyzeComplexCFT(tiAq);\nconst scene = buildCrystalFieldScene(cft, { theme: 'sgk-vietnam' });\nreturn { ...cft, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của analyzeComplexCFT → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "computeComplexEquilibrium(input: ComplexEquilibriumInput): ComplexEquilibriumResult",
                "parameters": [],
                "returnType": "ComplexEquilibriumResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ComplexEquilibriumResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeComplexEquilibrium } from 'fastappliedchemistry';\nreturn computeComplexEquilibrium({\n  metalName: 'Ca2+',\n  ligandName: 'EDTA4-',\n  metalConcentrationM: 0.01,\n  ligandConcentrationM: 0.012,\n  stoichiometryN: 1,\n  logBeta: 10.69,\n  isChelate: true,\n  analyteVolumeMl: 50,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComplexEquilibriumResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createTitrationExperiment } from 'fastappliedchemistry';\nconst exp = createTitrationExperiment('tit_ch3cooh', {\n  kindType: 'weak-acid-strong-base',\n  analyteName: 'CH3COOH',\n  titrantName: 'NaOH',\n  analyteVolumeMl: 25,\n  analyteConcentrationM: 0.1,\n  titrantConcentrationM: 0.1,\n  pKa: 4.76,\n  trialsMl: [24.9, 25.05, 25.0],\n});\nreturn exp;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TitrationExperiment (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "computeTitrationCurve(experiment: TitrationExperiment, options?: { steps?: number }): TitrationCurveResult",
                "parameters": []
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createTitrationExperiment, computeTitrationCurve } from 'fastappliedchemistry';\nimport { buildTitrationLabScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst exp = createTitrationExperiment('redox_fe_kmno4', {\n  kindType: 'redox-fe2-kmno4',\n  analyteName: 'FeSO4 (0.1M)',\n  titrantName: 'KMnO4 (0.02M)',\n  analyteVolumeMl: 25,\n  analyteConcentrationM: 0.1,\n  titrantConcentrationM: 0.02,\n  trialsMl: [24.9, 25.05, 25.0],\n});\nconst result = computeTitrationCurve(exp);\nconst scene = buildTitrationLabScene(result, { theme: 'sgk-vietnam' });\nreturn { ...result, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của computeTitrationCurve → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "analyzeLabExperiment(input: LabExperimentInput): LabExperimentResult",
                "parameters": [],
                "returnType": "LabExperimentResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LabExperimentResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeLabExperiment } from 'fastappliedchemistry';\nreturn analyzeLabExperiment({\n  kind: 'ester-synthesis',\n  acidMol: 0.5,\n  alcoholMol: 0.75,\n  equilibriumK: 4.0,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LabExperimentResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                    "type": "readonly {"
                  },
                  {
                    "name": "index",
                    "type": "number"
                  },
                  {
                    "name": "element",
                    "type": "string"
                  },
                  {
                    "name": "implicitH",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "bonds",
                    "type": "readonly {"
                  },
                  {
                    "name": "from",
                    "type": "number"
                  },
                  {
                    "name": "to",
                    "type": "number"
                  },
                  {
                    "name": "order",
                    "type": "1 | 2 | 3 | 1.5"
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createMoleculeGraph } from 'fastappliedchemistry';\nconst cyclopropane = createMoleculeGraph('mol_c3h6', {\n  name: 'Cyclopropane',\n  smiles: 'C1CC1',\n  atoms: [\n    { index: 0, element: 'C' },\n    { index: 1, element: 'C' },\n    { index: 2, element: 'C' },\n  ],\n  bonds: [\n    { from: 0, to: 1, order: 1 },\n    { from: 1, to: 2, order: 1 },\n    { from: 2, to: 0, order: 1 },\n  ],\n});\nreturn cyclopropane;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MoleculeGraph (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeMolecularGraph(smilesOrGraph: string | MoleculeGraph): MolecularGraphAnalysisResult",
                "parameters": [],
                "returnType": "MolecularGraphAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MolecularGraphAnalysisResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeMolecularGraph } from 'fastappliedchemistry';\nreturn {\n  benzene: analyzeMolecularGraph('c1ccccc1'),\n  ethylAcetate: analyzeMolecularGraph('CC(=O)OCC'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MolecularGraphAnalysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "Readonly<Record<string, number>>"
              },
              "outputContract": {
                "kind": "entity",
                "typeName": "Readonly<Record<string, number>>",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { parseChemicalFormula } from 'fastappliedchemistry';\nreturn {\n  'Ca(H2PO4)2': parseChemicalFormula('Ca(H2PO4)2'),\n  'CuSO4.5H2O': parseChemicalFormula('CuSO4.5H2O'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Readonly<Record<string, number>> (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "computeMolecularMass(formula: string): MolecularMassResult",
                "parameters": [],
                "returnType": "MolecularMassResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MolecularMassResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeMolecularMass } from 'fastappliedchemistry';\nreturn computeMolecularMass('CH3COOC2H5');",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MolecularMassResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "balanceChemicalEquation(equation: string): BalancedEquationResult",
                "parameters": [],
                "returnType": "BalancedEquationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "BalancedEquationResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { balanceChemicalEquation } from 'fastappliedchemistry';\nreturn balanceChemicalEquation('KMnO4 + FeSO4 + H2SO4 -> Fe2(SO4)3 + MnSO4 + K2SO4 + H2O');",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BalancedEquationResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "axesLayer(viewport: Viewport2D, themeId?: ThemeId, options?: AxesOptions): SceneLayer",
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
              "exampleCode": "import { fitViewport, axesLayer, legendLayer, buildScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst vp = fitViewport({ x: [0, 50], y: [0, 14] }, { width: 580, height: 320 });\nconst scene = buildScene([\n  axesLayer(vp, 'sgk-vietnam', { xLabel: 'Thể tích NaOH (mL)', yLabel: 'pH' }),\n  legendLayer([{ label: 'Đường chuẩn độ HCl', color: '#1D4ED8' }], { x: 360, y: 24 }),\n], { width: 580, height: 320, theme: 'sgk-vietnam', bounds: vp.bounds });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của axesLayer → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "legendLayer(entries: readonly LegendEntry[], options?: LegendOptions): SceneLayer",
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
              "exampleCode": "import { legendLayer, buildScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst leg = legendLayer([\n  { label: 'Vùng an toàn (< LEL)', color: '#0F766E' },\n  { label: 'Vùng dễ nổ (LEL – UEL)', color: '#C2410C' },\n  { label: 'Vùng giàu nhiên liệu (> UEL)', color: '#B45309' },\n], { x: 36, y: 32, theme: 'sgk-vietnam' });\nconst scene = buildScene([leg], { width: 320, height: 140, theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của legendLayer → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "SceneBuilder"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "layerId",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "points",
                    "type": "readonly Point2D[]"
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "layerId",
                    "type": "string | undefined",
                    "optional": true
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
                    "name": "layerId",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createSceneBuilder } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst scene = createSceneBuilder({ width: 580, height: 320, theme: 'sgk-vietnam', grid: true, showAxes: true, title: 'Đường cong áp suất nổ theo % CH4' })\n  .setViewport({ x: [0, 18], y: [0, 9] })\n  .addPolyline({ id: 'p_curve', points: [[5, 1], [6.5, 4.2], [8.5, 7.6], [9.5, 8.4], [11.5, 6.9], [13.5, 3.8], [15, 1]], width: 2.5 })\n  .addCircle({ id: 'peak', center: [9.5, 8.4], radius: 5 })\n  .addText({ id: 'peak_lbl', at: [9.8, 8.2], text: 'P_max ≈ 8.4 bar (9.5% CH₄)', latex: 'P_{\\max} \\approx 8.4\\,\\mathrm{bar}' })\n  .build();\nreturn { layerCount: scene.layers.length, latexCount: scene.latexLabels.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createSceneBuilder → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildFireTriangleScene(analysis: FireTriangleResult, options?: { width?: number; height?: number; theme?: ThemeId }): SceneIR",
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
              "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildFireTriangleScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst analysis = analyzeFireTriangle({\n  fuel: FUEL_PRESETS.gasoline,\n  fuelConcentrationPct: 4.2,\n  oxygenPct: 21,\n  ambientTempC: 30,\n  hasSpark: true,\n});\nconst scene = buildFireTriangleScene(analysis, { theme: 'sgk-vietnam' });\nreturn { title: scene.title, layerCount: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildFireTriangleScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildDistillationColumnScene(result: FractionalDistillationResult, options?: SceneOptions): SceneIR",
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
              "exampleCode": "import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';\nimport { buildDistillationColumnScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst feed = createCrudeOilFeed('brent', { name: 'Dầu thô Brent Biển Bắc', apiGravity: 38.0, sulfurPct: 0.37, massTonnes: 500 });\nconst dist = simulateFractionalDistillation(feed);\nconst scene = buildDistillationColumnScene(dist, { theme: 'nordic-textbook' });\nreturn { title: scene.title, layers: scene.layers.map((l) => l.id), scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildDistillationColumnScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildMechanismScene(mechanism: OrganicMechanismResult, options?: SceneOptions): SceneIR",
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
              "exampleCode": "import { createOrganicSubstrate, simulateOrganicMechanism } from 'fastappliedchemistry';\nimport { buildMechanismScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst toluene = createOrganicSubstrate('toluene', {\n  name: 'Toluene',\n  formula: 'C6H5-CH3',\n  degree: 'benzylic',\n  functionalGroup: 'arene',\n  substituent: '-CH3',\n});\nconst mech = simulateOrganicMechanism('S_EAr', { substrate: toluene, reagent: 'HNO3 / H2SO4 đặc' });\nconst scene = buildMechanismScene(mech, { theme: 'sgk-vietnam' });\nreturn { mechanism: mech.mechanism, directingEffect: mech.directingEffect, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildMechanismScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildCrystalFieldScene(cft: ComplexCFTResult, options?: SceneOptions): SceneIR",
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
              "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst feH2O = createCoordinationComplex('fe_h2o6', {\n  formula: '[Fe(H2O)6]2+',\n  centralMetal: 'Fe',\n  oxidationState: 2,\n  dElectrons: 6,\n  ligand: 'H2O',\n  ligandFieldStrength: 'weak',\n  coordinationNumber: 6,\n  deltaSplittingCm1: 10400,\n});\nconst cft = analyzeComplexCFT(feH2O);\nconst scene = buildCrystalFieldScene(cft, { theme: 'sgk-vietnam' });\nreturn { configuration: cft.configuration, spinState: cft.spinState, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildCrystalFieldScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildTitrationLabScene(titration: TitrationCurveResult, options?: SceneOptions): SceneIR",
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
              "exampleCode": "import { createTitrationExperiment, computeTitrationCurve } from 'fastappliedchemistry';\nimport { buildTitrationLabScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst exp = createTitrationExperiment('ch3cooh_naoh', {\n  kindType: 'weak-acid-strong-base',\n  analyteName: 'CH3COOH',\n  titrantName: 'NaOH',\n  analyteVolumeMl: 25,\n  analyteConcentrationM: 0.1,\n  titrantConcentrationM: 0.1,\n  pKa: 4.76,\n});\nconst curve = computeTitrationCurve(exp);\nconst scene = buildTitrationLabScene(curve, { theme: 'sgk-vietnam' });\nreturn { equivalenceVolumeMl: curve.equivalenceVolumeMl, equivalenceYValue: curve.equivalenceYValue, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildTitrationLabScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildEsterApparatusScene(options?: { esterName?: string; boilingTempC?: number; theme?: ThemeId }): SceneIR",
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
              "exampleCode": "import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst scene = buildEsterApparatusScene({\n  esterName: 'Ethyl Acetate (CH₃COOC₂H₅)',\n  boilingTempC: 77,\n  theme: 'sgk-vietnam',\n});\nreturn { title: scene.title, layerCount: scene.layers.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildEsterApparatusScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst fire = analyzeFireTriangle({ fuel: FUEL_PRESETS.ethanol, fuelConcentrationPct: 6.5, oxygenPct: 21, ambientTempC: 25, hasSpark: true });\nconst scene = buildScene(fire, { theme: 'blueprint-cad' });\nreturn { theme: scene.theme, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "renderCanvas(scene: SceneIR, ctx: CanvasContext2DLike, options?: CanvasRenderOptions): void",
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
              "exampleCode": "import { createCrudeOilFeed, simulateFractionalDistillation } from 'fastappliedchemistry';\nimport { buildDistillationColumnScene } from 'fastappliedchemistry/ir';\nimport { renderCanvas } from 'fastappliedchemistry/canvas';\nconst dist = simulateFractionalDistillation(createCrudeOilFeed('c1', { name: 'Dầu thô Rạng Đông', apiGravity: 37.5, sulfurPct: 0.05, massTonnes: 800 }));\nconst scene = buildDistillationColumnScene(dist, { theme: 'blueprint-cad' });\nreturn { driverAvailable: typeof renderCanvas === 'function', scene };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (canvas) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "new CanvasDriver(options?: CanvasRenderOptions).render(scene: SceneIR, ctx: CanvasContext2DLike): void",
                "parameters": []
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene } from 'fastappliedchemistry/ir';\nimport { CanvasDriver } from 'fastappliedchemistry/canvas';\nconst driver = new CanvasDriver({ includeBackground: true });\nconst cft = analyzeComplexCFT(createCoordinationComplex('co_f6', { formula: '[CoF6]3-', centralMetal: 'Co', oxidationState: 3, dElectrons: 6, ligand: 'F-', ligandFieldStrength: 'weak', coordinationNumber: 6, deltaSplittingCm1: 13000 }));\nconst scene = buildCrystalFieldScene(cft, { theme: 'obsidian-glass' });\nreturn { driverKind: driver.kind, scene };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (canvas) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "fitViewport(bounds: Bounds2D, options?: { width?: number; height?: number; padding?: Partial<Padding> }): Viewport2D",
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
              "exampleCode": "import { fitViewport } from 'fastappliedchemistry/ir';\nreturn fitViewport({ x: [0, 50], y: [0, 14] }, { width: 600, height: 340 });",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastappliedchemistry/ir';\nconst vp = fitViewport({ x: [0, 50], y: [0, 14] }, { width: 600, height: 340 });\nconst eqPoint = toViewportPoint([25, 7], vp);\nreturn { world: '(25 mL, pH 7)', pixelX: eqPoint[0], pixelY: eqPoint[1] };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { niceTicks } from 'fastappliedchemistry/ir';\nreturn { pHTicks: niceTicks(0, 14, 8), volumeTicks: niceTicks(0, 50, 6) };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "readonly SceneLatexLabel[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly SceneLatexLabel[]",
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
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { createCoordinationComplex, analyzeComplexCFT } from 'fastappliedchemistry';\nimport { buildCrystalFieldScene, getSceneLatexLabels } from 'fastappliedchemistry/ir';\nconst cft = analyzeComplexCFT(createCoordinationComplex('cu_aq', { formula: '[Cu(H2O)6]2+', centralMetal: 'Cu', oxidationState: 2, dElectrons: 9, ligand: 'H2O', ligandFieldStrength: 'moderate', coordinationNumber: 6, deltaSplittingCm1: 12600 }));\nconst scene = buildCrystalFieldScene(cft);\nreturn { count: getSceneLatexLabels(scene).length, labels: getSceneLatexLabels(scene) };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "readonly HitTestMatch[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly HitTestMatch[]",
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
                    "type": "ScenePrimitive['kind']"
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { FUEL_PRESETS, analyzeFireTriangle } from 'fastappliedchemistry';\nimport { buildFireTriangleScene, hitTestScene } from 'fastappliedchemistry/ir';\nconst scene = buildFireTriangleScene(analyzeFireTriangle({ fuel: FUEL_PRESETS.methane, fuelConcentrationPct: 8, oxygenPct: 21, ambientTempC: 25, hasSpark: true }));\nreturn { queryPoint: [185, 76], hits: hitTestScene(scene, [185, 76], 24) };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';\nimport { renderSvg } from 'fastappliedchemistry/svg';\nconst scene = buildEsterApparatusScene({ theme: 'cinema-dark' });\nconst svg = renderSvg(scene, { responsive: true });\nreturn { bytes: svg.length, scene, svg };",
              "exampleCaption": "Đầu vào: tham số mẫu của renderSvg → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "new SvgDriver(options?: SvgRenderOptions).render(scene: SceneIR, options?: SvgRenderOptions): string",
                "parameters": []
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { buildEsterApparatusScene } from 'fastappliedchemistry/ir';\nimport { SvgDriver } from 'fastappliedchemistry/svg';\nconst driver = new SvgDriver({ responsive: true });\nconst scene = buildEsterApparatusScene({ theme: 'manuscript-parchment' });\nconst svg = driver.render(scene);\nreturn { driverKind: driver.kind, scene, svg };",
              "exampleCaption": "Đầu vào: tham số mẫu của SvgDriver → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { balanceChemicalEquation } from 'fastappliedchemistry';\nimport { encodeJson } from 'fastappliedchemistry/serialization';\nconst bal = balanceChemicalEquation('Fe + Cl2 -> FeCl3');\nconst json = encodeJson({ balanced: bal.balanced, rat: bal.coefficientsRat, inf: Number.POSITIVE_INFINITY });\nreturn { length: json.length, preview: JSON.parse(json) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "decodeJson<T = unknown>(json: string): Readonly<T>",
                "parameters": [],
                "returnType": "Readonly<T>"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Readonly<T>",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { encodeJson, decodeJson } from 'fastappliedchemistry/serialization';\nconst encoded = encodeJson({ ratio: { num: 5n, den: 8n }, special: Number.POSITIVE_INFINITY });\nconst restored = decodeJson(encoded);\nreturn {\n  numType: typeof restored.ratio.num,\n  numValue: restored.ratio.num,\n  denValue: restored.ratio.den,\n  isInfinity: restored.special === Number.POSITIVE_INFINITY,\n  isFrozen: Object.isFrozen(restored),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Readonly<T> (json) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "createDataTable(title: string, columns: readonly DataTableColumn[], rows: readonly Row[]): DataTable",
                "parameters": [],
                "returnType": "DataTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "DataTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'data-table'"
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
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { createDataTable } from 'fastappliedchemistry/serialization';\nreturn createDataTable('So sánh 3 quá trình chế biến dầu mỏ', [\n  { key: 'process', label: 'Quá trình' },\n  { key: 'temp', label: 'Nhiệt độ', unit: '°C', align: 'right' },\n  { key: 'catalyst', label: 'Xúc tác' },\n  { key: 'goal', label: 'Mục tiêu chính' },\n], [\n  { process: 'Cracking xúc tác (FCC)', temp: 500, catalyst: 'Zeolite', goal: 'Tăng hiệu suất xăng từ dầu nặng' },\n  { process: 'Reforming xúc tác', temp: 490, catalyst: 'Pt–Re / Al₂O₃', goal: 'Tăng chỉ số octane (RON) & arene' },\n  { process: 'Khử lưu huỳnh (HDS)', temp: 360, catalyst: 'Co–Mo / Al₂O₃', goal: 'Loại bỏ S thành H₂S đạt chuẩn Euro 5' },\n]);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { createDataTable, toCsv } from 'fastappliedchemistry/serialization';\nconst table = createDataTable('Độ dinh dưỡng phân đạm', [\n  { key: 'name', label: 'Loại phân' },\n  { key: 'n', label: 'Hàm lượng N', unit: '%' },\n], [\n  { name: 'Urea (NH2)2CO', n: 46.0 },\n  { name: 'NH4NO3', n: 34.0 },\n  { name: '(NH4)2SO4', n: 21.0 },\n]);\nreturn { csv: toCsv(table), table };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, VERSION_DATE } from 'fastappliedchemistry';\nreturn { package: 'fastappliedchemistry', VERSION, VERSION_DATE };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "const VERSION_DATE: string",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, VERSION_DATE } from 'fastappliedchemistry';\nreturn { VERSION, VERSION_DATE, formatValid: /^\\d{4}-\\d{2}-\\d{2}$/.test(VERSION_DATE) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "true"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "true",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { requireVersion, VERSION } from 'fastappliedchemistry';\nconst compatible = requireVersion('2.0.0');\nreturn { currentVersion: VERSION, required: '2.0.0', compatible };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: true (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "configureGlobal(options: GlobalSetupOptions): Readonly<GlobalSetup>",
                "parameters": [],
                "returnType": "InternalGlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InternalGlobalSetup",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal } from 'fastappliedchemistry';\nconst updated = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 3 });\nreturn updated;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InternalGlobalSetup (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "getGlobalSetup(): Readonly<GlobalSetup>",
                "parameters": [],
                "returnType": "InternalGlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InternalGlobalSetup",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { getGlobalSetup } from 'fastappliedchemistry';\nconst setup = getGlobalSetup();\nreturn { ...setup, isFrozen: Object.isFrozen(setup) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InternalGlobalSetup (json) bất biến."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "FastAppliedChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastAppliedChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'context'"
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext } from 'fastappliedchemistry';\nconst ctx = createContext({ theme: 'blueprint-cad', precision: 4, locale: 'vi' });\nreturn { ...ctx, frozen: Object.isFrozen(ctx) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastAppliedChemistryContext (json) bất biến."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { defaultContext } from 'fastappliedchemistry';\nreturn defaultContext;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "const FUEL_PRESETS: Readonly<Record<FuelKey, CombustibleFuel>>",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { FUEL_PRESETS } from 'fastappliedchemistry';\nimport { createDataTable } from 'fastappliedchemistry/serialization';\nconst rows = Object.values(FUEL_PRESETS).map((f) => ({\n  name: f.name,\n  formula: f.formula,\n  fireClass: f.fireClass,\n  lelPct: f.lelPct,\n  uelPct: f.uelPct,\n  flashPointC: f.flashPointC,\n}));\nconst table = createDataTable('Danh mục nhiên liệu chuẩn FUEL_PRESETS', [\n  { key: 'name', label: 'Nhiên liệu' },\n  { key: 'formula', label: 'Công thức' },\n  { key: 'fireClass', label: 'Loại cháy' },\n  { key: 'lelPct', label: 'LEL', unit: '%' },\n  { key: 'uelPct', label: 'UEL', unit: '%' },\n  { key: 'flashPointC', label: 'Điểm chớp cháy', unit: '°C' },\n], rows);\nreturn { count: rows.length, table };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "const FERTILIZER_PRESETS: Readonly<Record<FertilizerKey, Fertilizer>>",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { FERTILIZER_PRESETS } from 'fastappliedchemistry';\nimport { createDataTable } from 'fastappliedchemistry/serialization';\nconst rows = Object.values(FERTILIZER_PRESETS).map((f) => ({\n  name: f.name,\n  formula: f.chemicalFormula,\n  nPct: f.nPct,\n  p2o5Pct: f.p2o5Pct,\n  k2oPct: f.k2oPct,\n  phNature: f.phNature,\n}));\nconst table = createDataTable('Danh mục phân bón chuẩn FERTILIZER_PRESETS', [\n  { key: 'name', label: 'Loại phân bón' },\n  { key: 'formula', label: 'Công thức' },\n  { key: 'nPct', label: '%N' },\n  { key: 'p2o5Pct', label: '%P₂O₅' },\n  { key: 'k2oPct', label: '%K₂O' },\n  { key: 'phNature', label: 'Tính pH' },\n], rows);\nreturn { count: rows.length, table };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "isThemeId(value: unknown): value is ThemeId",
                "parameters": [],
                "returnType": "value is ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "value is ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { isThemeId } from 'fastappliedchemistry/themes';\nreturn {\n  sgkVietnam: isThemeId('sgk-vietnam'),\n  obsidianGlass: isThemeId('obsidian-glass'),\n  randomName: isThemeId('neon-custom'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { relativeLuminance } from 'fastappliedchemistry/themes';\n\nreturn {\n  white: Number(relativeLuminance('#FFFFFF').toFixed(4)),\n  black: Number(relativeLuminance('#000000').toFixed(4)),\n  navy: Number(relativeLuminance('#1E3A8A').toFixed(4)),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { contrastRatio, getTheme } from 'fastappliedchemistry/themes';\nconst sgk = getTheme('sgk-vietnam');\nconst cad = getTheme('blueprint-cad');\nreturn {\n  sgkInkVsCanvas: contrastRatio(sgk.slots.ink, sgk.slots.canvas),\n  sgkPrimaryVsCanvas: contrastRatio(sgk.slots.primary, sgk.slots.canvas),\n  cadInkVsCanvas: contrastRatio(cad.slots.ink, cad.slots.canvas),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { THEME_IDS, getTheme, isWcagAA } from 'fastappliedchemistry/themes';\nconst allPass = THEME_IDS.every((id) => {\n  const t = getTheme(id);\n  return isWcagAA(t.slots.ink, t.slots.canvas);\n});\nreturn { checkedThemes: THEME_IDS.length, allPassWcagAA: allPass };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "helper",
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
                "signature": "getTheme(id: ThemeId): ThemeSpec",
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
              "exampleCode": "import { getTheme } from 'fastappliedchemistry/themes';\nreturn getTheme('blueprint-cad');",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
              "exampleCode": "import { defineTheme, getTheme } from 'fastappliedchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "resolveTheme(idOrSpec?: ThemeId | ThemeSpec): ThemeSpec",
                "parameters": []
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveTheme } from 'fastappliedchemistry/themes';\nreturn { theme: resolveTheme('chalkboard-atelier') };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "withTheme<T>(themeOrId: ThemeId | ThemeSpec | string, fn: (active: ThemeSpec) => T): T",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { withTheme } from 'fastappliedchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastappliedchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "Readonly<Record<string, string>>"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "Readonly<Record<string, string>>",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { toThemeCssVars } from 'fastappliedchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "listThemes(mode?: \"light\" | \"dark\"): readonly ThemeSpec[]",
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
              "exampleCode": "import { listThemes } from 'fastappliedchemistry/themes';\nconst darkThemes = listThemes('dark');\nreturn { mode: 'dark', count: darkThemes.length, themes: darkThemes };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEME_IDS, listThemes } from 'fastappliedchemistry/themes';\nreturn { count: THEME_IDS.length, ids: THEME_IDS, themes: listThemes() };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { THEME_SPECS, contrastRatio } from 'fastappliedchemistry/themes';\nconst themes = Object.values(THEME_SPECS);\nconst minContrast = Math.min(...themes.map((t) => contrastRatio(t.slots.ink, t.slots.canvas)));\nreturn { totalThemes: themes.length, minContrastRatio: minContrast, themes };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (metrics) bất biến."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "theme",
                "targetObject": "readonly constant"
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEMES, THEME_IDS } from 'fastappliedchemistry/themes';\n\nreturn {\n  count: THEME_IDS.length,\n  sgkCanvas: THEMES['sgk-vietnam'].slots.canvas,\n  cadInk: THEMES['blueprint-cad'].slots.ink,\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "error",
                "targetObject": "value is ErrorCode"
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
                "signature": "isFastAppliedChemistryErrorCode(value: unknown): value is ErrorCode",
                "parameters": [],
                "returnType": "value is ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastAppliedChemistryErrorCode } from 'fastappliedchemistry/errors';\nreturn {\n  validCode: isFastAppliedChemistryErrorCode('COMPUTATION_FAILED'),\n  invalidCode: isFastAppliedChemistryErrorCode('SOMETHING_ELSE'),\n};",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "achem",
                "intent": "error",
                "targetObject": "value is FastAppliedChemistryError"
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
                "signature": "isFastAppliedChemistryError(value: unknown): value is FastAppliedChemistryError",
                "parameters": [],
                "returnType": "value is FastAppliedChemistryError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is FastAppliedChemistryError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { balanceChemicalEquation } from 'fastappliedchemistry';\nimport { isFastAppliedChemistryError } from 'fastappliedchemistry/errors';\nlet caught = null;\ntry {\n  balanceChemicalEquation('H2 + O2');\n} catch (err) {\n  if (isFastAppliedChemistryError(err)) {\n    caught = { code: err.code, operation: err.operation, message: err.message };\n  }\n}\nreturn { detectedCorrectly: caught !== null, caught };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "FastAppliedChemistryError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "FastAppliedChemistryError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { createError } from 'fastappliedchemistry/errors';\nconst e = createError('PARSE_ERROR', 'parseChemicalFormula', 'Thiếu dấu ngoặc đóng trong Ca(OH2.');\nreturn { code: e.code, operation: e.operation, message: e.message };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTAPPLIEDCHEMISTRY_ERROR_CODES } from 'fastappliedchemistry/errors';\nreturn { count: FASTAPPLIEDCHEMISTRY_ERROR_CODES.length, codes: FASTAPPLIEDCHEMISTRY_ERROR_CODES };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FastAppliedChemistryError, isFastAppliedChemistryError } from 'fastappliedchemistry/errors';\nconst err = new FastAppliedChemistryError('INVALID_INPUT', 'analyzeFireTriangle', 'Nồng độ O2 vượt ngoài [0, 100].', { field: 'oxygenPct', received: 120 });\nreturn { name: err.name, code: err.code, message: err.message, isTyped: isFastAppliedChemistryError(err) };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasRenderOptions } from 'fastappliedchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastappliedchemistry/canvas';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastappliedchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasRenderSummary } from 'fastappliedchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastappliedchemistry/canvas';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastappliedchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasLike } from 'fastappliedchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasLike } from 'fastappliedchemistry/canvas';\n\nreturn { exported: typeof CanvasLike, from: 'fastappliedchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasLike (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Canvas2DContextLike } from 'fastappliedchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastappliedchemistry/canvas';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastappliedchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Canvas2DContextLike (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RenderOptions } from 'fastappliedchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderOptions } from 'fastappliedchemistry/canvas';\n\nreturn { exported: typeof RenderOptions, from: 'fastappliedchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PackageId } from 'fastappliedchemistry/ir';",
                "parameters": [],
                "returnType": "PackageId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PackageId } from 'fastappliedchemistry/ir';\n\nreturn { exported: typeof PackageId, from: 'fastappliedchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PackageId (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneIR } from 'fastappliedchemistry/ir';",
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
              "exampleCode": "import { SceneIR } from 'fastappliedchemistry/ir';\n\nreturn { exported: typeof SceneIR, from: 'fastappliedchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneViewport } from 'fastappliedchemistry/ir';",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneViewport } from 'fastappliedchemistry/ir';\n\nreturn { exported: typeof SceneViewport, from: 'fastappliedchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneViewport (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLayer } from 'fastappliedchemistry/ir';",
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
                    "type": "readonly ScenePrimitive[]"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneLayer } from 'fastappliedchemistry/ir';\n\nreturn { exported: typeof SceneLayer, from: 'fastappliedchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLayerBase } from 'fastappliedchemistry/ir';",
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
              "exampleCode": "import { SceneLayerBase } from 'fastappliedchemistry/ir';\n\nreturn { exported: typeof SceneLayerBase, from: 'fastappliedchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneMetadataValue } from 'fastappliedchemistry/ir';",
                "parameters": [],
                "returnType": "SceneMetadataValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneMetadataValue } from 'fastappliedchemistry/ir';\n\nreturn { exported: typeof SceneMetadataValue, from: 'fastappliedchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneMetadataValue (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneBuilder } from 'fastappliedchemistry/ir';",
                "parameters": [],
                "returnType": "SceneBuilder"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "SceneBuilder",
                "fields": [
                  {
                    "name": "id",
                    "type": "string"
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
                    "name": "layerId",
                    "type": "string | undefined",
                    "optional": true
                  },
                  {
                    "name": "id",
                    "type": "string"
                  },
                  {
                    "name": "points",
                    "type": "readonly Point2D[]"
                  },
                  {
                    "name": "width",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "layerId",
                    "type": "string | undefined",
                    "optional": true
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
                    "name": "layerId",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilder } from 'fastappliedchemistry/ir';\n\nreturn { exported: typeof SceneBuilder, from: 'fastappliedchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { BuildSceneInput } from 'fastappliedchemistry/ir';",
                "parameters": [],
                "returnType": "BuildSceneInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BuildSceneInput",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BuildSceneInput } from 'fastappliedchemistry/ir';\n\nreturn { exported: typeof BuildSceneInput, from: 'fastappliedchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BuildSceneInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SvgRenderOptions } from 'fastappliedchemistry/svg';",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastappliedchemistry/svg';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastappliedchemistry/svg' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SvgRenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Identifier } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "Identifier"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Identifier } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof Identifier, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Identifier (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AngleUnit } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "AngleUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AngleUnit } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof AngleUnit, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AngleUnit (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Locale } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "Locale"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Locale",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Locale } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof Locale, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Locale (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BaseEntity } from 'fastappliedchemistry/types';",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BaseEntity } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BaseEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Payload } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "Payload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Payload",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Payload } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof Payload, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Payload (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MathValue } from 'fastappliedchemistry/types';",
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
              "exampleCode": "import { MathValue } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof MathValue, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BigRat } from 'fastappliedchemistry/types';",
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
              "exampleCode": "import { BigRat } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof BigRat, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BigRat (math-value) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "interface GlobalSetupOptions { readonly locale?: \"vi\" | \"en\"; readonly theme?: ThemeId; readonly tolerance?: number; readonly seed?: number | null; readonly angleUnit?: \"deg\" | \"rad\"; readonly precision?: number; }",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext } from 'fastappliedchemistry';\nconst ctx = createContext({ locale: 'vi', theme: 'ams-classic', precision: 3, tolerance: 1e-7 });\nreturn { contract: 'GlobalSetupOptions -> FastAppliedChemistryContext', sample: ctx };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FastAppliedChemistryContext } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FastAppliedChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastAppliedChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'context'"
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FastAppliedChemistryContext } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FastAppliedChemistryContext, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastAppliedChemistryContext (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ErrorCode } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorCode } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ErrorCode, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { ErrorDetails } from 'fastappliedchemistry/types';",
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
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { ErrorDetails } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeId } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeId } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ThemeId, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeMeta } from 'fastappliedchemistry/types';",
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
                    "type": "'book' | 'editorial' | 'technical' | 'presentation'"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMeta } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeSlots } from 'fastappliedchemistry/types';",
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
                    "type": "readonly [string, string, string, string, string, string]"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeSlots } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeSpec } from 'fastappliedchemistry/types';",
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
              "exampleCode": "import { ThemeSpec } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ThemeSpec, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { FireClass } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FireClass"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FireClass",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FireClass } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FireClass, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FireClass (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FuelState } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FuelState"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FuelState",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FuelState } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FuelState, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FuelState (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ExtinguishingAgent } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "ExtinguishingAgent"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ExtinguishingAgent",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ExtinguishingAgent } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ExtinguishingAgent, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ExtinguishingAgent (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CombustibleFuel } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "CombustibleFuel"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CombustibleFuel } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof CombustibleFuel, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CombustibleFuel (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FireTriangleInput } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FireTriangleInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FireTriangleInput } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FireTriangleInput, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FireTriangleInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ExplosionZone } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "ExplosionZone"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ExplosionZone",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ExplosionZone } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ExplosionZone, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ExplosionZone (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FireTriangleResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FireTriangleResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FireTriangleResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FireTriangleResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FireTriangleResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FireTriangleResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FireClassificationInput } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FireClassificationInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FireClassificationInput } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FireClassificationInput, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FireClassificationInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HazardWarning } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "HazardWarning"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HazardWarning",
                "fields": [
                  {
                    "name": "severity",
                    "type": "'critical' | 'warning' | 'info'"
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HazardWarning } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof HazardWarning, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HazardWarning (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FireClassificationResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FireClassificationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FireClassificationResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FireClassificationResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FireClassificationResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FireClassificationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CombustionExplosionOptions } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "CombustionExplosionOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CombustionExplosionOptions } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof CombustionExplosionOptions, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CombustionExplosionOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CombustionExplosionResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "CombustionExplosionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CombustionExplosionResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CombustionExplosionResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof CombustionExplosionResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CombustionExplosionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FertilizerCategory } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FertilizerCategory"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FertilizerCategory",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FertilizerCategory } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FertilizerCategory, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FertilizerCategory (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FertilizerPhNature } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FertilizerPhNature"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FertilizerPhNature",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FertilizerPhNature } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FertilizerPhNature, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FertilizerPhNature (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Fertilizer } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "Fertilizer"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Fertilizer } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof Fertilizer, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Fertilizer (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FertilizerNutritionResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FertilizerNutritionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FertilizerNutritionResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FertilizerNutritionResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FertilizerNutritionResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FertilizerNutritionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { NpkBlendInput } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "NpkBlendInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NpkBlendInput } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof NpkBlendInput, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NpkBlendInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { NpkBlendResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "NpkBlendResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NpkBlendResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NpkBlendResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof NpkBlendResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NpkBlendResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FertilizerIncompatibility } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FertilizerIncompatibility"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FertilizerIncompatibility",
                "fields": [
                  {
                    "name": "pair",
                    "type": "readonly [string, string]"
                  },
                  {
                    "name": "severity",
                    "type": "'critical' | 'caution'"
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FertilizerIncompatibility } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FertilizerIncompatibility, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FertilizerIncompatibility (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FertilizerCompatibilityResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FertilizerCompatibilityResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FertilizerCompatibilityResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FertilizerCompatibilityResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FertilizerCompatibilityResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FertilizerCompatibilityResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CropFertilizerPlanInput } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "CropFertilizerPlanInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CropFertilizerPlanInput } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof CropFertilizerPlanInput, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CropFertilizerPlanInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CropFertilizerPlanResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "CropFertilizerPlanResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CropFertilizerPlanResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CropFertilizerPlanResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof CropFertilizerPlanResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CropFertilizerPlanResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CrudeOilFeed } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "CrudeOilFeed"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CrudeOilFeed } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof CrudeOilFeed, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CrudeOilFeed (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { DistillationFraction } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "DistillationFraction"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { DistillationFraction } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof DistillationFraction, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: DistillationFraction (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FractionalDistillationResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FractionalDistillationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FractionalDistillationResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FractionalDistillationResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FractionalDistillationResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FractionalDistillationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RefiningProcessType } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "RefiningProcessType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RefiningProcessType",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RefiningProcessType } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof RefiningProcessType, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RefiningProcessType (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RefiningProcessInput } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "RefiningProcessInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RefiningProcessInput } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof RefiningProcessInput, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RefiningProcessInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RefiningProcessResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "RefiningProcessResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RefiningProcessResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RefiningProcessResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof RefiningProcessResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RefiningProcessResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FuelBlendComponent } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "FuelBlendComponent"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FuelBlendComponent } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof FuelBlendComponent, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FuelBlendComponent (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { OctaneBiofuelOptions } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "OctaneBiofuelOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OctaneBiofuelOptions } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof OctaneBiofuelOptions, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OctaneBiofuelOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { OctaneBiofuelResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "OctaneBiofuelResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "OctaneBiofuelResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OctaneBiofuelResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof OctaneBiofuelResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OctaneBiofuelResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BondCleavageType } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "BondCleavageType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BondCleavageType",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BondCleavageType } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof BondCleavageType, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BondCleavageType (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { IntermediateType } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "IntermediateType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "IntermediateType",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { IntermediateType } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof IntermediateType, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: IntermediateType (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CarbonDegree } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "CarbonDegree"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CarbonDegree",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CarbonDegree } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof CarbonDegree, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarbonDegree (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { OrganicSpeciesSpec } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "OrganicSpeciesSpec"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OrganicSpeciesSpec } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof OrganicSpeciesSpec, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OrganicSpeciesSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { OrganicSubstrate } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "OrganicSubstrate"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'alkane' | 'alkene' | 'haloalkane' | 'arene' | 'carbonyl'"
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
                    "type": "'polar-protic' | 'polar-aprotic' | 'nonpolar' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OrganicSubstrate } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof OrganicSubstrate, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OrganicSubstrate (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BondCleavageStabilityResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "BondCleavageStabilityResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BondCleavageStabilityResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BondCleavageStabilityResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof BondCleavageStabilityResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BondCleavageStabilityResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MechanismKind } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "MechanismKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MechanismKind",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MechanismKind } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof MechanismKind, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanismKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MechanismStep } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "MechanismStep"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MechanismStep } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof MechanismStep, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MechanismStep (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { OrganicMechanismInput } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "OrganicMechanismInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OrganicMechanismInput } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof OrganicMechanismInput, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OrganicMechanismInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { OrganicMechanismResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "OrganicMechanismResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "OrganicMechanismResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { OrganicMechanismResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof OrganicMechanismResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: OrganicMechanismResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LigandFieldStrength } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "LigandFieldStrength"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LigandFieldStrength",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LigandFieldStrength } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof LigandFieldStrength, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LigandFieldStrength (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ComplexGeometry } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "ComplexGeometry"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ComplexGeometry",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ComplexGeometry } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ComplexGeometry, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComplexGeometry (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HybridizationType } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "HybridizationType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HybridizationType",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HybridizationType } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof HybridizationType, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HybridizationType (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CoordinationComplex } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "CoordinationComplex"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CoordinationComplex } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof CoordinationComplex, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoordinationComplex (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ComplexVBResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "ComplexVBResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ComplexVBResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ComplexVBResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ComplexVBResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComplexVBResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ComplexCFTResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "ComplexCFTResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ComplexCFTResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ComplexCFTResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ComplexCFTResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComplexCFTResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ComplexEquilibriumInput } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "ComplexEquilibriumInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ComplexEquilibriumInput } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ComplexEquilibriumInput, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComplexEquilibriumInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ComplexEquilibriumResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "ComplexEquilibriumResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ComplexEquilibriumResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ComplexEquilibriumResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ComplexEquilibriumResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComplexEquilibriumResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TitrationKind } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "TitrationKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TitrationKind",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TitrationKind } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof TitrationKind, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TitrationKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TitrationExperiment } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "TitrationExperiment"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TitrationExperiment } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof TitrationExperiment, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TitrationExperiment (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TitrationPoint } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "TitrationPoint"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TitrationPoint } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof TitrationPoint, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TitrationPoint (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TitrationCurveResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "TitrationCurveResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TitrationCurveResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TitrationCurveResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof TitrationCurveResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TitrationCurveResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LabExperimentKind } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "LabExperimentKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LabExperimentKind",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LabExperimentKind } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof LabExperimentKind, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LabExperimentKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LabExperimentInput } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "LabExperimentInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LabExperimentInput } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof LabExperimentInput, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LabExperimentInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LabExperimentResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "LabExperimentResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LabExperimentResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LabExperimentResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof LabExperimentResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LabExperimentResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BalancedEquationResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "BalancedEquationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "BalancedEquationResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BalancedEquationResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof BalancedEquationResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BalancedEquationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MolecularMassResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "MolecularMassResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MolecularMassResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MolecularMassResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof MolecularMassResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MolecularMassResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MoleculeGraph } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "MoleculeGraph"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "readonly {"
                  },
                  {
                    "name": "index",
                    "type": "number"
                  },
                  {
                    "name": "element",
                    "type": "string"
                  },
                  {
                    "name": "implicitH",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "bonds",
                    "type": "readonly {"
                  },
                  {
                    "name": "from",
                    "type": "number"
                  },
                  {
                    "name": "to",
                    "type": "number"
                  },
                  {
                    "name": "order",
                    "type": "1 | 2 | 3 | 1.5"
                  }
                ],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MoleculeGraph } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof MoleculeGraph, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MoleculeGraph (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MolecularGraphAnalysisResult } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "MolecularGraphAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MolecularGraphAnalysisResult",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MolecularGraphAnalysisResult } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof MolecularGraphAnalysisResult, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MolecularGraphAnalysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Point2D } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "Point2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Point2D } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof Point2D, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Point2D (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Bounds2D } from 'fastappliedchemistry/types';",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Bounds2D } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof Bounds2D, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Bounds2D (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Viewport2D } from 'fastappliedchemistry/types';",
                "parameters": [],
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Viewport2D } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof Viewport2D, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Viewport2D (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLatexLabel } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "SceneLatexLabel"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneLatexLabel } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof SceneLatexLabel, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneLatexLabel (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PrimitiveStyle } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "PrimitiveStyle"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PrimitiveStyle",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PrimitiveStyle } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof PrimitiveStyle, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PrimitiveStyle (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ScenePrimitive } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "ScenePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ScenePrimitive } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScenePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneBuilderOptions } from 'fastappliedchemistry/types';",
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
                    "type": "Partial<Viewport2D['padding']> | undefined",
                    "optional": true
                  },
                  {
                    "name": "metadata",
                    "type": "Readonly<Record<string, SceneMetadataValue>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilderOptions } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof SceneBuilderOptions, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { HitTestMatch } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "HitTestMatch"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "ScenePrimitive['kind']"
                  },
                  {
                    "name": "distance",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HitTestMatch } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof HitTestMatch, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HitTestMatch (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { DataTableColumn } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "DataTableColumn"
              },
              "outputContract": {
                "kind": "table",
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
                    "type": "'left' | 'right' | 'center' | undefined",
                    "optional": true
                  },
                  {
                    "name": "unit",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { DataTableColumn } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof DataTableColumn, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { DataTable } from 'fastappliedchemistry/types';",
                "parameters": [],
                "returnType": "DataTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "DataTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'data-table'"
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
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { DataTable } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof DataTable, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { SerializedEnvelope } from 'fastappliedchemistry/types';",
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
                    "type": "'fastappliedchemistry'"
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SerializedEnvelope } from 'fastappliedchemistry/types';\n\nreturn { exported: typeof SerializedEnvelope, from: 'fastappliedchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SerializedEnvelope (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CreateCombustibleFuelOptions } from 'fastappliedchemistry';",
                "parameters": [],
                "returnType": "CreateCombustibleFuelOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateCombustibleFuelOptions } from 'fastappliedchemistry';\n\nreturn { exported: typeof CreateCombustibleFuelOptions, from: 'fastappliedchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateCombustibleFuelOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CreateFertilizerOptions } from 'fastappliedchemistry';",
                "parameters": [],
                "returnType": "CreateFertilizerOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateFertilizerOptions } from 'fastappliedchemistry';\n\nreturn { exported: typeof CreateFertilizerOptions, from: 'fastappliedchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateFertilizerOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CreateCrudeOilFeedOptions } from 'fastappliedchemistry';",
                "parameters": [],
                "returnType": "CreateCrudeOilFeedOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateCrudeOilFeedOptions } from 'fastappliedchemistry';\n\nreturn { exported: typeof CreateCrudeOilFeedOptions, from: 'fastappliedchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateCrudeOilFeedOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CreateOrganicSubstrateOptions } from 'fastappliedchemistry';",
                "parameters": [],
                "returnType": "CreateOrganicSubstrateOptions"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'alkane' | 'alkene' | 'haloalkane' | 'arene' | 'carbonyl'"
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
                    "type": "'polar-protic' | 'polar-aprotic' | 'nonpolar' | undefined",
                    "optional": true
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateOrganicSubstrateOptions } from 'fastappliedchemistry';\n\nreturn { exported: typeof CreateOrganicSubstrateOptions, from: 'fastappliedchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateOrganicSubstrateOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CreateCoordinationComplexOptions } from 'fastappliedchemistry';",
                "parameters": [],
                "returnType": "CreateCoordinationComplexOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateCoordinationComplexOptions } from 'fastappliedchemistry';\n\nreturn { exported: typeof CreateCoordinationComplexOptions, from: 'fastappliedchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateCoordinationComplexOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CreateTitrationExperimentOptions } from 'fastappliedchemistry';",
                "parameters": [],
                "returnType": "CreateTitrationExperimentOptions"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateTitrationExperimentOptions } from 'fastappliedchemistry';\n\nreturn { exported: typeof CreateTitrationExperimentOptions, from: 'fastappliedchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateTitrationExperimentOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CreateMoleculeGraphOptions } from 'fastappliedchemistry';",
                "parameters": [],
                "returnType": "CreateMoleculeGraphOptions"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "readonly {"
                  },
                  {
                    "name": "index",
                    "type": "number"
                  },
                  {
                    "name": "element",
                    "type": "string"
                  },
                  {
                    "name": "implicitH",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "bonds",
                    "type": "readonly {"
                  },
                  {
                    "name": "from",
                    "type": "number"
                  },
                  {
                    "name": "to",
                    "type": "number"
                  },
                  {
                    "name": "order",
                    "type": "1 | 2 | 3 | 1.5"
                  },
                  {
                    "name": "meta",
                    "type": "Readonly<Record<string, unknown>> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastappliedchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CreateMoleculeGraphOptions } from 'fastappliedchemistry';\n\nreturn { exported: typeof CreateMoleculeGraphOptions, from: 'fastappliedchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CreateMoleculeGraphOptions (json) bất biến."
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
