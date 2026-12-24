import type { JsLibrary } from '../../types/atlas';

export const fastinorganicchemistryLibrary: JsLibrary = {
  "id": "fastinorganicchemistry",
  "name": "FastInorganicChemistry",
  "packageName": "fastinorganicchemistry",
  "version": "2.0.0",
  "description": "Halogen, Nitơ–Lưu huỳnh, Đại cương kim loại, Nhóm IA/IIA, Nước cứng, Kim loại chuyển tiếp & Phức chất kèm SceneIR.",
  "stats": {
    "computeCount": 41,
    "sceneBuilderCount": 23,
    "typeCount": 119,
    "internalCount": 3,
    "visualExampleCount": 13,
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
              "entryPointRole": "core",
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
                "signature": "analyzeHalogenTrends(): HalogenTrendsResult",
                "parameters": [],
                "returnType": "HalogenTrendsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HalogenTrendsResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeHalogenTrends } from 'fastinorganicchemistry';\nreturn analyzeHalogenTrends();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalogenTrendsResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeHydrogenHalides(): HydrogenHalidesAnalysis",
                "parameters": [],
                "returnType": "HydrogenHalidesAnalysis"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HydrogenHalidesAnalysis",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeHydrogenHalides } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst res = analyzeHydrogenHalides();\nreturn {\n  ...res,\n  table: toTable(res.acids, [\n    { key: 'formula', label: 'Acid' },\n    { key: 'boilingPointC', label: 't° sôi (°C)', align: 'right' },\n    { key: 'pKa', label: 'pKa', align: 'right' },\n    { key: 'bondEnergyKJmol', label: 'Eb (kJ/mol)', align: 'right' },\n    { key: 'acidStrengthVi', label: 'Độ mạnh acid' },\n  ], 'Quy luật biến đổi dãy Hydrogen Halide (HX)'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "core",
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
                "signature": "evaluateHalogenReaction(halogen: HalogenSymbol, target: HalogenReactionTarget): HalogenReactionResult",
                "parameters": [],
                "returnType": "HalogenReactionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HalogenReactionResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { evaluateHalogenReaction } from 'fastinorganicchemistry';\nreturn {\n  javel: evaluateHalogenReaction('Cl2', 'NaOH_cold'),\n  bleachingPowder: evaluateHalogenReaction('Cl2', 'Ca(OH)2'),\n  fluorineWater: evaluateHalogenReaction('F2', 'H2O'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalogenReactionResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "evaluateHalideWithConcH2SO4(halideIon: HalideIon): HalideConcH2SO4Result",
                "parameters": [],
                "returnType": "HalideConcH2SO4Result"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HalideConcH2SO4Result",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { evaluateHalideWithConcH2SO4 } from 'fastinorganicchemistry';\nreturn {\n  cl: evaluateHalideWithConcH2SO4('Cl-'),\n  br: evaluateHalideWithConcH2SO4('Br-'),\n  iodide: evaluateHalideWithConcH2SO4('I-'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalideConcH2SO4Result (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "identifyHalideWithAgNO3(halideIon: HalideIon): HalideAgNO3Result",
                "parameters": [],
                "returnType": "HalideAgNO3Result"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HalideAgNO3Result",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { identifyHalideWithAgNO3 } from 'fastinorganicchemistry';\nreturn {\n  F: identifyHalideWithAgNO3('F-'),\n  Cl: identifyHalideWithAgNO3('Cl-'),\n  Br: identifyHalideWithAgNO3('Br-'),\n  I: identifyHalideWithAgNO3('I-'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalideAgNO3Result (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "predictHalogenDisplacement(halogen: HalogenSymbol, halideIon: HalideIon): HalogenDisplacementResult",
                "parameters": [],
                "returnType": "HalogenDisplacementResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HalogenDisplacementResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { predictHalogenDisplacement } from 'fastinorganicchemistry';\nreturn {\n  cl2PlusBr: predictHalogenDisplacement('Cl2', 'Br-'),\n  f2PlusCl: predictHalogenDisplacement('F2', 'Cl-'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalogenDisplacementResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeNitrogenMolecule(): NitrogenMoleculeAnalysis",
                "parameters": [],
                "returnType": "NitrogenMoleculeAnalysis"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "NitrogenMoleculeAnalysis",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeNitrogenMolecule } from 'fastinorganicchemistry';\nreturn analyzeNitrogenMolecule();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NitrogenMoleculeAnalysis (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeAmmoniaAndAmmonium(): AmmoniaAmmoniumAnalysis",
                "parameters": [],
                "returnType": "AmmoniaAmmoniumAnalysis"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AmmoniaAmmoniumAnalysis",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeAmmoniaAndAmmonium } from 'fastinorganicchemistry';\nreturn analyzeAmmoniaAndAmmonium();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AmmoniaAmmoniumAnalysis (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "computeHaberBoschEquilibrium(input: HaberBoschInput): HaberBoschResult",
                "parameters": [],
                "returnType": "HaberBoschResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HaberBoschResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { computeHaberBoschEquilibrium } from 'fastinorganicchemistry';\nreturn computeHaberBoschEquilibrium({\n  n2Moles: 2,\n  h2Moles: 8,\n  conversionEfficiencyPercent: 30,\n  temperatureC: 450,\n  pressureBar: 200,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HaberBoschResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeNitricAcidReaction(reactant: string, condition: Hno3Condition): NitricAcidReactionResult",
                "parameters": [],
                "returnType": "NitricAcidReactionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "NitricAcidReactionResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeNitricAcidReaction } from 'fastinorganicchemistry';\nreturn {\n  feColdConc: analyzeNitricAcidReaction('Fe', 'concentrated-cold'),\n  cuHotConc: analyzeNitricAcidReaction('Cu', 'concentrated-hot'),\n  carbonConc: analyzeNitricAcidReaction('C', 'concentrated-hot'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NitricAcidReactionResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeSulfurRedox(species: \"S\" | \"SO2\"): SulfurRedoxResult",
                "parameters": [],
                "returnType": "SulfurRedoxResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SulfurRedoxResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeSulfurRedox } from 'fastinorganicchemistry';\nreturn analyzeSulfurRedox('SO2');",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SulfurRedoxResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeSulfuricAcidReaction(reactant: string, mode: SulfuricAcidMode): SulfuricAcidReactionResult",
                "parameters": [],
                "returnType": "SulfuricAcidReactionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SulfuricAcidReactionResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeSulfuricAcidReaction } from 'fastinorganicchemistry';\nreturn {\n  cuDilute: analyzeSulfuricAcidReaction('Cu', 'dilute'),\n  cuConcHot: analyzeSulfuricAcidReaction('Cu', 'concentrated-hot'),\n  safety: analyzeSulfuricAcidReaction('H2SO4', 'dilution-safety'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SulfuricAcidReactionResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "identifySulfateWithBa2(sulfateMoles: number): SulfateIdentificationResult",
                "parameters": [],
                "returnType": "SulfateIdentificationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SulfateIdentificationResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { identifySulfateWithBa2 } from 'fastinorganicchemistry';\nreturn identifySulfateWithBa2(0.05);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SulfateIdentificationResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeEnvironmentalImpact(phenomenon: \"acid-rain\" | \"eutrophication\"): EnvironmentalImpactAnalysis",
                "parameters": [],
                "returnType": "EnvironmentalImpactAnalysis"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "EnvironmentalImpactAnalysis",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeEnvironmentalImpact } from 'fastinorganicchemistry';\nreturn {\n  acidRain: analyzeEnvironmentalImpact('acid-rain'),\n  eutrophication: analyzeEnvironmentalImpact('eutrophication'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EnvironmentalImpactAnalysis (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createMetalSample } from 'fastinorganicchemistry';\nconst fe = createMetalSample('IronBar', { symbol: 'Fe', massGrams: 11.169 });\nreturn fe;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MetalSample (entity) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                    "type": "'ferrous' | 'light' | 'copper-based' | 'specialty'"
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createAlloySpec } from 'fastinorganicchemistry';\nconst duralumin = createAlloySpec('Duralumin2024', {\n  name: 'Hợp kim nhẹ Duralumin',\n  alloyType: 'light',\n  components: [\n    { symbol: 'Al', massPercent: 93.5 },\n    { symbol: 'Cu', massPercent: 4.4 },\n    { symbol: 'Mg', massPercent: 1.5 },\n    { symbol: 'Mn', massPercent: 0.6 },\n  ],\n  properties: ['Nhẹ, bền cơ học cao', 'Chống ăn mòn tốt khi mạ nhôm'],\n  applications: ['Vỏ máy bay, tên lửa, khung tàu vũ trụ'],\n});\nreturn duralumin;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AlloySpec (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeAlloy(alloy: AlloySpec): AlloyAnalysisResult",
                "parameters": [],
                "returnType": "AlloyAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "AlloyAnalysisResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createAlloySpec, analyzeAlloy } from 'fastinorganicchemistry';\nconst castIron = createAlloySpec('CastIron', {\n  name: 'Gang xám',\n  alloyType: 'ferrous',\n  components: [\n    { symbol: 'Fe', massPercent: 95.5 },\n    { symbol: 'C', massPercent: 3.5 },\n    { symbol: 'Si', massPercent: 1.0 },\n  ],\n});\nreturn analyzeAlloy(castIron);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AlloyAnalysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeCrystalLattice(lattice: \"BCC\" | \"FCC\" | \"HCP\"): CrystalLatticeAnalysis",
                "parameters": [],
                "returnType": "CrystalLatticeAnalysis"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CrystalLatticeAnalysis",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeCrystalLattice } from 'fastinorganicchemistry';\nreturn {\n  BCC: analyzeCrystalLattice('BCC'),\n  FCC: analyzeCrystalLattice('FCC'),\n  HCP: analyzeCrystalLattice('HCP'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CrystalLatticeAnalysis (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeCorrosionAndProtection(input: CorrosionAnalysisInput): CorrosionAnalysisResult",
                "parameters": [],
                "returnType": "CorrosionAnalysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CorrosionAnalysisResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeCorrosionAndProtection } from 'fastinorganicchemistry';\nreturn {\n  shipHullZn: analyzeCorrosionAndProtection({\n    primaryMetal: 'Fe',\n    secondaryConductiveMaterial: 'C',\n    environment: 'seawater',\n    protectorMetal: 'Zn',\n  }),\n  wrongProtectorCu: analyzeCorrosionAndProtection({\n    primaryMetal: 'Fe',\n    secondaryConductiveMaterial: 'C',\n    environment: 'seawater',\n    protectorMetal: 'Cu',\n  }),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CorrosionAnalysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "recommendMetalExtraction(metalSymbol: string): MetalExtractionRecommendation",
                "parameters": [],
                "returnType": "MetalExtractionRecommendation"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MetalExtractionRecommendation",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { recommendMetalExtraction } from 'fastinorganicchemistry';\nreturn {\n  Al: recommendMetalExtraction('Al'),\n  Fe: recommendMetalExtraction('Fe'),\n  Ag: recommendMetalExtraction('Ag'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MetalExtractionRecommendation (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "solveMetalAcidReaction(sample: MetalSample, acid: AcidKind): MetalAcidReactionResult",
                "parameters": [],
                "returnType": "MetalAcidReactionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MetalAcidReactionResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createMetalSample, solveMetalAcidReaction } from 'fastinorganicchemistry';\nconst fe = createMetalSample('Fe56', { symbol: 'Fe', massGrams: 5.5845 });\nreturn {\n  withHCl: solveMetalAcidReaction(fe, 'HCl'),\n  withHNO3Dilute: solveMetalAcidReaction(fe, 'HNO3_dilute_NO'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MetalAcidReactionResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "solveMetalSaltDisplacement(input: MetalSaltDisplacementInput): MetalSaltDisplacementResult",
                "parameters": [],
                "returnType": "MetalSaltDisplacementResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "MetalSaltDisplacementResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveMetalSaltDisplacement } from 'fastinorganicchemistry';\nreturn solveMetalSaltDisplacement({\n  stripMetal: 'Fe',\n  stripInitialMassGrams: 20,\n  saltCationMetal: 'Cu',\n  saltMoles: 0.15,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MetalSaltDisplacementResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "solveElectronConservation(input: ElectronConservationInput): ElectronConservationResult",
                "parameters": [],
                "returnType": "ElectronConservationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ElectronConservationResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveElectronConservation } from 'fastinorganicchemistry';\nreturn solveElectronConservation({\n  metals: [\n    { symbol: 'Fe', moles: 0.15 },\n    { symbol: 'Cu', moles: 0.1 },\n  ],\n  oxygenMolesInOxide: 0.12,\n  reductionProduct: 'NO',\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectronConservationResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "compareReducingPower(metals: readonly string[]): ReducingPowerComparison",
                "parameters": [],
                "returnType": "ReducingPowerComparison"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "ReducingPowerComparison",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { compareReducingPower } from 'fastinorganicchemistry';\nreturn compareReducingPower(['Cu', 'Zn', 'Ag', 'Mg', 'Fe']);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReducingPowerComparison (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "predictRedoxSpontaneity(oxidizerMetalOrCouple: string, reducerMetalOrCouple: string): RedoxSpontaneityResult",
                "parameters": [],
                "returnType": "RedoxSpontaneityResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "RedoxSpontaneityResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { predictRedoxSpontaneity } from 'fastinorganicchemistry';\nreturn {\n  cuWithAgPlus: predictRedoxSpontaneity('Ag+', 'Cu'),\n  agWithFe2Plus: predictRedoxSpontaneity('Fe2+/Fe', 'Ag'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RedoxSpontaneityResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeGroupIA_IIATrends(group: \"IA\" | \"IIA\"): GroupIAIIATrendsResult",
                "parameters": [],
                "returnType": "GroupIAIIATrendsResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "GroupIAIIATrendsResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeGroupIA_IIATrends } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst res = analyzeGroupIA_IIATrends('IIA');\nreturn {\n  keyTrendsVi: res.keyTrendsVi,\n  table: toTable(res.elements, [\n    { key: 'symbol', label: 'Kim loại' },\n    { key: 'meltingPointC', label: 't° nc (°C)', align: 'right' },\n    { key: 'densityGcm3', label: 'D (g/cm³)', align: 'right' },\n    { key: 'flameColorVi', label: 'Màu ngọn lửa' },\n  ], 'Quy luật biến đổi Kim loại Kiềm thổ (Nhóm IIA)'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "core",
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
                "signature": "getFlameColor(elementOrIon: string): FlameColorResult",
                "parameters": [],
                "returnType": "FlameColorResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "FlameColorResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { getFlameColor } from 'fastinorganicchemistry';\nreturn {\n  Na: getFlameColor('Na').record,\n  K: getFlameColor('K+').record,\n  Ba: getFlameColor('Ba2+').record,\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FlameColorResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeSolvayProcess(targetNa2CO3MassKg: number, efficiencyPercent?: number): SolvayProcessResult",
                "parameters": [],
                "returnType": "SolvayProcessResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SolvayProcessResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeSolvayProcess } from 'fastinorganicchemistry';\nreturn analyzeSolvayProcess(1000, 85);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolvayProcessResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "solveCo2IntoAlkali(input: Co2IntoAlkaliInput): Co2IntoAlkaliResult",
                "parameters": [],
                "returnType": "Co2IntoAlkaliResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "Co2IntoAlkaliResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveCo2IntoAlkali } from 'fastinorganicchemistry';\nreturn solveCo2IntoAlkali({\n  co2Moles: 0.35,\n  caOrBaOH2Moles: 0.2,\n  naOrKOHMoles: 0.1,\n  alkalineEarthCation: 'Ca2+',\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Co2IntoAlkaliResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "solveCarbonateThermolysis(salt: CarbonateSaltFormula, massGrams: number): CarbonateThermolysisResult",
                "parameters": [],
                "returnType": "CarbonateThermolysisResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CarbonateThermolysisResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solveCarbonateThermolysis } from 'fastinorganicchemistry';\nreturn {\n  limestone: solveCarbonateThermolysis('CaCO3', 50),\n  bakingSoda: solveCarbonateThermolysis('NaHCO3', 16.8),\n  soda: solveCarbonateThermolysis('Na2CO3', 21.2),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarbonateThermolysisResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createHardWaterSample } from 'fastinorganicchemistry';\nconst sample = createHardWaterSample('WellWater01', {\n  volumeLiters: 5,\n  caMolar: 0.0025,\n  mgMolar: 0.0015,\n  hco3Molar: 0.005,\n  clMolar: 0.001,\n  so4Molar: 0.001,\n});\nreturn sample;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HardWaterSample (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "classifyHardWater(sample: HardWaterSample): HardWaterClassification",
                "parameters": [],
                "returnType": "HardWaterClassification"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "HardWaterClassification",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createHardWaterSample, classifyHardWater } from 'fastinorganicchemistry';\nconst water = createHardWaterSample('RiverWater', {\n  volumeLiters: 20,\n  caMolar: 0.003,\n  mgMolar: 0.001,\n  hco3Molar: 0.005,\n  clMolar: 0.003,\n});\nreturn classifyHardWater(water);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HardWaterClassification (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "computeWaterSoftening(sample: HardWaterSample, method: WaterSofteningMethod): WaterSofteningResult",
                "parameters": [],
                "returnType": "WaterSofteningResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "WaterSofteningResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createHardWaterSample, computeWaterSoftening } from 'fastinorganicchemistry';\nconst water = createHardWaterSample('BoilerFeed', {\n  volumeLiters: 100,\n  caMolar: 0.002,\n  mgMolar: 0.001,\n  hco3Molar: 0.004,\n  so4Molar: 0.001,\n});\nreturn {\n  boiling: computeWaterSoftening(water, 'boiling'),\n  soda: computeWaterSoftening(water, 'Na2CO3'),\n  phosphate: computeWaterSoftening(water, 'Na3PO4'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: WaterSofteningResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCoordinationComplex } from 'fastinorganicchemistry';\nconst cx = createCoordinationComplex('CuTetraAmmine', {\n  formula: '[Cu(NH3)4(H2O)2]2+',\n  centralMetal: 'Cu',\n  oxidationState: 2,\n  ligands: [\n    { formula: 'NH3', count: 4 },\n    { formula: 'H2O', count: 2 },\n  ],\n  geometry: 'octahedral',\n});\nreturn cx;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoordinationComplex (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeTransitionMetal(symbolOrZ: string | number): TransitionMetalAnalysis",
                "parameters": [],
                "returnType": "TransitionMetalAnalysis"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "TransitionMetalAnalysis",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { analyzeTransitionMetal } from 'fastinorganicchemistry';\nreturn {\n  Cr: analyzeTransitionMetal('Cr'),\n  Mn: analyzeTransitionMetal(25),\n  Cu: analyzeTransitionMetal('Cu'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TransitionMetalAnalysis (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "analyzeCoordinationComplex(complex: CoordinationComplex): CoordinationComplexAnalysis",
                "parameters": [],
                "returnType": "CoordinationComplexAnalysis"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "CoordinationComplexAnalysis",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createCoordinationComplex, analyzeCoordinationComplex } from 'fastinorganicchemistry';\nconst pt = createCoordinationComplex('CisplatinLike', {\n  formula: '[Pt(NH3)2Cl2]',\n  centralMetal: 'Pt',\n  oxidationState: 2,\n  ligands: [\n    { formula: 'NH3', count: 2 },\n    { formula: 'Cl-', count: 2 },\n  ],\n  geometry: 'square-planar',\n});\nreturn analyzeCoordinationComplex(pt);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoordinationComplexAnalysis (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "predictLigandSubstitution(preset: LigandSubstitutionPreset): LigandSubstitutionResult",
                "parameters": [],
                "returnType": "LigandSubstitutionResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "LigandSubstitutionResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { predictLigandSubstitution } from 'fastinorganicchemistry';\nreturn predictLigandSubstitution('Cu_H2O_to_NH3');",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LigandSubstitutionResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "solvePermanganateTitration(input: PermanganateTitrationInput): PermanganateTitrationResult",
                "parameters": [],
                "returnType": "PermanganateTitrationResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "PermanganateTitrationResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { solvePermanganateTitration } from 'fastinorganicchemistry';\nreturn solvePermanganateTitration({\n  fe2VolumeMl: 25,\n  kmno4Molarity: 0.02,\n  kmno4VolumeMl: 18.5,\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PermanganateTitrationResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "parameters": [],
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
                  }
                ],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { createInorganicSubstance } from 'fastinorganicchemistry';\nconst ppt = createInorganicSubstance('PptCuOH2', { formula: 'Cu(OH)2' });\nreturn ppt;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InorganicSubstance (entity) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "lookupSubstance(formulaOrName: string): SubstanceLookupResult",
                "parameters": [],
                "returnType": "SubstanceLookupResult"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "SubstanceLookupResult",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { lookupSubstance } from 'fastinorganicchemistry';\nreturn lookupSubstance('Fe(OH)3');",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SubstanceLookupResult (metrics) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "checkSolubility(cation: string, anion: string): SolubilityResult",
                "parameters": [],
                "returnType": "SolubilityResult"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "SolubilityResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { checkSolubility } from 'fastinorganicchemistry';\nreturn {\n  baSo4: checkSolubility('Ba2+', 'SO4^2-'),\n  agCl: checkSolubility('Ag+', 'Cl-'),\n  naCl: checkSolubility('Na+', 'Cl-'),\n};",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "core",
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
                "signature": "axesLayer(viewport: Viewport, themeId?: ThemeId, options?): SceneLayer",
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
              "exampleCode": "import { fitViewport, axesLayer, buildScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 40], y: [0.4, 1.7] }, { width: 520, height: 280 });\nconst layer = axesLayer(vp, 'sgk-vietnam', { grid: true, xLabel: 'V(KMnO₄) mL', yLabel: 'E (V)' });\nconst scene = buildScene([layer], { width: 520, height: 280, bounds: vp.bounds });\nreturn { primitiveCount: layer.primitives.length, scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của axesLayer → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "legendLayer(entries: readonly LegendEntry[], viewport: Viewport, themeId?: ThemeId): SceneLayer",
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
              "exampleCode": "import { fitViewport, axesLayer, legendLayer, buildScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 520, height: 280 });\nconst leg = legendLayer([\n  { label: 'Fe²⁺ (lục nhạt)', color: '#16A34A', latex: '\\text{Fe}^{2+}' },\n  { label: 'MnO₄⁻ (tím đậm)', color: '#7E22CE', latex: '\\text{MnO}_4^-' },\n], vp, 'sgk-vietnam');\nconst scene = buildScene([axesLayer(vp), leg], { width: 520, height: 280, bounds: vp.bounds });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của legendLayer → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { createSceneBuilder } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = createSceneBuilder({\n  width: 560,\n  height: 320,\n  theme: 'nordic-textbook',\n  grid: true,\n  showAxes: true,\n  xLabel: 'Số hiệu Z (Halogen)',\n  yLabel: 't° sôi (°C)',\n})\n  .setViewport({ x: [0, 60], y: [-220, 220] })\n  .addPolyline({ id: 'bp-curve', points: [[9, -188.1], [17, -34], [35, 58.8], [53, 184.3]], stroke: '#0369A1', strokeWidth: 2.5 })\n  .addCircle({ id: 'f2', center: [9, -188.1], radiusPx: 5, fill: '#0369A1' })\n  .addCircle({ id: 'cl2', center: [17, -34], radiusPx: 5, fill: '#0369A1' })\n  .addCircle({ id: 'br2', center: [35, 58.8], radiusPx: 5, fill: '#0369A1' })\n  .addCircle({ id: 'i2', center: [53, 184.3], radiusPx: 5, fill: '#0369A1' })\n  .addText({ id: 't-i2', at: [53, 184.3], text: 'I₂ (184.3°C)', latex: '\\text{I}_2', dxPx: -12, dyPx: -14, align: 'end', fontWeight: 'bold' })\n  .build();\nreturn { scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của createSceneBuilder → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildScene(layers: readonly SceneLayer[], options?): SceneIR",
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
              "exampleCode": "import { fitViewport, axesLayer, legendLayer, buildScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst vp = fitViewport({ x: [0, 5], y: [0, 4] }, { width: 520, height: 300 });\nconst scene = buildScene(\n  [\n    axesLayer(vp, 'sgk-vietnam', { grid: true, xLabel: 'n(CO₂)', yLabel: 'n(CaCO₃)' }),\n    { id: 'curve', label: 'Đường kết tủa', primitives: [{ kind: 'polyline', id: 'tri', points: [[0, 0], [2, 2], [4, 0]], stroke: '#1D4ED8', strokeWidth: 2.4 }] },\n    legendLayer([{ label: 'CaCO₃↓', color: '#1D4ED8', latex: '\\text{CaCO}_3\\downarrow' }], vp, 'sgk-vietnam'),\n  ],\n  { width: 520, height: 300, theme: 'sgk-vietnam', bounds: vp.bounds },\n);\nreturn { scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildCrystalLatticeScene(lattice: \"BCC\" | \"FCC\" | \"HCP\", options?: { theme?: ThemeId; width?: number; height?: number }): SceneIR",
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
              "exampleCode": "import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildCrystalLatticeScene('FCC', { theme: 'sgk-vietnam', width: 600, height: 360 });\nreturn { scene, svg: renderSvg(scene), layers: scene.layers.map((l) => l.id) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildCrystalLatticeScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildComplexGeometryScene(complex: CoordinationComplex, options?: { theme?: ThemeId; width?: number; height?: number }): SceneIR",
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
              "exampleCode": "import { createCoordinationComplex } from 'fastinorganicchemistry';\nimport { buildComplexGeometryScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst cx = createCoordinationComplex('CuAmm', {\n  formula: '[Cu(NH3)4(H2O)2]2+',\n  centralMetal: 'Cu',\n  oxidationState: 2,\n  ligands: [\n    { formula: 'NH3', count: 4 },\n    { formula: 'H2O', count: 2 },\n  ],\n  geometry: 'octahedral',\n});\nconst scene = buildComplexGeometryScene(cx, { theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildComplexGeometryScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildElectrochemicalCorrosionScene(options?: { theme?: ThemeId; environment?: \"moist-air\" | \"acid-solution\" }): SceneIR",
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
              "exampleCode": "import { buildElectrochemicalCorrosionScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildElectrochemicalCorrosionScene({ theme: 'sgk-vietnam', environment: 'moist-air' });\nreturn { scene, svg: renderSvg(scene), latexCount: scene.latexLabels.length };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildElectrochemicalCorrosionScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildMetalExtractionScene(method: \"pyrometallurgy\" | \"molten-electrolysis\" | \"hydrometallurgy\", metal: string, options?): SceneIR",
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
              "exampleCode": "import { buildMetalExtractionScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildMetalExtractionScene('molten-electrolysis', 'Al', { theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildMetalExtractionScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildCo2PrecipitateScene(input: Co2IntoAlkaliInput, options?: { theme?: ThemeId }): SceneIR",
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
              "exampleCode": "import { buildCo2PrecipitateScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildCo2PrecipitateScene(\n  { co2Moles: 0.35, caOrBaOH2Moles: 0.2, naOrKOHMoles: 0.15, alkalineEarthCation: 'Ca2+' },\n  { theme: 'sgk-vietnam' },\n);\nreturn { scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildCo2PrecipitateScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildTitrationCurveScene(input: PermanganateTitrationInput, options?: { theme?: ThemeId }): SceneIR",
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
              "exampleCode": "import { buildTitrationCurveScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildTitrationCurveScene(\n  { fe2VolumeMl: 25, kmno4Molarity: 0.02, kmno4VolumeMl: 20 },\n  { theme: 'sgk-vietnam' },\n);\nreturn { scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildTitrationCurveScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "buildConversionChainScene(family: \"nitrogen\" | \"sulfur\" | \"halogen\", options?: { theme?: ThemeId }): SceneIR",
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
              "exampleCode": "import { buildConversionChainScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildConversionChainScene('nitrogen', { theme: 'sgk-vietnam' });\nreturn { scene, svg: renderSvg(scene) };",
              "exampleCaption": "Đầu vào: tham số mẫu của buildConversionChainScene → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "renderCanvas(scene: SceneIR, ctx: Canvas2DContextLike, options?: RenderCanvasOptions): void",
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
              "exampleCode": "import { buildElectrochemicalCorrosionScene } from 'fastinorganicchemistry/ir';\nimport { renderCanvas } from 'fastinorganicchemistry/canvas';\nconst scene = buildElectrochemicalCorrosionScene({ theme: 'cinema-dark' });\nlet drawCalls = 0;\nconst noop = () => { drawCalls += 1; };\nconst mockCtx = {\n  save: noop, restore: noop, scale: noop, clearRect: noop, fillRect: noop,\n  strokeRect: noop, beginPath: noop, closePath: noop, moveTo: noop, lineTo: noop,\n  arc: noop, ellipse: noop, fill: noop, stroke: noop, setLineDash: noop, fillText: noop,\n  fillStyle: '', strokeStyle: '', lineWidth: 1, globalAlpha: 1, font: '', textAlign: 'left', textBaseline: 'alphabetic',\n};\nrenderCanvas(scene, mockCtx);\nreturn { scene, canvasDrawCallsVerified: drawCalls, hint: 'Mở tab Canvas để xem kết xuất trực tiếp trên <canvas> HTML5!' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (canvas) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "const CanvasDriver: { readonly kind: \"CanvasDriver\"; readonly name: string; render: typeof renderCanvas }",
                "parameters": []
              },
              "outputContract": {
                "kind": "canvas",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Vẽ trực tiếp lên CanvasRenderingContext2D (trình duyệt hoặc node-canvas) từ đối tượng SceneIR."
              },
              "exampleCode": "import { buildTitrationCurveScene } from 'fastinorganicchemistry/ir';\nimport { CanvasDriver } from 'fastinorganicchemistry/canvas';\nconst scene = buildTitrationCurveScene({ fe2VolumeMl: 25, kmno4Molarity: 0.02, kmno4VolumeMl: 20 });\nreturn { driverName: CanvasDriver.name, kind: CanvasDriver.kind, scene };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: unknown (canvas) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "fitViewport(bounds: Bounds2D, options?): Viewport",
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
              "exampleCode": "import { fitViewport } from 'fastinorganicchemistry/ir';\nreturn fitViewport({ x: [0, 10], y: [-3.2, 1.8] }, { width: 600, height: 360 });",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { fitViewport, toViewportPoint } from 'fastinorganicchemistry/ir';\nconst vp = fitViewport({ x: [0, 10], y: [0, 10] }, { width: 600, height: 400 });\nreturn { originPx: toViewportPoint([0, 0], vp), centerPx: toViewportPoint([5, 5], vp) };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
              "exampleCode": "import { niceTicks } from 'fastinorganicchemistry/ir';\nreturn { ticksPotential: niceTicks(-3.1, 1.6, 6), ticksMoles: niceTicks(0, 0.85, 5) };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "readonly LatexLabel[]"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "readonly LatexLabel[]",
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
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { buildConversionChainScene, getSceneLatexLabels } from 'fastinorganicchemistry/ir';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst scene = buildConversionChainScene('sulfur');\nconst labels = getSceneLatexLabels(scene);\nreturn {\n  count: labels.length,\n  table: toTable(\n    labels.map((l) => ({ id: l.id, layerId: l.layerId, text: l.text, latex: l.latex })),\n    [\n      { key: 'id', label: 'ID' },\n      { key: 'layerId', label: 'Lớp' },\n      { key: 'text', label: 'Nhãn văn bản' },\n      { key: 'latex', label: 'Biểu thức KaTeX' },\n    ],\n    'Danh sách nhãn KaTeX trích xuất từ chuỗi Sulfur',\n  ),\n};",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
                "parameters": [],
                "returnType": "HitTestResult | null"
              },
              "outputContract": {
                "kind": "scene-ir",
                "typeName": "HitTestResult | null",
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
                    "name": "distancePx",
                    "type": "number"
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { buildCrystalLatticeScene, hitTestScene, toViewportPoint } from 'fastinorganicchemistry/ir';\nconst scene = buildCrystalLatticeScene('BCC');\nconst centerPrim = scene.layers.find((l) => l.id === 'interior-atoms').primitives[0];\nconst px = toViewportPoint(centerPrim.center, scene.viewport);\nconst hit = hitTestScene(scene, px, 20);\nreturn { testedPixel: px, hit };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "core",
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
                "signature": "renderSvg(scene: SceneIR, options?: RenderSvgOptions): string",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { buildConversionChainScene } from 'fastinorganicchemistry/ir';\nimport { renderSvg } from 'fastinorganicchemistry/svg';\nconst scene = buildConversionChainScene('halogen', { theme: 'blueprint-cad' });\nconst svg = renderSvg(scene);\nreturn { scene, svg, byteLength: svg.length };",
              "exampleCaption": "Đầu vào: tham số mẫu của renderSvg → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "const SvgDriver: { readonly kind: \"SvgDriver\"; readonly name: string; render: typeof renderSvg }",
                "parameters": []
              },
              "outputContract": {
                "kind": "svg",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Trả về chuỗi <svg> an toàn (không script inline); khuyên dùng SceneIR từ buildScene() khi cần đồng bộ đa nền tảng."
              },
              "exampleCode": "import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';\nimport { SvgDriver } from 'fastinorganicchemistry/svg';\nconst scene = buildCrystalLatticeScene('HCP', { theme: 'manuscript-parchment' });\nconst svg = SvgDriver.render(scene);\nreturn { driver: SvgDriver.name, scene, svg };",
              "exampleCaption": "Đầu vào: tham số mẫu của SvgDriver → Đầu ra: SceneIR + chuỗi <svg> minh họa trực quan (xem tab SVG / SceneIR)."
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
              "entryPointRole": "core",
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
                "signature": "encodeJson<T>(target: T): string",
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { encodeJson } from 'fastinorganicchemistry/serialization';\nconst encoded = encodeJson({\n  stoichRatio: { num: 5n, den: 1n },\n  infiniteRatio: Number.POSITIVE_INFINITY,\n  species: 'KMnO4 / FeSO4',\n});\nreturn { encoded, length: encoded.length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: string (json) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "decodeJson<T = unknown>(json: string): T",
                "parameters": [],
                "returnType": "T"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "T",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { encodeJson, decodeJson } from 'fastinorganicchemistry/serialization';\nconst raw = encodeJson({ ratio: { num: 3n, den: 2n }, limit: Number.POSITIVE_INFINITY });\nconst restored = decodeJson(raw);\nreturn {\n  restored,\n  isBigIntRestored: typeof restored.ratio.num === 'bigint',\n  isFrozen: Object.isFrozen(restored),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: T (json) bất biến."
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
              "entryPointRole": "core",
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
                "signature": "toTable(rows: readonly Record<string, unknown>[], columns?: readonly DataTableColumn[], title?: string): DataTable",
                "parameters": [],
                "returnType": "DataTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "DataTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'DataTable'"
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
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { HALOGEN_DATA } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn toTable(\n  HALOGEN_DATA.map((h) => ({ formula: h.formula, Z: h.atomicNumber, EN: h.electronegativity, E0: h.standardPotentialV })),\n  [\n    { key: 'formula', label: 'Đơn chất' },\n    { key: 'Z', label: 'Z', align: 'right' },\n    { key: 'EN', label: 'Độ âm điện', align: 'right' },\n    { key: 'E0', label: 'E° (V)', align: 'right' },\n  ],\n  'Bảng tóm tắt nhóm VIIA',\n);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "core",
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
                "signature": "toCsv(source: DataTable | readonly Record<string, unknown>[]): string",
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
              "exampleCode": "import { FLAME_TEST_COLORS } from 'fastinorganicchemistry';\nimport { toCsv } from 'fastinorganicchemistry/serialization';\nconst csv = toCsv(FLAME_TEST_COLORS);\nreturn { csv, lineCount: csv.split('\\n').length };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION, VERSION_DATE } from 'fastinorganicchemistry';\nreturn { version: VERSION, releaseDate: VERSION_DATE };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { VERSION_DATE } from 'fastinorganicchemistry';\nreturn { versionDate: VERSION_DATE };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { requireVersion, VERSION } from 'fastinorganicchemistry';\nconst compatible = requireVersion('2.0.0');\nreturn { currentVersion: VERSION, minRequired: '2.0.0', compatible };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "helper",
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
                "signature": "configureGlobal(options: GlobalSetupOptions): Readonly<GlobalSetup>",
                "parameters": [],
                "returnType": "InternalGlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InternalGlobalSetup",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { configureGlobal } from 'fastinorganicchemistry';\nconst setup = configureGlobal({ locale: 'vi', theme: 'sgk-vietnam', precision: 4 });\nreturn setup;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InternalGlobalSetup (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "getGlobalSetup(): Readonly<GlobalSetup>",
                "parameters": [],
                "returnType": "InternalGlobalSetup"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "InternalGlobalSetup",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { getGlobalSetup } from 'fastinorganicchemistry';\nreturn getGlobalSetup();",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InternalGlobalSetup (json) bất biến."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "FastInorganicChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastInorganicChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'FastInorganicChemistryContext'"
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createContext } from 'fastinorganicchemistry';\nconst ctx = createContext({ locale: 'vi', theme: 'nordic-textbook', precision: 5 });\nreturn { ctx, isFrozen: Object.isFrozen(ctx) };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastInorganicChemistryContext (json) bất biến."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { defaultContext } from 'fastinorganicchemistry';\nreturn defaultContext;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: readonly constant (json) bất biến."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { INORGANIC_SUBSTANCES } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst precipitates = INORGANIC_SUBSTANCES.filter((s) => s.category === 'precipitate');\nreturn {\n  totalSubstances: INORGANIC_SUBSTANCES.length,\n  table: toTable(\n    precipitates.map((p) => ({ formula: p.formula, name: p.name, color: p.color, M: p.molarMass })),\n    [\n      { key: 'formula', label: 'Công thức' },\n      { key: 'name', label: 'Tên gọi' },\n      { key: 'color', label: 'Màu sắc' },\n      { key: 'M', label: 'M (g/mol)', align: 'right' },\n    ],\n    'Danh mục kết tủa vô cơ chuẩn',\n  ),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { FLAME_TEST_COLORS } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  count: FLAME_TEST_COLORS.length,\n  table: toTable(FLAME_TEST_COLORS, [\n    { key: 'symbol', label: 'Kim loại' },\n    { key: 'ion', label: 'Ion' },\n    { key: 'colorVi', label: 'Màu ngọn lửa' },\n    { key: 'wavelengthNm', label: 'λ (nm)', align: 'right' },\n    { key: 'colorHex', label: 'Mã Hex' },\n  ], 'Màu ngọn lửa kim loại kiềm & kiềm thổ'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { STANDARD_ELECTRODE_POTENTIALS } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  couples: STANDARD_ELECTRODE_POTENTIALS.length,\n  table: toTable(STANDARD_ELECTRODE_POTENTIALS, [\n    { key: 'couple', label: 'Cặp oxi hóa–khử' },\n    { key: 'potentialV', label: 'E° (V)', align: 'right' },\n    { key: 'electrons', label: 'Số e', align: 'right' },\n    { key: 'group', label: 'Nhóm hoạt động' },\n  ], 'Dãy thế điện cực chuẩn kim loại'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { METALS_DATABASE } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst rows = Object.values(METALS_DATABASE);\nreturn {\n  metalCount: rows.length,\n  table: toTable(rows, [\n    { key: 'symbol', label: 'Ký hiệu' },\n    { key: 'atomicMass', label: 'M (g/mol)', align: 'right' },\n    { key: 'lattice', label: 'Mạng tinh thể' },\n    { key: 'densityGcm3', label: 'D (g/cm³)', align: 'right' },\n    { key: 'extractionMethod', label: 'Phương pháp tách' },\n  ], 'Cơ sở dữ liệu kim loại'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { HALOGEN_DATA } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  table: toTable(HALOGEN_DATA, [\n    { key: 'formula', label: 'Đơn chất' },\n    { key: 'stateAt25C', label: 'Trạng thái (25°C)' },\n    { key: 'colorVi', label: 'Màu sắc' },\n    { key: 'boilingPointC', label: 't° sôi (°C)', align: 'right' },\n    { key: 'standardPotentialV', label: 'E° (V)', align: 'right' },\n  ], 'Thông số đơn chất nhóm VIIA'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { TRANSITION_METALS_3D } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nreturn {\n  table: toTable(\n    TRANSITION_METALS_3D.map((m) => ({\n      Z: m.atomicNumber,\n      symbol: m.symbol,\n      shortConfig: m.shortConfig,\n      isException: m.isException ? 'Có' : 'Không',\n      oxidationStates: m.oxidationStates.map((s) => '+' + s).join(', '),\n    })),\n    [\n      { key: 'Z', label: 'Z', align: 'right' },\n      { key: 'symbol', label: 'Nguyên tố' },\n      { key: 'shortConfig', label: 'Cấu hình thu gọn' },\n      { key: 'isException', label: 'Ngoại lệ' },\n      { key: 'oxidationStates', label: 'Số oxi hóa phổ biến' },\n    ],\n    'Kim loại chuyển tiếp dãy thứ nhất (Sc – Zn)',\n  ),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "metrics",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Truyền kết quả vào @webdocs/domain-visuals (adapt*ToProps) để dựng Slide*/Video*/Book* hoặc đưa vào createSceneBuilder()."
              },
              "exampleCode": "import { SOLUBILITY_MATRIX } from 'fastinorganicchemistry';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst rows = Object.entries(SOLUBILITY_MATRIX).map(([cation, map]) => ({\n  cation,\n  'Cl-': map['Cl-'],\n  'SO4^2-': map['SO4^2-'],\n  'CO3^2-': map['CO3^2-'],\n  'OH-': map['OH-'],\n}));\nreturn {\n  cationsCount: rows.length,\n  table: toTable(rows, [\n    { key: 'cation', label: 'Cation' },\n    { key: 'Cl-', label: 'Cl⁻' },\n    { key: 'SO4^2-', label: 'SO₄²⁻' },\n    { key: 'CO3^2-', label: 'CO₃²⁻' },\n    { key: 'OH-', label: 'OH⁻' },\n  ], 'Trích lục Bảng tính tan Vô cơ'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { relativeLuminance } from 'fastinorganicchemistry/themes';\nreturn {\n  white: relativeLuminance('#FFFFFF'),\n  cobalt: relativeLuminance('#1D4ED8'),\n  slateInk: relativeLuminance('#0F172A'),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "number"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "number",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { contrastRatio, getTheme } from 'fastinorganicchemistry/themes';\nconst t = getTheme('sgk-vietnam');\nreturn {\n  theme: t,\n  inkOnCanvas: contrastRatio(t.slots.ink, t.slots.canvas),\n  primaryOnCanvas: contrastRatio(t.slots.primary, t.slots.canvas),\n  accentOnCanvas: contrastRatio(t.slots.accent, t.slots.canvas),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "boolean"
              },
              "outputContract": {
                "kind": "boolean",
                "typeName": "boolean",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { isWcagAA, THEME_IDS, getTheme } from 'fastinorganicchemistry/themes';\nconst allPass = THEME_IDS.every((id) => {\n  const t = getTheme(id);\n  return isWcagAA(t.slots.ink, t.slots.canvas);\n});\nreturn { checkedThemes: THEME_IDS.length, allPassWcagAA: allPass };",
              "exampleCaption": "Đầu vào: đối tượng/giá trị kiểm tra → Đầu ra: boolean (true/false) xác định."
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
              "entryPointRole": "helper",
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
              "exampleCode": "import { getTheme } from 'fastinorganicchemistry/themes';\nreturn getTheme('blueprint-cad');",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
              "exampleCode": "import { defineTheme, getTheme } from 'fastinorganicchemistry/themes';\n\nconst base = getTheme('sgk-vietnam');\nconst custom = defineTheme('chem-lab-indigo', {\n  ...base,\n  slots: { ...base.slots, primary: '#3730A3', accent: '#047857' },\n});\nreturn { id: custom.id, primary: custom.slots.primary, accent: custom.slots.accent };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "resolveTheme(idOrSpec?: ThemeId | ThemeSpec): ThemeSpec",
                "parameters": []
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveTheme } from 'fastinorganicchemistry/themes';\nreturn resolveTheme('chalkboard-atelier');",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
              "exampleCode": "import { withTheme } from 'fastinorganicchemistry/themes';\n\nconst scoped = withTheme('blueprint-cad', (active) => ({\n  themeId: active.id,\n  mode: active.meta.mode,\n  canvas: active.slots.canvas,\n}));\nreturn scoped;",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "string"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "string",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { resolveContrastSafeColor, contrastRatio } from 'fastinorganicchemistry/themes';\n\nconst chosen = resolveContrastSafeColor('#CBD5E1', '#0F172A', '#FFFFFF', 4.5);\nreturn { chosen, ratio: contrastRatio(chosen, '#FFFFFF') };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "parameters": [],
                "returnType": "Readonly<Record<string, string>>"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "Readonly<Record<string, string>>",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { toThemeCssVars } from 'fastinorganicchemistry/themes';\n\nconst vars = toThemeCssVars('nordic-textbook');\nreturn { canvas: vars['--fc-canvas'], ink: vars['--fc-ink'], primary: vars['--fc-primary'] };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
              "exampleCode": "import { listThemes } from 'fastinorganicchemistry/themes';\nconst darkThemes = listThemes('dark');\nreturn {\n  lightCount: listThemes('light').length,\n  darkCount: darkThemes.length,\n  theme: darkThemes[0],\n  darkIds: darkThemes.map((t) => t.id),\n};",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEME_IDS, getTheme, contrastRatio } from 'fastinorganicchemistry/themes';\nimport { toTable } from 'fastinorganicchemistry/serialization';\nconst rows = THEME_IDS.map((id) => {\n  const t = getTheme(id);\n  return {\n    id,\n    name: t.meta.name,\n    mode: t.meta.mode,\n    inkCanvasContrast: contrastRatio(t.slots.ink, t.slots.canvas),\n    wcagAA: contrastRatio(t.slots.ink, t.slots.canvas) >= 4.5 ? 'PASS' : 'FAIL',\n  };\n});\nreturn {\n  count: THEME_IDS.length,\n  table: toTable(rows, [\n    { key: 'id', label: 'ThemeId' },\n    { key: 'name', label: 'Tên hiển thị' },\n    { key: 'mode', label: 'Chế độ' },\n    { key: 'inkCanvasContrast', label: 'Tương phản', align: 'right' },\n    { key: 'wcagAA', label: 'WCAG AA' },\n  ], 'Kiểm định WCAG AA của 12 ThemeId chuẩn'),\n};",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "theme",
                "targetObject": "readonly constant"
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
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { THEMES } from 'fastinorganicchemistry/themes';\nreturn { theme: THEMES['sgk-vietnam'], totalThemes: Object.keys(THEMES).length };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "error",
                "targetObject": "value is FastInorganicChemistryError"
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
                "signature": "isFastInorganicChemistryError(value: unknown): value is FastInorganicChemistryError",
                "parameters": [],
                "returnType": "value is FastInorganicChemistryError"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is FastInorganicChemistryError",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { lookupSubstance } from 'fastinorganicchemistry';\nimport { isFastInorganicChemistryError } from 'fastinorganicchemistry/errors';\ntry {\n  lookupSubstance('Unobtainium999');\n  return { caught: false };\n} catch (err) {\n  return {\n    caught: isFastInorganicChemistryError(err),\n    code: isFastInorganicChemistryError(err) ? err.code : null,\n    message: err.message,\n  };\n}",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
              "semanticIdentity": {
                "packagePrefix": "ichem",
                "intent": "error",
                "targetObject": "value is ErrorCode"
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
                "signature": "isFastInorganicChemistryErrorCode(value: unknown): value is ErrorCode",
                "parameters": [],
                "returnType": "value is ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "value is ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { isFastInorganicChemistryErrorCode } from 'fastinorganicchemistry/errors';\nreturn {\n  validCode: isFastInorganicChemistryErrorCode('COMPUTATION_FAILED'),\n  invalidCode: isFastInorganicChemistryErrorCode('RANDOM_ERROR'),\n};",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "const FASTINORGANICCHEMISTRY_ERROR_CODES: readonly ErrorCode[]",
                "parameters": [],
                "returnType": "readonly constant"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "readonly constant",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTINORGANICCHEMISTRY_ERROR_CODES } from 'fastinorganicchemistry/errors';\nreturn { totalCodes: FASTINORGANICCHEMISTRY_ERROR_CODES.length, codes: FASTINORGANICCHEMISTRY_ERROR_CODES };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "class FastInorganicChemistryError extends Error",
                "parameters": []
              },
              "outputContract": {
                "kind": "error",
                "typeName": "unknown",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FastInorganicChemistryError } from 'fastinorganicchemistry/errors';\nconst err = new FastInorganicChemistryError('INVALID_INPUT', 'solveCo2IntoAlkali', 'Số mol CO2 không được âm.', { field: 'co2Moles', received: -0.2 });\nreturn { name: err.name, code: err.code, operation: err.operation, message: err.message, details: err.details };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasRenderOptions } from 'fastinorganicchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderOptions } from 'fastinorganicchemistry/canvas';\n\nreturn { exported: typeof CanvasRenderOptions, from: 'fastinorganicchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasRenderSummary } from 'fastinorganicchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasRenderSummary } from 'fastinorganicchemistry/canvas';\n\nreturn { exported: typeof CanvasRenderSummary, from: 'fastinorganicchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasRenderSummary (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CanvasLike } from 'fastinorganicchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CanvasLike } from 'fastinorganicchemistry/canvas';\n\nreturn { exported: typeof CanvasLike, from: 'fastinorganicchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CanvasLike (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Canvas2DContextLike } from 'fastinorganicchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Canvas2DContextLike } from 'fastinorganicchemistry/canvas';\n\nreturn { exported: typeof Canvas2DContextLike, from: 'fastinorganicchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Canvas2DContextLike (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RenderOptions } from 'fastinorganicchemistry/canvas';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RenderOptions } from 'fastinorganicchemistry/canvas';\n\nreturn { exported: typeof RenderOptions, from: 'fastinorganicchemistry/canvas' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PackageId } from 'fastinorganicchemistry/ir';",
                "parameters": [],
                "returnType": "PackageId"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PackageId",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PackageId } from 'fastinorganicchemistry/ir';\n\nreturn { exported: typeof PackageId, from: 'fastinorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PackageId (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "interface SceneIR { readonly kind: \"SceneIR\"; readonly version: \"2.0\"; readonly layers: readonly SceneLayer[]; ... }",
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
              "exampleCode": "import { buildCrystalLatticeScene } from 'fastinorganicchemistry/ir';\nconst scene = buildCrystalLatticeScene('BCC');\nreturn { kind: scene.kind, version: scene.version, width: scene.width, height: scene.height, layerCount: scene.layers.length, scene };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneViewport } from 'fastinorganicchemistry/ir';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneViewport } from 'fastinorganicchemistry/ir';\n\nreturn { exported: typeof SceneViewport, from: 'fastinorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneViewport (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLayer } from 'fastinorganicchemistry/ir';",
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
              "exampleCode": "import { SceneLayer } from 'fastinorganicchemistry/ir';\n\nreturn { exported: typeof SceneLayer, from: 'fastinorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneLayerBase } from 'fastinorganicchemistry/ir';",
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
              "exampleCode": "import { SceneLayerBase } from 'fastinorganicchemistry/ir';\n\nreturn { exported: typeof SceneLayerBase, from: 'fastinorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneMetadataValue } from 'fastinorganicchemistry/ir';",
                "parameters": [],
                "returnType": "SceneMetadataValue"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SceneMetadataValue",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SceneMetadataValue } from 'fastinorganicchemistry/ir';\n\nreturn { exported: typeof SceneMetadataValue, from: 'fastinorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SceneMetadataValue (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneBuilder } from 'fastinorganicchemistry/ir';",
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
              "exampleCode": "import { SceneBuilder } from 'fastinorganicchemistry/ir';\n\nreturn { exported: typeof SceneBuilder, from: 'fastinorganicchemistry/ir' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { SvgRenderOptions } from 'fastinorganicchemistry/svg';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SvgRenderOptions } from 'fastinorganicchemistry/svg';\n\nreturn { exported: typeof SvgRenderOptions, from: 'fastinorganicchemistry/svg' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SvgRenderOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Identifier } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "Identifier"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Identifier",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Identifier } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof Identifier, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Identifier (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Locale } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "Locale"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Locale",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Locale } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof Locale, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Locale (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AngleUnit } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "AngleUnit"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AngleUnit",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AngleUnit } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof AngleUnit, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AngleUnit (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BaseEntity } from 'fastinorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BaseEntity } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof BaseEntity, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BaseEntity (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Payload } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "Payload"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Payload",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Payload } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof Payload, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Payload (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MathValue } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import { MathValue } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof MathValue, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MathValue (math-value) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BigRat } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import { BigRat } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof BigRat, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BigRat (math-value) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { GlobalSetupOptions } from 'fastinorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GlobalSetupOptions } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof GlobalSetupOptions, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GlobalSetupOptions (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FastInorganicChemistryContext } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "FastInorganicChemistryContext"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FastInorganicChemistryContext",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'FastInorganicChemistryContext'"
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FastInorganicChemistryContext } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof FastInorganicChemistryContext, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FastInorganicChemistryContext (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "type ErrorCode = \"INVALID_OPTION\" | \"INVALID_ID\" | ... | \"IO_ERROR\"",
                "parameters": [],
                "returnType": "ErrorCode"
              },
              "outputContract": {
                "kind": "error",
                "typeName": "ErrorCode",
                "fields": [],
                "consumerHint": "Bắt lỗi bằng isAnyFastError() và hiển thị qua <FastComputeErrorBox /> (@webdocs/scene-renderer)."
              },
              "exampleCode": "import { FASTINORGANICCHEMISTRY_ERROR_CODES } from 'fastinorganicchemistry/errors';\nreturn { count: FASTINORGANICCHEMISTRY_ERROR_CODES.length, errorCodes: FASTINORGANICCHEMISTRY_ERROR_CODES };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { ErrorDetails } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import { ErrorDetails } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof ErrorDetails, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: mã lỗi / ngữ cảnh → Đầu ra: Fast*Error chuẩn hóa kèm ErrorCode và details."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeId } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "ThemeId"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeId",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeId } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof ThemeId, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeMode } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "ThemeMode"
              },
              "outputContract": {
                "kind": "theme",
                "typeName": "ThemeMode",
                "fields": [],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMode } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof ThemeMode, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeMeta } from 'fastinorganicchemistry/types';",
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
                    "type": "'textbook' | 'editorial' | 'technical' | 'cinema'"
                  }
                ],
                "consumerHint": "Ánh xạ 1-1 sang 4 CanonicalThemeId của Studio hoặc dùng toThemeCssVars() gắn CSS variables."
              },
              "exampleCode": "import { ThemeMeta } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof ThemeMeta, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { ThemeSlots } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import { ThemeSlots } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof ThemeSlots, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "interface ThemeSpec { readonly id: ThemeId; readonly meta: ThemeMeta; readonly slots: ThemeSlots }",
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
              "exampleCode": "import { getTheme } from 'fastinorganicchemistry/themes';\nreturn getTheme('nordic-textbook');",
              "exampleCaption": "Đầu vào: ThemeId / màu hex → Đầu ra: ThemeSpec 12 slot màu chuẩn WCAG AA (xem tab Bảng màu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { PhysicalState } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "PhysicalState"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PhysicalState",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PhysicalState } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof PhysicalState, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PhysicalState (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SubstanceCategory } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "SubstanceCategory"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SubstanceCategory",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SubstanceCategory } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof SubstanceCategory, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SubstanceCategory (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SolubilityClass } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "SolubilityClass"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolubilityClass",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolubilityClass } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof SolubilityClass, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolubilityClass (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "interface InorganicSubstance extends BaseEntity<\"InorganicSubstance\">",
                "parameters": [],
                "returnType": "InorganicSubstance"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createInorganicSubstance } from 'fastinorganicchemistry';\nconst entity = createInorganicSubstance('BaSO4Spec', { formula: 'BaSO4' });\nreturn { kind: entity.kind, id: entity.id, formula: entity.formula, color: entity.color, molarMass: entity.molarMass };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: InorganicSubstance (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CrystalLatticeType } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "CrystalLatticeType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CrystalLatticeType",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CrystalLatticeType } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof CrystalLatticeType, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CrystalLatticeType (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "interface MetalSample extends BaseEntity<\"MetalSample\">",
                "parameters": [],
                "returnType": "MetalSample"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createMetalSample } from 'fastinorganicchemistry';\nconst m = createMetalSample('AlSample', { symbol: 'Al', massGrams: 5.4 });\nreturn m;",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MetalSample (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AlloyComponent } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "AlloyComponent"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AlloyComponent } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof AlloyComponent, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AlloyComponent (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AlloySpec } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "AlloySpec"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AlloySpec",
                "fields": [
                  {
                    "name": "name",
                    "type": "string"
                  },
                  {
                    "name": "alloyType",
                    "type": "'ferrous' | 'light' | 'copper-based' | 'specialty'"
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
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AlloySpec } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof AlloySpec, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AlloySpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "interface HardWaterSample extends BaseEntity<\"HardWaterSample\">",
                "parameters": [],
                "returnType": "HardWaterSample"
              },
              "outputContract": {
                "kind": "json",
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
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createHardWaterSample } from 'fastinorganicchemistry';\nreturn createHardWaterSample('TempHard', { volumeLiters: 2, caMolar: 0.002, mgMolar: 0.001, hco3Molar: 0.006 });",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HardWaterSample (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ComplexGeometry } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "ComplexGeometry"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ComplexGeometry",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ComplexGeometry } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof ComplexGeometry, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ComplexGeometry (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LigandSpec } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "LigandSpec"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LigandSpec } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof LigandSpec, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LigandSpec (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "interface CoordinationComplex extends BaseEntity<\"CoordinationComplex\">",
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
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { createCoordinationComplex } from 'fastinorganicchemistry';\nreturn createCoordinationComplex('CoCl4', {\n  formula: '[CoCl4]2-',\n  centralMetal: 'Co',\n  oxidationState: 2,\n  ligands: [{ formula: 'Cl-', count: 4 }],\n  geometry: 'tetrahedral',\n});",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoordinationComplex (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FlameColorRecord } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "FlameColorRecord"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FlameColorRecord } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof FlameColorRecord, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FlameColorRecord (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ElectrodePotentialRecord } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "ElectrodePotentialRecord"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'active' | 'medium' | 'noble' | 'reference'"
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectrodePotentialRecord } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof ElectrodePotentialRecord, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectrodePotentialRecord (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HalogenElementRecord } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "HalogenElementRecord"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HalogenElementRecord",
                "fields": [
                  {
                    "name": "symbol",
                    "type": "'F' | 'Cl' | 'Br' | 'I'"
                  },
                  {
                    "name": "formula",
                    "type": "'F2' | 'Cl2' | 'Br2' | 'I2'"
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HalogenElementRecord } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof HalogenElementRecord, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalogenElementRecord (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TransitionMetalRecord } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "TransitionMetalRecord"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "readonly {"
                  },
                  {
                    "name": "formula",
                    "type": "string"
                  },
                  {
                    "name": "oxidationState",
                    "type": "number"
                  },
                  {
                    "name": "colorVi",
                    "type": "string"
                  },
                  {
                    "name": "colorHex",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TransitionMetalRecord } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof TransitionMetalRecord, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TransitionMetalRecord (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Point2D } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "Point2D"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Point2D",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Point2D } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof Point2D, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Point2D (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Bounds2D } from 'fastinorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Bounds2D } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof Bounds2D, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Bounds2D (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Viewport } from 'fastinorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Viewport } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof Viewport, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Viewport (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { StrokeDash } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "StrokeDash"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "StrokeDash",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { StrokeDash } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof StrokeDash, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: StrokeDash (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { BasePrimitive } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "BasePrimitive"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { BasePrimitive } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof BasePrimitive, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: BasePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LinePrimitive } from 'fastinorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LinePrimitive } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof LinePrimitive, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LinePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PolylinePrimitive } from 'fastinorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolylinePrimitive } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof PolylinePrimitive, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolylinePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PolygonPrimitive } from 'fastinorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PolygonPrimitive } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof PolygonPrimitive, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PolygonPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CirclePrimitive } from 'fastinorganicchemistry/types';",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CirclePrimitive } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof CirclePrimitive, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CirclePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { EllipsePrimitive } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "EllipsePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EllipsePrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'ellipse'"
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
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EllipsePrimitive } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof EllipsePrimitive, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EllipsePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RectPrimitive } from 'fastinorganicchemistry/types';",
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
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RectPrimitive } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof RectPrimitive, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RectPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ArrowPrimitive } from 'fastinorganicchemistry/types';",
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
                    "name": "headSizePx",
                    "type": "number | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ArrowPrimitive } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof ArrowPrimitive, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ArrowPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TextPrimitive } from 'fastinorganicchemistry/types';",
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
                    "type": "'alphabetic' | 'middle' | 'hanging' | undefined",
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
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TextPrimitive } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof TextPrimitive, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TextPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PathPrimitive } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "PathPrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PathPrimitive",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'path'"
                  },
                  {
                    "name": "d",
                    "type": "string"
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PathPrimitive } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof PathPrimitive, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PathPrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ScenePrimitive } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "ScenePrimitive"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ScenePrimitive",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ScenePrimitive } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof ScenePrimitive, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ScenePrimitive (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LatexLabel } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "LatexLabel"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LatexLabel } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof LatexLabel, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LatexLabel (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SceneBuilderOptions } from 'fastinorganicchemistry/types';",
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
                    "type": "Partial<Viewport['padding']> | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Render trực tiếp qua <UnifiedSceneView scene={...} /> (@webdocs/scene-renderer) hoặc bọc bằng <FastSceneView /> trong 3 Studio."
              },
              "exampleCode": "import { SceneBuilderOptions } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof SceneBuilderOptions, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: cấu hình đồ họa → Đầu ra: đối tượng SceneIR bất biến sẵn sàng đưa vào UnifiedSceneView / renderSvg."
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
              "entryPointRole": "helper",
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
                "signature": "import { HitTestResult } from 'fastinorganicchemistry/types';",
                "parameters": [],
                "returnType": "HitTestResult"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "ScenePrimitive['kind']"
                  },
                  {
                    "name": "distancePx",
                    "type": "number"
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HitTestResult } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof HitTestResult, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HitTestResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { DataTableColumn } from 'fastinorganicchemistry/types';",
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
              "exampleCode": "import { DataTableColumn } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof DataTableColumn, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "signature": "interface DataTable { readonly kind: \"DataTable\"; readonly columns: readonly DataTableColumn[]; readonly rows: ... }",
                "parameters": [],
                "returnType": "DataTable"
              },
              "outputContract": {
                "kind": "table",
                "typeName": "DataTable",
                "fields": [
                  {
                    "name": "kind",
                    "type": "'DataTable'"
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
                "consumerHint": "Hiển thị trực tiếp qua <FastTableView data={...} /> (src/lib/compute/views/fast-table-view.tsx) trên slidekit / remotion / mdx-book."
              },
              "exampleCode": "import { toTable } from 'fastinorganicchemistry/serialization';\nreturn toTable(\n  [{ ion: 'Cu2+', color: 'Xanh lam' }, { ion: 'Fe3+', color: 'Vàng nâu' }, { ion: 'MnO4-', color: 'Tím đậm' }],\n  [{ key: 'ion', label: 'Ion dung dịch' }, { key: 'color', label: 'Màu đặc trưng' }],\n  'Mẫu đối tượng DataTable',\n);",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TableData gồm columns & rows chuẩn hóa (xem tab Bảng biểu)."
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
              "entryPointRole": "helper",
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
                "signature": "import { SerializedEnvelope } from 'fastinorganicchemistry/types';",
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
                    "type": "'fastinorganicchemistry'"
                  },
                  {
                    "name": "data",
                    "type": "T"
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SerializedEnvelope } from 'fastinorganicchemistry/types';\n\nreturn { exported: typeof SerializedEnvelope, from: 'fastinorganicchemistry/types' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SerializedEnvelope (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SubstanceLookupResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "SubstanceLookupResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SubstanceLookupResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SubstanceLookupResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof SubstanceLookupResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SubstanceLookupResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SolubilityResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "SolubilityResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolubilityResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolubilityResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof SolubilityResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolubilityResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { FlameColorResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "FlameColorResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "FlameColorResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { FlameColorResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof FlameColorResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: FlameColorResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ReducingPowerComparison } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "ReducingPowerComparison"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ReducingPowerComparison",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ReducingPowerComparison } from 'fastinorganicchemistry';\n\nreturn { exported: typeof ReducingPowerComparison, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ReducingPowerComparison (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { RedoxSpontaneityResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "RedoxSpontaneityResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "RedoxSpontaneityResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { RedoxSpontaneityResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof RedoxSpontaneityResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: RedoxSpontaneityResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HalogenSymbol } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HalogenSymbol"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HalogenSymbol",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HalogenSymbol } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HalogenSymbol, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalogenSymbol (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HalideIon } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HalideIon"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HalideIon",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HalideIon } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HalideIon, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalideIon (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HalogenTrendsResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HalogenTrendsResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HalogenTrendsResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HalogenTrendsResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HalogenTrendsResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalogenTrendsResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HalogenReactionTarget } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HalogenReactionTarget"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HalogenReactionTarget",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HalogenReactionTarget } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HalogenReactionTarget, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalogenReactionTarget (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HalogenReactionResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HalogenReactionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HalogenReactionResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HalogenReactionResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HalogenReactionResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalogenReactionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HalogenDisplacementResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HalogenDisplacementResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HalogenDisplacementResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HalogenDisplacementResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HalogenDisplacementResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalogenDisplacementResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HydrogenHalidesAnalysis } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HydrogenHalidesAnalysis"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HydrogenHalidesAnalysis",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HydrogenHalidesAnalysis } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HydrogenHalidesAnalysis, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HydrogenHalidesAnalysis (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HalideConcH2SO4Result } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HalideConcH2SO4Result"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HalideConcH2SO4Result",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HalideConcH2SO4Result } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HalideConcH2SO4Result, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalideConcH2SO4Result (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HalideAgNO3Result } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HalideAgNO3Result"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HalideAgNO3Result",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HalideAgNO3Result } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HalideAgNO3Result, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HalideAgNO3Result (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { NitrogenMoleculeAnalysis } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "NitrogenMoleculeAnalysis"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NitrogenMoleculeAnalysis",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NitrogenMoleculeAnalysis } from 'fastinorganicchemistry';\n\nreturn { exported: typeof NitrogenMoleculeAnalysis, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NitrogenMoleculeAnalysis (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HaberBoschInput } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HaberBoschInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HaberBoschInput } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HaberBoschInput, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HaberBoschInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HaberBoschResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HaberBoschResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HaberBoschResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HaberBoschResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HaberBoschResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HaberBoschResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AmmoniaAmmoniumAnalysis } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "AmmoniaAmmoniumAnalysis"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AmmoniaAmmoniumAnalysis",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AmmoniaAmmoniumAnalysis } from 'fastinorganicchemistry';\n\nreturn { exported: typeof AmmoniaAmmoniumAnalysis, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AmmoniaAmmoniumAnalysis (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Hno3Condition } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "Hno3Condition"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Hno3Condition",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Hno3Condition } from 'fastinorganicchemistry';\n\nreturn { exported: typeof Hno3Condition, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Hno3Condition (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { NitricAcidReactionResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "NitricAcidReactionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "NitricAcidReactionResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { NitricAcidReactionResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof NitricAcidReactionResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: NitricAcidReactionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { EnvironmentalPhenomenon } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "EnvironmentalPhenomenon"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EnvironmentalPhenomenon",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EnvironmentalPhenomenon } from 'fastinorganicchemistry';\n\nreturn { exported: typeof EnvironmentalPhenomenon, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EnvironmentalPhenomenon (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { EnvironmentalImpactAnalysis } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "EnvironmentalImpactAnalysis"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "EnvironmentalImpactAnalysis",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { EnvironmentalImpactAnalysis } from 'fastinorganicchemistry';\n\nreturn { exported: typeof EnvironmentalImpactAnalysis, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: EnvironmentalImpactAnalysis (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SulfurRedoxResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "SulfurRedoxResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SulfurRedoxResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SulfurRedoxResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof SulfurRedoxResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SulfurRedoxResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SulfuricAcidMode } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "SulfuricAcidMode"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SulfuricAcidMode",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SulfuricAcidMode } from 'fastinorganicchemistry';\n\nreturn { exported: typeof SulfuricAcidMode, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SulfuricAcidMode (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SulfuricAcidReactionResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "SulfuricAcidReactionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SulfuricAcidReactionResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SulfuricAcidReactionResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof SulfuricAcidReactionResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SulfuricAcidReactionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SulfateIdentificationResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "SulfateIdentificationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SulfateIdentificationResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SulfateIdentificationResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof SulfateIdentificationResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SulfateIdentificationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CrystalLatticeAnalysis } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "CrystalLatticeAnalysis"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CrystalLatticeAnalysis",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CrystalLatticeAnalysis } from 'fastinorganicchemistry';\n\nreturn { exported: typeof CrystalLatticeAnalysis, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CrystalLatticeAnalysis (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AcidKind } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "AcidKind"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AcidKind",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AcidKind } from 'fastinorganicchemistry';\n\nreturn { exported: typeof AcidKind, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AcidKind (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MetalAcidReactionResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "MetalAcidReactionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MetalAcidReactionResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MetalAcidReactionResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof MetalAcidReactionResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MetalAcidReactionResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MetalSaltDisplacementInput } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "MetalSaltDisplacementInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MetalSaltDisplacementInput } from 'fastinorganicchemistry';\n\nreturn { exported: typeof MetalSaltDisplacementInput, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MetalSaltDisplacementInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MetalSaltDisplacementResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "MetalSaltDisplacementResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MetalSaltDisplacementResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MetalSaltDisplacementResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof MetalSaltDisplacementResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MetalSaltDisplacementResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ElectronConservationInput } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "ElectronConservationInput"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectronConservationInput",
                "fields": [
                  {
                    "name": "metals",
                    "type": "readonly {"
                  },
                  {
                    "name": "symbol",
                    "type": "string"
                  },
                  {
                    "name": "moles",
                    "type": "number"
                  },
                  {
                    "name": "finalValence",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "oxygenMolesInOxide",
                    "type": "number | undefined",
                    "optional": true
                  },
                  {
                    "name": "reductionProduct",
                    "type": "'NO' | 'NO2' | 'N2O' | 'N2' | 'SO2' | 'H2'"
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectronConservationInput } from 'fastinorganicchemistry';\n\nreturn { exported: typeof ElectronConservationInput, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectronConservationInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { ElectronConservationResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "ElectronConservationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "ElectronConservationResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { ElectronConservationResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof ElectronConservationResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: ElectronConservationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { MetalExtractionRecommendation } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "MetalExtractionRecommendation"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "MetalExtractionRecommendation",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { MetalExtractionRecommendation } from 'fastinorganicchemistry';\n\nreturn { exported: typeof MetalExtractionRecommendation, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: MetalExtractionRecommendation (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { AlloyAnalysisResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "AlloyAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "AlloyAnalysisResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { AlloyAnalysisResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof AlloyAnalysisResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: AlloyAnalysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CorrosionAnalysisInput } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "CorrosionAnalysisInput"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'dry-gas' | 'moist-air' | 'acid-solution' | 'seawater'"
                  },
                  {
                    "name": "protectorMetal",
                    "type": "string | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CorrosionAnalysisInput } from 'fastinorganicchemistry';\n\nreturn { exported: typeof CorrosionAnalysisInput, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CorrosionAnalysisInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CorrosionAnalysisResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "CorrosionAnalysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CorrosionAnalysisResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CorrosionAnalysisResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof CorrosionAnalysisResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CorrosionAnalysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { GroupIAIIATrendsResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "GroupIAIIATrendsResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "GroupIAIIATrendsResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { GroupIAIIATrendsResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof GroupIAIIATrendsResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: GroupIAIIATrendsResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { SolvayProcessResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "SolvayProcessResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "SolvayProcessResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { SolvayProcessResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof SolvayProcessResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: SolvayProcessResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Co2IntoAlkaliInput } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "Co2IntoAlkaliInput"
              },
              "outputContract": {
                "kind": "json",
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
                    "type": "'Ca2+' | 'Ba2+' | undefined",
                    "optional": true
                  }
                ],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Co2IntoAlkaliInput } from 'fastinorganicchemistry';\n\nreturn { exported: typeof Co2IntoAlkaliInput, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Co2IntoAlkaliInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { Co2IntoAlkaliResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "Co2IntoAlkaliResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "Co2IntoAlkaliResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { Co2IntoAlkaliResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof Co2IntoAlkaliResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: Co2IntoAlkaliResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CarbonateSaltFormula } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "CarbonateSaltFormula"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CarbonateSaltFormula",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CarbonateSaltFormula } from 'fastinorganicchemistry';\n\nreturn { exported: typeof CarbonateSaltFormula, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarbonateSaltFormula (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CarbonateThermolysisResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "CarbonateThermolysisResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CarbonateThermolysisResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CarbonateThermolysisResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof CarbonateThermolysisResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CarbonateThermolysisResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HardWaterType } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HardWaterType"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HardWaterType",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HardWaterType } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HardWaterType, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HardWaterType (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { HardWaterClassification } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "HardWaterClassification"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "HardWaterClassification",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { HardWaterClassification } from 'fastinorganicchemistry';\n\nreturn { exported: typeof HardWaterClassification, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: HardWaterClassification (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { WaterSofteningMethod } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "WaterSofteningMethod"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "WaterSofteningMethod",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { WaterSofteningMethod } from 'fastinorganicchemistry';\n\nreturn { exported: typeof WaterSofteningMethod, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: WaterSofteningMethod (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { WaterSofteningResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "WaterSofteningResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "WaterSofteningResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { WaterSofteningResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof WaterSofteningResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: WaterSofteningResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { TransitionMetalAnalysis } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "TransitionMetalAnalysis"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "TransitionMetalAnalysis",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { TransitionMetalAnalysis } from 'fastinorganicchemistry';\n\nreturn { exported: typeof TransitionMetalAnalysis, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: TransitionMetalAnalysis (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PermanganateTitrationInput } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "PermanganateTitrationInput"
              },
              "outputContract": {
                "kind": "json",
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
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PermanganateTitrationInput } from 'fastinorganicchemistry';\n\nreturn { exported: typeof PermanganateTitrationInput, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PermanganateTitrationInput (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { PermanganateTitrationResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "PermanganateTitrationResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "PermanganateTitrationResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { PermanganateTitrationResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof PermanganateTitrationResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: PermanganateTitrationResult (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { CoordinationComplexAnalysis } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "CoordinationComplexAnalysis"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "CoordinationComplexAnalysis",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { CoordinationComplexAnalysis } from 'fastinorganicchemistry';\n\nreturn { exported: typeof CoordinationComplexAnalysis, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: CoordinationComplexAnalysis (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LigandSubstitutionPreset } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "LigandSubstitutionPreset"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LigandSubstitutionPreset",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LigandSubstitutionPreset } from 'fastinorganicchemistry';\n\nreturn { exported: typeof LigandSubstitutionPreset, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LigandSubstitutionPreset (json) bất biến."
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
              "entryPointRole": "helper",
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
                "signature": "import { LigandSubstitutionResult } from 'fastinorganicchemistry';",
                "parameters": [],
                "returnType": "LigandSubstitutionResult"
              },
              "outputContract": {
                "kind": "json",
                "typeName": "LigandSubstitutionResult",
                "fields": [],
                "consumerHint": "Import từ 'fastinorganicchemistry' và truyền kết quả bất biến (deepFreeze) làm đầu vào cho tầng adapter hoặc giao diện."
              },
              "exampleCode": "import { LigandSubstitutionResult } from 'fastinorganicchemistry';\n\nreturn { exported: typeof LigandSubstitutionResult, from: 'fastinorganicchemistry' };",
              "exampleCaption": "Đầu vào: dữ liệu mẫu → Đầu ra: LigandSubstitutionResult (json) bất biến."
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
